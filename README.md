# Snap — Intro section with dropdown navigation

Static HTML/CSS/JavaScript project. No frontend build step is required.

## Deploy to Vercel (recommended)

1. Extract this ZIP.
2. Upload the **contents** of the extracted project folder to the root of your GitHub repository. The repository root must directly contain `index.html`, `styles.css`, `script.js`, `vercel.json`, `package.json`, and the `assets/` folder.
3. In Vercel, import that repository.
4. In **Project Settings → Build & Deployment** set:
   - Framework Preset: **Other**
   - Root Directory: `./` (repository root)
   - Build Command: leave empty / disabled
   - Output Directory: `.`
5. Redeploy. Do not set the Output Directory to `public`, `dist`, `build`, or the `assets` folder.

The included `vercel.json` also sets the framework to `other`, skips the build step, and points the Output Directory at the project root.

## Required repository structure

```text
.
├── index.html
├── styles.css
├── script.js
├── package.json
├── server.js
├── vercel.json
└── assets/
    └── images/
        ├── logo.svg
        ├── image-hero-desktop.png
        ├── image-hero-mobile.png
        ├── client-databiz.svg
        ├── client-audiophile.svg
        ├── client-meet.svg
        ├── client-maker.svg
        ├── icon-todo.svg
        ├── icon-calendar.svg
        ├── icon-reminders.svg
        └── icon-planning.svg
```

## Run locally

Requires Node.js 18 or newer.

```bash
npm start
```

Open http://localhost:8081.

## Implemented behavior

- Features and Company dropdowns open only on click; opening one closes the other.
- Dropdown triggers expose `aria-expanded` and are keyboard accessible.
- Mobile navigation slides in from the right with a dimmed overlay.
- The mobile menu closes using the close icon, overlay, or Escape.
- The `<picture>` element selects desktop artwork at 768px and above while retaining the required mobile `img` source.
- Required assessment selectors and exact source paths are present.

## Crio assessment

Add the provided `assessment/` folder and `run_assessment.sh` from your challenge workspace. Create `submit.txt` in this project root with only your deployed Vercel URL on its first line, then run the assessment script from the challenge environment.
