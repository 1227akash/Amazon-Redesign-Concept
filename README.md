# Amazon India shopping redesign

Independent concept designed and developed by Akash. Amazon has no affiliation with this demo. Product images come from the supplied design references. The catalogue, stock, ratings, prices and delivery terms are illustrative.

[Open the prototype](https://1227akash.github.io/Amazon-Redesign-Concept/) · [View the case study](https://1227akash.github.io/Amazon-Redesign-Concept/pitch/) · [Watch the walkthrough](pitch/Amazon-Demo.mp4)

![Winter storefront](pitch/home1440.webp)

## Try the flow

Open index.html in a browser. Search for scarf, pick the silk square, select two, and check out with express delivery. Advance the demo tracking manually. From the homepage, open the pink HydroJug and rotate its illustrative model by dragging or using the arrow keys. Try Buy Now to check out a single product separately from the cart.

## Implementation

The site runs without a build step. Edit the catalogue and session logic in app.js and responsive styles in style.css. The mug viewer uses Three.js 0.187.0, bundled locally in viewer.js. To rebuild it with Node, run `npm install --no-save three@0.187.0 esbuild` then `npx esbuild model-source.js --bundle --minify --outfile=viewer.js`. Keep THREE-LICENSE.txt. The viewer renders on interaction and releases WebGL resources when the dialog closes.

## Privacy and deployment

Selections live in memory. Reloading resets the session. No accounts, real orders, payments, personal addresses, analytics or external APIs are used. The search field only filters local records. The main page uses a restrictive content security policy and a no-referrer policy. GitHub Pages serves static files from main at the repository root.

Chromium checks covered 320, 390, 768, 1024 and 1440 CSS pixels. These checks cover shopping interactions and horizontal overflow. They do not establish production security, accessibility compliance or capacity. Before commercial deployment, validate against real devices, review assets and branding, configure host-level response headers and traffic protection, and run authorized capacity tests against a staging environment.

## Version 2

The Winter Edit uses generated campaign art. Try “scarves under ₹1,000” for the local budget filter. Select two or three items with Compare, then open the comparison tray. The lowest price refers to the selected products only. Price history uses simulated points. Focus view isolates the selected item. The three viewer colours are illustrative finishes only. Shopping and theme state reset on reload.

[Original version](https://github.com/1227akash/Amazon-Redesign-Concept/tree/archive/v1-3bb4275)
