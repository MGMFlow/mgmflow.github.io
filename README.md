# MGMFlow Research Project Page

A complete static research project website for **MGMFlow: Multi-Gaussian Mixture Flow Matching Policy for Robot Manipulation with Entropy-Guided Adaptive Sampling**. The page uses a clean, Nerfies-inspired academic layout and is ready for local preview and GitHub Pages deployment.

## Included content

- Paper title, authors, and affiliations from the supplied manuscript.
- The manuscript abstract, motivation, contributions, and method description.
- The original MGMFlow architecture figure and selected experimental figures extracted from the manuscript.
- RoboMimic and MimicGen simulation results, real-world robot results, inference efficiency, and ablation findings.
- Responsive layout for desktop and mobile screens.

The page intentionally omits Paper, Code, Video, and BibTeX resource buttons and does not contain placeholder author names, generic demo text, or fabricated links.

## Project structure

```text
research-project-page/
├── index.html
├── README.md
├── LICENSE
├── .nojekyll
├── robots.txt
└── assets/
    ├── css/style.css
    ├── images/
    │   ├── mgmflow-architecture.webp
    │   ├── inference-efficiency.webp
    │   ├── simulation-benchmarks.webp
    │   ├── real-world-setup.webp
    │   ├── real-world-sequences.webp
    │   ├── demonstration-efficiency.webp
    │   ├── gaussian-ablation.webp
    │   ├── gmm-task-ablation.webp
    │   ├── entropy-ablation.webp
    │   ├── favicon.svg
    │   └── social-preview.svg
    └── js/main.js
```

## Local preview

Requires Python 3. From the project root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. Stop the server with `Ctrl+C`.

## Deploy to MGMFlow GitHub Pages

The repository should be `MGMFlow/mgmflow.github.io` and the website URL is:

```text
https://mgmflow.github.io/
```

To update the existing site using GitHub's web interface:

1. Open the repository `MGMFlow/mgmflow.github.io`.
2. Choose **Add file → Upload files**.
3. Upload the contents of this project folder, preserving the `assets/` directory structure. Do not upload the outer folder as an extra nested directory.
4. Commit the changes to the `main` branch.
5. Keep GitHub Pages configured as **Deploy from a branch → main → /(root)**.

GitHub Pages will automatically publish the new version after the commit. The current deployment configuration does not need to be changed.

## Notes on research content

All quantitative values and technical descriptions on the page are transcribed or summarized from the supplied MGMFlow manuscript. The paper figures used on the page are cropped from the manuscript PDF. No conference or journal acceptance is claimed because the supplied PDF identifies itself as a preprint submitted to Elsevier.


## Video presentation

The MGMFlow presentation video is stored at `assets/videos/AAAI-video.mp4` and is embedded in the page under the **Video Demonstration** section. To replace it, upload a new MP4 using the same filename and path, or update the `<source>` path in `index.html`.
