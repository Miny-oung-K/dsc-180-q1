# DSC 180 — Quarter 1

Course projects and reproducible technical workflows.

| Project | Branch | Contents |
|---|---|---|
| Harmonic Lab | [app/harmonic-lab](https://github.com/Miny-oung-K/dsc-180-q1/tree/app/harmonic-lab) | This is an interactive website for creating, visualizing, recording, and filtering sounds to explore how frequencies and harmonics shape waveforms and vowel sounds. |
| Air Violin | [app/air-violin](https://github.com/Miny-oung-K/dsc-180-q1/tree/app/air-violin) | This website implements a camera-controlled electric violin with a harmonic mixer |
| Sound Interpolation Explorer | [app/between-mouth-sounds](https://github.com/Miny-oung-K/dsc-180-q1/tree/app/between-mouth-sounds) | Record mouth sounds along a 2D drawing or hand-gesture map and explore smoothly synthesized intermediate sounds, including tonal and noisy components. |


## Contribution Statement
All three websites were created through prompting on ChatGPT's GPT-6.1 Sol Light. My contribution included defining the website's purpose, writing prompts, testing the website, and providing feedback to refine its behavior. ChatGPT generated the website's code, including the interface, audio-processing algorithms, automated tests, and technical documentation. All files within the three project branches were generated through AI prompting, including the website source code, supporting files, and instructions for running and reproducing each website written below.

# Harmonic Lab

Harmonic Lab is a browser application for investigating sound through sine-wave synthesis, harmonics, microphone recordings, and frequency filtering. Users can adjust frequencies and amplitudes, visualize waveforms and spectra, reconstruct a recorded vowel using harmonics, and draw a filter to change the synthesized sound.

## 1. Access the project

The application is on the `app/harmonic-lab` branch.

```bash
git clone --branch app/harmonic-lab https://github.com/Miny-oung-K/dsc-180-q1.git
cd dsc-180-q1/apps/harmonic-lab
```

Run the remaining application commands from this directory.

## 2. Data access and storage

No external dataset is required to run the application or its automated tests.

Users record their own voice through the application's microphone controls.

Audio processing takes place locally in the browser. Recordings are temporary until downloaded and may be lost when the page closes or a new recording is made. Downloaded files are saved to the location selected by the browser.

Personal voice recordings are not included in this public repository. To keep local copies within the project, use `data/private/`, which is excluded from Git.

## 3. Software dependencies

### Browser application

- Node.js version 20 or newer, including npm.
- A current browser supporting Web Audio, AudioWorklet, Web Workers, and microphone access.
- A microphone for recording experiments.

The application uses built-in browser and Node.js functionality. No third-party JavaScript packages, `npm install`, or build step are required.

Microphone access requires browser/operating-system permission and a secure context, such as HTTPS or localhost.

### Optional offline research scripts

The Python scripts are separate from the website and are not required to run it.

They require Python 3.10 or newer and the packages listed in `research/requirements.txt`:

- NumPy 1.26.4
- SciPy 1.15.2
- Matplotlib 3.8.4

## 4. Run the application

From `apps/harmonic-lab`, start the local server:

```bash
npm run dev
```

Open the following address in a browser:

http://127.0.0.1:8000

Keep the terminal running while using the application. Press `Ctrl+C` to stop the server.

If port 8000 is unavailable, use another port. For example, on macOS or Linux:

```bash
PORT=8001 npm run dev
```

Then open http://127.0.0.1:8001.

Further technical details are available in `docs/workflow.md`, `docs/development.md`, and `docs/references.md` at the repository root on this branch.

# Air Violin

Air Violin is a browser-based musical instrument with camera gesture controls, clickable violin strings, and an adjustable harmonic mixer. It generates sound through additive synthesis: combining a fundamental frequency with seven upper harmonics.

### 1. Access the source code

Clone the public repository and switch to the Air Violin branch:

```sh
git clone https://github.com/Miny-oung-K/dsc-180-q1.git
cd dsc-180-q1
git switch app/air-violin
cd apps/air-violin
```

### 2. Data access and storage

No external dataset is required. The instrument generates audio in the browser.

Live webcam frames are processed on the user's device and are not recorded, uploaded, or saved. Musical note history is stored temporarily in browser memory and is cleared when the page reloads.

The application automatically downloads the following resources when needed:

- MediaPipe Tasks Vision JavaScript library and WebAssembly runtime, version `0.10.21`, from jsDelivr.
- MediaPipe Hand Landmarker and Face Landmarker models from Google's model hosting service.
- DM Sans and Manrope fonts from Google Fonts.

An internet connection is required to load these resources. No manual data download, data directory, API key, or account is required.

### 3. Software dependencies

Install:

- **Python 3**, used to serve the application locally.
- **Node.js with npm**, used to run the automated checks.
- **Git**, used to obtain the source code.
- A modern browser that supports Web Audio, WebAssembly, Web Workers, and webcam access, such as a recent version of Chrome or Edge.

A webcam is required.

Check that the required command-line tools are available:

```sh
python3 --version
node --version
npm --version
git --version
```

### 4. Run the application

From `apps/air-violin`, run:

```sh
npm start
```

This serves the files in `dist/` at:

http://127.0.0.1:8765

Alternatively, start the same server directly:

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

On Windows:

```sh
py -3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Open the address in your browser. Use the local server rather than opening `index.html` directly, because JavaScript modules and camera access require an appropriate browser origin.

Press `Ctrl+C` in the terminal to stop the server.

### 5. Run the automated checks

From `apps/air-violin`, run:

```sh
npm run check
```

The command should exit successfully and print `PASS` messages.

# Sound Interpolation Explorer

Between is a browser-based instrument that learns recorded mouth sounds and synthesizes intermediate sounds across a two-dimensional map. The **drawing canvas** uses pointer movement; **hand control** uses finger openness and wrist tilt rather than absolute camera x/y position. Both tabs share the same updated sound model.

[Hosted website](https://sound-between-studio.mik061.chatgpt.site/) · [Hand control](https://sound-between-studio.mik061.chatgpt.site/hand.html) · [Detailed project README](https://github.com/Miny-oung-K/dsc-180-q1/blob/app/between-mouth-sounds/README.md)

Hosted access depends on the site's sharing settings. The local version can be run independently.

## 1. Access the code

Clone the current application branch:

```sh
git clone --branch app/between-mouth-sounds --single-branch https://github.com/Miny-oung-K/dsc-180-q1.git
cd dsc-180-q1
```

Run the remaining commands from this branch's repository root. If you already cloned the repository, switch to `app/between-mouth-sounds` first. The `main` branch is a project index; the application files are on the app branch.

The earlier two-sound slider checkpoint is preserved at commit `81edf5f54e5d4d1db73d6be33f40a5790652eed7`. That historical version predates the 2D map, camera controls, and improved tone/noise model. Use the latest app branch for the features described below.

## 2. Data access and storage

No external audio dataset, API key, or account is required. Record your own mouth sounds, upload audio in the drawing tab, or use the built-in synthetic demos. Sustained vowels, humming, singing, and fricatives such as “sss” and “shhh” are useful inputs.

Recordings, learned features, map geometry, and calibration are stored locally in browser IndexedDB. Audio is not uploaded. Camera frames are processed on-device and are not recorded or uploaded. Personal recordings are not included in the public repository. When storage is unavailable, persistence is not guaranteed; keep the tab open.

Each tab has its own sound collection. **Use my saved drawing sounds** copies drawings into an empty hand collection without changing the original. **Start over** clears the drawing landscape; **Clear hand sounds** clears hand recordings while preserving calibration. Storage is specific to the browser and origin: hosted and local versions do not automatically share recordings.

## 3. Software dependencies

- Git to obtain the code.
- Python 3 to serve the static website; instructions were validated with Python 3.12.3.
- A current browser supporting Web Audio, AudioWorklet, MediaRecorder, IndexedDB, Web Workers, WebAssembly, and microphone/camera permissions.
- A microphone for your own recordings and a camera for hand control. Demos provide synthetic audio without microphone recording.
- Node.js and npm only for automated checks; tests were validated with Node.js 25.1.0.

No `npm install`, application build, conda environment, or backend database is required. The MediaPipe JavaScript runtime, WebAssembly files, and hand-landmark model are bundled under `dist/vendor/mediapipe/` and `dist/models/`, with dependency notices retained. Google Fonts supplies typography; fallback fonts are available.

## 4. Run the website

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

On Windows, if `python3` is unavailable:

```sh
py -3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open:

- Drawing canvas: <http://127.0.0.1:8000/>
- Hand control: <http://127.0.0.1:8000/hand.html>

Use localhost or HTTPS, not a directly opened HTML file: microphone/camera access and AudioWorklet require a supported secure context. Grant permissions when requested. Keep the server running and press `Ctrl+C` to stop it.

## 5. Record, learn, and explore

**Drawing canvas:** Enable the microphone, then hold the pointer down and draw while vocalizing. Recording starts with the stroke and stops on release. Change your voice while drawing to associate different sounds with different parts of the line. A nearly stationary stroke becomes one sustained sound. Add up to 12 recordings, press **Learn sounds**, and explore with the pointer or focus the canvas and use arrow keys. Drawing recordings are limited to 60 seconds. Existing strokes support uploads and replacement recordings.

**Hand control:** Enable the camera and show one well-lit hand, palm facing the camera. Optionally calibrate a loose fist, open palm, and left/right tilt. Press **Record at this gesture**, vocalize while holding or changing the gesture, then press again to stop. Add up to 12 examples, press **Learn sounds**, and select **Explore with my hand**. Hand recordings are limited to 30 seconds. Gesture movement is smoothed; tracking loss fades playback and prolonged loss stops active recording. Large sound dots are removed, while paths, labels, dotted influence lines, and the live position marker remain. Very small gesture paths still collapse to one position.

For a repeatable demonstration without personal recordings, select **Try a pitch-wave landscape** in an empty drawing landscape, learn it, and follow the paths. In an empty hand collection, **Load demo sounds**, learn them, enable the camera, and explore using openness and tilt. These demos exercise the same synthesis model as personal recordings.

## 6. Updated interpolation model

The learning step extracts active sound sections and leaves out silence. Lines use 160 ms analysis windows, normally spaced at least 65 ms apart, preserving recording timestamps and bridging silent gaps between active models.

Each section stores pitch, up to 80 harmonic amplitudes, a continuous tonal-energy estimate, and a noise envelope across 64 logarithmically spaced frequency bands. Unlike the earlier voiced-or-unvoiced choice, this retains both buzz and friction in mixed sounds such as “zz.” It is acoustic feature extraction, not speech recognition or neural-model training.

Inverse-distance-squared weights determine nearby recordings' influence. Timestamp interpolation, Gaussian weighting between nearby curve sections, and softened weights around overlaps reduce spatial jumps. Pitch and harmonic amplitudes interpolate logarithmically; noise envelopes use noise-weighted averages.

AudioWorklet generates harmonics plus shaped random-phase noise using 1,024-sample frames with 50% overlap. Parameter smoothing uses time constants of 35–70 ms, and camera gestures receive an additional 90 ms smoothing stage. The app generates a new waveform from interpolated features rather than simply crossfading original clips.

These are synthesized approximations, not exact recording replays or a physical mouth simulation. Sustained sounds generally work better than sentences, clicks, or abrupt attacks. Results depend on recordings, map layout, lighting, tracking, and device performance.

## 7. Reproduce the automated results

From the app branch's repository root:

```sh
npm test
```

The command runs all nine regression suites, including the new tone/noise-learning checks, and should exit successfully with `PASS` results. Tests cover voiced/noisy sounds, silence rejection, timestamp alignment, spatial interpolation, smooth transitions around curves and overlaps, gesture measurements, mocked recording/tracking lifecycles, and stochastic noise synthesis. Synthetic inputs are generated in memory; no audio dataset or generated result file is required.

The synthetic and mocked tests do not replace actual microphone/camera testing or establish perceptual quality for every voice. Detailed file descriptions, limitations, and human/AI contributions are in the [app branch README](https://github.com/Miny-oung-K/dsc-180-q1/blob/app/between-mouth-sounds/README.md).
