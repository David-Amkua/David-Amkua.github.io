# Amkua David M — engineering portfolio

This is the **final public version** of the static HTML/CSS/JavaScript portfolio, updated in December 2026. It distinguishes documented beginner experiments from future major engineering builds. It contains no public admin/login page, no borrowed example projects, and no placeholder CV instructions.

## Open locally

Unzip the package and open `index.html`. The site is a static website and does not require a build step. For reliable testing of JavaScript and static assets before publishing, a local HTTP server (for example `python3 -m http.server 8000`) is recommended. The project logs are accessible through **Projects → Learning Lab**.

## Where everything is

- `index.html`: homepage with original generated mechatronics concept-art hero, accurate profile and corrected GitHub link
- `projects.html`: separate **Learning Lab** (an eight-lesson C++ journal, one integrated build, and three earlier exercises) and empty **Engineering Projects** tab
- `project.html?id=arduino-led-timing`, `project.html?id=arduino-button-input`, `project.html?id=arduino-potentiometer-pwm`: individual case studies
- `cv.html`: public, readable CV with download control
- `assets/docs/Amkua-David-M-CV.pdf`: professional one-page CV; regenerate/update this PDF when personal history changes
- `assets/js/projects-data.js`: source of learning project data and descriptive text
- `assets/js/project.js`: shared detail page renderer (photos, muted videos, schematics, code and test tables)
- `assets/images/learning/`: 13 real photographs with pixel-level quality adjustments; no reconstructed wires or AI substitute photographs
- `assets/videos/learning/`: nine compressed silent clips from original uploads
- `assets/images/video-posters/`: preview frames extracted from those actual clips
- `assets/source/`: `.ino` examples reconstructing the Arduino code discussed during the user's tutorials
- `assets/diagrams/`: **reference** electrical schematics (these illustrate connections; not full breadboard hole-by-hole wiring or verified PCB design)
- `assets/test-logs/`: CSV files for new measured values — theory and previously observed behaviours are separated, no numerical results invented
- `assets/images/hero-mechatronics.webp`: **conceptual** digital illustration of industrial mechatronics, not a photograph of a project the student built
- `assets/images/social-preview.jpg`: share-card artwork

## Published claims and evidence

The Learning Lab features beginner builds (not original research). The user supplied the photographs and demonstrations. Code examples were reconstructed from Arduino programs discussed in the tutorials; they are explicitly **not claimed** as archived version-controlled original source. Predicted or illustrative numbers are marked as such. Add actual instrument readings only after measuring and recording them, with the correct units, instrument and date.

The real phone/laptop repair experience is described as **informal independent practice**; no employer, certification or repair count is invented. Skills are labelled by demonstrated learning level and the public site does not claim advanced Proteus, Git, or robotics proficiency.

## Update project material

1. Update an existing project's data in `assets/js/projects-data.js` and keep `kind: "learning"` for tutorials. Only add a major project to Engineering Projects after building or verifying it.
2. Add images under `assets/images/learning/` and videos under `assets/videos/learning/`. Use descriptive alt text and accurate captions. `media.videos[].poster` should point to the appropriate preview frame; do not add autoplay.
3. Update the `.ino` files under `assets/source/` when new sketches are actually tested. If you obtain original archived sketches, replace the reconstructed files and update the disclosure.
4. Fill the CSV templates under `assets/test-logs/` with actual readings and keep source dates. To publish numeric results, update the `technical.results` table in project data accurately.
5. Avoid uploading private files, phone numbers, home addresses, identification documents, or client repair data.

## Public publishing and security

There is **no admin.html** in this publishable package. The old browser-PIN editor was removed because a PIN checked in browser JavaScript is not secure authentication. Edit files locally and publish a new build. Do not upload an old admin copy.

Upload the *contents* of this folder to a GitHub Pages repository. The GitHub contact link is <https://github.com/David-Amkua>. After you know your final public website URL, add a canonical address and **absolute** `og:image` URL in the HTML heads for reliable social previews; relative preview paths in this offline package are a staging default. Make sure your PDF and photos are appropriate for public distribution before publishing.

## Verification

The package has been checked for local relative file references, JavaScript syntax, PDF page count and video settings. The image/video assets are included for offline use. Automated headless browser **navigation** is blocked in the current environment, so a browser check on your laptop remains necessary. Test desktop and mobile widths, navigation tabs, all project links, PDF download and that each video only plays after clicking Play.

## December 2026 Learning Lab update

The Learning Lab now leads with two **featured** entries:

1. **Learning Arduino C++** — eight guided lessons grouped into one progression (not eight unrelated major projects); this page distinguishes practiced concepts from independent mastery.
2. **Integrated input/output build** — a photographed and filmed KEYESTUDIO board and breadboard assembly using button, potentiometer and LED. The two original photographs are in `assets/images/learning/integrated-build-*.webp`; the user-supplied ~32-second video was compressed to a smaller silent MP4 at `assets/videos/learning/arduino-button-potentiometer-demo.mp4`, with a still frame poster. It is click-to-play, muted and non-autoplay.

The previous LED timing, push-button and PWM exercises remain unchanged in the expandable **Earlier hands-on experiments** archive. No earlier media was deleted.

**Evidence boundary:** The integrated example sketch at `assets/source/integrated_warning/integrated_warning_reference.ino` illustrates the teaching logic but is **not** an archived copy of the exact flashed sketch in the recorded video. The physical media confirms the hardware arrangement; it does not independently establish button response latency, exact ADC readings, measured LED currents, or that the filmed program was byte-for-byte identical to the reference sketch. The included CSV is blank for actual readings until measured. Verify D8/D2/A0 wiring before uploading.
