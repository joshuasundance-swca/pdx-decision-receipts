# Provenance

What in this repository is the City of Portland's, what is ours, and what is invented. Captured and
built **August 8, 2026** at the Claude Impact Portland hackathon.

## Pages cloned from portland.gov

Captured **2026-08-08**. Markup, CSS, and assets are the City's; our additions are the disclosure
components described below.

| Cloned to | Source URL |
|---|---|
| `site/root/ppd/zoning-land-use/news/notices/` | https://www.portland.gov/ppd/zoning-land-use/news/notices |
| `site/root/ppd/zoning-land-use/news/2026/8/7/notice-land-use-decision-lu-26-045095-mldp/` | https://www.portland.gov/ppd/zoning-land-use/news/2026/8/7/notice-land-use-decision-lu-26-045095-mldp |
| `site/root/ai/inventory/` | https://www.portland.gov/ai/inventory |
| `site/root/ai/` (supporting capture) | https://www.portland.gov/ai |

The MLDP notice page is a **real, current notice**; it was captured as the structural template for
our fictional notice and its real case details were replaced. The AI inventory clone keeps the one
real row (Microsoft Copilot Chat Basic) and labels it real.

Pages we authored in the City's visual language, with no direct source page: the system record
(`site/root/ai/inventory/development-review-triage/`) and the fictional notice detail page.

## Real documents that informed our formats — cited, not redistributed

Downloaded locally as reference during the build and **excluded from this repository** by
`.gitignore`. We reproduce structure, not content; no real applicant's or property owner's details
appear in any artifact we ship.

**Land-use decision notices** (published under
https://www.portland.gov/ppd/zoning-land-use/news/notices), used to derive section order,
letterhead, procedural language, and the exhibits mechanism:

- `LU-26-045105-AD---DECISION-NOTICE-8-6-26.pdf` — the primary model for our Type II Adjustment
  Review notice
- `LU-26-026451-LDP-AD---DECISION-NOTICE-8-6-26.pdf`
- `LU-26-045095-MLDP---DECISION-NOTICE-8-7-26.pdf`
- `LU-26-032001-HR---DECISION-NOTICE-8-7-26.pdf`
- `LU-26-045724-HR---DECISION-NOTICE-8-5-26.pdf`

**City policy documents**, the source of every BTS-4.04 quote we print:

- BTS-4.04, *Artificial Intelligence Use and Governance* —
  https://www.portland.gov/policies/technology-services/bts-404-artificial-intelligence-use-and-governance
- Guidance for BTS-4.04 (Technology Services AI Guidance, February 2026) —
  https://www.portland.gov/charter-code-policies/documents/guidance-bts-404/download

Every BTS-4.04 quotation in this repository was extracted verbatim from the published rule PDF and
checked character-for-character against it.

## Real facts we assert

- BTS-4.04's effective date, its transparency objective, its public-facing communication
  requirement, and its prohibited-uses clause on automated decision-making without proportionate
  human review — all quoted verbatim in `README.md`.
- Portland's AI inventory currently lists exactly one system: Microsoft Copilot Chat Basic, for
  "All City staff (except Police)", for "Drafting documents, analyzing information, brainstorming
  ideas."
- Land-use appeal mechanics: appeals go to a Hearings Officer, the fee is $250, and the City states
  that "Decisions may be appealed within 14-21 days from the decision date as outlined at the end of
  each individual decision document."
- The ordinance and resolution history cited in the README (Resolution 37437, 2019; Ordinances
  190113 and 190114, 2020; Resolution 37608, 2023; Ordinance 192122, 2025).

## Everything fictional

Nothing below is real, and nothing below is attributable to any real person or property.

- **AI systems.** *Development Review Triage* (Portland Permitting & Development, "v0.3 pilot"),
  *Water Usage Anomaly Detection*, and *Stormwater Discharge Imaging Review*. The City of Portland
  does not use AI to triage land-use reviews. Their inventory rows, risk tiers, authority tables,
  and system record pages are our invention.
- **The case.** LU 26-880412 AD and its amendment. The case number was chosen outside the range of
  real 2026 case numbers.
- **The property.** 4736 SE Ramona St, and its recorded year built (1923, corrected to 1993). The
  address, the records, and the correction are invented.
- **The people.** The applicant, the property owners, and the staff planner "Alex Rivera." No real
  City staff member is named on any fictional document, and no real signature is reproduced.
- **The statistics.** Every aggregate number on the system record page — volumes, flag rates,
  override rates, review times.
- **The traces.** `data/lu-26-880412-ad.trace.json` and `data/lu-26-880412-ad-amended.trace.json`.
  The schema requires `"status": "hypothetical"` or `"production"`; both of ours say
  `hypothetical`, machine-readably.
- **Dates and deadlines** on the fictional notice (decided 2026-08-07, mailed 2026-08-08, appeal
  deadline 2026-08-22 4:30 PM) — patterned on real appeal windows, but attached to an invented case.

### The photo enforcement example — a real program, a fictional instance

Portland's photo enforcement program is **real, present-day automated enforcement**: fixed speed
safety cameras measure vehicle speed and photograph vehicles, and a sworn police officer reviews the
evidence before any citation is issued. That program, and that human-review step, are real. What is
hypothetical is (a) this specific citation and everyone in it, and (b) the AI-disclosure treatment —
the receipt, the trace, and the inventory row. Portland does not publish a decision receipt for photo
enforcement citations today. That is the point of the example. Its inventory row is badged
**"real program — hypothetical disclosure"** rather than "hypothetical — concept demo" for exactly
this reason.

Everything in the list below is invented:

| Constant | Value | Note |
|---|---|---|
| Citation number | TSC 26-004417 | Invented; not a real citation number or a real numbering format |
| Violation location | SE Division St at SE 130th Ave (eastbound), Portland, OR | A plausible Portland arterial location; not an assertion that a camera is sited there |
| Measured speed | 47 mph in a posted 30 mph zone (17 mph over) | Invented |
| Violation moment | August 3, 2026, 7:41:12 p.m. | Invented |
| Reviewing officer | "Officer D. Okafor", Portland Police Bureau | Fictional. No real Portland Police officer is named |
| Contact | Photo Enforcement Program, PBOT, 503-555-0177 | Fictional 555 number; no real staff member is named |
| Neighborhood | Powellhurst-Gilbert | Real neighborhood, attached to an invented case |
| System record | "Fixed Photo Enforcement (speed safety camera)", v2.1, high risk | The *program* is real; this version string, risk tier, authority table, and inventory row are our invention |
| Dates | issued 2026-08-06, mailed 2026-08-07, respond by 2026-09-08 | Invented, patterned on a roughly 30-day response window |
| The trace | `data/tsc-26-004417.trace.json` | `"status": "hypothetical"`, machine-readably |

We deliberately did **not** invent legal specifics for this example. The page says to respond to the
citation to contest it in court and that the fee is "varies; listed on the citation" — no statute
number, no court fee amount, and no procedural detail we could not verify against a primary source.

## Honesty rules we held ourselves to

1. **Every page we authored or modified carries a demonstration banner** stating that it is a
   concept demonstration with hypothetical AI use. The one page kept as an unmodified capture —
   the real MLDP notice at `2026/8/7/…` — carries no banner because it carries no invention; it is
   reference material, reachable only by typing its path.
2. **Every page of every PDF carries the same statement in the footer**, so a printed page separated
   from its document cannot be mistaken for a real City notice.
3. **No real staff name appears on a fictional document**, and no fictional claim is attributable to
   a real person.
4. **Real content is marked real** where it sits beside invented content — most visibly the Copilot
   row on the inventory page.
5. **Nothing unverified is printed as fact.** Claims that could not be verified against a primary
   source were cut rather than softened. Research notes, including the failed fetches, are kept in
   `scratch/` (not published).
6. **Real reference PDFs are not redistributed** — cited by URL above, excluded by `.gitignore`.
