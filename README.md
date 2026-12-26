# Saeid Moradi — Portfolio

A responsive engineering and research portfolio for Saeid Moradi. The redesigned site is plain HTML, CSS and JavaScript with no build step, and remains compatible with GitHub Pages.

## Preview locally

From the repository root:

```bash
python -m http.server 8000
```

Open http://localhost:8000 in a browser.

## Main files

- `index.html` — portfolio content, section layout and metadata
- `css/portfolio.css` — responsive design and styling
- `js/portfolio.js` — mobile navigation, project filters and current year
- `images/` — existing project imagery
- `favicon.ico` — existing favicon

The older template files are retained so the redesign does not remove any previous assets. They are not loaded by the current page and the existing Gulp build is not required.

## Deploy to GitHub Pages

Review the local site and verify that the résumé link and newly added biographical details and benchmark notes are up to date. Commit the redesign on a branch and open a pull request to the repository's configured Pages publishing branch. Merging into a branch that GitHub Pages serves may update the live site automatically.

The original repository and license are preserved. No remote GitHub changes are required for local review.
