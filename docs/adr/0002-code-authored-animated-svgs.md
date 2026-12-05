---
status: accepted
---

# Code-authored animated SVGs for Chapter visuals

The signature animated scenes—the SoFa Factory Scene (Thomas on a sofa surrounded by building robots) and the Game Credits visual motifs—are authored directly as React/SVG components animated in code rather than external Lottie/Rive files, raster illustrations, or WebGL/Three.js scenes. Because this repository tests an end-to-end automated software factory, keeping all visual assets as plain text in Git ensures coding agents can create, diff, test, and iterate on animations without external design tools, while staying lightweight and responsive across viewports.

## Considered Options

- **External motion assets (Lottie / Rive / AI-generated PNG layers)**: Rejected because binary/opaque design artifacts break pure code-driven iteration inside SoFa and risk inconsistent styling.
- **3D WebGL (Three.js / React Three Fiber)**: Rejected as unnecessary runtime and testing complexity for a single-page personal showcase.
