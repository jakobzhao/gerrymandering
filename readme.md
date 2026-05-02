# Lines That Bind · 划区之线

A bilingual (English / 中文) visual essay on partisan redistricting, the
mid-decade map-drawing wave of 2025–26, and the case for a different
voting system. A project of the [Humanistic GIS Laboratory][hgis] at the
University of Washington.

After Emily Riehl, "[To defeat gerrymandering, we must go back to the
drawing board][riehl]," *Science* 392(6797), 30 April 2026.

[hgis]: https://hgis.uw.edu/
[riehl]: https://www.science.org/doi/10.1126/science.aeg4298

---

## Structure

A single-page essay in seven acts:

| Act | Theme | Module |
|-----|-------|--------|
| 1 | A salamander, and its descendants | Famous shapes gallery |
| 2 | Pack and Crack | 25-voter interactive grid, 4 presets |
| 3 | The mid-decade wave | Hex tile US map, click-to-read |
| 4 | How math sees what eyes cannot | Polsby–Popper · efficiency gap · MCMC |
| 5 | Courts saying no | Vertical timeline, 7 cases |
| 6 | Massachusetts has a problem the maps cannot fix | Vote share vs. seats |
| 7 | Back to the drawing board | Proportional RCV simulator (Droop quota) |

## Stack

Static, no build step. CDN dependencies:

- D3 v7 — charts and SVG
- Google Fonts — Fraunces (variable serif), Cormorant Garamond
  (italic display), Inter, JetBrains Mono, Noto Serif/Sans SC

Open `index.html` directly, or serve the directory:

```sh
python3 -m http.server 8765
# → http://localhost:8765/
```

## Bilingual support

Every string lives in `js/i18n.js` under `STRINGS.en` / `STRINGS.zh`. The
header carries an EN / 中文 toggle that persists in `localStorage` and
auto-detects from `navigator.language` on first visit. Modules listen on
the `i18n:change` custom event and re-render.

Chinese translations are written, not auto-generated.

## Sources & caveats

- **Primary text**: Emily Riehl, *Science* 392(6797), 30 April 2026.
- **Mid-decade redistricting tracker**: [Voting Rights Lab, "An
  Emerging Trend"][vrl], 24 April 2026.
- **MCMC ensembles**: Duke Quantifying Gerrymandering Project (NC,
  2012/2016) — current implementation uses an illustrative bell shape,
  not the real ensemble.
- **Election returns**: MIT Election Data and Science Lab (the MA share
  series is rounded for display).
- **Boundaries**: U.S. Census TIGER/Line 2024.

[vrl]: https://votingrightslab.org/2026/04/24/an-emerging-trend-mid-decade-redistricting/

Every estimate on this page is a model, not a forecast. The Pack &
Crack interactive uses 25 stylised voters; the math-detection charts
use synthetic distributions of the right magnitude; the RCV simulator
uses Droop-quota largest-remainder allocation, which approximates but
is not identical to a full STV count.

## License

Code: MIT. Text and figures: CC BY 4.0.
