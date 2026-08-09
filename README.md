# Decision Receipts

**Public decisions deserve receipts.**

[![Open in Hugging Face Spaces](https://huggingface.co/datasets/huggingface/badges/resolve/main/open-in-hf-spaces-md.svg)](https://huggingface.co/spaces/joshuasundance/pdx-decision-receipts)

**Live demo:** [huggingface.co/spaces/joshuasundance/pdx-decision-receipts](https://huggingface.co/spaces/joshuasundance/pdx-decision-receipts) — the tour starts at `/demo/`.

> **The 30-second pitch.** When a city decision touches your life — a permit, a citation — and an
> algorithm was involved, you find out… never. Portland passed the rule this March: AI use must be
> disclosed, humans must review. But nobody's designed what a *resident actually receives*. So we
> built it. Every algorithmically-touched decision answers six questions in plain language — what
> happened, what the system did, what it was *not allowed* to do, what data it used, who had final
> authority, and how to challenge it — with the full machine-readable trace attached. We built it
> into real portland.gov pages and a real mailed decision notice, so adopting it means adding a
> section, not a system. And it's live —
> [open the demo](https://huggingface.co/spaces/joshuasundance/pdx-decision-receipts).

![The receipt: a Portland land-use decision notice with a native Automated System Disclosure](docs/img/02-receipt.png)

Portland already has the rule. Administrative Rule **BTS-4.04, "Artificial Intelligence Use and
Governance," effective March 6, 2026**, requires public disclosure of AI use, a public inventory of
approved systems, and human review proportionate to risk when an automated outcome could
significantly affect someone. What no one has designed is the **instrument** — what a *resident*
actually receives when an automated system touches their case. This repository builds that missing
instrument, in Portland's own web and document language: the city's real pages and its real
decision-notice format, extended with an Automated System Disclosure that renders from a
machine-readable decision trace. This is a **concept demonstration**; every AI system, case, person,
and statistic shown here is **hypothetical and labeled as such**.

---

## The idea

Every algorithmically-influenced public decision generates a **receipt** that answers six questions
in plain language:

1. **What happened to me?**
2. **Was an automated system involved — and which one?**
3. **What did it do — and what was it *not allowed* to do?**
4. **What information did it use, and where did that information come from?**
5. **Who had final authority?**
6. **How do I challenge or correct it?**

The receipt renders at three disclosure levels, from the same source of truth:

- **L1 — the box.** A plain-language six-answer summary on the notice itself. Every load-bearing
  term is defined where it is used.
- **L2 — factors and provenance.** What was considered and what was not, which factors mattered and
  how much, which city systems the data came from, and what the human reviewer did.
- **L3 — the trace.** The full timestamped event log, each event marked *system* or *human*.
  On the web it is a trace view; in the mailed document it is delivered as **Exhibit H**, riding
  the exhibits mechanism Portland's decision notices already use.

**Transparency without recourse is not governance.** Every receipt carries *Report incorrect
information* alongside the appeal path. The demo case shows why that matters: city records list the
house as built in 1923, the triage system flags a possible unidentified historic resource on that
basis, and a condition of approval is attached. The owner reports the error — the house was built in
1993 — and an **amended decision** supersedes the original with the condition removed. Both traces
exist, and each links to the other. The receipt is the thing that made the error findable.

## What we built

- **A guided tour** — [`/demo/`](site/root/demo/index.html) is the front door: the six questions,
  the three levels, and numbered cards walking the whole click path.
- **Cloned portland.gov surfaces, extended with disclosure components** — the Public Notices feed
  (one notice carries an "● Automated system disclosure" marker), a notice detail page carrying the
  full receipt, and the city's AI inventory page with hypothetical systems added beside the real row.
- **A second receipt for automation that is real today** — Portland's speed safety cameras are
  present-day automated enforcement: a machine measures speed and photographs the vehicle, and a
  sworn officer must review the evidence before a citation issues. We rendered that citation as a
  receipt (hypothetical instance, real program) — proof the problem isn't waiting for AI to arrive.
- **A system record page** — *Development Review Triage* (hypothetical): purpose, operator,
  BTS-4.04 risk tier, an authority table of what the system can and cannot do, data sources, the
  human-review requirement, and the decisions it touched.
- **A decision-notice PDF** — a fictional Type II Adjustment Review notice that mirrors the city's
  real format section for section, with a new **AUTOMATED SYSTEM DISCLOSURE** section and
  **Exhibit H: Automated System Disclosure**, whose second part is the decision trace itself.
- **A JSON Schema** — [`schema/decision-trace.schema.json`](schema/decision-trace.schema.json).
  Every surface above renders from a conforming trace in [`data/`](data/). **One trace, many
  renderers** is the technical claim: the web receipt, the trace view, and the mailed Exhibit H are
  three renderings of one file, not three hand-written documents that must be kept in sync.

## Grounded in Portland's real rule

Verbatim, from BTS-4.04 (City of Portland Administrative Rule, Technology Services):

> "Promote transparency by communicating the purpose and use of AI systems to staff and the public,
> including through inventories or summaries of approved uses, consistent with City privacy and
> security requirements."

> "AI systems that interact with the public or influence public-facing services must clearly
> communicate when AI is used, consistent with the transparency expectations outlined in the City's
> AI Usage Guidelines and applicable risk-based review requirements."

And, listed under **Prohibited Uses**:

> "Automated decision-making without an appropriate level of human review, proportionate to the
> risk, when outcomes could significantly affect an individual's health, safety, rights, or
> financial well-being."

The rule's record line reads: *"Adopted by City Administrator as a Final Rule, effective March 6,
2026."*

Portland's real AI inventory today lists **one** system — Microsoft Copilot Chat Basic, for "All
City staff (except Police)", used for "Drafting documents, analyzing information, brainstorming
ideas." Everything else on our inventory page is a labeled hypothetical extrapolation. That is the
point: the interface should exist *before* the systems arrive.

**Portland's lineage on this question:** 2019 Privacy and Information Protection Principles
(Resolution 37437, adopted June 19, 2019) → September 9, 2020 facial-recognition bans (Ordinances
190113 and 190114) → February 1, 2023 surveillance-technology resolution (Resolution 37608), which
directed an "initial assessment of the impacts of Automated Decision Systems on Portlanders,
visitors, and City staff" → November 19, 2025 algorithmic rent-setting ban (Ordinance 192122) →
2026: BTS-4.04 and the public AI inventory. Portland has been building toward this instrument for
seven years.

## We didn't invent this — we assembled it

The honest position, after an adversarial prior-art hunt (verdict: the broad claim was **weakened,
then narrowed to survive**):

- **France already ships the thin version.** Article L311-3-1 of the Code des relations entre le
  public et l'administration requires an explicit mention in an administrative decision letter when
  the decision was made on the basis of an algorithmic treatment, plus the right to request the
  rules used. It names the algorithm; it does not give you your case's data, factors, or trace.
- **The United States has done this since 1970 — for credit.** FCRA adverse-action notices must tell
  you that a computer-generated score was used, identify the source, and state your dispute rights,
  on the notice itself.
- **Requirements exist without a designed artifact.** Canada's Directive on Automated
  Decision-Making and OMB M-24-10 require notice and recourse in the abstract.
- **Registries exist.** Amsterdam's algorithm register, the UK's Algorithmic Transparency Recording
  Standard, NYC Local Law 35 reporting, Portland's own inventory — all catalogue *systems*, not
  *decisions*.
- **The lab has prototyped it.** "Why the Fine, AI?" (CHI 2024) built a physical kiosk that printed
  an explanation receipt for a simulated government fine and user-tested it. So: not "never
  prototyped."

What exists nowhere: the **full per-case account — what the system did and was not allowed to do,
the data it used, the human who decided, and how to challenge and correct it — with a
machine-readable trace as an appendix, embedded in the resident's existing notice, on the web and in
the mail.** That assembly is this project.

## Fair questions

**"Isn't this just a mockup?"** The disclosure standard is the product. There's a
[JSON Schema](schema/decision-trace.schema.json) under which a hypothetical trace cannot pass as a
production one, two conforming traces in [`data/`](data/), and three renderers — the web receipt,
the trace view, and the mailed Exhibit H — reading the same file. The cloned pages are the delivery
vehicle, and they're labeled as a concept demonstration on every surface.

**"Would the city actually do this?"** It rides mechanisms Portland already has: the decision
notices it already mails, the exhibits those notices already attach, the AI inventory it already
publishes, and a rule — BTS-4.04 — in effect since March 2026. Adopting this means adding a section
to an existing document, not procuring a system.

**"What does this have to do with AI governance?"** Governance a resident can't see isn't legible
governance. The six questions are the governance prompt answered for one person's case: what the
system did, on whose authority, and how to stop it — legible to someone who isn't an engineer.

**"Why build the disclosure before Portland uses AI on decisions?"** Because retrofitted
transparency is how you get registries nobody reads. And machine-initiated decisions already arrive
in Portland mailboxes today — speed-camera citations are automated enforcement with a sworn-officer
review step. The receipt format handles that case now; see the
[citation example](site/root/transportation/photo-enforcement/citation-tsc-26-004417/index.html).

## What's real vs. hypothetical

| Real | Hypothetical (labeled on every surface) |
|---|---|
| Cloned portland.gov markup, styling, and page structure | All three AI systems, including *Development Review Triage* |
| BTS-4.04 quotes and effective date, from the city's published rule | Case **LU 26-880412 AD** and its amended version |
| The Microsoft Copilot Chat Basic inventory row | Every person named — applicant, owners, and planner "Alex Rivera" |
| Land-use notice format, fields, and appeal mechanics ($250 fee, Hearings Officer, 14–21 day appeal windows) | Every statistic on the system record page |
| Portland's ordinance/resolution history | Every decision trace in `data/` (`"status": "hypothetical"` is required by the schema) |
| Portland's photo enforcement program and its sworn-officer review requirement | Citation **TSC 26-004417**, its trace, and everyone named in it |

Full accounting in **[PROVENANCE.md](PROVENANCE.md)**.

## Run it

Hosted: the [Hugging Face Space](https://huggingface.co/spaces/joshuasundance/pdx-decision-receipts)
runs the Docker image below. Locally, either:

```bash
npx serve site/root
# or, exactly what the Space runs:
docker build -t decision-receipts . && docker run -p 7860:7860 decision-receipts
```

Then open **`/demo/`** — the guided tour links every stop. Or walk the click path directly
(paths are relative to the served root; `serve` prints the port):

1. **Notices feed** — `/ppd/zoning-land-use/news/notices/` — find the one marked
   "● Automated system disclosure"
2. **The notice** — `/ppd/zoning-land-use/news/2026/8/8/notice-of-a-land-use-decision-lu-26-880412-ad/`
   — the receipt, the trace, and *Report incorrect information* → the amended decision
3. **Today's example** — `/transportation/photo-enforcement/citation-tsc-26-004417/` — a speed-camera
   citation as a receipt (real program, hypothetical instance)
4. **The system record** — `/ai/inventory/development-review-triage/`
5. **The inventory** — `/ai/inventory/`

The mailed document: [`pdf/LU-26-880412-AD-DECISION-NOTICE.pdf`](pdf/LU-26-880412-AD-DECISION-NOTICE.pdf).
No network access is required for any of it.

## The tour, in pictures

| | |
|---|---|
| ![Guided tour hub](docs/img/00-demo-hub.png) | ![Notices feed with the disclosure marker](docs/img/01-notices-feed.png) |
| The guided tour at `/demo/` | The real notices feed — one entry marked **● Automated system disclosure** |
| ![The amended decision](docs/img/03-amended.png) | ![The system record](docs/img/04-system-record.png) |
| The amended decision — the correction story | The system record: authority, data, human review |
| ![The speed-camera citation receipt](docs/img/06-citation.png) | ![Portland's AI inventory, extended](docs/img/05-inventory.png) |
| Today's example: a speed-camera citation as a receipt (real program, hypothetical instance) | Portland's real AI inventory beside our labeled hypothetical rows |

## Repo map

| Path | What's there |
|---|---|
| [`SPEC.md`](SPEC.md) | The ratified build spec: what we're building and how we'd know it's right |
| [`PROVENANCE.md`](PROVENANCE.md) | What was cloned, what informed the formats, what is fictional |
| [`docs/demo.md`](docs/demo.md) | The presentation script, with timings |
| [`schema/decision-trace.schema.json`](schema/decision-trace.schema.json) | The decision-trace schema — the spine |
| [`data/`](data/) | Conforming traces: the original decision and its amendment |
| [`site/root/`](site/root/) | The cloned-and-extended portland.gov surfaces |
| `pdf/` | The rendered decision notice with Exhibit H |
| [`tools/`](tools/) | Mirror, screenshot, and PDF-render scripts |

## Credits

Built at **Claude Impact Portland**, August 8, 2026, with Claude Code and a fleet of subagents.

Cloned page content and design are © City of Portland and are reproduced here for a labeled concept
demonstration; quoted policy text is the City's. Our code, schema, and documents are MIT-licensed.
Nothing in this repository is affiliated with, endorsed by, or produced by the City of Portland.
