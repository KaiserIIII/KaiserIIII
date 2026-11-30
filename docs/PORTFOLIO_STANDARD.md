# KAISER / Atelier — Editorial & engineering standard v1.0

Aspirational world-class bar, not a certification or self-assigned score. Communicate identity within 10 seconds, provide a path to real work within 30 seconds, and enable deeper technical inspection without a mandatory tour. Serve curious readers and peers as well as prospective employers.

## 1. Visual grammar / 视觉规范

| Token | Value | Purpose |
| --- | --- | --- |
| paper | `#F8F5EF` | background |
| card | `#FFFCF7` | surface |
| ink | `#342F2B` | primary text |
| muted | `#736B63` | secondary text |
| line | `#E5DBCD` | separation, not text |
| terra | `#C67858` | product and emphasis |
| sage | `#667D70` | systems |
| blue | `#697F98` | research and protocol |
| violet | `#8A748A` | secondary research graphics |

Georgia/platform serif for editorial headings; platform sans for text; monospace for technical metadata. No remote fonts. Cards share a 16px radius, 24px desktop padding, 18px mobile padding, 20px grid gap and a quiet border. Color supports classification but never replaces text labels. Avoid unrelated gradients, simulated skill bars and decorative badges. Motion must serve orientation or explanation and respect reduced-motion. Static README cover; interactive motion on Pages.

## 2. Content contract / 展示规范

Every selected project has a stable ID, name, lifecycle label, technology context, concise implementation description, conceptual three-step flow, attributable public evidence, limitations, and source/evidence/case links. Chinese and English must communicate equivalent claims. Synthetic tests are labeled; a repository is not automatically a production product; a draft is not a peer-reviewed paper. Never expose private source or credentials.

Selected ordering: VideoSave, CardCraft, Zhixu, Construction Cost Analyzer, WiFiScope, LangBot, MigrationWitness. Curated for diversity of evidence, not a ranking. The 12-record archive is broader; static diagrams are representative, not exhaustive.

## 3. Engineering acceptance / 工程验收

- Primary evidence and source links work without JavaScript; interaction progressively enhances the static page.
- Source and JS syntax, Python and Node tests, public data boundaries, SVG parsing and primary palette parity must pass.
- Browser acceptance: desktop 1440px, mobile 390px, both languages, keyboard navigation, search, graph drag/reset, case deep links, comparison, lab, reduced motion and no horizontal page overflow. New card controls target at least 44px height. Zero serious/critical automated axe findings; keep screenshots.
- Target WCAG 2.2 AA with manual keyboard, screen-reader and contrast review; automated checks alone do not prove conformance.
- Static raw-file budget <270,000 bytes; browser decoded resource budget <280,000 bytes. No framework, remote font, analytics or runtime API required. Future field targets: p75 LCP <=2.5s, INP <=200ms, CLS <=0.1; not claimed as measured until real-user data exists.
- Changes to selection, palette or proof require updates to README, Pages and generated diagram source where relevant. CI must pass before merging. Do not claim deployment before Pages success.

## 4. Review cadence / 持续改进

At each meaningful release, check stale facts and source links, mobile scanning, visual consistency and direct evidence. Preserve deep links. Prefer fewer complete cases over more unfinished cards. Manual visual and assistive-technology reviews remain explicit follow-up gates; no invented quality score.

## 5. Release closure

The 320px layout and no-JavaScript evidence links are covered by browser acceptance. Product screenshot links point to existing public repository artifacts, not invented mockups; they are opt-in links rather than remote images loaded by the portfolio. Browser CI records local navigation/paint timings as a laboratory artifact, not a real-user Core Web Vitals result. Capture selected-work desktop/mobile screenshots and inspect them before making visual-quality claims.
