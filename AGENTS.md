# Project instructions

## Project structure

- The application is a browser-based Three.js scene. `index.html` is the page entry point and loads the root `main.js` as an ES module.
- `main.js` currently imports Three.js from unpkg and builds the scene, render loop, and window-resize behavior.
- `useful/` contains a separate package manifest and helper file. It is not the application's root or that its dependencies and scripts apply to root files; inspect it before relying on it.

## Change guidelines

- Keep changes focused and preserve the existing scene and browser behavior unless the task requests otherwise.
- Follow the existing JavaScript style and naming in the file being edited. Preserve the existing browser setup; do not introduce a build system or change the Three.js source/version without a clear need.
- When changing the scene, reuse existing Three.js objects and patterns where practical, and ensure new objects are added to the scene and positioned intentionally.
- Do not introduce new commentary, and when commiting new changes into Github, ask me if I want to add comments to any change made to any file inside the directory.

## Validation

- There is no root `package.json`, test script, or build script. Do not claim automated tests or builds were run when none are configured.
- For changes affecting the page or scene, serve the repository root over HTTP and verify the page loads and renders in a browser. ES modules should be tested over HTTP rather than by opening `index.html` directly as a `file://` URL.
- If no suitable local server is available, state that browser validation was not performed rather than adding tooling or changing project setup without authorization.
