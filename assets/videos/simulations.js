(() => {
  // Keep the native control bar off the first slide until playback begins.
  const presentation = document.querySelector('#video');
  const play = document.querySelector('.play-presentation');
  if (presentation && play && presentation.paused) {
    const showControls = () => {
      presentation.controls = true;
      play.hidden = true;
    };
    presentation.addEventListener('play', showControls, { once: true });
    play.addEventListener('click', () => {
      showControls();
      presentation.focus({ preventScroll: true });
      presentation.play().catch(() => { /* Native controls allow a retry. */ });
    });
    presentation.controls = false;
    play.hidden = false;
  }

  const dialog = document.querySelector('.demo-player');
  const player = dialog.querySelector('video');
  const title = dialog.querySelector('h3');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const refresh = [];

  // The links also open the original MP4 if the browser has no dialog support.
  if (dialog.showModal) {
    document.querySelectorAll('.demo').forEach(link => {
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const benchmark = link.closest('.simulations').querySelector('h3').textContent;
        title.textContent = benchmark + ' · ' + link.querySelector('span').textContent;
        player.poster = link.querySelector('video').poster;
        player.src = link.href;
        dialog.showModal();
        refresh.forEach(update => update());
        player.play().catch(() => { /* Native controls remain available. */ });
      });
    });
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      player.pause();
      player.removeAttribute('src');
      player.load();
      refresh.forEach(update => update());
    });
  }

  if (!('IntersectionObserver' in window)) return;

  document.querySelectorAll('.simulations').forEach(group => {
    const toggle = group.querySelector('.playback');
    const videos = group.querySelectorAll('video');
    const visible = new Set();
    let playing = !reduceMotion.matches && !navigator.connection?.saveData;

    function update() {
      toggle.textContent = playing ? 'Pause all' : 'Play all';
      toggle.classList.toggle('playing', playing);
      videos.forEach(video => {
        if (!playing || document.hidden || dialog.open || !visible.has(video)) {
          video.pause();
        } else if (video.paused) {
          video.play().catch(error => {
            if (error.name === 'NotAllowedError' && playing) {
              playing = false;
              update();
            }
          });
        }
      });
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.15) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      update();
    }, { threshold: 0.15 });
    videos.forEach(video => observer.observe(video));
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      playing = !playing;
      update();
    });
    refresh.push(update);
    document.addEventListener('visibilitychange', update);
    reduceMotion.addEventListener('change', () => {
      if (reduceMotion.matches) {
        playing = false;
        update();
      }
    });
  });
})();
