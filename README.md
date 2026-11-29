# Snap — Intro section with dropdown navigation

A responsive, single-page recreation of the supplied Crio intro-section reference, built with semantic HTML, CSS, and vanilla JavaScript.

## Run locally

Requirements: Node.js 18 or newer.

```bash
npm start
```

Open [http://localhost:8081](http://localhost:8081).

## Implemented behavior

- Desktop Features and Company dropdowns open only on click; opening one closes the other.
- Dropdown triggers expose `aria-expanded` and are keyboard accessible.
- Mobile navigation slides in from the right with a dimmed overlay.
- The mobile menu closes using the close icon, the overlay, or Escape.
- The `<picture>` element selects the desktop artwork at 768px and above, while retaining the required mobile `img` source.
- Required assessment selectors and exact image source paths are present.

## Assessment submission

The provided specification describes an external `assessment/` folder and a deployed URL, but neither the starter repository nor the assessment folder/deployment URL was included with the supplied files. After deploying this project, create `submit.txt` in the project root with **only** the deployed URL on its first line, then add the original `assessment/` folder and run the provided `run_assessment.sh` from the challenge environment.

The hero artwork files in this package are tightly cropped from the reference screenshots supplied with the task. The client marks and small interface icons are local SVG assets so the project runs without additional asset downloads.
