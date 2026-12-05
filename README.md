# Vasudev AI Builder Kit

Standalone source export from the published Sites revision `dead15a8ee793419c0760ef1214530d4a795b9b6`.

## Run locally

Extract this ZIP and open `index.html` to view the site. To use a local HTTP server,
including for the browser clipboard API, open a terminal in the extracted folder and run:

    python -m http.server 8000

Then visit http://localhost:8000. On Windows, try `py -m http.server 8000` if
`python` is unavailable.

## Edit and deploy

- `index.html` contains the page structure.
- `style.css` contains both color themes and responsive layouts.
- `data.js` contains the projects, problem briefs, prompts, toolkit, roadmap, and links.
- `app.js` contains the browser interactions.
- `assets/` contains local project imagery.

Upload the folder to any static host, with `index.html` at the web root.
The site needs no package install, build step, API keys, or ChatGPT Sites account.
Google Fonts and outbound resource links use the internet. The layout provides
fallback fonts for offline viewing.
