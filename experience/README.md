# KAISER / Atelier — an interactive portfolio

The published site is available at **https://kaiseriiii.github.io/KaiserIIII/**.

A self-contained, bilingual personal engineering portfolio with original editorial artwork and a source-backed project explorer. It uses no framework, remote font, analytics beacon or third-party profile badge.

## Explore

Open `index.html` directly in a modern browser, or use a local server:

```bash
python3 -m http.server 8765 --directory experience
```

The site supports an animated orbit illustration, bilingual content, keyboard-search command palette (Cmd/Ctrl+K or /), project archive search, category filters, draggable SVG relationship graph, project evidence inspector, **project-to-project comparison**, and shareable, interactive system blueprints (for example `?case=zhixu` and `?case=migrationwitness`). Controls are keyboard accessible and honor reduced-motion preferences.

## Files

- `index.html` — semantic structure and metadata
- `styles.css` — responsive editorial design and reduced-motion styles
- `data.js` — twelve projects with Chinese/English copy and known public source links
- `app.js` — rendering, graph motion, drag interactions and accessible palette
- `blueprints.js` — eight bilingual conceptual architecture journeys with explicit scope limits
- `casebook.js` — keyboard-accessible stage diagrams, direct links, and modal interactions
- `compare.js` — side-by-side curated comparisons, SVG connection art and shareable URL state
- `lab-engine.js` — pure, deterministic toy models for PostgreSQL-like grant contracts and tenant-scoped lexical retrieval
- `lab-ui.js` — bilingual lab forms, status outputs, trace viewer and JSON scenario export
- `journey.js` — three opt-in bilingual, source-linked guided reading paths; native dialog, keyboard navigation, URL state, and integrations with casebook, lab and comparison
- `cover.svg` and `favicon.svg` — vector branding

## Verification

The source suite checks local scripts, semantic structure, public links, data boundaries and a 270 KB raw-file budget. The Chromium smoke suite checks mobile and desktop layouts, both languages, filtering, SVG drag/reset, search, stage-by-stage project exploration, reduced motion and axe-core A/AA severe accessibility findings.

```bash
python3 tools/check_experience.py
python3 -m unittest discover -s tests -p 'test_*.py' -v
```

Browser test: `node tools/browser_smoke.cjs` with a local server and Playwright installed. See `../docs/ATELIER.md` for design constraints and evidence caveats.

The profile README itself is static by GitHub design, with a static SVG linking to this real, interactive Pages application.

## V7 acceptance snapshot

The 2026-11-23 V7 branch passed 26 Python source tests, the Chromium interaction suite
(desktop and 390px touch viewport), Chinese/English switching, SVG drag/reset,
project comparison, mobile filtering, deep links, reduced-motion checks,
and automated axe-core WCAG A/AA checks with zero reported violations.
These are scoped automated checks, not a blanket accessibility certification.
The source budget measures raw on-disk bytes rather than an unreliable
cache-dependent transfer estimate.

Use the [GitHub Actions logs](https://github.com/KaiserIIII/KaiserIIII/actions)
and downloadable visual-review screenshots to inspect acceptance evidence.

## V8 — Hands-on reliability lab

At `/?lab=permission#lab` and `/?lab=retrieval#lab`, visitors can change input parameters and execute **real JavaScript models** in their own browser. The toy grant model compares expected SQL privileges with actual privileges after a simplified native alter or replacement swap and optional grant replay. The toy retrieval model filters six invented documents by tenant before ranking exact query-token overlaps; disabling the scope creates a reproducible foreign-tenant leak.

The lab neither starts PostgreSQL nor issues pg-osc commands, and it does not run Zhixu, Chroma, embeddings or a language model. Its explanation and evidence links clearly distinguish the model from [real MigrationWitness experiments](https://github.com/KaiserIIII/migrationwitness/blob/main/PG_OSC_197_RESULTS.md) and [Zhixu verification](https://github.com/KaiserIIII/zhixu/blob/main/docs/verification.md).

The engine is a pure CommonJS/browser-compatible script, independently tested with `node --test tools/lab_engine.test.cjs`. The Chromium suite exercises both safe and unsafe transitions, bilingual output, touch-sized controls and no horizontal overflow. The **230 KB** raw-source budget includes the new engine and UI. There is no external analytics or runtime network call.

## V9 — Guided Field Notes

An optional guided reading mode helps first-time visitors discover the work without forcing a résumé-centric presentation or autoplay tour. The hero launcher opens a native modal with three editorial paths: **Make it real**, **Follow the failure**, and **Connect the disciplines**. Every story step links to a real public project and can open the existing system casebook, interactive teaching lab or side-by-side comparison.

Deep links use `?trail=ship&note=1`, `?trail=verify&note=2` or `?trail=bridge&note=3`. These are reader positions, not telemetry. The mode is bilingual, does not send interaction data to a server, and uses the page's existing reduced-motion settings. `journey.js` renders only through `textContent` and builds all public evidence links from the same ten-record project dataset. Without JavaScript the launcher is hidden and the base page remains readable.

V9 acceptance adds source-level semantic and security checks plus real Chromium desktop and 390px mobile tests: route selection, previous/next, direct step links, Chinese copy, source links, handoff to the casebook/lab/comparison and accessible dialog operation. The raw static source budget is **250 KB**. Source checks and browser tests do not establish a formal accessibility certification.

## V10 — Explainable evidence search

The existing **Cmd/Ctrl+K command palette** now accepts full questions in Chinese or English, without adding a redundant chatbot section. The first-party `search-engine.js` deterministically maps curated query concepts and weighted project-field matches to the **same ten public project records** used elsewhere on the site. A selection reveals the match rationale, that project's **dated/public proof**, its explicit limits and an original public-source link. Buttons can open the corresponding interactive system casebook.

This is a **curated, offline search index**, not an LLM, an internet search, a skills rating or a claim verifier. There is no remote call, user profiling, analytics collection, hidden private code or fabricated citation. The source list is not guaranteed current; facts must be checked via the linked original records. Unknown queries display a clear no-match result instead of hallucinating an answer.

The implementation remains within the static 270 KB **raw** source budget and adds nine Node search-invariant tests and five Python source-contract tests. Real Chromium acceptance exercises natural-language examples, selected evidence, no-match behavior, 390px touch layout and the pre-existing portfolio workflows. The accessibility audit is automated and scoped, not a full WCAG certification.

## Editorial standard v1

Seven selected projects share the same responsive, bilingual card grammar: identity, lifecycle, conceptual flow, evidence, limitations and case/source links. Historical V7–V10 counts describe those original versions. Current acceptance criteria: [Portfolio standard](../docs/PORTFOLIO_STANDARD.md).
