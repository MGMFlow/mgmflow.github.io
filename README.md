# MGMFlow project page

This static site serves [the MGMFlow project](https://mgmflow.github.io/) from the root of the `main` branch. It includes a video presentation, the abstract, the model architecture, two interactive trajectory figures and the RoboMimic and MimicGen results.

## Preview

Run `python -m http.server 8000` in the repository root and open [the local page](http://localhost:8000/). No build or package installation is required.

## Interactive figures

- [3D trajectories](https://mgmflow.github.io/#trajectory) compares an expert demonstration and one MGMFlow rollout per MimicGen task. The coordinates are relative to their common starting position in centimeters. The expert path includes MuJoCo replay samples between recorded observations.
- [Gripper timing and scene layouts](https://mgmflow.github.io/#timing) compares four matched pairs for each of two selected decision points. A separate option compares different starting layouts. The local view shows positions and elapsed time relative to the decision. The full view starts at reset. The transfer views isolate the carrying motion, with optional alignment.

These are individual examples. The tables in [Experiments](https://mgmflow.github.io/#results) report the benchmark results.

The source arrays in `assets/trajectory/tasks.js` and `assets/trajectory/sets.js` come from the supplied offline trajectory visualizations. The viewer loads these arrays and the local [Plotly.js GL3D 3.6.0 bundle](assets/trajectory/vendor/plotly-LICENSE.txt) as the figures approach the viewport. Static paper figures remain available when JavaScript or WebGL is unavailable.

Before publishing updates, check video playback, task and phase selection, camera reset, PNG export and the static figures on a narrow screen.
