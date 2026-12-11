# The Pond Wakes Up

A live, animated picture of Choate Pond, driven by real Blue CoLab sensor data.

Built by **Zoheb Khan** for the Pace Coding Club Friday the 13th Hackathon (November 13, 2026), where it won first place.

- Original repo: https://github.com/Zo3945/hackthon-fall-2026 (MIT License)
- Copied from commit `33b6adc`
- Kiosk screen: `src/components/screens/ChoatePond.tsx`

## What's here

| Kiosk file       | Original file           |
| ---------------- | ----------------------- |
| `PondApp.jsx`    | `src/App.jsx`           |
| `usePond.js`     | `src/usePond.js`        |
| `lib/*.js`       | `src/lib/*.js`          |
| `parts/*.jsx`    | `src/components/*.jsx`  |
| `pond.css`       | `src/styles.css`        |
| `data/pond.json` | `public/data/pond.json` |

## Changes made for the kiosk

Every change is marked with a `kiosk:` comment, so these are the lines to keep when copying in a newer version.

- **Runs in a box, not the whole window.** The scene sizes itself to the canvas, clicks and the info bubble are measured inside the box, and the CSS is scoped to `.pond-wakes-up` with `position: absolute` instead of `fixed`, so it can't affect the rest of the kiosk.
- **Sound stops when you leave.** `audio.js` has a `destroy()` that stops the timers and closes the audio, and `usePond.js` calls it when the screen closes or the kiosk goes to standby.
- **Data.** `pond.json` is bundled with the app. Browsers won't let the kiosk read the Blue CoLab API directly (the website used a Vercel shortcut for this), so `.github/workflows/pond_live_data.yml` copies the last 7 days to the `pond-data` branch every 15 minutes, and `lib/data.js` reads that copy (`POND_LIVE_DATA_URL` in `src/hooks/constants/constants.ts`).
- **No keyboard.** The space bar shortcut is left out.
- **Kiosk layout.** The control panel (`parts/Dock.jsx`) is a slimmer bar across the bottom: controls on one row, all 8 readings on the next, a **Moments** button for the Jump to list, and **Hide** to shrink it to a small button. The wind compass sits under the date (passed into `Header.jsx`) so it can't cover the text. The original phone layout isn't used on the kiosk.
- The files were run through Prettier to match the kiosk's code style.

The original team is still fixing bugs in their repo. To bring in their fixes, copy the newer files over these and put the `kiosk:` lines back.

## Bug fixes made in the kiosk (December 2026)

These are fixes to the original code, marked `kiosk fix:`. Worth passing on to the original team.

- **Sound stopped after a while** (`lib/audio.js`, `usePond.js`, `PondApp.jsx`): browsers pause Web Audio on their own (screen sleep, speakers changing, tab in the background) and nothing started it again. It now restarts itself, re-checks every 3 seconds, restarts on any tap, and skips notes while paused instead of piling them up.
- **"Brown hole" in the pond** (`lib/scene.js`): the turtles' log was a flat dark oval. It's now drawn as a floating log with bark, a cut end with tree rings, a branch, and ripples at the water line.
- **Piano ripples out of place** (`lib/scene.js`): the rings were centered on the shoreline and grew over the hills and sky. They now sit on the water, are cut off at the shore, and grow with the pond's size.
- **Rain, splashes and bubbles in the wrong place after Expand/Shrink** (`lib/scene.js`): they're stored in pixels and weren't moved when the pond changed size.
- **Rain left one edge of the pond dry** when the wind blew it sideways (`lib/scene.js`).
- **Sun an hour off** in early March and all of November: daylight saving time now uses the real dates (`lib/scene.js`).
- **Sun behind the title or the date** (`lib/scene.js`): it now rises and sets in the open sky between them.
- **Geese leaving for the winter flew up over the title** (`lib/scene.js`).
- **Live mode jumped back 7 days** when Play reached the latest reading. It now stops on "now" (`usePond.js`).
- **Info bubble stayed on screen** after its goose left or its cloud cleared (`usePond.js`).
- **"Sensor last reported at 3:00 PM"** didn't say which day (`parts/Header.jsx`).
- **Info bubbles opened under the control bar** on shorter ponds (`parts/InfoBubble.jsx`).
- **Compass covered the Hide button** in short windows; it's left out when the pond is under 640px tall (`pond.css`). The wind is still in the readings.
