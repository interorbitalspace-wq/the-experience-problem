# QA report

Measured on 1 December 2026, before the GitHub Pages URL existed. Local server: `http://127.0.0.1:8877/`.

## Word counts

Body paragraphs only. Captions, pull quotes, navigation, cards, and the footer are not included.

| Page | Words | Target | References in the article |
|---|---|---|---|
| About | 338 | about 300 | 2: BLS, Federal Reserve Bank of New York |
| Why Employers Value Experience | 542 | about 500 | 2: Fuller and Raman, Gray / NACE |
| Give New Workers a Chance | 528 | about 500 | 4: New York Fed, BLS, Gray / NACE, Fuller and Raman |
| Does Who You Know Matter? | 525 | about 500 | 2: Lester, Fuller and Raman |
| Annotations | 98, 120, 114, 119, 114 | about 100 each | Five annotated entries |

Counted academic total, including annotations: about 2,498 words. The assignment's approximate total is 2,300.

## Lighthouse

Lighthouse 12, headless Chrome, local About page, one run after web fonts were removed.

| Category | Score | Status |
|---|---|---|
| Performance | 100 | PASS |
| Accessibility | 100 | PASS |
| Best Practices | 100 | PASS |
| SEO | 100 | PASS |

An earlier run, with Google Fonts still linked, scored Performance 64 because the font CSS blocked rendering for about 1 second and total blocking time was 1,530 ms. Those font requests were removed. The published pages use Palatino and Avenir Next, with Georgia and Segoe UI as fallbacks.

These scores are for the local page. Lighthouse was not run a second time against the public URL.

## Public site

Checked after the GitHub Actions deploy of `4518020` on 1 December 2026.

| URL | HTTP |
|---|---|
| https://interorbitalspace-wq.github.io/the-experience-problem/ | 200 |
| employer, opportunity, networking, and works-cited pages | 200 |
| `assets/images/new-worker.webp` and `assets/css/styles.css` | 200 |
| `assets/images/welcome-aboard.jpg` | 404, as intended |

GitHub reported `https_enforced: true`, and the live response included `strict-transport-security`. No custom domain is attached.

## Responsive

An iframe check loaded all six HTML files at 320, 375, 390, 430, 768, 1024, 1440, and 1920 pixels.

| Check | Result |
|---|---|
| Horizontal overflow after the citation-link fix | PASS. None of the six pages overflowed. |
| Works Cited before the fix | FAIL at 320–430 px. A long URL forced the page to about 592 px wide. Fixed with `overflow-wrap: anywhere` on links. Recheck at 320 px: scroll width 320. |
| Mobile menu at 390 px | PASS. The button opens, `aria-expanded` becomes true, the label changes to Close, and each link is about 52 px tall. |
| Desktop nav at 1440 px | PASS. The menu button is hidden and the five links fit inside the viewport. |
| JavaScript errors on About | PASS. None recorded. |

Screenshots of the five academic pages, desktop 1440×1100 and mobile 390×844, are in `docs/qa-screenshots/`.

## Links

Internal page links and image files were checked against the local server. The five academic pages, the stylesheet, the script, and the WebP images returned 200.

External sources:

| URL | Result |
|---|---|
| NACE article | 200 |
| New York Fed college labor market | 200 |
| Philadelphia Fed PDF | 200 |
| BLS youth release | Content was read in full during research. A later `curl -I` from this machine received 403, which this host often returns to non-browser clients. Not treated as a dead link. |
| Harvard Business School faculty page | Same pattern: the page text was retrieved during research; `curl -I` later received 403. |

## Fixes made during testing

- Long bibliography URLs caused horizontal scrolling on small screens. Links may now break.
- Google Fonts were removed after they pulled the performance score under the target.
- The © Mark Anderson / Andertoons cartoon was left out of the public site.

## Not claimed

WCAG 2.2 AA conformance is not claimed for the whole site. The accessibility score above is one Lighthouse pass, plus the semantic checks built into the pages: one `h1`, skip link, visible focus, alt text, `lang="en-US"`, and a keyboard-operable menu.
