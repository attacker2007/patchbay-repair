# Patchbay

A local-first home repair notebook. Keep a record of small fixes, track spare parts, and schedule follow-up checks.

**Live site:** https://attacker2007.github.io/patchbay-repair/

## Features

- Create, edit, search, filter, complete, and delete repairs.
- Record dated progress notes and optional follow-up dates.
- Maintain a parts shelf with quantities, units, and storage notes.
- Export and import a JSON backup of the entire workspace.
- Responsive layout with keyboard-accessible dialogs and no external dependencies.

The first visit includes example repairs and parts. Use **Clear workspace** to start fresh. Changes are stored in the current browser's local storage. They do not sync between devices. Export a backup before clearing browser data or moving to another device. Follow-up dates are displayed in the app; Patchbay does not send notifications.

## Run locally

Serve this directory with any static web server. For example, with Python installed:

```powershell
python -m http.server 8000
```

Open http://localhost:8000/ in your browser. The app also works on GitHub Pages with no build step.

## Files

- `index.html` — application shell
- `style.css` — responsive visual styles
- `app.js` — workspace, forms, storage, and backup logic
- `mark.svg` — original app mark
- `test.js` — dependency-free smoke tests

Run the tests with Node.js 18 or later.

```powershell
node --test test.js
```

## Publish

In the repository settings, open **Pages**, choose **Deploy from a branch**, and select `main` and `/ (root)`. The resulting URL is shown in the Pages settings after deployment.

## License

MIT. See [LICENSE](LICENSE).
