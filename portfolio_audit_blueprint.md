# Portfolio Audit Blueprint — abhishkatwork.tech

**Audited URL:** https://www.abhishkatwork.tech/
**Audit date:** 27 Nov 2026, 12:08–12:45 IST (browser) + text verification 12:16 IST
**Auditor:** senior product designer / creative director / UX auditor (independent)
**Deliverable:** implementation blueprint for OpenCode. No code was changed. No files were modified.

## What was actually inspected

- Full visual + functional walkthrough of the live site at desktop 1919×998 (browser task, read-only; no form submitted, no external destination loaded — external links verified by href only).
- Text verification of both https://www.abhishkatwork.tech/ and https://abhishekbuilds-gules.vercel.app/ at 12:16 IST (both crawled <1 min before reading).
- Reference inspection of https://anjyfade.vercel.app (homepage, /work/ archive, two case-study pages).
- Showcase research: 12 prior references (16 Nov audit) + 12 new verified references.

## The single most important finding — read this first

**abhishkatwork.tech no longer serves the old portfolio.** Both URLs now return byte-identical content (310 lines, same text): the warm-charcoal Scenes design that previously lived only at abhishekbuilds-gules.vercel.app. The old emerald agent-console site (black profile card, "Booking link placeholder", dead onrender Repogent link, client-work-first carousel) is gone from this domain. The "which portfolio" question from 26 Nov is therefore settled by the move itself: **there is now one portfolio, on the .tech domain. This audit covers that live site.**

## Unresolved discrepancy — do not skip Phase 0

Two different versions of the homepage were observed within 8 minutes:

| Observation | Time (27 Nov) | Hero stats seen | Planto rows seen |
|---|---|---|---|
| Browser audit (live render) | 06:38–06:45 UTC | 1.5+ YEARS OF EXPERIENCE · 8+ PROJECTS SHIPPED · 35% AI COPILOT — PLANTO AI · 62→91 LIGHTHOUSE · 2 Shipped AI AGENT PRODUCTS | AI Engineer, Mar 2025–Present **plus** AI Research Intern, Nov 2024–May 2025 |
| Text crawl, both URLs | 06:46 UTC | 1.5+ YEARS IN SOFTWARE · +35% RELEVANCE · −30% LATENCY · 62→91 LIGHTHOUSE · 2 Shipped AI AGENT PRODUCTS | AI Research Intern, Nov 2024–May 2025 only |

The browser also saw the Origin section change between loads (an earlier draft on first load, the current diploma/B.Tech version on reload). Most likely explanation: a deploy was propagating / CDN cache was inconsistent during the audit window. **Consequence:** every fix in this blueprint must start with Phase 0 — verify in `content/index.ts` (source of truth) which stats and Experience rows are actually in the code, and deploy state must be confirmed before any change is judged. The **"AI Engineer, Planto AI, Mar 2025–Present"** row appears in exactly one observation. It is a major claim (a current AI Engineer title at Planto). **The user must confirm it is real before it ships anywhere; if it is not a real role, it must be removed, not rewritten.** The same applies to "8+ PROJECTS SHIPPED" — the text crawl shows no such stat; do not ship it without confirmation.

## What was NOT verified

- **Mobile (390/360px) and tablet:** no viewport/device emulation was available in either browser run. Nothing in this blueprint claims mobile behaviour. OpenCode must verify mobile locally (Phase 5).
- **Console / network errors:** no DevTools access. Image failures are reported from the browser's load status only.
- **Whether external destinations load:** hrefs only. The one exception: /resume.pdf was opened (1-page PDF, verified).
- **Form success path:** empty-submit validation was tested; no form was submitted.
- **Hover states:** not systematically tested.

---

# PART 1 — Executive Verdict

## Overall rating: 6.5 / 10

A coherent, well-structured portfolio with a real identity (warm-charcoal editorial "Scenes" design, serif display type, orange accent) and genuinely strong case-study pages — held back by defects that are visible in the first 10 seconds.

## Strongest aspects

1. **Clear professional identity in the hero paragraph.** "I build LLM products end to end: RAG pipelines and multi-agent LangGraph workflows, plus the React and FastAPI apps around them" — a recruiter knows in one sentence what he does.
2. **AI work leads.** The two AI-agent systems (Repogent, Findly) are projects 1 and 2, with Problem → Solution → Result on the card and full case-study pages behind them.
3. **Case-study depth.** The Repogent case study (Problem / Solution / How It Works / Decisions & Trade-offs / What I'd Do Next) is the strongest page on the site — specific, credible, engineer-voiced.
4. **Working fundamentals.** Navigation anchors, prev/next case-study navigation, COPY EMAIL, empty-form validation, and /resume.pdf all work.
5. **Arsenal section is clean and complete.** 6 groups, 24 items, no defects seen.

## Biggest weaknesses

1. **The two flagship project screenshots are broken everywhere they appear** — Repogent and MediConnect show empty dark frames with alt text on the homepage card, the case-study hero, and the case-study screenshots section. A recruiter's first look at the two most important projects is a broken image.
2. **The hero name does not read as one name.** "Abhishek" on line 1, "Kumar" on line 2, ~50–70px of dead space between them; the italic "Kumar" looks smaller and like a subtitle.
3. **The footer wordmark is clipped** — the final "R" of "ABHISHEK KUMAR" is cut off at the right edge of a 1919px viewport.
4. **A stale GitHub link on the flagship card.** The Repogent homepage card links to `github.com/Abhishkdk/repogent`; the case-study page links to `github.com/Abhishk-Kumar/Repogent`. One of them is wrong.
5. **Copy contradictions.** The same Planto work is described as "+35% relevance" in one place and "−35% response time" in another; "shipped deployed projects" is redundant; the Origin sentence is ungrammatical.
6. **Accessibility defect across the whole site.** Words set in separate spans have no whitespace in the DOM, so screen readers and copy-paste read "SEEKINGAI ENGINEER ROLES", "RAG pipelinesandmulti-agent", "Tools ofthe trade."

## Is it currently recruiter-ready?

**No — not yet.** The structure, copy foundation, and case studies are recruiter-grade. The broken flagship screenshots, the hero name, and the clipped wordmark are not. Fix the P0 list (Phase 1) and it becomes sendable; finish Phases 2–3 and it becomes genuinely competitive.

## What is preventing it from feeling premium?

Three things: (1) broken images where the proof should be — premium is, above all, things working; (2) the hero name and footer wordmark, the two largest typographic moments on the site, are both visibly wrong; (3) small copy contradictions that a careful reader (and every hiring manager is one) will notice and that quietly downgrade trust.

## Top 10 most impactful changes

1. Fix the Repogent + MediConnect screenshots (diagnose `public/screenshots/` presence, filename case, and deploy — do not re-capture; verified files already exist on disk).
2. Fix the Repogent GitHub href mismatch on the homepage card.
3. Put the hero name on one line (or tighten the two-line stack to line-height ~0.9–0.95 with matched cap heights).
4. Rewrite the Origin sentence ("What I then combined…" → "I then combined…").
5. Fix the footer wordmark clipping (container-query sizing + mask fade).
6. Resolve the version discrepancy and confirm-or-remove the "AI Engineer, Planto AI, Mar 2025–Present" row (Phase 0 gate).
7. Make the header reappear on scroll-up (sticky, show-on-scroll-up).
8. Swap the Findly screenshot for the verified completed run (findly-cropped.png) and the Biz screenshot for the catalogue capture (biz-trade-mart-catalogue.png).
9. Fix the DOM whitespace defect (joined words for screen readers / copy-paste).
10. Rebuild Scene 03 as editorial chapters with browser-chrome frames + architecture strips (Direction A + F, Part 7).

---

# PART 2 — Complete Website Audit

Ratings per section at desktop 1919×998, 27 Nov 2026. "FAIL" means at least one defect in that section; detail follows.

## 2.1 Header / navigation — PASS (with notes)

- Logo "ABHISHEK KUMAR — 2026", nav 01 ORIGIN / 02 CRAFT / 03 ARTIFACTS / 04 ARSENAL / EPILOGUE, RÉSUMÉ and CONTACT buttons, orange scroll-progress bar. Clicking "01 ORIGIN" scrolled to Origin and set the URL to /#origin.
- Issues: (a) logo href is "#" rather than "/" — fix to "/" (P2); (b) header behaviour on scroll was **not** re-verified in this audit — Audit v5 (26 Nov) found hide-on-scroll-down / show-on-scroll-up; OpenCode must confirm the current behaviour in Phase 0 and implement show-on-scroll-up with a solid background (P0, item H-3).

## 2.2 Hero — FAIL

- Pill "SEEKING AI ENGINEER ROLES — KANPUR, INDIA" and subtitle "AI ENGINEER | FULL-STACK ENGINEER" are spelled correctly — the reported "banner typo" is **not** in the hero (see Part 3).
- Paragraph: "I build LLM products end to end: RAG pipelines and multi-agent LangGraph workflows, plus the React and FastAPI apps around them. B.Tech (CSE, AI & ML) student with 1.5+ years of experience, looking for my first full-time AI Engineer role." Strong copy; one fix — "end to end" as an adjective should be hyphenated ("end-to-end").
- **Stats card bug (P0):** 4 stats on row 1 and the 5th ("2 / Shipped / AI AGENT PRODUCTS") wraps alone onto row 2 under the 3rd column, leaving ~35–40% of the card as empty black space. Fix: 5-column grid on desktop (or 3+2 balanced), and reconcile the stat labels against `content/index.ts` per the version discrepancy (the browser saw "8+ PROJECTS SHIPPED" and "35% AI COPILOT — PLANTO AI"; the text crawl saw "+35% RELEVANCE" and "−30% LATENCY").
- **Name stacking (P0):** see Part 3.
- **Typo (P1):** bottom-right of the hero reads "PORTFOLIO —VOL.01" — missing space after the em dash. Correct: "PORTFOLIO — VOL. 01".
- **DOM whitespace defect (P1, site-wide):** words in separate spans have no whitespace in the DOM; copy-paste / screen readers read "SEEKINGAI ENGINEER ROLES —KANPUR, INDIA". Fix by inserting explicit spaces between spans (JSX `{' '}` or equivalent) everywhere, and add a copy-paste smoke test to the verification checklist.

## 2.3 Origin (Scene 01 — "It started with curiosity & obsession.") — FAIL (copy)

- Current text: "I started with a Computer Science diploma in 2021, then moved into a B.Tech in CSE (AI & ML) in 2024. In late 2024 I worked in two directions at once: as a frontend developer on a B2B marketplace, where I learned performance, design systems and shipping to real users, and as an AI research intern, where I learned how to measure RAG quality and cut latency." — good, keep.
- **Broken sentence (P0):** "What I then combined both skill sets into my own projects: agents with state machines, quality gates and streaming interfaces." A "What…" clause needs a main clause; the colon + noun phrase does not complete it. Replace with: "I then combined both skill sets into my own projects: agents with state machines, quality gates and streaming interfaces." (Part 4, row C-01.)
- Right-hand stats card is clean (+35% RESPONSE RELEVANCE — PLANTO AI COPILOT; 62 → 91 LIGHTHOUSE SCORE — BIZ TRADE MART; <60s REPO PARSING SPEED — REPOGENT AI).
- **Stale-draft incident:** on first load the browser saw an earlier draft of this section ("I got into building when I saw a website and asked, 'How does this work?'…"); on reload it showed the current version. Both drafts contain the same broken "What I then combined…" stem. Treat as a deploy/cache symptom of the version discrepancy, not a separate content bug — Phase 0 must confirm a single deployed build.

## 2.4 Experience / Craft (Scene 02 — "Where the craft was forged.") — FAIL (layout + copy)

- **Skill Growth timeline (P1):** stage 3 has no date range — its header is "Diploma final year + B.Tech (lateral entry)" where stages 1–2 show "2021 — 2022" and "2022 — 2023". Give stage 3 its own range ("2023 — 2024") and move the label text into the description line.
- **"NOW / AI Engineer & Full-Stack Builder / SEEKING FULL-TIME AI ENGINEER ROLES" (P1):** a status line sitting in the job list. Restyle it as a status banner above the list (not a job row), or remove it — the hero already says he is seeking roles.
- **Planto contradiction (P0 copy):** one row says "Improved response relevance by 35% and cut latency by 30%"; another says "Reduced LLM response time by 35% and cut latency by 30%". Same work, two different claims. Canonical pair (matching hero stats and the résumé): **+35% response relevance, −30% latency**. Use exactly that everywhere; delete the "response time −35%" variant.
- **"shipped deployed projects" (P2):** redundant. Replace with "shipped projects".
- **Date overlaps (P1, needs user confirmation):** Diploma Jul 2021–Jul 2024 and B.Tech Mar 2024–Mar 2027 overlap by 4 months (lateral entry — explain it in one clause, e.g. "B.Tech via lateral entry, Mar 2024"); "7.13 CGPA through 6th semester" sits oddly against a Mar 2024 start — rephrase as "7.13 CGPA (through 6th semester, 2026)".
- **Biz dates/title (P1, reconcile across surfaces):** portfolio says Frontend Developer, Dec 2024–Feb 2026. His LinkedIn PDF previously showed Frontend Intern Dec 2024–Aug 2025 → Frontend Developer Intern Aug 2025–Mar 2026. The portfolio, résumé, and LinkedIn must agree on one title and one date range. User to confirm the correct one; do not invent.
- **Unconfirmed row (P0 gate):** "MAR 2025 — PRESENT / AI Engineer / Planto AI" appeared in the browser observation only. Confirm or remove (see the discrepancy table above). If confirmed real, it becomes the lead Experience row and the hero should say "AI Engineer at Planto AI" rather than "seeking my first full-time AI Engineer role".

## 2.5 Skills / Arsenal (Scene 04 — "Tools of the trade.") — PASS

- 6 groups, 24 items, no defects seen. Languages (Python, TypeScript, JavaScript, SQL, C++); Frameworks & Libraries (LangGraph, LangChain, Next.js, React, FastAPI, Express); AI/ML (RAG, Multi-Agent Systems, Vector Search, Prompt Engineering, Embeddings, Evaluation); Data & Storage (PostgreSQL, MongoDB, ChromaDB, Pinecone, Redis, Supabase); Dev Tools (Git, Docker, Vercel, Render, GitHub Actions, Postman); Domain Skills (Full-Stack Development, System Design, Performance Optimization, UI Engineering, State Management, Technical Writing).
- One improvement (P2): the section is a list, not proof. Add one line under the heading tying the stack to the work ("The stack behind Repogent and Findly —" etc.) or leave as-is; do not add tools he has not used. Note: "Material-UI" appears in the text crawl's Arsenal list but not in the browser's group listing — confirm the canonical list in `content/index.ts` (Phase 0).

## 2.6 Best Works / Artifacts (Scene 03 — "Selected artifacts. Built to be used.") — FAIL

- Order is correct for the target roles: 1 Repogent AI, 2 Findly.AI, 3 MediConnect, 4 Ombre & Ash, 5 Biz Trade Mart. The two AI-agent products lead. Keep this order.
- Each card has LIVE DEMO + GITHUB (Ombre: live only) + CASE STUDY. All 5 CASE STUDY buttons work — they are full pages (/projects/repogent-ai, /projects/findly-ai, /projects/mediconnect, /projects/ombre-ash, /projects/biz-trade-mart), not modals.
- **Broken images (P0):** Repogent and MediConnect are broken in all three places each appears (homepage card, case-study hero, case-study screenshots). Findly renders but shows an empty-state dashboard (all "0" counts) — weak image, replace with the verified completed run. Ombre renders (large, clear). Biz renders; its case-study hero loads slowly (pending on first sample, decoded on re-sample).
- **Repogent GitHub mismatch (P0):** homepage card `github.com/Abhishkdk/repogent` vs case-study page `github.com/Abhishk-Kumar/Repogent`. Every other GitHub link uses Abhishk-Kumar. Fix the card to the case-study URL. (The repo is private by the user's choice; the link stays as-is otherwise.)
- **No gallery section (P2):** there is no portfolio gallery on the homepage; the only screenshots are the small card images and one "Product Screenshots" image per case study. The Part 7 redesign (browser-chrome frames + architecture strips) addresses this without adding a separate gallery.
- **No booking section (not a defect):** the old site's "Book a Discovery Call" placeholder is gone with the old design. Do not re-add a booking section; contact is email + form, which is correct for a job-seeking portfolio.

## 2.7 Epilogue / contact ("Let's make contact." / "The next chapter is unwritten.") — PASS (functionality), FAIL (copy)

- Paragraph repeats the Planto 35%/30% claims and "shipped deployed projects" — same fixes as Part 4 (rows C-05, C-06).
- COPY EMAIL works (button changed to "✓ COPIED", "Email copied to clipboard" appeared). Contact form empty-submit validation works ("Name is required.", "Email is required.", "Message is required." with red borders). Form success path NOT tested (no submission, per the audit brief).
- Issues: (a) an unnamed icon-only button in the email row (no accessible name) — add aria-label (P1); (b) form fields are very tall/sparse (NAME and EMAIL ~75px tall) — reduce to a normal input height (P2); (c) hidden honeypot "website" field is present in the DOM — keep, do not remove; (d) the SEND MESSAGE button's envelope icon is detached from the centred text (Audit v5) — fix with inline flex layout (P1).

## 2.8 Footer — FAIL

- **Wordmark clipped (P0):** giant "ABHISHEK KUMAR" is cut off at the right edge of the 1919px viewport (final "R" missing). Fix: size in container-query units (cqi) + CSS mask fade + `aria-hidden`, per the corrected spec (ghost ~#262320 on #141312, ~14vw, not clipped, faintly visible at 2× zoom). Do not re-use #1E1C1B (invisible).
- Otherwise clean: "Building AI products that are measurable and dependable.", "OPEN TO AI ENGINEER ROLES — KANPUR, INDIA", NAVIGATE / CASE STUDIES / CONNECT columns, "© 2026 Abhishek Kumar. All rights reserved."
- **Location wording differs (P2):** footer says "OPEN TO AI ENGINEER ROLES — KANPUR / REMOTE" in one place and "KANPUR, INDIA" in another; hero says "KANPUR, INDIA". Standardise on "KANPUR, INDIA (REMOTE)" everywhere.
- Footer "Repogent AI" case-study link works.

## 2.9 Case-study pages — mostly PASS, with specific defects

- Prev/next navigation works end-to-end (Repogent → Findly → MediConnect → Ombre → Biz; last page correctly has no NEXT). BACK TO ARTIFACTS and PREVIOUS links work.
- Repogent case study is the strongest page on the site (Problem / Solution / How It Works / Decisions & Trade-offs / What I'd Do Next). Keep its structure as the template.
- **Architecture Map node click (P1):** on Repogent, clicking the "Graph" node highlights it orange but the page does NOT scroll to the "Graph" step, despite the instruction "Click a node to scroll to its detailed section below." Fix the scroll target. (Other projects' maps not tested — verify all five in Phase 6.)
- **Findly trade-off text truncated (P1):** "Increases latency (max 3 revisions); requires careful prompt engineering for critic" — ends mid-phrase. Correct to "…for the critic agent".
- **Findly "Finalize (x3)" (P2):** cryptic. Replace with "Finalize (up to 3 revisions)".
- **Ombre + Biz "Architecture Map" (P2):** both duplicate the map under "Solution", and the map is really a site map (Ombre: Hero → Collection → Atelier → Journal → Cart). Rename to "Site Map" / "User Flow" and show it once.
- **Ombre / Biz claims as fact (P1):** "4 signature extraits; 400 units/batch across 3 salons" and the BizTrade claims are presented as fact for what appear to be concept/demo projects. Add a "Concept project" label to both case studies (and cards) so a recruiter is never misled.
- **Repogent heading wrap (P2):** a heading wraps with "Agent" orphaned alone on a line. Fix with a non-breaking treatment or shorter heading.
- **MediConnect case study (P1, deferred):** it describes the old consultancy product, which is being rebuilt as a health-document companion. Do NOT rewrite it in this pass — only fix its broken screenshot. The rebuild will replace the case study.

---

# PART 3 — Hero Section Fix

## 3.A Name spacing — VERIFIED, and it is not a word-spacing problem

**What the audit found (desktop 1919px):** the name is NOT on one line. "Abhishek" (upright white serif) sits on line 1 and "Kumar" (italic orange serif) on line 2, with roughly 50–70px of dead vertical space between "Abhishek"'s baseline and "Kumar"'s cap height — about 0.4em of empty space. The two words read as two separate stacked titles, not one name. The italic "Kumar" also renders optically smaller/lighter than "Abhishek", so it looks like a subtitle. There is no horizontal word-spacing problem at all, because there is no horizontal space: the words are separated by a line break.

**Why it looks wrong:** a two-line display name needs tight, deliberate leading to read as one unit. The display heading's loose line-height plus likely extra spacing between the lines opens a gap that breaks the name apart, and the italic second line's smaller optical size reinforces the "subtitle" reading.

**Exact correction (recommended — one line):** put the name on one line — "Abhishek Kumar" at one size, with "Kumar" in italic orange inline (`<span>` inside the same heading, no `<br>`, no block wrapper). One line at desktop widths; allow the natural wrap only below ~640px, where the two words may stack with line-height 1.0.

**If the two-line stack is intentional:** set the heading line-height to ~0.9–0.95, remove any margin/padding between the two lines, and match the two words' cap heights (increase "Kumar" size or reduce "Abhishek" until their cap heights match visually). Verify with a 2× close crop at 1919px and at 390px before calling it fixed. (Note: Audit v4 on 16 Nov found the desktop name clean — the current stacking may be a regression in the deployed build. Phase 0 must confirm which build is live.)

**Mobile note:** the mobile hero name was NOT verified in any audit (no device emulation available in the browser runs). OpenCode must reproduce-then-fix at 390px locally; do not change the desktop headline to fix a mobile-only problem.

## 3.B Banner / tagline typo — NOT in the hero; the real defect is one section below

The hero's own lines contain no misspelling: the pill reads "SEEKING AI ENGINEER ROLES — KANPUR, INDIA" and the line under the name reads "AI ENGINEER | FULL-STACK ENGINEER". The genuine incorrect sentence is in the Origin section immediately below the hero:

- **Existing (verbatim):** "What I then combined both skill sets into my own projects: agents with state machines, quality gates and streaming interfaces."
- **Problem:** "What I then combined…" is not a grammatical sentence — a "What…" clause needs a main clause, and the colon + noun phrase does not complete it.
- **Replacement:** "I then combined both skill sets into my own projects: agents with state machines, quality gates and streaming interfaces."
- **Why better:** same words, same meaning, now a complete sentence. No rewrite of the surrounding paragraph is needed.

A second typographic defect at the bottom-right of the hero: "PORTFOLIO —VOL.01" (missing space after the em dash) → "PORTFOLIO — VOL. 01".

## 3.C Proposed hero copy (complete)

Keep the structure; fix the name, the hyphenation, and the stat grid. Do not add any new claim.

- **Pill:** SEEKING AI ENGINEER ROLES — KANPUR, INDIA *(unchanged)*
- **Name:** Abhishek Kumar *(one line; "Kumar" italic orange inline)*
- **Role line:** AI ENGINEER | FULL-STACK ENGINEER *(unchanged)*
- **Paragraph (existing → proposed):** "I build LLM products end to end: RAG pipelines and multi-agent LangGraph workflows, plus the React and FastAPI apps around them." → "I build LLM products end-to-end: RAG pipelines and multi-agent LangGraph workflows, plus the React and FastAPI apps around them." (Hyphenation only. Second sentence unchanged: "B.Tech (CSE, AI & ML) student with 1.5+ years of experience, looking for my first full-time AI Engineer role." — but if the Planto "AI Engineer, Mar 2025–Present" row is confirmed real, this sentence must change to reflect a current role; see Part 4, row C-04.)
- **Stats (5, balanced grid — verify labels in `content/index.ts` first):** 1.5+ YEARS IN SOFTWARE · +35% RELEVANCE · −30% LATENCY · 62 → 91 LIGHTHOUSE PERF GAIN · 2 AI AGENT PRODUCTS SHIPPED. (Label fix: "2 Shipped AI AGENT PRODUCTS" → "2 AI AGENT PRODUCTS SHIPPED" — "Shipped" as a count label reads wrong.) If the browser-observed labels ("8+ PROJECTS SHIPPED", "35% AI COPILOT") turn out to be the live ones, use those only with the user's confirmation of each number.
- **CTAs (unchanged):** EXPLORE → #artifacts · CONTACT FORM → #contact-form · RÉSUMÉ (/resume.pdf) · CONTACT (mailto). All verified working.
- **Layout fixes:** 5-column stat grid on desktop (no orphan 5th stat); stat card empty black area eliminated; name on one line; "PORTFOLIO — VOL. 01" spaced correctly.


---

# PART 4 — Content Rewrite Blueprint

Every change below shows existing text exactly as observed, the problem, the full replacement, and the reason. Nothing here invents a metric, role, or achievement. Rows marked **[CONFIRM]** need the user's answer before OpenCode applies them.

| ID | Section | Current content (verbatim) | Problem | Proposed content | Reason |
|---|---|---|---|---|---|
| C-01 | Origin | "What I then combined both skill sets into my own projects: agents with state machines, quality gates and streaming interfaces." | Ungrammatical — a "What…" clause with no main clause. The most visible copy error on the site (first screen after the hero). | "I then combined both skill sets into my own projects: agents with state machines, quality gates and streaming interfaces." | Same words, now a complete sentence. |
| C-02 | Hero paragraph | "I build LLM products end to end: RAG pipelines and multi-agent LangGraph workflows…" | "end to end" as an adjective needs hyphens. | "I build LLM products end-to-end: RAG pipelines and multi-agent LangGraph workflows…" | Correct compound adjective; nothing else changes. |
| C-03 | Hero stats | "2 Shipped AI AGENT PRODUCTS" | "Shipped" as a count label reads wrong. | "2 AI AGENT PRODUCTS SHIPPED" | Natural word order for a stat label. |
| C-04 | Hero paragraph + Experience **[CONFIRM]** | "looking for my first full-time AI Engineer role." / "NOW / AI Engineer & Full-Stack Builder / SEEKING FULL-TIME AI ENGINEER ROLES" | Contradicts the browser-observed "AI Engineer, Planto AI, Mar 2025–Present" row. If that role is real, "first full-time role" is false and actively harms him. | If the Planto role is confirmed: hero becomes "AI Engineer at Planto AI — building [copilot work]." and the NOW row becomes the Planto role. If not confirmed: delete the Planto AI Engineer row entirely and keep the current sentence. | A hiring manager will check the current-role claim first. It must be true or absent — never ambiguous. |
| C-05 | Experience / Epilogue | "Reduced LLM response time by 35% and cut latency by 30% on an AI copilot at Planto AI" (one row) vs "Improved response relevance by 35% and cut latency by 30%" (another row + hero + Epilogue) | Same work, two different claims. One of them is wrong. | Canonical pair everywhere: "+35% response relevance, −30% latency". Delete the "response time −35%" variant from every surface. | One claim, repeated identically, is credible. Two conflicting claims read as invented numbers. |
| C-06 | Experience / Epilogue | "shipped deployed projects including Repogent AI…" | Redundant ("shipped" + "deployed"). | "shipped projects including Repogent AI…" | Tighter, same meaning. |
| C-07 | Experience timeline | Stage 3 header: "Diploma final year + B.Tech (lateral entry)" with no date range | Every other stage has a range; this one reads as a label, not a stage. | Stage 3: range "2023 — 2024", title "Diploma final year + B.Tech transition", description keeps "(lateral entry)". | Consistency across the timeline; the lateral-entry fact is preserved. |
| C-08 | Experience | "NOW / AI Engineer & Full-Stack Builder / SEEKING FULL-TIME AI ENGINEER ROLES" as a job row | A status line dressed as a job. | Restyle as a status banner above the list ("Currently: seeking full-time AI Engineer roles") or delete it — the hero already states it. | Job rows should be jobs. A fake row invites a "what is this?" question in an interview. |
| C-09 | Experience | "7.13 CGPA through 6th semester" (B.Tech, Mar 2024–Mar 2027) | "Through 6th semester" against a Mar 2024 start is confusing without a year anchor. | "7.13 CGPA (through 6th semester, 2026)" | Anchors the claim in time; same fact. |
| C-10 | Experience | Diploma Jul 2021–Jul 2024; B.Tech Mar 2024–Mar 2027 | 4-month overlap unexplained. | B.Tech row: add "(via lateral entry, Mar 2024)" to the first bullet. | One clause removes the apparent contradiction. |
| C-11 | Hero / footer | Hero: "PORTFOLIO —VOL.01" | Missing space after the em dash. | "PORTFOLIO — VOL. 01" | Typographic correctness in the largest display text. |
| C-12 | Footer | "OPEN TO AI ENGINEER ROLES — KANPUR / REMOTE" vs hero "KANPUR, INDIA" | Two location wordings on one page. | Standardise on "KANPUR, INDIA (REMOTE)" everywhere. | One location, stated once, everywhere. |
| C-13 | Findly case study | "Increases latency (max 3 revisions); requires careful prompt engineering for critic" | Truncated mid-phrase. | "Increases latency (max 3 revisions); requires careful prompt engineering for the critic agent." | Completes the sentence. |
| C-14 | Findly pipeline | "Finalize (x3)" | Cryptic — a recruiter cannot decode "(x3)". | "Finalize (up to 3 revisions)" | Says what it means; matches the "max 3 revisions" claim elsewhere. |
| C-15 | Ombre / Biz case studies | "Architecture Map" (Hero → Collection → Atelier → Journal → Cart) | It is a site map, not an architecture map, and it is duplicated under "Solution". | Rename to "Site Map" (Ombre) / "User Flow" (Biz); show once, under Solution only. | Correct labelling; removes the duplication. |
| C-16 | Ombre / Biz cards + case studies | "4 signature extraits; 400 units/batch across 3 salons" presented as fact; BizTrade claims presented as fact | These read as real businesses. If they are concept/demo projects, presenting them as fact misleads. | Add a "Concept project" label to both cards and case-study headers. | Honesty that costs nothing and protects credibility. |
| C-17 | Repogent case-study heading | Heading wraps with "Agent" orphaned alone on a line | Orphaned word in a display heading. | Shorten the heading or set a non-breaking treatment so "Agent" does not orphan. | Clean typography on the strongest page. |
| C-18 | Biz résumé vs site **[CONFIRM]** | Portfolio: "Frontend Developer, Dec 2024–Feb 2026". Résumé: same. LinkedIn PDF (earlier): Frontend Intern Dec 2024–Aug 2025 → Frontend Developer Intern Aug 2025–Mar 2026. | Three surfaces disagree on title and dates. | User confirms one title + one range; apply it identically to portfolio, résumé, and LinkedIn. | A background check that finds three different job histories is a failed check. |
| C-19 | Résumé PDF | Biz location "Pune, India (Remote)"; site says "Remote" only | Same job, two locations. | Use the confirmed location on both (likely "Remote"). | Same rule as C-18. |
| C-20 | MediConnect card | "Full-stack healthcare appointment platform…" | Accurate for the old product, which is being rebuilt. | No rewrite in this pass. Fix the screenshot only; the rebuild replaces this case study. | Rewriting copy for a product about to be replaced is wasted work. |

**Copy that is already strong — do not change:** the hero paragraph (apart from C-02), the Origin first paragraph, the Repogent case-study structure and "What I'd Do Next" lines, the Arsenal section, the Epilogue paragraph (apart from C-05/C-06). The stylised section titles ("Where the craft was forged.", "Tools of the trade.", "Selected artifacts. Built to be used.") are deliberate voice, not generic copy — keep them.

**Content gaps (missing, not wrong):** (1) No "currently" line anywhere except the NOW row — if the Planto role is confirmed, the hero and Epilogue should state it. (2) No outcomes/metrics on the Ombre or Biz case studies beyond Lighthouse numbers — acceptable for concept/client work, but do not invent any. (3) No mention of the Repogent MCP server or Jira/Slack integrations on the homepage card — add one clause to the Repogent card's Solution line if space allows ("…plus an MCP server over analysed repos"), since that is the differentiator; verify against the live product first.

---

# PART 5 — Design & UX Audit

## 5.1 Layout & spacing

| ID | Location | Issue | Fix |
|---|---|---|---|
| D-01 | Hero stats card | 5th stat wraps alone onto row 2, leaving ~35–40% empty black space. | 5-column grid on desktop; 3+2 balanced split on tablet; stacked list on mobile. Verify at 1919px and 1440px. |
| D-02 | Hero "2 Shipped" stat card (Audit v5) | Large empty black area below the stat text. | Same fix as D-01 (grid balance); if the card still has dead space, reduce card padding. |
| D-03 | Arsenal section bottom | Large empty dark bands at the bottom of the section. | Reduce section bottom padding to py-16/md:py-20 (site-wide spacing rule, see D-07). |
| D-04 | Section spacing (site-wide) | Spacing bands ~200px+ between sections. | Standardise section padding to py-16 / md:py-20. |
| D-05 | Glow orbs | Present only in Hero / Origin / Epilogue (Audit v4/v5). | One subtle orb per section (rgba(249,94,20,.10), blur 130px), never over text. |
| D-06 | Contact form fields | NAME and EMAIL ~75px tall — very tall and sparse. | Normal input height (~52–56px), consistent padding. |
| D-07 | Footer wordmark | Clipped at right edge (final "R" cut off at 1919px). | Container-query sizing (cqi) + CSS mask fade + aria-hidden. Ghost ~#262320 on #141312. |

## 5.2 Typography

| ID | Location | Issue | Fix |
|---|---|---|---|
| D-08 | Hero name | Two-line stack with ~50–70px dead space; "Kumar" looks smaller/like a subtitle. | One line (Part 3.A); fallback tight stack line-height 0.9–0.95, matched cap heights. |
| D-09 | H1 line-height | Audit v4 found italic 2nd-line ascenders crossing 1st-line descenders in 4/5 case studies + 2 homepage headings; fixed on desktop in the 16 Nov deploy for Repogent + MediConnect + homepage headings. | OpenCode must spot-check the remaining three case-study H1s (Findly, Ombre, Biz) and confirm the fix held in the current build. |
| D-10 | Repogent case-study heading | "Agent" orphaned alone on a line. | Shorten heading or non-breaking treatment (C-17). |
| D-11 | DOM whitespace | Joined words for screen readers / copy-paste across the site ("SEEKINGAI…", "pipelinesandmulti-agent"). | Explicit spaces between spans site-wide + copy-paste smoke test. |
| D-12 | Small orange text | Orange (#F95E14/#FF5722) on #141312 for micro-labels — check contrast. | Keep orange for labels ≥11px bold; body copy stays #CBC6BF/#F5F3EF. Verify contrast ≥4.5:1 for all small text. |

## 5.3 Components & consistency

| ID | Location | Issue | Fix |
|---|---|---|---|
| D-13 | SEND MESSAGE button | Envelope icon detached from centred text. | Inline flex layout: icon + label as one flex row, centred together. |
| D-14 | Email row icon button | Unnamed icon-only button (no accessible name). | Add aria-label ("Open email app" or equivalent). |
| D-15 | Logo link | href="#" instead of "/". | href="/". |
| D-16 | Project card buttons | 3-button rows (LIVE DEMO / GITHUB / CASE STUDY) — desktop fits; ≤390px collision was found in the 16 Nov investigation and must be re-verified. | Stack or wrap buttons below 390px; verify in Phase 5. |
| D-17 | Architecture Map (Repogent) | Node click highlights but does not scroll to the step. | Fix scroll targets for all five maps; verify each. |
| D-18 | Case-study diagrams | Repogent diagram wrapped ("Chat/Scan" alone on 2nd line) in earlier audits; Findly "(x3)" cryptic (C-14). | Prevent orphan wraps in diagram strips (non-breaking spans / smaller type on narrow widths). |
| D-19 | Header | Vanishes on scroll (Audit v5: hide-on-scroll-down, show-on-scroll-up, only orange progress line remains). Not re-verified in this audit. | Solid header (bg-background/95 + blur), show on scroll-up, always visible at top. Confirm current behaviour in Phase 0. |
| D-20 | Mobile menu | Unusable at 390/360/768 in the 16 Nov investigation (transparent overlay, links behind hero, buttons overlapping). NOT verified in any audit since — no emulation available. | OpenCode must reproduce-then-fix locally at 390px. Do not ship a mobile fix that was only verified on desktop. |

## 5.4 Images & screenshots

| ID | Location | Issue | Fix |
|---|---|---|---|
| D-21 | Repogent + MediConnect images | Broken in all three places each (card, case-study hero, screenshots section). | Diagnose first: files in `public/screenshots/` in tree/git? Exact case-sensitive filenames in `content/index.ts`? Network 404 vs decode error? Verified files already exist on disk — do NOT re-capture Repogent or MediConnect. |
| D-22 | Findly image | Renders but shows an empty-state dashboard (all "0" counts). | Replace with verified `prompt6-ready/findly-cropped.png` (completed run, 2560×920, black void removed). Do NOT use uncropped `findly.png`. |
| D-23 | Biz image | Renders, but the live card shows promo banners; the file on disk (`biz-trade-mart.png`) still contains a promo banner in its bottom half. | Replace with verified `prompt6-ready/biz-trade-mart-catalogue.png` (catalogue/product grid, no banner). Do NOT use `biz-trade-mart.png`. |
| D-24 | Case-study hero images | Load slowly (Findly/Ombre/Biz "pending" on first sample). | Add explicit width/height, `priority` on the hero image, and confirm the files are sensibly sized (no multi-MB PNGs where a compressed image would do). |
| D-25 | Ombre image | Renders well (large, clear). Black bands are the site's own hero design. | Keep as-is. |

## 5.5 Motion & atmosphere

- The existing motion is quiet and appropriate (entrance fades, scroll progress, hover states). Do not add GSAP/Lenis or any new motion library in this pass — the 16 Nov blueprint's "quiet editorial motion" direction was for a later redesign, not for this fix pass.
- Hero entrance starts at opacity 0 (known from the project map) — confirm it never leaves content invisible if animation fails (add a no-JS / reduced-motion fallback so content is visible by default).
- Respect `prefers-reduced-motion` throughout; the auto-advance behaviour of the old carousel is gone with the old site and must not return.

---

# PART 6 — Project Showcase Research

## 6.1 The user's reference: anjyfade.vercel.app — verified by visual inspection

AJ (Anjolaoluwa Onifade), Frontend Engineer, Lagos. Homepage → "Products I've Built" → /work/ archive (8 projects) → "Case File" pages.

**Structure:** image-first cards in a grid — 2 columns on the homepage (4 featured), 3 columns in the archive (8 total). Card = large full-bleed product screenshot, title in bold white over a dark gradient fade at the bottom, category + year ("Lead Management • 2025-2026"), single-line tech string. The whole card is one link ("Open Case File for …"). No live-demo or GitHub link on any card — the only destination is the case study.

**Case Files:** long chaptered documents with a sticky left "Case File Index" (01 Overview, 02 The Product, 03 Frontend Implementation, 04 Built in Motion, 05 Technical Notes, 06 Interface Showcase, 07 Stack), a 4-column meta table (Product Type / Year / Role / Status), one orange "View Website" pill, a full-width poster screenshot, numbered sections, an "Interface Showcase" carousel (arrows, dots, "04/05" counter, "FIG:" captions), and a stack-pill row. EasyGas (private client platform) honestly shows "Private Client Platform · Restricted Access" with no live link.

**What works:** image-first cards are instantly scannable; featured-4 vs archive-8 gives a short pitch plus a complete record; the sticky chapter index makes long case studies navigable; real screenshots + interaction video beat mockups; the meta table and the honest "Restricted Access" treatment are credible; the theme is already warm-dark with an orange-red accent in the same family as #F95E14, so the visual system transfers.

**Weaknesses (all observed):** (a) descriptions truncated to one line with "…" on archive cards and absent entirely on homepage cards — projects cannot be compared without opening each case file; (b) tech pills and the "OPEN CASE FILE" CTA appear only on hover — invisible at rest, undiscoverable by touch/keyboard; (c) no filtering/sorting in the archive; (d) no per-project GitHub links and **no outcomes/metrics anywhere** in the case files read; (e) no next/previous-project navigation — the reader dead-ends at the footer; (f) visual collisions (orange "FEATURED" label overlapping screenshot text; screenshot headline duplicating the card title); (g) **no slot for model, dataset, evaluation, latency/accuracy, architecture, or demo content** — the template assumes a shipped web product with UI screenshots; (h) reliability: the first homepage load rendered as a blank white page until a manual reload; (i) a large autoplaying product video sits between the hero and the work, delaying the showcase.

**Verdict on the reference:** take the framing ("Products I've Built" — shipped products, not exercises), the case study behind every project, the sticky chapter index, the meta table, and the honest restricted-access treatment. Do NOT copy the card structure (visual-led, hides the engineering), the hover-hidden information, or the casual homepage tone (anime section, quote). For AI work specifically, anjyfade's template is the wrong skeleton — Repogent and Findly sell on invisible engineering (LangGraph state machines, retrieval quality, quality gates, MCP), which a screenshot-led gallery cannot carry.

## 6.2 New references found (beyond the 12 from the 16 Nov audit)

All URLs verified by opening or by search-result page text on 27 Nov 2026. Numbers quoted are the referenced sites' own published claims, not Abhishek's — none may be reused in his copy.

| # | Who / URL | Pattern | Steal this |
|---|---|---|---|
| N1 | Somay Kousis, AI Engineer — https://portfolio-sable-psi-56.vercel.app/ | "Selected Systems": numbered entries, category + year + title + problem-first 2–3 sentence description + mono stack chips + "Read case study". A "Proof" strip above: 3 numbered hard claims. Rule: "written for a fast scan first, then a deeper read: problem, approach, system, stack, and proof." | Scan-first/deep-second contract; problem-first descriptions; a Proof strip above the projects. |
| N2 | Hari Neni, Enterprise AI/Cloud Engineer — https://www.harineni.com/ | "Selected work" (4 systems, one line each) + numbered **capability index** (01 LangGraph Agent Workflow, 02 RAG Knowledge Assistant…) + "Advanced depth" sections ending in **Evidence** bullet lists + notebook-style pages (code + output + diagrams) + a live LangGraph workflow demo with trace view. | Capability index as a second lens; "Evidence" bullets under every claim; notebook-style technical pages as the deep layer. |
| N3 | Ofer Blutrich, AI Product Builder — https://oferblutrich.vercel.app/ | "Agent Systems — The receipts": **Architecture → Orchestration move → Outcome**, quantified outcomes. | The Architecture / Orchestration move / Outcome skeleton — the best AI-specific per-project template found. Maps directly to Repogent/Findly. |
| N4 | AJ Barnett, Product Engineer — https://www.ajbarnett.tech/work | Fixed case-study skeleton: **Challenge → Role → Approach (bullets) → Impact → Lessons (one quotable line)** + real screenshot + stack chips + metric chips. | The 5-part case-study skeleton + closing "Lessons" line — the strongest case-study template found. |
| N5 | Siva Sai Smaran, AI Agents/RAG builder — https://smaran-portfolio.vercel.app/ | "Stuff I Built": expandable "+" bullets of engineering decisions (e.g. "hybrid retrieval: Qdrant dense + BM25 sparse") + stack chips. Closest peer profile to Abhishek. | Expandable engineering-decision bullets inside the showcase. |
| N6 | Aritra Jana, Full Stack AI Engineer — https://aj-portfolio-kappa.vercel.app/ | "SELECTED_WORK_ARCHIVE": terminal aesthetic; category tag (e.g. `[CLINICAL_AI] LIVE`) + title + one technical sentence + mono stack tags; research vector called out separately ("AGENTIC WORKFLOWS + MCP"). | Category tags as positioning; mono stack tags; a separately called-out "research vector". |
| N7 | Abhishek Singh, GenAI Engineer — https://portfolio.abhishekthatguy.in/ | "Flagship Projects": role + date line ("Founder, Product Architect & Full-Stack AI Engineer · 2026–Present"), Key Features bullets, one-line Stack. | Role/date line per project — proves ownership (matters for a fresher). |
| N8 | Ashfaq Nabi, Full-Stack & AI Engineer — https://ai-developer-portfolio-ten.vercel.app/ | "Selected Work — Products I've built, end to end": featured project uses **Problem → Solution** blocks; the rest are compact cards. | Problem → Solution as the per-project unit — the simplest credible structure. |
| N9 | Ambuj Singh, Frontend Engineer — https://aj-7portfolio.vercel.app/projects | "Selected Works" grid: category tag + title + 2–3 sentence description + stack chips with "+5" overflow. | The "+N" stack overflow pattern — keeps cards tidy without hiding the stack. |
| N10 | Jana Trpkovska, Junior Full-Stack Developer — https://jana-portfolio-sigma.vercel.app/ | "Selected Projects": context tag (Solo, Team, University, Hackathon MVP) + explicit **"My role"** line per project. | Context tag + "My role" line — cheap, high-trust; directly applicable to Biz (client work) vs Repogent (solo). |
| N11 | Ernest Ochuko Okpako — https://ernesterioo.vercel.app/work | Numbered editorial chapters (01–05): category + year, title, description, Key Features, Live Demo / GitHub / Case Study links, embedded product-UI mockup inside the chapter. | Numbered chapters + embedded UI inside the chapter — closest structural cousin to the recommended direction. |
| N12 | Amitry Project Grid demo — https://demo.amitry.de/ | Browser-frame cards (macOS/Safari, dark browser, phone, frameless) with **hover-scroll**: the full-page screenshot scrolls inside the frame on hover, auto-plays on touch, respects reduced motion. | Validates browser-frame + hover-scroll as an established pattern; the dark-browser frame fits a dark portfolio. |

Prior 12 references (16 Nov audit, not re-reported here): Mat Voyce, Brittany Chiang, Paco Coursey, Rauno Freiberg, Andrew McCarthy, Tania Rascia, Leland Jansen, La Playa, Big Wordmark Footer, 21st.dev components, GSAP ScrollTrigger showcase, Behance AI case studies. Full detail in `~/workspace/your_files/PORTFOLIO_TRANSFORMATION_BLUEPRINT.md` Part 7.

## 6.3 Comparison of six showcase directions

| Direction | Recruiter 60-sec scan | Proves AI engineering | Mobile | Visual premium | Build cost | Fit with book/Scenes identity |
|---|---|---|---|---|---|---|
| A. Editorial chapters | ★★★★★ | ★★★★☆ | ★★★★☆ | ★★★★☆ | Medium | ★★★★★ native |
| B. Premium visual case studies | ★★★☆☆ | ★★☆☆☆ | ★★★★☆ | ★★★★★ | Low–Med | ★★★☆☆ |
| C. Proof-first technical index | ★★★★★ | ★★★☆☆ | ★★★★★ | ★★☆☆☆ | Low | ★★★☆☆ |
| D. Interactive gallery | ★★★☆☆ | ★★★☆☆ | ★★☆☆☆ | ★★★★★ | High | ★★★☆☆ |
| E. Minimal typographic index | ★★★☆☆ | ★☆☆☆☆ | ★★★★★ | ★★★☆☆ | Very low | ★★☆☆☆ |
| F. Agent-systems receipts | ★★★★☆ | ★★★★★ | ★★★★☆ | ★★★☆☆ | Low | ★★★★☆ (AI flagships) |

- **A — Editorial storytelling chapters.** Five systems as five chapters; alternating 60/40 image/text; serif chapter numbers; architecture strip under a browser-chrome frame. Best recruiter story arc; native to the book identity; medium build cost (mostly layout + content).
- **B — Premium visual case studies.** Large screenshots dominate; index is quiet; case study does the talking. **Fatal for this portfolio's AI work:** Repogent/Findly value is in pipelines, retrieval quality, and quality gates — none of which a screenshot shows. A recruiter sees a dashboard, not engineering.
- **C — Proof-first technical index.** Numbered rows, problem-first one-liners, metric chips, repo links. Fastest scan, most credible tone — but too terse for a final-year candidate: it assumes extraordinary proof numbers Abhishek does not have, and risks reading as a résumé table.
- **D — Interactive gallery.** Hover-swap previews, hover-scroll frames, sticky scroll. Most memorable on desktop — but hover does not exist on mobile, where recruiters open the link; heavy JS risks the Lighthouse budget; hardest to maintain.
- **E — Minimal typographic index.** Radical restraint, type-driven rows. Most elegant and cheapest — but removes the visual proof that five shipped products exist. For a fresher, that proof is the whole argument.
- **F — Agent-systems receipts.** Architecture → Orchestration move → Outcome per project. The most AI-specific pattern found; strongest "thinks like an engineer" signal. Not a full layout on its own — it needs a host layout — and it only fits the two agent systems; forcing it onto Ombre/Biz would be artificial.

## 6.4 Decision

**Build Direction A — editorial storytelling chapters — and use Direction F as the content skeleton for the two AI flagships inside those chapters.**

Why A beats the alternatives: vs B, A shows the pipeline strip and the decisions on the homepage itself — for AI hiring, the diagram is the product shot. Vs C, A earns the same credibility through narrative + architecture instead of through scale metrics he cannot honestly claim. Vs D, D's wow dies on mobile and risks the Lighthouse budget — take D's single cheapest idea (hover-scroll inside the browser frame) as a micro-interaction inside A, not as the organising principle. Vs E, E removes the visual proof that five shipped products exist. Vs F alone, F is a content template, not a layout, and only fits the two agent systems — A is the layout that hosts F where it belongs and gives Ombre/Biz an honest visual-led chapter instead.

**Answers to the mission's ten decision questions (Section 9):** (1) Keep the current showcase structure? No — keep its order and its Problem → Solution → Result content, but rebuild its presentation as chapters. (2) Redesign it completely? No — a presentation rebuild, not a from-scratch redesign; the identity, order, and content spine stay. (3) Take inspiration from the demo link? Yes, selectively (see 6.1). (4) Best aspects of anjyfade: "Products I've Built" framing, a case study behind every project, the sticky chapter index, the meta table, honest restricted-access treatment. (5) Avoid copying: the visual-led card structure, hover-hidden tech pills and CTAs, truncated descriptions, no metrics, no prev/next, no per-project GitHub links, the autoplay video delay, the casual homepage tone. (6) Better real-world showcase: the A+F combination above — no single reference beats it for this portfolio, because no single reference is built for AI-agent systems. (7) Direction: A with F inside. (8) Why: see the paragraph above. (9) Fit: Scene 03 already is "Artifacts" — the chapters are the same section, rebuilt; tokens, type, and section order do not change. (10) Improvement without inconsistency: the redesign uses only existing tokens (bg #141312, accent #F95E14/#FF5722, Newsreader + JetBrains Mono, hairlines, orbs) and the existing chapter numbering; nothing new is introduced visually except the browser-chrome frame and the architecture strip, both already present in miniature on the current cards.


---

# PART 7 — Final Project Showcase Design (exact spec for OpenCode)

## 7.1 Layout — "Five systems, shipped" as five editorial chapters

Scene 03 keeps its heading ("Five systems, shipped." + the existing subline) and becomes five full-width chapters in this fixed order: **1 Repogent AI, 2 Findly.AI, 3 MediConnect, 4 Ombre & Ash, 5 Biz Trade Mart.** Chapters alternate: odd chapters visual-left / text-right, even chapters text-left / visual-right (60% visual / 40% text on desktop ≥1024px). Hairline separators (#211F1E) between chapters. Chapter number in Newsreader ("No. 01" etc.) + category micro-label in JetBrains Mono ("AI AGENT SYSTEM", "AI AGENT SYSTEM", "FULL-STACK PROJECT", "E-COMMERCE / BRAND SITE", "B2B MARKETPLACE").

## 7.2 Screenshot treatment — browser-chrome frames

- Every chapter's screenshot sits in a **dark browser-chrome frame**: three dots, and the real live URL in the address bar (repogent.vercel.app, findly-ai-rosy.vercel.app, e-consultancy.onrender.com, ombre-ash-perfumes.vercel.app, www.biztrademart.com). The frame is the proof the product is real and live.
- **Architecture strip directly under the frame**, in mono type, using the existing pipeline strings: Repogent "Repo → AST Parse → Graph → Chat/Scan"; Findly "Query → Decompose → Crawl → Synthesize → Quality Gate ≥7 → Finalize (up to 3 revisions)"; MediConnect "Patient → Search → Book → Consult → Record → Pay"; Ombre "Hero → Collection → Atelier → Journal → Cart"; Biz "Catalogue → Cart → Escrow/Order → Dashboard". Strips must not truncate ("Gen", "(x3)") or orphan-wrap ("Chat/Scan" alone on a line) — use non-breaking spans and allow horizontal scroll on very narrow widths rather than wrapping mid-token.
- **Hover-scroll (optional micro-interaction, from Direction D):** on desktop hover, the full-page screenshot scrolls slowly inside the frame; on touch it auto-plays once; respects `prefers-reduced-motion` (static frame). If this proves fiddly, ship the static frame first — the frame is required, the scroll is not.
- Screenshots (verified files — use exactly these, in `public/screenshots/`):
  - repogent.png — graph + chat ("59 files | 125 dependencies"). Bottom edge cuts the Chat panel mid-way; usable.
  - prompt6-ready/findly-cropped.png — completed run (Total Runs 1, Avg Score 8.0, Score 8, 186 words, 6 sources), 2560×920. Do NOT use uncropped findly.png (680px black void).
  - mediconnect.png — booking-form crop. Top edge cuts the Phone label; usable.
  - ombre-ash.png — full-width hero. Black bands are the site's own hero design; keep.
  - prompt6-ready/biz-trade-mart-catalogue.png — Trending Categories + Featured Products grid, no promo banner. Do NOT use biz-trade-mart.png (banner in bottom half).

## 7.3 Text block — what each chapter shows (and does not show)

Per chapter, in order: chapter number + category label → project title (Newsreader) → **context tag + "My role" line** (Repogent: Solo · "Designed and built end-to-end"; Findly: Solo · same; MediConnect: Solo · same; Ombre: Solo concept · "Designed and built as a concept storefront"; Biz: Client work · "Frontend Developer, Dec 2024–Feb 2026") → Problem (1–2 lines) → Solution (1–2 lines) → Result (1 line) → **2–3 proof chips with verified numbers only** (e.g. Repogent "<60s parse · 500+ files"; Findly "8-node LangGraph · quality gate ≥7 · max 3 revisions"; MediConnect "sub-100ms queries"; Ombre "4 signature extraits · 400 units/batch · 3 salons"; Biz "Lighthouse 62→91 · 10+ modules · −35% bug reports") → mono stack chips with "+N" overflow → buttons: LIVE DEMO + GITHUB + CASE STUDY (Ombre and Biz: LIVE DEMO + CASE STUDY only — no GitHub button, no invented repo URL).

**Direction F inside the two AI flagships:** on Repogent and Findly chapters, the Solution block follows the Architecture → Orchestration move → Outcome skeleton: name the architecture (multi-agent LangGraph + ChromaDB / 8-node LangGraph + Tavily + PostgreSQL), name the one decision that mattered (e.g. quality-gated revision loop; retrieval with citations), then the outcome with the verified number. On Ombre and Biz, keep the visual-led Problem → Solution → Result without forcing an agent skeleton.

**What NOT to display:** no hover-hidden information (all tech pills, CTAs, and descriptions visible at rest — the anjyfade failure mode); no truncated descriptions; no invented metrics; no "concept" project presented as a real business (Ombre/Biz carry the Concept label); no auto-advancing carousel.

## 7.4 Navigation, hover, animation

- Scroll is the navigation on the homepage; each chapter's CASE STUDY button goes to its case-study page; case-study pages keep prev/next (already working) and gain a "Back to Artifacts" link (already present).
- Hover: frame lifts slightly (translateY −2px) + border brightens to accent; buttons use the existing orange fill / outline treatment. No other hover effects.
- Animation: quiet scroll-reveal only (existing motion system); no new libraries; `prefers-reduced-motion` respected; content must be visible by default if animation fails.

## 7.5 Typography, spacing, mobile

- Type: Newsreader for chapter numbers/titles; JetBrains Mono for labels, pipeline strips, stack chips, and proof chips; body copy in the existing sans. Orange (#F95E14) reserved for micro-labels, numbers, links, and primary buttons.
- Spacing: chapters py-16 / md:py-20; generous vertical rhythm; one subtle glow orb per chapter at most (rgba(249,94,20,.10), blur 130px).
- Mobile (<768px): single column, frame first, text below; pipeline strip scrolls horizontally rather than wrapping; buttons stack full-width; nothing hidden behind hover.

## 7.6 Case-study structure (all five pages)

Adopt the fixed 5-part skeleton (AJ Barnett, N4) + the scan-first rule (Somay, N1): **Challenge → Role → Approach (bullets) → Impact → Lessons (one quotable line)**, mapped onto the existing Repogent structure (Problem / Solution / How It Works / Decisions & Trade-offs / What I'd Do Next) — keep the Repogent page's section names, apply the same skeleton to the other four. Add, from anjyfade: a **sticky chapter index** on the left (desktop) and a **meta table** at the top (Project Type / Year / Role / Status — e.g. MediConnect "Live demo · Render" / Biz "Client work · Private repo" / Ombre "Concept project"). Add an "Interface Showcase" section with 2–4 captioned screenshots per case study where real screenshots exist (do not reuse the hero image as the only screenshot). Keep prev/next + Back to Artifacts. Keep the Architecture Map, with working node-click scrolling (fix D-17). **Length rule:** a case study should be scannable in 60 seconds (headings + proof chips + meta table) and readable in full in ~3 minutes. Anything longer belongs in a linked deep-dive (notebook-style page, N2) — not in this pass.

## 7.7 Project storytelling — what goes where

| Information | Homepage chapter | Case-study page |
|---|---|---|
| Overview / Problem / Solution / Result | Yes (1–2 lines each) | Yes (expanded) |
| Architecture + the one key decision (F skeleton) | Yes, AI flagships only | Yes, all five |
| Key engineering decisions | No (except the one F decision) | Yes, as bullets |
| Technical challenges + trade-offs | No | Yes ("Decisions & Trade-offs") |
| AI implementation detail (retrieval, gates, eval) | Proof chips only | Yes |
| Features | No | Yes, as a short list |
| Tech stack | Chips (+N overflow) | Full list |
| Screenshots | 1 framed screenshot + architecture strip | Hero + Interface Showcase (2–4 captioned) |
| Results / metrics | Proof chips (verified numbers only) | Impact section |
| Lessons learned | No | Yes, one quotable line |
| Live demo / GitHub links | Yes (Ombre/Biz: live only) | Yes |

---

# PART 8 — Project-by-Project Audit

Order: keep **Repogent → Findly → MediConnect → Ombre → Biz**. It matches the target roles (two AI-agent systems first, then full-stack, then visual/client work) and the narrative (solo systems → client work).

## 8.1 Repogent AI — flagship, keep first

- **Name / visual:** correct. Screenshot is BROKEN in all three places (P0) — fix via D-21 with the verified repogent.png. Live demo https://repogent.vercel.app/ ✓. GitHub: fix the card href to https://github.com/Abhishk-Kumar/Repogent (P0); repo is private by user choice — link stays.
- **Description:** strong. Add one clause to the Solution line naming the differentiator: the MCP server over analysed repos (verify against the live product first; do not add if it is not shipped).
- **Stack:** LangChain, LangGraph, Mistral, Groq API, Python, ChromaDB. Correct as listed.
- **Case study:** the strongest page on the site. Fixes: Architecture Map node-click scroll (D-17), heading orphan "Agent" (C-17). Keep everything else.
- **Value proposition:** clear — "paste a repo, get an architecture map + chat in under 60 seconds." Keep.

## 8.2 Findly.AI — flagship 2, keep second

- **Name / visual:** correct. Screenshot renders but shows an **empty-state dashboard (all "0" counts)** — the weakest image on the site. Replace with prompt6-ready/findly-cropped.png (completed run, Score 8, 186 words, 6 sources).
- **Description:** strong. Fix "Finalize (x3)" → "Finalize (up to 3 revisions)" (C-14) and the truncated trade-off "for critic" → "for the critic agent" (C-13).
- **Stack:** LangGraph, FastAPI, React, TypeScript, Groq Llama-3.3-70B, Tavily, SQLAlchemy. Correct.
- **Live demo:** https://findly-ai-rosy.vercel.app/ — a "rosy" auto-generated Vercel preview subdomain. Consider renaming the Vercel project to a clean subdomain (P2); do not break the live link to do it. GitHub https://github.com/Abhishk-Kumar/Findly-AI ✓ (homepage and case study agree).
- **Case study:** apply the 5-part skeleton (Part 7.6); keep the quality-gate explanation front and centre — it is the differentiator.

## 8.3 MediConnect — keep third, screenshot fix only

- **Name / visual:** the product is being rebuilt as a health-document companion; the card still describes the old consultancy platform. Screenshot is BROKEN in all three places (P0) — fix via D-21 with the verified mediconnect.png (booking-form crop).
- **Description:** do not rewrite in this pass (C-20). The rebuild replaces the case study.
- **Links:** live https://e-consultancy.onrender.com/ ✓; GitHub https://github.com/Abhishk-Kumar/Consultancy-website (repo name is "Consultancy-website", not "MediConnect"). Do not rename the repo in this pass (it breaks links); note it for the rebuild.
- **De-emphasis note:** if the rebuild slips, consider dropping MediConnect to 4th and promoting Ombre — but do not reorder now; the rebuild is the plan.

## 8.4 Ombre & Ash — keep fourth

- **Name / visual:** correct. Screenshot renders well (large, clear perfume hero). Keep.
- **Description:** strong. Add the "Concept project" label (C-16) — the "4 signature extraits; 400 units/batch across 3 salons" claims read as a real business.
- **Stack:** HTML5, CSS3, JavaScript, Tailwind CSS. Correct (plain static site).
- **Links:** live https://ombre-ash-perfumes.vercel.app/ ✓. No GitHub button anywhere — correct (user adds the repo link himself after the Next.js conversion; never invent one).
- **Case study:** rename "Architecture Map" → "Site Map" (C-15); show once; apply the 5-part skeleton.

## 8.5 Biz Trade Mart — keep fifth (client work last)

- **Name / visual:** correct. Screenshot renders on the card but shows promo banners; the file on disk still contains a banner. Replace with prompt6-ready/biz-trade-mart-catalogue.png (catalogue/product grid, no banner).
- **Description:** strong; the Lighthouse 62→91 story is the proof. Keep.
- **Stack:** React.js, Tailwind CSS, REST APIs, Agile/Scrum. Correct.
- **Links:** live https://www.biztrademart.com/ ✓ (real custom domain). GitHub href was NOT individually verified in this audit — OpenCode must confirm the card's GitHub href in Phase 0 and remove it if it points anywhere wrong; client work should carry no public repo link unless the user confirms one. (Do not invent a repo URL.)
- **Case study:** rename "Architecture Map" → "User Flow" (C-15); reconcile Biz title/dates with résumé + LinkedIn (C-18); apply the 5-part skeleton; add the "Client work" context tag (N10).

## 8.6 Projects to remove or de-emphasise

- **Remove none.** All five earn their place. HireLens (on the résumé, https://hirelens-screener.streamlit.app/) is not on this portfolio's homepage — leave it off; five projects is the right count and HireLens would dilute the AI-agent lead. Do not add a sixth project in this pass.

---

# PART 9 — Functionality Audit

Tested live at desktop 1919×998 on 27 Nov 2026 unless marked NOT TESTED. External destinations verified by href only (not loaded), except /resume.pdf (opened).

| Element | Result | Evidence |
|---|---|---|
| Header nav anchors (#origin, #craft, #artifacts, #arsenal, #epilogue) | PASS | Clicking "01 ORIGIN" scrolled 1099px and set URL to /#origin. |
| Logo link | FAIL (minor) | href="#" — should be "/". |
| Hero EXPLORE → #artifacts | PASS | Anchor verified. |
| Hero CONTACT FORM → #contact-form | PASS | Anchor verified. |
| RÉSUMÉ button (header, hero, Epilogue, footer) | PASS | /resume.pdf opened: 1-page PDF, correct header + sections. |
| COPY EMAIL | PASS | Button changed to "✓ COPIED"; "Email copied to clipboard" appeared. |
| Email links (mailto:abhishkdk@gmail.com) | PASS | Href verified (header CONTACT, footer, side nav). |
| Contact form empty-submit validation | PASS | "Name is required.", "Email is required.", "Message is required." with red borders; did not submit. |
| Contact form success path | NOT TESTED | No form submitted, per the audit brief. |
| Case-study buttons (all 5) | PASS | Each opens its full page (/projects/<slug>). Not modals. |
| Case-study prev/next | PASS | Full chain works; last page correctly has no NEXT. |
| BACK TO ARTIFACTS / PREVIOUS links | PASS | Verified on case-study pages. |
| Footer "Repogent AI" case-study link | PASS | Navigated to /projects/repogent-ai. |
| Repogent LIVE DEMO | PASS (href) | https://repogent.vercel.app/ on homepage + case study. |
| Repogent GITHUB | FAIL (href) | Card: github.com/Abhishkdk/repogent; case study: github.com/Abhishk-Kumar/Repogent. Mismatch. |
| Findly LIVE DEMO | PASS (href) | https://findly-ai-rosy.vercel.app/ (preview subdomain — see 8.2). |
| Findly GITHUB | PASS (href) | https://github.com/Abhishk-Kumar/Findly-AI (both places agree). |
| MediConnect LIVE DEMO | PASS (href) | https://e-consultancy.onrender.com/. |
| MediConnect GITHUB | PASS (href) | https://github.com/Abhishk-Kumar/Consultancy-website. |
| Ombre LIVE DEMO | PASS (href) | https://ombre-ash-perfumes.vercel.app/ (all three places agree). |
| Ombre GITHUB | PASS (absent, correct) | No GitHub link anywhere — correct. |
| Biz LIVE DEMO | PASS (href) | https://www.biztrademart.com/ (both places agree). |
| Biz GITHUB | NOT TESTED | Href not individually verified; OpenCode must confirm or remove. |
| Footer GitHub profile | PASS (href) | https://github.com/Abhishk-Kumar. |
| Footer LinkedIn | PASS (href) | https://linkedin.com/in/abhishkatwork. |
| Architecture Map node click (Repogent "Graph") | FAIL | Highlights orange but does not scroll to the step. |
| Architecture Map node clicks (other 4 projects) | NOT TESTED | Only Repogent tested. |
| Hover states | NOT TESTED | Not systematically tested. |
| Mobile menu / mobile layout | NOT TESTED | No device emulation available in the browser runs. |
| Side-nav link hrefs, footer Email/Résumé hrefs | NOT TESTED individually | Same labels as verified links; verify in Phase 6. |
| "Ask AI" chat | NOT TESTED | Do not touch (standing rule). |


---

# PART 10 — Technical / Performance / Accessibility

## 10.1 Observed on the live site (confirmed)

- **Broken images:** Repogent + MediConnect fail to load in all three places each (browser-reported load status, checked repeatedly). Findly/Ombre/Biz render; Biz case-study hero loads slowly (pending on first sample).
- **Slow hero images:** case-study hero images report "pending" on first sample, render on re-sample. No other layout shift observed while scrolling; the page otherwise felt fast.
- **No loading spinners or blank sections** apart from the broken-image boxes.
- **Heading structure (observed):** one H1 (hero name) + section H2s + project H3s — sane. Confirm in code that there is exactly one H1 per page.
- **Form:** honeypot "website" field present; empty validation works client-side.

## 10.2 Suspected — needs source-code verification (OpenCode, Phase 0/6)

- **Why the images break:** most likely missing/misnamed/uncommitted files in `public/screenshots/` or a filename case mismatch in `content/index.ts`. The files on disk are valid PNGs (verified 27 Nov: all five decode). Check in order: (1) files present in tree/git, (2) exact case-sensitive filenames, (3) network 404 vs decode error. Do NOT re-capture Repogent or MediConnect.
- **Hero name stacking cause:** inferred from rendering (loose display line-height + spacing between lines); computed CSS not verified (no DevTools). OpenCode must read the actual styles.
- **Header scroll behaviour:** Audit v5 found hide-on-scroll-down / show-on-scroll-up; this audit did not re-verify. Confirm in code + live.
- **Mobile menu + responsive layouts:** never verified in any audit (no emulation). OpenCode must test 390/360/768/1024 locally.
- **SEO basics (title, meta description, OG tags, sitemap):** not verifiable from the browser runs. Check in code; the 16 Nov fix run reported a 29-URL sitemap on the abhishekbuilds repo — confirm it survived the domain move.
- **Image sizes:** confirm no multi-MB PNGs are served where a compressed image would do; confirm `next/image` widths match display sizes.
- **Stale deploy / cache:** the Origin draft flip-flop + version discrepancy suggest a deploy or CDN cache issue during the audit window. Confirm a single deployed build (Vercel deployment ID) before judging any fix.

## 10.3 Accessibility

- **FAIL — DOM whitespace (P1, site-wide):** words in separate spans have no whitespace in the DOM; screen readers and copy-paste read joined words ("SEEKINGAI ENGINEER ROLES —KANPUR, INDIA", "RAG pipelinesandmulti-agent", "curiosity &obsession", "craftwas", "Tools ofthe trade."). Fix: explicit spaces between spans; add a copy-paste smoke test to the verification checklist.
- **FAIL — unnamed icon-only button (P1):** email row icon button has no accessible name. Add aria-label.
- **Contrast (P2):** verify orange micro-labels (#F95E14/#FF5722 on #141312) meet ≥4.5:1 for small text; body copy (#CBC6BF/#F5F3EF) is fine.
- **Keyboard (NOT TESTED):** tab order, focus visibility, and the Architecture Map node keyboard access were not tested. OpenCode must test keyboard navigation in Phase 6.
- **Reduced motion (P2):** confirm `prefers-reduced-motion` is respected and content is visible by default if entrance animations fail (hero starts at opacity 0 — must never leave content invisible).

---

# PART 11 — Prioritized Implementation Roadmap

## P0 — Critical (fix first; the site is not sendable until these pass)

| ID | Section | Issue | Solution | Outcome | Depends on |
|---|---|---|---|---|---|
| P0-01 | Artifacts | Repogent + MediConnect screenshots broken in all 3 places each | Diagnose `public/screenshots/` presence → filename case in `content/index.ts` → network 404 vs decode; place verified files | Flagship visuals render | Phase 0 verification |
| P0-02 | Artifacts | Repogent GitHub href mismatch (card: Abhishkdk/repogent) | Fix card href to github.com/Abhishk-Kumar/Repogent | One correct repo link everywhere | — |
| P0-03 | Hero | Name stacked with ~50–70px dead space; "Kumar" reads as subtitle | One-line name, "Kumar" italic orange inline (fallback: line-height 0.9–0.95, matched cap heights) | Name reads as one name | Phase 0 (confirm live build) |
| P0-04 | Origin | "What I then combined…" ungrammatical | Replace with "I then combined…" (C-01) | First-screen copy is correct | — |
| P0-05 | Footer | Wordmark clipped (final "R" cut off at 1919px) | Container-query sizing + mask fade + aria-hidden; ghost ~#262320 | Full "ABHISHEK KUMAR" visible | — |
| P0-06 | Experience | "AI Engineer, Planto AI, Mar 2025–Present" row + "8+ PROJECTS SHIPPED" stat seen in one observation only | Phase 0 gate: user confirms or the row/stat is removed; never ship unconfirmed | No false employment claim on the site | User confirmation |
| P0-07 | Header | Vanishes on scroll (per Audit v5; unconfirmed this audit) | Solid bg-background/95 + blur; show on scroll-up; confirm behaviour | Navigation always reachable | Phase 0 |
| P0-08 | Site-wide | DOM whitespace defect (joined words for screen readers / copy-paste) | Explicit spaces between spans everywhere | Site reads correctly to assistive tech | — |
| P0-09 | Artifacts | Findly screenshot is an empty-state dashboard | Replace with prompt6-ready/findly-cropped.png | Flagship 2 shows a real completed run | — |
| P0-10 | Artifacts | Biz screenshot shows promo banners | Replace with prompt6-ready/biz-trade-mart-catalogue.png | Client-work card shows the product, not ads | — |

## P1 — High priority

| ID | Section | Issue | Solution |
|---|---|---|---|
| P1-01 | Hero | "PORTFOLIO —VOL.01" missing space | "PORTFOLIO — VOL. 01" |
| P1-02 | Experience | Planto "+35% relevance" vs "−35% response time" contradiction | Canonical pair +35% / −30% everywhere (C-05) |
| P1-03 | Experience | Timeline stage 3 has no date range | Add "2023 — 2024" (C-07) |
| P1-04 | Experience | NOW row is a status line dressed as a job | Restyle as status banner or delete (C-08) |
| P1-05 | Experience | Diploma/B.Tech 4-month overlap unexplained | Add "(via lateral entry, Mar 2024)" (C-10) |
| P1-06 | Contact | SEND MESSAGE icon detached from text | Inline flex icon + label (D-13) |
| P1-07 | Contact | Unnamed icon-only button in email row | Add aria-label (D-14) |
| P1-08 | Case studies | Repogent Architecture Map node click does not scroll | Fix scroll targets on all five maps (D-17) |
| P1-09 | Case studies | Findly trade-off text truncated ("for critic") | Complete the sentence (C-13) |
| P1-10 | Case studies | Ombre/Biz claims presented as fact | Add "Concept project" labels (C-16) |
| P1-11 | Experience | Biz title/dates disagree across portfolio / résumé / LinkedIn | User confirms one version; apply identically (C-18) |
| P1-12 | Showcase | Scene 03 rebuild as editorial chapters (Part 7) | Direction A + F; browser-chrome frames; architecture strips |

## P2 — Medium priority

| ID | Section | Issue | Solution |
|---|---|---|---|
| P2-01 | Hero | "end to end" unhyphenated | "end-to-end" (C-02) |
| P2-02 | Hero | "2 Shipped AI AGENT PRODUCTS" label | "2 AI AGENT PRODUCTS SHIPPED" (C-03) |
| P2-03 | Experience | "shipped deployed projects" redundant | "shipped projects" (C-06) |
| P2-04 | Experience | "7.13 CGPA through 6th semester" unanchored | Add "(through 6th semester, 2026)" (C-09) |
| P2-05 | Footer | Two location wordings | Standardise "KANPUR, INDIA (REMOTE)" (C-12) |
| P2-06 | Case studies | Findly "Finalize (x3)" cryptic | "Finalize (up to 3 revisions)" (C-14) |
| P2-07 | Case studies | Ombre/Biz "Architecture Map" is a site map, duplicated | Rename + show once (C-15) |
| P2-08 | Case studies | Repogent heading orphans "Agent" | Shorten / non-breaking treatment (C-17) |
| P2-09 | Header | Logo href="#" | href="/" (D-15) |
| P2-10 | Contact | Form fields ~75px tall, sparse | Normal input height ~52–56px (D-06) |
| P2-11 | Design | Section spacing ~200px+; orbs only in 3 sections | py-16/md:py-20 site-wide; one subtle orb per section (D-04, D-05) |
| P2-12 | Design | Hero "2 Shipped" stat card empty black area | Grid balance (D-01/D-02) |
| P2-13 | Design | Contrast check on small orange text | Verify ≥4.5:1 (D-12) |
| P2-14 | Performance | Case-study hero images load slowly | Width/height + priority + sensible file sizes (D-24) |
| P2-15 | Links | Findly live URL is a "rosy" preview subdomain | Consider a clean Vercel subdomain; do not break the live link |
| P2-16 | Content | Résumé Biz location "Pune, India (Remote)" vs site "Remote" | Reconcile to the confirmed location (C-19) |
| P2-17 | Accessibility | `prefers-reduced-motion` + opacity-0 hero fallback | Verify content visible by default |

## P3 — Polish

| ID | Section | Issue | Solution |
|---|---|---|---|
| P3-01 | Showcase | Hover-scroll inside browser frames (Direction D micro-interaction) | Add only after the static frames pass QA; respect reduced motion |
| P3-02 | Arsenal | Section is a list, not proof | Optional one-line tie to Repogent/Findly; do not add unused tools |
| P3-03 | Design | H1 line-height spot-check on Findly/Ombre/Biz case studies | Confirm the 16 Nov fix held in the current build (D-09) |
| P3-04 | Case studies | "Interface Showcase" captioned screenshots per case study | Add where real screenshots exist (Part 7.6) |
| P3-05 | SEO | Title/meta/OG/sitemap confirmation | Verify in code (Part 10.2) |

## Roadmap phases

- **Phase 0 — Verify what's live (gate; no fixes before this passes).** Confirm the deployed build (Vercel deployment ID); read `content/index.ts` for the canonical hero stats + Experience rows; resolve the version discrepancy; user confirms-or-removes the Planto AI Engineer row and the "8+ PROJECTS SHIPPED" stat; confirm header scroll behaviour, mobile menu state, and image files in `public/screenshots/`. Acceptance: a written "live state" note listing the build ID, the canonical stats, the canonical Experience rows, and which P0 items reproduce in code.
- **Phase 1 — Critical bugs + hero (P0-01–P0-10).** Screenshots, GitHub href, hero name, Origin grammar, wordmark, header, DOM whitespace, Findly/Biz swaps. Acceptance: all five screenshots render at 1919px; name on one line; wordmark complete; header shows on scroll-up; copy-paste of the hero reads with correct spaces.
- **Phase 2 — Content + copy (P1-01–P1-06, P1-09–P1-11, P2-01–P2-08, P2-16, C-01–C-20).** All Part 4 rewrites; Planto reconciliation; Biz reconciliation; concept labels. Acceptance: no contradiction remains between any two surfaces for Planto numbers, Biz title/dates, or location.
- **Phase 3 — Project showcase rebuild (P1-12, Part 7).** Editorial chapters, browser-chrome frames, architecture strips, F skeleton on the two AI flagships, proof chips, "+N" stack overflow, context tags + "My role" lines. Acceptance: all five chapters render with correct screenshots, frames, strips, and buttons at 1919px and 1440px; nothing hidden behind hover.
- **Phase 4 — Case studies (Part 7.6, Part 8).** 5-part skeleton on all five pages; sticky chapter index + meta table; Interface Showcase sections; map-click fix on all five; Findly text fixes; Ombre/Biz rename + concept labels. Acceptance: each case study scannable in 60 seconds; prev/next intact; no truncated sentences.
- **Phase 5 — Responsive verification (mobile/tablet).** 390 / 360 / 768 / 1024 local verification: hero name, hamburger menu, 3-button rows, pipeline strips, stat grid, wordmark. Fix what reproduces; do not change desktop to fix mobile. Acceptance: written per-width checklist with screenshots.
- **Phase 6 — Functional, accessibility, performance.** Keyboard navigation; aria labels; form success path (test submission in a safe way — do not spam the owner's inbox; use a test message and confirm receipt); image performance; SEO basics in code. Acceptance: Part 9 table re-run with zero FAILs and zero NOT TESTED items that can be tested locally.
- **Phase 7 — Final QA.** Full visual re-audit (desktop + mobile) against this blueprint's acceptance criteria; deploy; confirm the live URL serves the fixed build (watch for the deploy/cache discrepancy seen in this audit — verify by content, not by deployment timestamp alone).

## Regression safeguards

- No commits, PRs, merges, or deploys by the AI — the user reviews and deploys himself (standing rule).
- No invented content, metrics, roles, or links anywhere. Every number must already exist in `content/index.ts` or be confirmed by the user in Phase 0.
- No face photo anywhere. Real screenshots only — never AI-generated mockups.
- Repogent GitHub link stays as https://github.com/Abhishk-Kumar/Repogent (private repo; link as-is). Ombre & Biz get Live Demo only — no GitHub button, no invented repo URL.
- Do not touch the Ask AI chat. Do not touch the MediConnect case-study copy beyond the screenshot (rebuild replaces it).
- Tokens are the code's tokens (bg #141312, accent #F95E14/#FF5722/#FFB5A0, Newsreader + JetBrains Mono). Do not restyle the identity.
- After every phase: build + lint must pass; the verification checklist in the OpenCode prompt must be run and reported before moving to the next phase.

---

*End of blueprint Parts 1–11. Part 12 (OpenCode implementation handoff) is the companion file `portfolio-abhishkatwork-tech-opencode-prompt.md`.*
