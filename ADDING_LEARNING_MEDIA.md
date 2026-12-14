# Updating Learning Lab media

The site presently uses **13 real circuit photographs** and **9 compressed, muted original demo videos**. They are assigned to the LED timing, push-button and potentiometer/PWM projects; each video has a preview frame and an honest descriptive title.

1. Place new real photos under `assets/images/learning/` and add their paths, captions and alt text to `media.photos` in `assets/js/projects-data.js`.
2. Place new MP4s under `assets/videos/learning/`, and add entries with `src`, `label` and optional `poster` to `media.videos`. Use H.264 MP4 for wide compatibility; remove audio if not relevant.
3. Do not add `autoplay`. The player is built with `controls`, `muted`, `playsinline`, and `preload="none"` in `assets/js/project.js`.
4. Keep enhanced source photographs truthful. Image generation may invent or move wires and must not be presented as verified circuit evidence.
5. Keep original full-size images and video files separately if you need archival quality. The portfolio files are web-optimised.
6. Add actual measurements to `assets/test-logs/` then to the relevant learning log only when recorded. The included schematics are reference electrical diagrams, not exact proof of breadboard pin placement.
