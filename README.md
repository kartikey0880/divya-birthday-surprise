# Divya's Birthday Surprise — Luxury Edition

A responsive, interactive birthday experience with the four supplied photos, animated floral details, a candle-blowing cake interaction, three surprise gifts, a photo lightbox, an original soft synthesized melody toggle, and a persistent birthday wish wall.

## Run locally (Windows / VS Code)

1. Extract the ZIP.
2. Open the **divya-birthday-luxe** folder in VS Code. Make sure `package.json` is visible in the Explorer at the top level.
3. Open Terminal (`Ctrl + backtick`).
4. Run:

```powershell
npm install
npm start
```

5. Visit http://localhost:3000

Stop the server with `Ctrl + C`.

## What's included

- `server.js` — Express server and `/api/health`, `/api/wishes` GET/POST endpoints.
- `public/index.html` — page structure.
- `public/styles.css` — complete responsive luxury editorial design.
- `public/app.js` — interactions, gallery, gifts, candle effect, original generated melody, wish wall.
- `public/images/` — all four supplied photographs.
- `data/wishes.json` — local wish storage.

## Important deployment note

For the wish wall to persist on a hosting provider, the host must support persistent storage or a mounted disk. Some free hosting filesystems reset on redeploy/restart. The rest of the site works as a static frontend too. The Google Fonts import requires internet access; system serif/sans-serif fallbacks are included.

## Deploy on Render

Create a new **Web Service** from the project Git repository:
- Build command: `npm install`
- Start command: `npm start`
- Runtime: Node
- Add a persistent disk mounted at `/opt/render/project/src/data` if you want wishes to survive restarts (check current Render plan/availability).
