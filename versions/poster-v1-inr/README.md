# NKR Finances

The compiled site is in public/. Open public/index.html directly or serve that directory on any static host. The optional Go preview embeds it in a local server at http://127.0.0.1:8787.

## Development

Use Node 22 and npm. Run npm ci and npm run build to bundle src/ with esbuild. Rebuild after changes. Run go run . with Go 1.24+ and restart after rebuilding, or run python3 -m http.server 8787 --bind 127.0.0.1 --directory public.

Run npm test with the preview running and Google Chrome installed. NKR_URL overrides the preview address.

## Interaction

Drag the hero coins or focus them and press the left and right arrows. Scroll to assemble the stack. The service directory opens calculator presets and an insurance checklist. Calculator stack height illustrates the relative input amount within the slider range. A slight offset separates the approximate interest or gain share. The figures below the stack show the calculated values. Reduced motion disables automatic movement and the calculators also work without WebGL.

All rates and preset amounts are editable examples. No applications, account data or transactions are processed.
The two coin faces are bundled locally. See public/coin-credits.txt for sources and licensing.
