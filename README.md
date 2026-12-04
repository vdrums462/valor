# VALOR Racing Website

A static HTML5/CSS/JavaScript starter site designed for local development in PyCharm and deployment to GitHub Pages.

## Run in PyCharm
1. Extract `valor-racing-site.zip`.
2. Open the extracted `valor-racing-site` folder in PyCharm.
3. Start a local HTTP server from the project folder (for example, in PyCharm's terminal run `python -m http.server 8000`).
4. Open `http://localhost:8000` in your browser. Do not open `index.html` directly with a `file://` URL, because browsers block the JSON fetch used by the driver list.
4. Internet access is used for the Google Fonts and remote racing photography. The logo is stored locally in `images/`.

## Files
- `index.html` — page structure and navigation
- `css/style.css` — responsive styling
- `js/script.js` — site behavior; loads driver records from JSON
- `data/drivers.json` — editable driver and championship statistics
- `images/valor-logo.jpg` — supplied VALOR logo

## Publish with GitHub Pages
1. Create a GitHub repository (for example, `valor-racing-site`).
2. Add the contents of this folder to the repository root and commit/push.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. GitHub will provide the published site URL.

## Important content note
The driver names, points, event dates, and article text in this starter are demonstration content based on the visual direction of the supplied reference. Replace them with official VALOR league information before publishing. The sample site is static; no database or admin editing system is connected.
