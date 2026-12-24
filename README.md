# MGMFlow Minimal Project Page

This package contains a compact, anonymous project page in the requested order:

1. Presentation video
2. Abstract
3. MGMFlow framework figure
4. RoboMimic comparison table
5. MimicGen comparison table
6. Embedded 3D trajectory viewer

## Local preview

From this folder run:

```bash
python -m http.server 8000
```

Then open http://localhost:8000/.

## Add the 3D trajectory visualization

The 3D viewer is embedded from `assets/trajectory/index.html`. Replace that placeholder file with your standalone visualization HTML. If it uses supporting JavaScript, CSS, JSON, textures, or other files, keep their relative folder structure under `assets/trajectory/` so its paths continue to work.

## GitHub Pages update

Upload the contents of this folder to the root of the existing `MGMFlow/mgmflow.github.io` repository and commit the changes. Do not delete or recreate the repository, and do not upload the outer `mgmflow-minimal` folder itself.

The paper framework image was extracted from the supplied manuscript PDF and converted to WebP for the website. The presentation video is the supplied `AAAI-video.mp4`.
