# Sport

## Test the session silent

Sound comes out of Adrien's speakers, not yours, and has woken him at night.
The clock's tones (`src/infrastructure/sound.ts`) must never sound in a
browser you drive.

- The app stores no volume. Silence it by removing `AudioContext` before the
  first tap: `sound.ts` creates its context lazily and plays nothing when
  `AudioContext` is undefined. Playwright: `addInitScript` with
  `window.AudioContext = undefined`. Claude in Chrome or the app's built-in
  pane: run the same line right after navigating, before any click.
- The Playwright MCP launches Chromium with `--mute-audio`, as does
  `scripts/checks/muted-browser.ts`.
