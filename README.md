# NKR Finances

The compiled site is in public/. Serve that directory on any static host. The optional Go preview embeds it in a local server at http://127.0.0.1:8792. Do not open public/index.html as a file: browsers block the logo mask outside HTTP.

## Development

Use Node 22 and npm. Run npm ci and npm run build to bundle src/ with esbuild. Rebuild after changes. Run go run . with Go 1.24+ and restart after rebuilding, or run python3 -m http.server 8792 --bind 127.0.0.1 --directory public.

Run npm test with the preview running and Google Chrome installed. NKR_URL overrides the preview address.

## The 3D scene

Scrolling rolls the rupee coin along a road between ten models. The camera angles are in src/world.js and the models are in src/models.js. Materials, water and the reflective floor are in src/surface.js. Ambient occlusion, fog, bloom, ACES tone mapping and the colour grade are in src/post.js. Slow devices lose sharpness first, then fog and occlusion. Phones start on a lighter version: no floor reflections, fog or occlusion, a smaller shadow map and fewer pixels. The palette is the list of colours at the top of src/style.css, which the models read too.

The pictures in src/stills/ are renders of the models. They appear in Money stories and replace the 3D scene where WebGL is missing. Render them again if you change a model or a colour.

Reduced motion disables automatic movement. The calculators also work without WebGL.

## Tools and limits

All rates and preset amounts are editable examples. No applications, account data or transactions are processed. The calculator's 40 coins show how the total splits between the amount put in and the interest or gain.

Compare loans keeps A fixed and initially shows B with two more years (two fewer for 29 or 30 years). Edit the controls to change B. Payment schedules use unrounded monthly balances, and each displayed value is rounded independently. The CSV includes both summaries and B's schedule while comparing.

The enquiry form validates locally and exports a text file. There is no network submission, lead storage or backend. Money stories are hypothetical, not testimonials. Public contact details, regulatory numbers, partner logos and testimonials have not been supplied.
