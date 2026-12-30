(() => {
  'use strict';

  // Keep the original plots available as figures until WebGL and the data are ready.
  const base = new URL('.', document.currentScript.src);
  const scripts = new Map();
  function load(name) {
    if (!scripts.has(name)) {
      scripts.set(name, new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = new URL(name + '.js', base);
        script.onload = resolve;
        script.onerror = reject;
        document.head.append(script);
      }));
    }
    return scripts.get(name);
  }

  function makePlot(viewer) {
    const plot = viewer.querySelector('.plot');
    let camera, ratio, filename;
    function fit() {
      const scale = plot.clientWidth < 440 ? .80 : 1;
      return { x: ratio.x * scale, y: ratio.y * scale, z: ratio.z * scale };
    }
    viewer.querySelector('[data-reset]').onclick = () =>
      Plotly.relayout(plot, { 'scene.camera': structuredClone(camera), 'scene.aspectratio': fit() });
    viewer.querySelector('[data-save]').onclick = () =>
      Plotly.downloadImage(plot, { format: 'png', filename, scale: 2 });
    const narrow = matchMedia('(max-width: 471px)');
    narrow.addEventListener('change', () => {
      if (plot.layout) Plotly.relayout(plot, { 'scene.aspectratio': fit() });
    });

    return (data, scene, name, preserveView = false) => {
      filename = name;
      ratio = scene.aspectratio;
      scene.aspectratio = fit();
      camera = structuredClone(scene.camera);
      if (preserveView && plot.layout) scene.camera = plot.layout.scene.camera;
      const layout = {
        scene,
        margin: { l: 0, r: 0, t: 0, b: 42 },
        font: { family: 'Segoe UI, Arial, sans-serif', size: 14, color: '#243345' },
        showlegend: true,
        legend: {
          orientation: 'h', x: 0.5, xanchor: 'center', y: 0, yanchor: 'top',
          groupclick: 'togglegroup', font: { size: 14 }
        }
      };
      return Plotly.react(plot, data, layout, {
        responsive: true, displayModeBar: false, scrollZoom: true, displaylogo: false
      });
    };
  }

  function expertViewer(viewer) {
    const draw = makePlot(viewer);
    const menu = viewer.querySelector('#task');
    const choices = viewer.querySelector('.tasks');
    const buttons = tasks.map(({ name }, i) => {
      menu.add(new Option(name, i));
      const button = document.createElement('button');
      button.type = 'button';
      const thumb = document.createElement('span');
      thumb.className = 'thumb';
      thumb.style.setProperty('--x', -90 * (i % 4) + 'px');
      thumb.style.setProperty('--y', i < 4 ? '-16px' : '-110px');
      button.append(thumb, name);
      button.onclick = () => select(i);
      choices.append(button);
      return button;
    });
    function select(i) {
      const task = tasks[i];
      menu.selectedIndex = i;
      viewer.querySelector('#task-name').textContent = task.name;
      buttons.forEach((button, j) => button.setAttribute('aria-pressed', i === j));
      // Plotly updates legend visibility and camera settings in place.
      const traces = structuredClone(task.traces);
      for (const trace of traces) {
        trace.visible = true;
        const color = trace.legendgroup === 'Expert' ? '#8f4a76' : '#117181';
        if (trace.line) trace.line.color = color;
        if (trace.marker && trace.legendgroup) {
          trace.marker.color = color;
          trace.marker.symbol = 'square';
        } else if (trace.marker) {
          trace.marker.color = '#172734';
          trace.marker.line = { color: 'white', width: 1 };
        }
      }
      return draw(traces, structuredClone(task.scene), task.id);
    }
    menu.onchange = () => select(menu.selectedIndex);
    return select(0);
  }

  function studyViewer(viewer) {
    const draw = makePlot(viewer);
    const task = viewer.querySelector('#study-task');
    const comparison = viewer.querySelector('#comparison');
    const phase = viewer.querySelector('#phase');
    const sceneImage = viewer.querySelector('.scene');
    const reading = viewer.querySelector('#reading');
    const hz = 20;

    function update(event) {
      const mug = task.selectedIndex === 1;
      const study = sets[task.selectedIndex];
      const runs = study.seq[comparison.selectedIndex];
      const [early, late] = runs;
      const matched = Boolean(early.meta);
      phase.querySelector('[value="local"]').disabled = !matched;
      if (!matched && phase.value === 'local') phase.value = 'full';
      const view = phase.value;
      const local = view === 'local';
      const full = view === 'full';
      const axes = view === 'aligned' ? ['Forward', 'Left', 'Up'] : ['X', 'Y', 'Z'];
      // Scale the entire bounding box uniformly. Its diagonal stays inside
      // the viewport even when the tallest local path is rotated.
      const lengths = study.ranges[view].map(([min, max]) => max - min);
      const scale = 1.74 / Math.hypot(...lengths);
      const scene = {
        aspectmode: 'manual', dragmode: 'orbit',
        aspectratio: { x: lengths[0] * scale, y: lengths[1] * scale, z: lengths[2] * scale },
        camera: { eye: { x: 1.25, y: -1.35, z: .94 }, projection: { type: 'orthographic' } }
      };
      ['x', 'y', 'z'].forEach((axis, i) => {
        scene[axis + 'axis'] = {
          title: { text: axes[i] + ' (cm)' }, range: [...study.ranges[view][i]],
          showticklabels: false, tick0: 0, dtick: local ? 1 : 10, gridcolor: '#d6dee4',
          zeroline: false, showbackground: true, backgroundcolor: '#f8fafb', showspikes: false
        };
      });

      const traces = [];
      runs.forEach((run, i) => {
        const points = run[view];
        const last = points.length - 1;
        const trace = {
          type: 'scatter3d', legendgroup: run.label, name: run.label,
          hovertemplate: (full || local ? '%{customdata:.2f} s<br>' : '') +
            axes[0] + ' %{x:.2f} · ' + axes[1] + ' %{y:.2f} · ' + axes[2] + ' %{z:.2f} cm<extra>' + run.label + '</extra>'
        };
        const xyz = rows => ({
          x: rows.map(p => p[0]), y: rows.map(p => p[1]), z: rows.map(p => p[2])
        });
        traces.push({
          ...trace, ...xyz(points), mode: 'lines', customdata: points.map((_, j) => j / hz),
          line: { color: run.color, width: matched && !i ? 8 : 4 }
        }, {
          ...trace, ...xyz([points[0], points[last]]), mode: 'markers', showlegend: false,
          customdata: [0, last / hz],
          marker: { symbol: ['circle', 'square'], size: i ? 4 : 5, color: run.color, line: { color: 'white', width: 1 } }
        });
      });
      if (matched && (local || full)) {
        const [x, y, z] = local ? early.local[0] : early.full[early.meta.branch];
        traces.push({
          type: 'scatter3d', mode: 'markers', x: [x], y: [y], z: [z],
          marker: { symbol: 'diamond', size: 6, color: '#172734' },
          showlegend: false, hovertemplate: 'Decision<extra></extra>'
        });
      }

      sceneImage.classList.toggle('mug', mug);
      sceneImage.classList.toggle('layouts', !matched);
      const object = mug ? 'mug' : 'cereal box';
      sceneImage.setAttribute('aria-label', matched
        ? 'Gripper about to ' + (mug ? 'release the mug' : 'grasp the cereal box')
        : 'Starting positions of the ' + object + ' in layouts A and B');
      if (local) {
        const delay = (late.meta.switch - early.meta.switch) * 1000 / hz;
        const height = early.local.at(-1)[2] - late.local.at(-1)[2];
        const seconds = (early.local.length - 1) / hz;
        reading.textContent = 'The command to ' + (mug ? 'release the mug' : 'grasp the box') +
          ' came ' + delay + '\u00a0ms earlier in the blue run. At ' + seconds.toFixed(2) +
          '\u00a0s after the decision, its gripper was ' + height.toFixed(2) + '\u00a0cm higher.';
      } else if (full) {
        reading.textContent = matched
          ? 'Both runs follow the same path up to the diamond. The traces continue until each run first completes the task.'
          : 'The circles in the images mark the ' + object + ' in two starting layouts. Compare the paths from reset to task completion.';
      } else {
        reading.textContent = view === 'aligned'
          ? 'The transfer paths share a starting point and horizontal direction. This alignment preserves physical distances.'
          : 'The transfer starts with the command to close the gripper and ends at the next release command.';
      }
      const name = (mug ? 'coffee' : 'pick_place') + '_' + (matched ? 'pair_' + early.meta.pair : 'layouts');
      return draw(traces, scene, name + '_' + view, event?.target === comparison && matched);
    }
    task.onchange = comparison.onchange = phase.onchange = update;
    return update();
  }

  async function activate(viewer) {
    const interactive = viewer.querySelector('.interactive');
    const fallback = viewer.querySelector('.fallback');
    const source = viewer.dataset.source;
    try {
      await Promise.all([load('vendor/plotly-gl3d.min'), load(source)]);
      fallback.hidden = true;
      interactive.hidden = false;
      await (source === 'tasks' ? expertViewer(viewer) : studyViewer(viewer));
      viewer.querySelector('.hint').hidden = false;
    } catch (error) {
      interactive.hidden = true;
      fallback.hidden = false;
      console.warn('Showing the paper figure instead of the interactive chart.', error);
    }
  }

  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (document.createElement('canvas').getContext('webgl2')) activate(entry.target);
    }
  }, { rootMargin: '550px 0px' });
  document.querySelectorAll('.viewer').forEach(viewer => observer.observe(viewer));
})();
