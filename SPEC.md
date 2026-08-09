# Decision Receipts — Build Spec (v1 draft, for Josh's ratification)

> **Pitch:** Public decisions deserve receipts. Portland's own AI rule (BTS-4.04, effective
> 2026-03-06) already requires public disclosure, an AI inventory, and risk-proportionate human
> review. What no government has designed is the instrument — what a resident actually receives
> when an automated system touches their case. We built that instrument, in Portland's own visual
> and document language: the city's real web pages and real decision-notice format, extended with
> an **Automated System Disclosure** that renders from a machine-readable decision trace.
>
> Everything AI-related shown is **hypothetical and labeled as such**. The City of Portland does
> not use AI to triage land-use reviews; its real inventory lists one approved system (Microsoft
> Copilot Chat Basic). We show what the public interface should look like *before* such systems
> arrive.

**Hackathon fit:** Governance — "make an agent's behavior legible to someone who isn't an
engineer — what it did, on whose authority, and how to stop it." The receipt answers exactly
that, for civic decisions.

---

## 1. What we're building

### A. Cloned + modified portland.gov surfaces (`site/`, static self-contained HTML)

| # | Page | Source | Modification |
|---|------|--------|--------------|
| 1 | **Notices feed** | Clone of `portland.gov/ppd/zoning-land-use/news/notices` | Fictional notices added to the real list; one carries the "● Automated system disclosure" marker. The reveal page. |
| 2 | **Notice detail (land use)** | Clone of a real notice page, fully fictionalized | "Automated systems used in this review" section (the L1/L2 receipt) + links: *See the decision trace* / *Report incorrect information* / *Appeal* |
| 3 | **AI inventory** | Clone of `portland.gov/ai/inventory` | Real Copilot row kept (labeled real); hypothetical systems added (labeled hypothetical), each linking to a system record |
| 4 | **System record pages** | Native-styled (no direct source page exists) | Per-system: purpose, operator, BTS-4.04 risk tier, authority table (can ✓ / cannot ✗), data sources, human-review requirement, aggregate stats, "decisions involving this system" |
| 5 | **Trace viewer** | Native-styled | L3: renders a decision-trace JSON as a legible timeline (system actions, data touched, human touchpoints). Linked from every receipt ("See the decision trace"). |
| 6 | *Stretch:* Council agenda item | Clone of a Council document page | "Automated systems impact" section beside the real Impact Statement headings + "Testify on this item" |

### B. PDF artifacts (`pdf/`) — "the thing that arrives in the mail"

| # | Document | Modeled on | Contents |
|---|----------|-----------|----------|
| 1 | **Type II Decision Notice** (deep example) | `LU-26-045105-AD---DECISION-NOTICE-8-6-26.pdf`, section-for-section: letterhead, GENERAL INFORMATION, ANALYSIS, approval criteria w/ Findings, ADMINISTRATIVE DECISION, PROCEDURAL INFORMATION, EXHIBITS, Title VI block | New **AUTOMATED SYSTEM DISCLOSURE** section + **Exhibit H: Automated System Disclosure — 1. System Record, 2. Decision Trace (attached)**. The trace appendix rides Portland's existing exhibit mechanism. |
| 2 | **Utility letter** (shallow example) | Standard city letter format | High-usage/leak adjustment denial with the L1 disclosure box + pointer to trace online |

Built as HTML + print CSS, rendered to PDF via headless Chromium. Real PDFs stay in repo as
reference material.

### C. The standard (`schema/` + `STANDARD.md`) — the technical spine

- `decision-trace.schema.json` — JSON Schema for the per-decision trace. All disclosure surfaces
  (web + PDF) render from conforming `data/*.trace.json` files. **One trace, many renderers** is
  the technical claim.
- `STANDARD.md` — the disclosure standard: the six questions every receipt answers, and the
  three disclosure levels.

**The six questions** (every receipt, both media):
1. What happened to me? 2. Was an automated system involved (and which)? 3. What did it do —
and what was it *not allowed* to do? 4. What information did it use? 5. Who had final
authority? 6. How do I challenge or correct it?

**Disclosure levels:**
- **L1 — the box:** plain-language six-answer summary on the notice itself. Every load-bearing
  term defined where it's used (no jargon survives).
- **L2 — factors & provenance:** information considered / not considered, factors that mattered,
  which city systems the data came from, human action taken.
- **L3 — the trace:** the full event log, timestamped, each event marked system/human, rendered
  as Exhibit H (PDF) and the trace viewer (web).

**Receipt anatomy beyond the six questions:** BTS-4.04 risk-tier badge (from the City's real AI
Risk Model: Minimal / Limited-Transparency / High / Unacceptable); authority table; supersession
chain (a corrected decision links its predecessor: FLAGGED → cleared after data correction).

### D. The examples (`data/`) — several, per Josh; depth varies deliberately

| Trace | Depth | Story |
|-------|-------|-------|
| `lu-adjustment` | **Deep** | Fictional Type II Adjustment Review. "Development Review Triage" (hypothetical, High Risk tier) screens the application; city records erroneously show the house built 1923 → flags potential historic-resource concern → planner review. Owner corrects the year (1993) via *Report incorrect information* → superseding trace shows the flip. Full web flow + full PDF. |
| `water-adjustment` | Shallow | "Water Usage Anomaly Detection" (hypothetical) recommends denying a leak adjustment; human reviewer accepts. One letter + one trace. |
| `bes-enforcement` | Shallow | "Stormwater Discharge Imaging Review" (hypothetical) flags a possible prohibited discharge in inspection imagery; human specialist confirms and issues an enforcement notice + penalty, with the real administrative-review recourse path. One letter + one trace. |

*(Safety cameras — Portland's real "automated enforcement" — are a demo-script mention, not a
build: the bridge precedent that Portlanders already receive machine-initiated decisions.)*

All names, addresses, case numbers, and signatures fictional; case numbers chosen outside real
ranges; no real staff names on fictional documents.

---

## 2. How we'll know it's right (acceptance criteria)

1. **Authenticity:** side-by-side screenshots (real page vs. our clone) are indistinguishable at
   a glance; the only visible difference is the added disclosure elements + demo banner. PDF #1
   passes the same side-by-side test against `LU-26-045105-AD`.
2. **Honesty:** every page and PDF carries "Concept demonstration — hypothetical AI use";
   README + `PROVENANCE.md` enumerate exactly what is real (cloned markup, quoted policy text,
   real inventory row) vs. fabricated (systems, cases, traces). Nothing fictional is attributable
   to a real person.
3. **Schema discipline:** every disclosure surface renders from a `data/*.trace.json` that
   validates against `decision-trace.schema.json` (validation script in repo, run green). The
   deep example demonstrably renders the *same trace* into web and PDF.
4. **The six questions:** answerable on every receipt by a non-engineer; every load-bearing term
   defined on-surface (Josh's plain-language bar).
5. **Grounding:** every real-world claim printed on an artifact (BTS-4.04 quotes, risk tiers,
   precedents) traces to a verified source in `scratch/reports/`; nothing unverified is printed
   as fact.
6. **Demo-ready:** full click path works from localhost (`npx serve site` or plain file://), no
   network needed; one-command start documented; demo script with timings written.
7. **Shipped:** public GitHub repo, clean README (problem → standard → what's real vs. mocked →
   how to run).

## 3. Build plan (autonomous phase, after Josh ratifies this spec)

Parallel subagent lanes over disjoint files; coordinator (Claude) verifies with the real
browser (screenshots) and the validation script; Josh reviews the rendered results.

- **Lane 1 — Snapshots:** capture remaining source pages via single-file-cli/browser (notice
  detail, AI inventory, Council doc; feed already running).
- **Lane 2 — Standard:** `decision-trace.schema.json`, `STANDARD.md`, validation script, the
  three trace JSONs.
- **Lane 3 — Web surfaces:** disclosure component (`receipts.css/js`) injected into snapshots;
  system record + trace viewer pages.
- **Lane 4 — PDFs:** the two print-CSS documents + render script.
- **Lane 5 — Verification:** screenshot side-by-sides, schema validation, honesty/provenance
  audit (default-refute), plain-language pass.
- **Lane 6 — README, PROVENANCE, demo script.**

## 4. Decisions (ratified by Josh, 2026-08-08)

1. Third shallow example: **BES environmental enforcement** (cameras = demo-script mention only).
2. Council agenda page: **mention-only**, build only if everything else lands with time to spare.
3. Repo: **public**, name `pdx-decision-receipts`. Hygiene: no secrets (none exist — no API
   keys in this project), `.env`/`scratch/`/`node_modules/` ignored, downloaded real PDFs kept
   local-only and cited by URL in PROVENANCE.md (no redistribution of real applicants' details).
4. Correction story: two linked static versions of the deep example (original flagged decision
   ↔ amended decision after "Report incorrect information"), supersession chain in both media.
5. Build: **fully autonomous** — coordinator + subagent fleet (ultracode); Josh presents.

## 5. Novelty position (adversarially verified 2026-08-08 — verdict: WEAKENED, then narrowed to survive)

An adversarial prior-art hunt (report: `scratch/reports/prior-art.md`) tested the claim and
found no full match, but two exhibits that narrow it. **The claim we can defend on stage:**

> No government — and no prototype we could find — ships a decision notice that combines, in
> the resident's existing document (web + mailed PDF): the per-case account of what the system
> did and was not allowed to do, the data it used, the human who decided, how to challenge and
> correct — plus a machine-readable decision trace as an appendix. Requirements for this exist
> (Canada's Directive on ADM, OMB M-24-10, EU AI Act Art. 86, NYC LL49). Registries exist
> (Amsterdam, UK ATRS, NYC LL35, Portland's own inventory). The assembled instrument does not.

**Honest related work — cite, don't hide (it strengthens the pitch):**
- **France ships the thin version today.** Art. L311-3-1 CRPA requires a templated "mention
  explicite" in administrative decision letters naming the algorithm's purpose and the right to
  request its rules — but no case-specific data, factors, or trace. *"France already prints an
  algorithm notice in decision letters. Here is the full version."* (Statute real; template
  practice verified via secondary legal source — cite the statute, not the blog.)
- **HCI research has prototyped decision receipts in the lab.** "Why the Fine, AI?" (CHI 2024):
  a physical kiosk with a receipt printer explaining a simulated government fine, factor-ranked,
  user-tested. Lab artifact, not embedded in any real civic document infrastructure. So: don't
  say "never prototyped"; say "never shipped into a city's real document language."
- The FCRA adverse-action notice (1970) remains the 50-year-old ancestor: computer-scored
  credit denials must name the scorer and dispute rights on the notice itself.
- Excluded as unverified (paywall): a 2026 Chilean participatory-design study — do not cite.
