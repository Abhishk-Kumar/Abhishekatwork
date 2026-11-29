# OpenCode Execution Prompt — abhishkatwork.tech portfolio (FINAL)

Corrected 27 Nov 2026 — Phase 0 is a hard stop with no automatic progression;
B.Tech CGPA 7.13 is blocked; Biz role/dates removed from Phase 3; screenshot
accessibility gate in Phase 0; Phase 2 fact-verification table; architecture
strips and expanders must match the real implementation; no showcase
substitution without documented approval.

Paste this entire prompt to OpenCode. It is self-contained: every fact,
file path, copy replacement, and asset below is the specification. The audit
blueprint at `~/workspace/your_files/portfolio-abhishkatwork-tech-audit-blueprint.md`
is background reading only — if anything in it contradicts this prompt,
**this prompt wins**.

## Context

Live site: https://www.abhishkatwork.tech/ — the warm-charcoal Scenes portfolio.
Data lives in `content/index.ts` (Zod-typed); case-study pages at
`app/projects/[slug]/page.tsx`. Component file names are NOT assumed here —
discover them in Phase 0 and list them in the live-state report before editing
anything.

Identity (do not change): bg #141312; surfaces #0F0E0D / #1D1B1A / #211F1E /
#2B2A28; text #F5F3EF / #CBC6BF / #948A8A; accent #F95E14 / #FF5722 / #FFB5A0;
hairlines #211F1E / #262220; glow orbs rgba(249,94,20,.10), blur 130px; fonts
Newsreader serif (display) + JetBrains Mono (labels, strips, chips). Section
order is fixed: Hero → Origin → Craft → Artifacts → Arsenal → Epilogue.

## Hard rules (never break these — they override any other instruction)

1. **No commit, no push, no merge, no tag, no deploy, no domain/DNS/Vercel
   changes.** Every change stays uncommitted in the local working tree. The
   owner reviews, tests, and deploys himself. All verification is LOCAL
   (local dev server + local production build + local screenshots). Never
   check the live URL to confirm a fix — the live site is not yours to change.
2. **No invented content.** No new metric, role, date, client, CGPA, link, or
   achievement. Every number must already exist in `content/index.ts` or be
   confirmed by the owner in Phase 0. If a value is missing or disputed, leave
   that item unchanged and report it as blocked — do not guess, do not
   "improve" it.
3. **No face photo anywhere.** Real screenshots only — never AI-generated
   mockups, placeholder images, stock photos, or screenshots of unrelated
   sites.
4. **Do not submit the contact form.** Never send a test message to the
   owner's inbox. Validate the form client-side only (empty-submit errors)
   and verify the mailto: links by href. The success path stays NOT TESTED —
   the owner tests it himself after deploy.
5. **Repogent GitHub stays** https://github.com/Abhishk-Kumar/Repogent
   (private repo; link as-is). **Ombre & Ash and Biz Trade Mart get Live Demo
   only** — no GitHub button, no invented repo URL.
6. **Do not touch the Ask AI chat.** Do not rewrite the MediConnect
   case-study copy (only its screenshot — the product is being rebuilt
   separately). Do not rename the Findly Vercel subdomain (owner decision).
7. **No redesign of the whole site.** Fix what is listed, rebuild Scene 03
   per Phase 3, and leave everything else visually as it is. No new motion
   libraries — use the existing motion system only.
8. **One phase at a time — hard stop after every phase.** Finish a phase,
   run its acceptance checks, report the result, then STOP and wait for the
   owner's explicit approval before starting the next phase. There is NO
   automatic progression — not from Phase 0 to Phase 1, not between any two
   phases, not after a passing build. This applies to Phase 0 most strictly:
   completing Phase 0 authorizes nothing beyond the Phase 0 report. Do not
   stack new work on a red gate. A passing build is not a passing phase
   (see Visual verification).

## Verified facts — use these as-is

### Projects (fixed order, verified links and metrics)

1. **Repogent AI** — live https://repogent.vercel.app/ · GitHub
   https://github.com/Abhishk-Kumar/Repogent · metrics: <60s parse, 500+
   files · stack: LangChain, LangGraph, Mistral, Groq API, Python, ChromaDB.
2. **Findly.AI** — live https://findly-ai-rosy.vercel.app/ · GitHub
   https://github.com/Abhishk-Kumar/Findly-AI · metrics: 8-node LangGraph,
   quality gate ≥7, max 3 revisions · stack: LangGraph, FastAPI, React,
   TypeScript, Groq Llama-3.3-70B, Tavily, SQLAlchemy.
3. **MediConnect** — live https://e-consultancy.onrender.com/ · GitHub
   https://github.com/Abhishk-Kumar/Consultancy-website (repo name is
   "Consultancy-website") · metric: sub-100ms queries.
4. **Ombre & Ash** — live https://ombre-ash-perfumes.vercel.app/ · NO GitHub
   · metrics: 4 signature extraits, 400 numbered units per batch, 3 salons ·
   stack: HTML5, CSS3, JavaScript, Tailwind CSS. Concept project.
5. **Biz Trade Mart** — live https://www.biztrademart.com/ · NO GitHub unless
   the owner confirms one · metrics: Lighthouse 62→91, 10+ modules, −35%
   bug reports · stack: React.js, Tailwind CSS, REST APIs, Agile/Scrum.
   Client work.

### Experience / education (verified)

- Planto AI — **AI Research Intern, Nov 2024–May 2025**. Canonical numbers:
  **+35% response relevance, −30% latency**. (The variant "response time
  −35%" is wrong — delete it wherever it appears.)
- Biz Trade Mart — client work. Role and dates are DISPUTED — see
  Unconfirmed. Do not state any Biz role or date range as fact anywhere.
- Diploma CSE, Jul 2021–Jul 2024, 7.5 CGPA (79.4%). B.Tech CSE (AI & ML),
  Mar 2024–Mar 2027. (B.Tech CGPA is UNCONFIRMED — see Unconfirmed. Do not
  publish, change, or repeat any B.Tech CGPA figure.)
- Email: abhishkdk@gmail.com. GitHub profile: github.com/Abhishk-Kumar.
  LinkedIn: linkedin.com/in/abhishkatwork.

### Verified screenshot assets — all checked on disk 27 Nov 2026

Source directory: `~/workspace/your_files/portfolio-real-shots/`
(`prompt6-ready/` is a SUBDIRECTORY of it — the path
`~/workspace/your_files/prompt6-ready/` does not exist; do not use it.)

| File | Size | Use for |
|---|---|---|
| `repogent.png` | 1275×800, 80K | Repogent — graph + chat ("59 files \| 125 dependencies") |
| `prompt6-ready/findly-cropped.png` — full path `~/workspace/your_files/portfolio-real-shots/prompt6-ready/findly-cropped.png` | 2560×920, 328K | Findly — completed run (Total Runs 1, Avg Score 8.0, Score 8, 186 words, 6 sources). **Use this, NOT `findly.png`.** |
| `mediconnect.png` | 1275×830, 40K | MediConnect — booking-form crop |
| `ombre-ash.png` | 2560×1600, 444K | Ombre & Ash — full-width hero |
| `prompt6-ready/biz-trade-mart-catalogue.png` — full path `~/workspace/your_files/portfolio-real-shots/prompt6-ready/biz-trade-mart-catalogue.png` | 2560×1600, 1.8M | Biz — Trending Categories + Featured Products grid, no promo banner. **Use this, NOT `biz-trade-mart.png`.** |

Do NOT use: `findly.png` (680px empty black void at the bottom),
`biz-trade-mart.png` (promo banner "WORLD'S MOST TRUSTED AI-POWERED
MARKETPLACE" in the bottom half), `findly-wait5.png` (extra capture, not
approved). There is exactly ONE approved screenshot per project — do not
invent an "Interface Showcase" gallery by reusing the same image twice.

## Unconfirmed — do NOT use, do NOT change, flag as blocked

- **"AI Engineer, Planto AI, Mar 2025–Present"** (Experience row) and the
  hero stat **"8+ PROJECTS SHIPPED"**: seen in one browser observation
  27 Nov 06:38–06:45 UTC, absent from the text crawl 6 minutes later. Do not
  add, keep, or delete either until the owner confirms in Phase 0. If he
  does not confirm, delete both entirely — never ship an unconfirmed job.
- **B.Tech CGPA 7.13**: NOT confirmed by the owner. Do not publish it, do
  not change it, do not use it in any new copy. Leave whatever CGPA figure
  is currently in `content/index.ts` exactly as it is and report it as
  blocked until the owner explicitly confirms a value.
- **Biz Trade Mart title/dates**: three versions exist and disagree —
  portfolio and résumé say "Frontend Developer, Dec 2024–Feb 2026";
  LinkedIn says "Frontend Intern, Dec 2024–Aug 2025" then "Frontend
  Developer Intern, Aug 2025–Mar 2026". Do not pick a version yourself, do
  not hardcode any of them into new work (including the Phase 3 showcase).
  Leave Biz title/dates exactly as they are in `content/index.ts` and
  report the disagreement as blocked.
- **Résumé Biz location "Pune, India (Remote)"** vs site "Remote": leave
  unchanged, report as blocked.
- **MediConnect live site** brands itself "Gyan Consultancy" with placeholder
  contacts — known; the rebuild replaces it. Do not fix the live site from
  this prompt.
- **Findly live URL** is a "rosy" Vercel preview subdomain — leave it; do not
  rename anything.

## Phase 0 — Verify what's live (GATE — change nothing yet)

1. Read `content/index.ts` and report, verbatim: the hero stats, the
   Experience rows, the five project entries (names, links, metrics, stack),
   and the exact case-sensitive screenshot filenames referenced.
2. Check `public/screenshots/` in the working tree AND in git: which of the
   five approved files are present, missing, or misnamed (case-sensitive).
   Diagnose the Repogent/MediConnect breakage in this order: (a) file present
   in tree/git? (b) filename case matches `content/index.ts`? (c) does the
   local build serve it (HTTP 200) or 404? Do NOT re-capture any screenshot —
   the files on disk are valid PNGs.
3. **Screenshot accessibility (GATE inside the gate).** Verify that all five
   screenshot source files listed in the Verified screenshot assets table are
   actually readable from YOUR workspace — the repository working directory
   you are running in. Do NOT assume the paths in this prompt
   (`~/workspace/your_files/...`) are visible or accessible to you; they are
   paths on the owner's assistant machine, not necessarily on yours. Try to
   read each of the five files (check bytes, dimensions, and that each is a
   valid PNG). If ANY file is inaccessible, unreadable, or missing from your
   workspace, **STOP the entire run here** and report exactly which files
   you cannot access and every path you tried. Do not proceed to Phase 1, do
   not substitute other images, do not download replacements from the live
   sites, do not use placeholder or AI-generated images. The owner will place
   the files where you can reach them and then re-run Phase 0.
4. Discover and list the exact component/page files you will edit: the Scene
   03 (Artifacts) component, hero, header, footer wordmark, contact form,
   and `app/projects/[slug]/page.tsx`. Confirm the current header scroll
   behaviour in code (hide/show) and the mobile menu implementation.
5. Read-only check of the Vercel deployment (which build is live, deployment
   ID) — reporting only, no redeploy, no changes.
6. **STOP and report** a "live state" note: build/deployment ID, canonical
   hero stats and Experience rows from code, screenshot files
   present/missing AND accessible-or-not from your workspace (step 3),
   component file paths, header behaviour, and the owner questions: (a) is
   the Planto AI Engineer role real? (b) is "8+ PROJECTS SHIPPED" real?
   (c) what is the confirmed B.Tech CGPA, if any? (d) which Biz Trade Mart
   role/dates are correct? **Do not proceed to Phase 1 until the owner
   approves this report.** No automatic progression — if he does not answer,
   do nothing further. Wait.

## Phase 1 — Critical fixes

1. **Screenshots (blocked unless Phase 0 step 3 passed).** If Phase 0 found
   any source file inaccessible, skip this item entirely and report it as
   blocked — do not proceed with any other Phase 1 item that depends on the
   images. Otherwise, copy the approved file CONTENT into
   `public/screenshots/` under the exact filename `content/index.ts`
   references for that project (verify case character by character): the
   content of `findly-cropped.png` goes under the Findly filename, the
   content of `biz-trade-mart-catalogue.png` goes under the Biz filename,
   and the other three keep their names. Then verify in the local build
   that each image returns HTTP 200 and renders — homepage card, case-study
   hero, and case-study screenshot section — for Repogent and MediConnect
   first (they are broken in all three places each).
2. **Repogent GitHub href.** Homepage card: change
   `github.com/Abhishkdk/repogent` → `github.com/Abhishk-Kumar/Repogent`.
   Verify the href is identical on the card and the case-study page.
3. **Hero name.** One line at ≥1024px: "Abhishek Kumar" at one size, "Kumar"
   italic orange inline — no `<br>`, no block wrapper around "Kumar". Below
   1024px, natural wrap is allowed with line-height 1.0. Verify with a 2×
   close crop at 1919px: the name must read as one name, with no ~50–70px
   dead space between the lines.
4. **Origin grammar.** "What I then combined both skill sets into my own
   projects: agents with state machines, quality gates and streaming
   interfaces." → "I then combined both skill sets into my own projects:
   agents with state machines, quality gates and streaming interfaces."
5. **Footer wordmark.** "ABHISHEK KUMAR" must render complete on one line at
   1919px — size in container-query units (cqi) + CSS mask fade +
   `aria-hidden`. Ghost ~#262320 on #141312 (~14vw). #1E1C1B is invisible —
   do not use it. Verify the final "R" is fully visible, not clipped.
6. **Planto row / stat.** Apply the owner's Phase 0 answer only. Confirmed →
   keep the row and make it the lead Experience row; not confirmed / no
   answer → leave both exactly as they are in code and list them as blocked
   in the phase report. Never delete or add them on your own judgement.
7. **Header.** Solid bg-background/95 + blur; visible at true top; returns on
   scroll-up. Only the orange progress line remains when hidden — the nav
   itself must come back on scroll-up. Verify by scrolling down then up in
   the local build.
8. **DOM whitespace (site-wide).** Add explicit spaces between spans
   everywhere (JSX `{' '}` or equivalent) so copy-paste and screen readers
   read correct words: "SEEKING AI ENGINEER ROLES", "RAG pipelines and
   multi-agent", "Tools of the trade." Verify by copying the hero text from
   the rendered page and pasting it — it must read with correct spaces.
9. **Hero stat grid.** 5-column grid on desktop; no orphan 5th stat; no
   ~35–40% empty black area in the card. Verify visually at 1919px.

Acceptance: all five screenshots render at 1919px in the local build; name on
one line; wordmark complete; header returns on scroll-up; hero copy-paste
reads with correct spaces; build + lint pass. Report, then stop.

## Phase 2 — Content + copy

**Verify before you apply.** Every replacement below that introduces a NEW
word or fact must be checked against an existing source before you apply it
— `content/index.ts`, the current live-site copy, the résumé PDF, or
explicit owner confirmation. The items that need a source check, and the
source each one requires:

| Replacement | New fact it introduces | Required source |
|---|---|---|
| Stage 3 range "2023 — 2024" | A date range not currently shown | Diploma (Jul 2021–Jul 2024) + B.Tech start (Mar 2024) in `content/index.ts` |
| "(via lateral entry, Mar 2024)" | "lateral entry" + Mar 2024 | "lateral entry" in current site copy + B.Tech start Mar 2024 in `content/index.ts` |
| Planto canonical pair (+35% / −30%) | The corrected numbers | `content/index.ts` (must already contain them; if it contains a different pair, stop and report) |
| "KANPUR, INDIA (REMOTE)" | A combined location wording | Hero "KANPUR, INDIA" + footer "KANPUR / REMOTE" in current copy |
| Findly "up to 3 revisions" / "critic agent" | The revision count + "critic" role | Findly case-study copy (max 3 revisions; a critic step) |
| "Concept project" labels (Ombre/Biz) | The concept/client classification | Owner-stated: Ombre is a concept, Biz is client work |

If any new fact cannot be traced to its required source, leave that item
unchanged and report it as blocked — do not apply it on a guess, and do not
derive a replacement value. Pure formatting fixes (hyphenation, spacing,
orphan words) need no source check. Apply the verified replacements exactly.
Do not reword anything else.

- Hero paragraph: "end to end" → "end-to-end".
- Hero stat label: "2 Shipped AI AGENT PRODUCTS" → "2 AI AGENT PRODUCTS
  SHIPPED".
- "PORTFOLIO —VOL.01" → "PORTFOLIO — VOL. 01".
- Planto canonical pair everywhere: **+35% response relevance, −30%
  latency**. Delete the "response time −35%" variant from every surface.
- Epilogue: "shipped deployed projects" → "shipped projects".
- Timeline stage 3: add the range "2023 — 2024" (it is the only stage
  without one).
- NOW row: restyle as a status banner above the Experience list, not a job
  row. It is a status line ("NOW / AI Engineer & Full-Stack Builder /
  SEEKING FULL-TIME AI ENGINEER ROLES"), not employment.
- B.Tech row: add "(via lateral entry, Mar 2024)" to explain the 4-month
  overlap with the Diploma (Jul 2021–Jul 2024).
- B.Tech CGPA: DO NOT CHANGE. The 7.13 figure is unconfirmed (see
  Unconfirmed). Leave whatever CGPA text is currently in `content/index.ts`
  exactly as it is.
- Footer location: standardise to "KANPUR, INDIA (REMOTE)" on every surface.
- Findly: "Finalize (x3)" → "Finalize (up to 3 revisions)"; trade-off
  "for critic" → "for the critic agent".
- Ombre & Ash and Biz Trade Mart: rename "Architecture Map" → "Site Map"
  (Ombre) / "User Flow" (Biz); show it once per case study, not twice; add
  a "Concept project" label to both cards and both case-study headers.
- Repogent case-study heading: fix the orphaned "Agent" alone on a line.
- Biz title/dates and résumé location: leave unchanged (blocked — see
  Unconfirmed). MediConnect copy: leave unchanged.

Acceptance: no contradiction remains between any two surfaces for Planto
numbers or location; build + lint pass. Report, then stop.

## Phase 3 — Project showcase rebuild (Scene 03)

### Decision (researched, 27 Nov 2026)

**Editorial alternating chapters as the base, with a dense technical-index
discipline inside every chapter — plus a "Chapters / Index" view toggle.
No carousel, no sticky-scroll, no preview panel.**

Why this direction: it is the only one that is native to the existing
identity (Newsreader display type, mono labels, warm dark, orange accents),
survives mobile by stacking cleanly, keeps all five projects visible at rest
with nothing hidden behind hover, and gives the two AI flagships room for the
one thing that sells them — the architecture and the orchestration decision,
not just a screenshot. The alternatives were evaluated and rejected:
featured-flagship + supporting grid demotes three shipped products to cards
with no room for their proof; an index/preview panel is desktop-only and
hides four of five projects behind clicks; sticky-scroll frustrates skimmers
and is the highest perf risk; a horizontal snap carousel hides projects 2–5
off-screen and breaks keyboard/screen-reader flow; a dense index alone has
no visual proof and fails the "premium" requirement. Inspiration (not copies):
21st.dev's one-dataset-two-views toggle, Dennis Snellenberg's oversized
title-row index, Julio Rodriguez's reveal-once + stagger + click-to-expand
motion discipline, and the "Architecture → Orchestration move → Outcome"
receipt skeleton for agent systems.

### Layout specification

**Desktop (≥1024px):** Scene 03 keeps its heading ("Five systems, shipped."
+ existing subline). Above the chapters, a visible pill toggle: **Chapters /
Index** (default Chapters). Five chapters, fixed order Repogent → Findly →
MediConnect → Ombre → Biz, alternating: odd chapters visual-left /
text-right, even chapters text-left / visual-right, 60% visual / 40% text,
hairline separators (#211F1E) between chapters, chapters py-16 / md:py-20,
at most one subtle glow orb per chapter.

**Index view (all widths):** the same five projects as oversized title rows —
large Newsreader title, mono line beneath (role + one-line problem + one
verified metric), links on the row. A recruiter reads all five in five
seconds. No preview panel, no hover dependency.

**Tablet (768–1023px):** single column, frame first, text below; toggle
stays visible; architecture strips scroll horizontally rather than wrapping.

**Mobile (<768px):** single column, frame first, text below; strips scroll
horizontally; buttons stack full-width; nothing hidden behind hover; index
rows keep large titles (they are the mobile scan path).

### Chapter anatomy (identical for all five, in this order)

1. Chapter number (Newsreader, "No. 01"…) + category micro-label (mono):
   "AI AGENT SYSTEM", "AI AGENT SYSTEM", "FULL-STACK PROJECT",
   "E-COMMERCE / BRAND SITE", "B2B MARKETPLACE".
2. Title (Newsreader).
3. Context tag + "My role" line: Repogent — Solo · "Designed and built
   end-to-end"; Findly — Solo · same; MediConnect — Solo · same; Ombre —
   Solo concept · "Designed and built as a concept storefront" + "Concept
   project" label; Biz — Client work · role and dates exactly as written in
   `content/index.ts` — do not edit, do not reword, do not add a date range
   (disputed — see Unconfirmed).
4. Problem (1–2 lines) → Solution (1–2 lines) → Result (1 line). Use the
   existing copy from `content/index.ts`; do not rewrite it.
5. **AI flagships only (Repogent, Findly):** the Solution block follows
   Architecture → the one orchestration decision that mattered → Outcome
   with a verified number. Do not force this skeleton onto Ombre/Biz.
6. Proof chips (2–3, verified numbers only — see the Verified facts table).
7. Mono stack chips with "+N" overflow (never truncate a chip label).
8. Buttons: LIVE DEMO + GITHUB + CASE STUDY (Ombre/Biz: LIVE DEMO + CASE
   STUDY only).
9. **Engineering decisions expander (click, not hover):** a "Engineering
   decisions" control under the buttons that expands 2–4 bullets of real
   engineering decisions (e.g. hybrid retrieval, quality-gate loop) with a
   height animation. Collapsed by default so the scan stays clean; depth is
   available on click. Bullets must come from `content/index.ts` or the
   existing case-study copy — if a chapter has no documented decisions, omit
   the expander for that chapter rather than inventing bullets.

### Screenshot treatment

- Every chapter's screenshot sits in a **dark browser-chrome frame**: three
  dots + the real live URL in the address bar (repogent.vercel.app,
  findly-ai-rosy.vercel.app, e-consultancy.onrender.com,
  ombre-ash-perfumes.vercel.app, www.biztrademart.com). The frame is the
  proof the product is real and live. Use it because it proves liveness —
  not as decoration.
- **Architecture strip directly under the frame**, in mono type, using these
  exact strings: Repogent "Repo → AST Parse → Graph → Chat/Scan"; Findly
  "Query → Decompose → Crawl → Synthesize → Quality Gate ≥7 → Finalize (up
  to 3 revisions)"; MediConnect "Patient → Search → Book → Consult → Record
  → Pay"; Ombre "Hero → Collection → Atelier → Journal → Cart"; Biz
  "Catalogue → Cart → Escrow/Order → Dashboard". Strips must not truncate
  ("Gen", "(x3)") or orphan-wrap ("Chat/Scan" alone on a line) — use
  non-breaking spans; horizontal scroll on very narrow widths.
- **What NOT to show:** no hover-hidden information (all tech pills, CTAs,
  and descriptions visible at rest); no truncated descriptions; no invented
  metrics; no auto-advancing carousel; no "concept" project presented as a
  real business.

### Accuracy — strips, flows, and expanders must match the real implementation

- Every architecture strip above is a CLAIM about how the project actually
  works. Before rendering a strip, verify each step against the real
  implementation — the project's repository/code, or its existing case-study
  copy in `content/index.ts` / `app/projects/[slug]/page.tsx`. If a step
  cannot be traced to the real implementation, REMOVE that step from the
  strip (and report the removal). Never invent, rename, or embellish a step
  to make a project look more impressive. If no step of a strip can be
  verified, omit the strip for that chapter and report why.
- The same rule governs the engineering-decisions expander: bullets only
  from `content/index.ts` or the existing case-study copy, describing
  decisions the project actually made. No inferred decisions, no generic
  engineering advice, no "best practice" bullets. If a chapter has no
  documented decisions, omit the expander for that chapter.
- The Problem → Solution → Result copy comes from `content/index.ts`
  unchanged. The Architecture → Orchestration move → Outcome skeleton on
  the two AI flagships must use the orchestration decision the case study
  already documents (Findly: the quality-gated revision loop; Repogent:
  the retrieval/graph approach as documented) — if the case study does not
  document one, omit that element and report it.

### No substitution — keep the specified design

- Build the Chapters / Index design exactly as specified above. Do not
  substitute another layout (no carousel, no preview panel, no
  featured-plus-grid, no sticky-scroll) because it seems easier or
  prettier, and do not silently drop the Index view or the toggle.
- The ONLY permitted deviation is a concrete implementation constraint
  (for example, the toggle cannot be built with the existing component
  structure without a rewrite). If one arises: stop, document the exact
  constraint, propose the smallest possible adjustment, and wait for the
  owner's approval before implementing it. Never implement an adjustment
  first and report it afterwards.

### Motion (existing system only — no new libraries)

- One shared reveal: fade-up once on scroll into view (`whileInView`, once,
  margin -80px, ~0.6s ease); proof chips stagger 0.08–0.1s; content must be
  visible by default if the animation fails (never leave content at
  opacity 0). No page-transition animation, no scroll-jacking, no parallax
  on the showcase. All motion disabled under `prefers-reduced-motion`.
- Hover (desktop only): frame lifts −2px + border brightens to accent.
  Hover must never be the only way to reach information.

Acceptance: all five chapters render with correct screenshots, frames,
strips, and buttons at 1919px and 1440px in the local build; Index view
lists all five with correct links; nothing hidden behind hover; build + lint
pass. Report, then stop.

## Phase 4 — Case studies (all five pages)

- Apply the fixed 5-part skeleton to all five pages, mapped onto the
  existing Repogent structure: **Challenge → Role → Approach (bullets) →
  Impact → Lessons (one quotable line)**. Use existing copy; do not invent
  new claims. A case study must be scannable in 60 seconds (headings + proof
  chips + meta table) and readable in full in ~3 minutes.
- Add a **meta table** at the top of each page: Project Type / Year / Role /
  Status (e.g. MediConnect "Live demo · Render"; Biz "Client work · Private
  repo"; Ombre "Concept project"). For Biz, Role/Year come from
  `content/index.ts` as-is — disputed, do not edit.
- Add a **sticky chapter index** on desktop (left), using the page's existing
  section headings. If the page structure does not support it cleanly,
  skip it and report why — do not restructure the page to force it.
- Fix the **Architecture Map node-click scrolling on ALL five pages**: a
  click must scroll to the matching step (Repogent "Graph" currently only
  highlights and does not scroll). Verify by clicking a node in the local
  build on each page. Keyboard-accessible nodes.
- Apply the Findly text fixes and the Ombre/Biz renames + concept labels
  from Phase 2 if not already done. Keep prev/next navigation and "Back to
  Artifacts" intact. Do NOT add an "Interface Showcase" gallery — only one
  approved screenshot exists per project.

Acceptance: each case study scannable in 60 seconds; no truncated sentences;
map-click scrolls on all five pages; prev/next intact; build + lint pass.
Report, then stop.

## Phase 5 — Responsive QA (local only)

Verify in the local build at **390 / 360 / 768 / 1024 / 1440 / 1919px**:
hero name, hamburger menu (opens, links reachable, closes), 3-button rows
(no collision ≤390px), pipeline strips (scroll, never wrap mid-token), stat
grid, wordmark, footer, chapter alternation, Index toggle. Fix what
reproduces. Do NOT change desktop to fix a mobile-only problem. Produce a
written per-width checklist with screenshots. Report, then stop.

## Phase 6 — Functional, accessibility, performance

- Keyboard navigation + focus visibility across the site; aria-label on the
  email-row icon button; Architecture Map keyboard access.
- Contact form: verify empty-submit validation shows "Name is required." /
  "Email is required." / "Message is required." with red borders. **Do not
  submit the form.** Success path: mark NOT TESTED in the report.
- Verify every external href from the Verified facts table matches exactly
  (Repogent GitHub on card AND case study; all five Live Demo links; footer
  GitHub/LinkedIn; mailto:abhishkdk@gmail.com; /resume.pdf opens as a
  1-page PDF).
- Re-run the audit's functionality table: nav anchors, COPY EMAIL, case-study
  prev/next, BACK TO ARTIFACTS. List any item you could not test locally.
- Images: explicit width/height, `priority` on case-study hero images,
  sensible file sizes (the 1.8M Biz catalogue PNG must be checked — compress
  only if quality is preserved; never substitute a different image).
- SEO in code only: confirm title, meta description, OG tags, sitemap exist;
  report any missing ones — do not write new marketing copy.
- Confirm `prefers-reduced-motion` is respected and content is visible by
  default if entrance animations fail.

Acceptance: zero FAILs on locally-testable items; every NOT TESTED item
named with its reason; build + lint pass. Report, then stop.

## Phase 7 — Final QA + completion report (local only)

Full visual re-check (desktop + mobile) against this prompt's acceptance
criteria, in the local build. Do NOT deploy. Do NOT check the live URL.

Deliver a completion report in exactly this format:

```
## Completion report
### Changed files
- <path>: <what changed, one line>
### Verified results (with viewport + what was seen)
- <item>: VERIFIED VISUALLY at <viewport> — <what was observed>
### Remaining issues
- <item>: <why it is not fixed>
### Not tested
- <item>: <why it could not be tested locally>
### Blocked (needs owner)
- <item>: <exact question for the owner>
```

## Visual verification rules (apply to every phase)

- **A passing build never proves a fix.** An item counts as fixed only when
  its rendered result was seen in the local build at the stated viewport.
- After every phase: run `npm run build` + lint, start the local dev/prod
  server, and capture screenshots at 1919px and 390px (plus 1440px and 768px
  for Phase 3 and Phase 5) with whatever headless browser tooling is
  available (Playwright/Puppeteer if installed). If no browser tooling is
  available, say so explicitly and mark the affected items NOT TESTED —
  never mark them fixed.
- Check each screenshot yourself for: text overlap, clipping, orphaned
  words, broken images, empty black areas, detached icons, and horizontal
  overflow. Report what you actually saw, including defects you introduced.
- If a fix does not reproduce visually, say so and stop that item — do not
  re-run the same change and hope.

## Verification checklist (run after every phase)

- [ ] Build + lint pass, no new warnings
- [ ] All five screenshots render (card + case-study hero + screenshots)
- [ ] Hero name on one line at 1919px (2× close crop checked)
- [ ] Wordmark "ABHISHEK KUMAR" complete, not clipped, at 1919px
- [ ] Origin sentence reads "I then combined…"
- [ ] Header returns on scroll-up
- [ ] Hero copy-paste reads with correct spaces
- [ ] Repogent GitHub href is github.com/Abhishk-Kumar/Repogent everywhere
- [ ] No invented numbers, roles, or links
- [ ] No face photo; real screenshots only
- [ ] Nothing committed, pushed, merged, or deployed
