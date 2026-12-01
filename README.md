# Between — Mouth Sound Morphing

Between is a browser-based instrument that learns the qualities of recorded mouth sounds and synthesizes intermediate sounds as you explore a two-dimensional map. It offers a **drawing canvas** controlled by the pointer and a **hand-control tab** driven by camera-based hand gestures. Both tabs use the same sound-analysis and synthesis model.

[Hosted website](https://sound-between-studio.mik061.chatgpt.site/) · [Hand control](https://sound-between-studio.mik061.chatgpt.site/hand.html)

Hosted access depends on the site's sharing settings. The local version below runs independently of hosted access.

## Get the code and run locally

### Dependencies

- Git to clone this repository.
- Python 3 to serve the static files locally.
- A current browser supporting microphone/camera permissions, Web Audio, AudioWorklet, MediaRecorder, IndexedDB, Web Workers, and WebAssembly.
- A microphone for your own recordings; a camera for hand control. Built-in demos let you try the sound model without recording.
- Node.js and npm only for automated tests. The test suite was validated with Node.js 25.1.0; the local server instructions use Python 3.12.3.

There is no application build step, npm installation, API key, or backend database to configure. The MediaPipe JavaScript runtime, WebAssembly files, and hand-landmark model are included under `dist/vendor/mediapipe/` and `dist/models/`. Their bundled notices are retained. Google Fonts is an external typography dependency; the interface has fallback fonts.

```sh
git clone --branch app/between-mouth-sounds --single-branch https://github.com/Miny-oung-K/dsc-180-q1.git
cd dsc-180-q1
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open these addresses in your browser:

- Drawing canvas: <http://127.0.0.1:8000/>
- Hand control: <http://127.0.0.1:8000/hand.html>

Keep the server running while using the app; press Ctrl+C in the terminal to stop it. Use localhost or HTTPS, because microphone/camera access and AudioWorklet require a secure context. Opening the HTML files directly does not provide the required environment.

## Data access and storage

No external audio dataset is required. Record your own mouth sounds, upload an audio file through the drawing tab, or load the built-in synthetic demos. Sustained vowels, humming, singing, and fricatives such as “sss” and “shhh” are useful examples.

Recordings, learned features, map geometry, and hand calibration are stored locally in the browser's IndexedDB. Camera frames are processed on-device and are not recorded or uploaded. The app does not upload your audio. If browser storage is unavailable, keep the tab open; persistence is not guaranteed.

The two tabs have separate sound collections. **Use my saved drawing sounds** copies the drawing collection into an empty hand collection without changing the original. **Start over** clears the drawing landscape; **Clear hand sounds** clears the hand collection while preserving calibration. Clearing browser site data also removes saved recordings.

Storage belongs to the browser origin: the hosted site, localhost, different ports, and different browsers do not automatically share recordings. Personal recordings are not included in this repository.

## Drawing canvas workflow

1. Open the drawing tab and press **Enable mic**. Grant microphone access before drawing.
2. Hold the pointer down and draw while making a mouth sound. Recording starts with the stroke and stops when you release. Change your voice as you move to associate different parts of the path with different sound qualities.
3. Add more strokes, up to 12 recordings. A nearly stationary stroke becomes one sustained sound; there is no separate point tool. Drawing recordings are limited to 60 seconds.
4. Press **Learn sounds**, then explore the canvas with the pointer. You can also focus the canvas and use arrow keys. Along a line, synthesis follows the corresponding recording time; between lines, nearby sound features contribute together.
5. Pause or resume with the playback button. Use **Edit landscape** to modify recordings or **Start over** to clear the landscape.

Existing strokes support replacement recordings and audio uploads. These map recording progress by distance along the path, whereas recording while drawing preserves the actual movement timestamps. The line's shape does not itself set pitch: sing high and low while drawing to create that pattern.

## Hand-control workflow

1. Open **Hand control**, press **Enable camera**, and show one well-lit hand with the palm facing the camera and fingers pointing up.
2. The two control dimensions are **hand openness**, estimated from four finger-joint angles, and **wrist tilt**, estimated from the wrist-to-middle-finger-base direction. Absolute camera x/y position is not a control dimension.
3. Optionally open **Adjust to your range** and save your loose fist, open palm, left tilt, and right tilt.
4. Press **Record at this gesture**, make a mouth sound, then press the button again to stop. Hold a pose for a sustained example or change your gesture and voice together to record a time-varying path. Hand recordings are limited to 30 seconds, with up to 12 examples.
5. Press **Learn sounds**, then **Explore with my hand**. Opening/curling the fingers and tilting the wrist moves through the learned sound map.

Large colored sound dots have been removed from this map; recorded paths and labels remain. Very small gesture paths still collapse to a single location, so a visible squiggle needs sufficient movement. Colored dotted influence lines and the live hand-position marker remain. Tracking loss fades playback, and prolonged tracking loss stops an active microphone recording.

## How the sound model works

**Active sections and timelines.** The app excludes silence from the synthesis features. Lines are analyzed in 160 ms windows, normally spaced at least 65 ms apart, while retaining the original recording timestamps. Silent sections are bridged between neighboring active models.

**Tone and noise together.** Each analyzed section stores pitch, up to 80 harmonic amplitudes, an estimated tonal-energy fraction, and a noise spectral envelope across 64 logarithmically spaced bands. Pitch analysis uses autocorrelation; FFT analysis estimates harmonic energy and a noise residual beneath harmonic peaks. This continuous tone/noise estimate replaces the earlier binary voiced-or-unvoiced choice, helping mixed sounds such as “zz” retain both components. It is a heuristic acoustic estimate, not phoneme recognition or a trained neural audio model.

**Spatial interpolation.** Inverse-distance-squared weights determine each recording's influence. Along a line, neighboring timestamped sound frames interpolate. Gaussian weighting combines nearby curve sections, and softened weights near overlapping recordings reduce abrupt changes at intersections. Pitch and harmonic amplitudes interpolate logarithmically; noise envelopes use noise-weighted averages. The output's tonal fraction is the weighted average of the examples' tonal fractions.

**Continuous synthesis and smoothing.** AudioWorklet generates a harmonic signal plus random-phase noise shaped by the interpolated envelope. Noise uses 1,024-sample frames with 50% overlap and square-root Hann windows. Pitch, harmonic amplitudes, tone/noise balance, and noise shape glide toward their targets with time constants of 55, 35, 50, and 70 ms respectively. The camera tab also applies 90 ms gesture smoothing and a movement speed limit. Equal-power component gains, energy normalization, a fade-in, and soft saturation control the final output.

The app synthesizes new waveforms from interpolated features rather than simply crossfading the original audio clips. “Learn” means feature extraction and association with positions; it does not train a general-purpose model.

## Reproduce the examples and checks

For a repeatable demo without personal audio:

1. Open the drawing tab with an empty landscape and select **Try a pitch-wave landscape**.
2. Press **Learn sounds** and explore along the path to hear its changing pitch, then between paths to hear interpolation.
3. In an empty hand collection, select **Load demo sounds**, learn them, enable the camera, and explore using openness and tilt.

To compare your own sound types, record AH and MM at similar pitches, S and SH, then a vowel and a fricative. Relearn after editing. These are listening experiments; their exact results depend on the input recordings, map layout, and tracking.

Run the deterministic synthetic regression checks from the repository root:

```sh
npm test
```

All nine suites should finish successfully and print `PASS` results. They cover voiced and noisy sounds, silence rejection, temporal alignment, spatial weights, transitions around curves and overlaps, gesture features, mocked recording/tracking lifecycles, and mixed tone/noise learning. The new noise-learning check verifies that increasing synthetic friction lowers the tonal estimate and that synthesized noise remains stochastic without transition dropouts.

These tests do not establish perceptual quality for every voice, and mocked browser tests do not replace testing actual microphone, camera, permissions, or device performance. There is no required generated dataset or result file to download.

## Limitations

Outputs are synthesized approximations rather than exact recording replays or a physical mouth simulation. Sustained sounds generally work better than sentences, abrupt clicks, or percussive attacks. Crossings can associate multiple recording times with one position. Finger occlusion, poor lighting, camera jitter, browser support, and CPU load can affect hand control. Clear, comfortably sustained recordings and well-separated gesture examples make comparisons easier.

## Main files

| File | Purpose |
|---|---|
| `dist/index.html`, `dist/app.js`, `dist/style.css` | Drawing interface, recording/upload, storage, and exploration |
| `dist/hand.html`, `dist/hand.js`, `dist/hand.css` | Hand-control interface, recording, calibration, and storage |
| `dist/hand-features.mjs`, `dist/hand-tracker.worker.js` | Gesture measurements, smoothing, and MediaPipe tracking |
| `dist/voice-dsp.mjs`, `dist/mouth-dsp.mjs` | Pitch, harmonics, active-section, and tone/noise analysis |
| `dist/trajectory-dsp.mjs`, `dist/plane-model.mjs` | Timestamped line models and spatial interpolation |
| `dist/plane-worklet.js`, `dist/noise-synth.mjs` | Shared real-time harmonic and shaped-noise synthesis |
| `dist/vendor/mediapipe/`, `dist/models/` | Bundled hand-tracking dependencies |
| `tests/`, `package.json` | Nine regression suites and the `npm test` command |

Earlier slider-related synthesis modules remain in the source tree; the current drawing and hand tabs use the shared plane synthesis engine.

## Human and AI contributions

Minyoung Kim conceived and directed the project, prompted ChatGPT throughout development, tested the website with mouth sounds and gestures, and identified problems and requested improvements. ChatGPT/Codex generated the website implementation, sound-processing code, automated tests, and documentation in response to those instructions. The project was developed through iterative human feedback and AI-generated revisions; the implementation was AI-generated rather than independently written by the human contributor.

## Scientific background

- [Julius O. Smith: Spectral Modeling Synthesis](https://dsprelated.com/freebooks/sasp/Spectral_Modeling_Synthesis.html) — background on combining tonal and stochastic sound models.
- [NIDCD: Taking Care of Your Voice](https://www.nidcd.nih.gov/health/taking-care-your-voice) — background on voice production and resonance.

This branch contains the implementation and documentation, not personal recordings, chat transcripts, credentials, or managed hosting configuration.
