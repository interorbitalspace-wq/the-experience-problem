# The Experience Problem

ENC 1101 digital forum on the question, "How can we get experience without an opportunity?"

The site is a static argument among three positions: employers who value experience, young workers who need a first chance, and the role of professional connections. It does not treat one position as the only correct answer.

## Architecture

HTML, CSS, and a short script. There is no framework, database, or build step. Open the files with any static server. GitHub Pages publishes the repository root.

Relative links are used so the same files work locally, at `https://interorbitalspace-wq.github.io/the-experience-problem/`, or on a custom domain if one is added later.

## File structure

```
index.html                      About
employer-perspective.html       Why Employers Value Experience
opportunity-perspective.html    Give New Workers a Chance
networking-perspective.html     Does Who You Know Matter?
works-cited.html                Annotated sources and image credits
404.html
assets/css/styles.css
assets/js/main.js
assets/images/                  Optimized WebP files used by the pages
assets/icons/favicon.svg
imagenes/                       Preserved originals supplied for the project
docs/                           Compliance, sources, credits, and test notes
.github/workflows/pages.yml     Validation and GitHub Pages deploy
```

## Run locally

```bash
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.

## Update the writing

Edit the paragraph text in the five HTML pages. Keep new facts tied to a source on `works-cited.html`. Do not add a statistic that is not in one of those five sources. After an edit, recount the body paragraphs. Navigation, captions, and the footer are not part of the academic word count.

The essays in this repository were drafted for student review. No earlier approved student essay was in the project folder, and no personal experience was invented.

## Publish

The site deploys from the `main` branch through GitHub Actions. Push to `main` on `interorbitalspace-wq/the-experience-problem`.

Repository: https://github.com/interorbitalspace-wq/the-experience-problem

Published site: https://interorbitalspace-wq.github.io/the-experience-problem/

The course handout names Weebly. This copy is published on GitHub Pages because that was the requested platform. The pages are ordinary HTML, so the writing can be moved into Weebly if the instructor requires that host.

## Images

Optimized copies live in `assets/images/`. Originals supplied with the project are in `imagenes/`. The Andertoons cartoon is not published. See `docs/image-credits.md`.
