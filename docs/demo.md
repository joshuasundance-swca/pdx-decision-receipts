# Demo script — Decision Receipts (3–4 minutes)

**The 30-second pitch (open with this, or use it any time someone asks "so what is it?"):**
> When a city decision touches your life — a permit, a citation — and an algorithm was involved,
> you find out… never. Portland passed the rule this March: AI use must be disclosed, humans must
> review. But nobody's designed what a *resident actually receives*. So we built it: Decision
> Receipts. Every algorithmically-touched decision answers six questions in plain language — what
> happened, what the system did, what it was *not allowed* to do, what data it used, who had final
> authority, and how to challenge it — with the full machine-readable trace attached. Built into
> real portland.gov pages and a real mailed decision notice, so adopting it means adding a section,
> not a system. And it's live — the whole thing is deployed right now.

**Setup before you start:** `npx serve site/root` running; four tabs pre-opened in click-path order;
the printed PDF (`pdf/LU-26-880412-AD-DECISION-NOTICE.pdf`) in hand or open in a fifth tab.

**Navigation safety net:** `/demo/` is a guided-tour hub with numbered cards for every stop — keep it
as tab zero and you never have to type a URL. The whole site is also live on the public internet at
**joshuasundance-pdx-decision-receipts.hf.space/demo/** — if localhost dies, present from
there (use that direct URL, not the huggingface.co page — the iframe there blocks PDFs) (and it's a nice closing line that the demo is already deployed in a container).

**Say this in one breath, early — the judges are scoring honest demos:**
> Everything you'll see that's a *page* is real Portland — real markup, real rule text, real appeal
> mechanics. Everything you'll see that's *AI* is hypothetical and labeled on every screen. Portland
> doesn't use AI to review land-use cases. That's the point: we built the interface before the
> systems arrive.

---

### 0:00 — "This is portland.gov today"

Open the **notices feed**: `/ppd/zoning-land-use/news/notices/`

> This is Portland's public notices page. Real page, real notices — this is what a neighbor checks
> when something is being built near them.

Scroll. Land on the one entry marked **● Automated system disclosure**.

> One of these is different. It says an automated system was involved. That marker doesn't exist
> today. Everything after this point is what we think it should mean.

### 0:40 — The receipt

Click into **LU 26-880412 AD**.

Walk the six questions on the disclosure box, pointing as you go:

> What happened to me. Was an automated system involved — yes, Development Review Triage. What did
> it do. **"What it was not allowed to do"** — I want you to look at that list, because that's the
> one nobody prints: approve or deny an application, alter city records, contact applicants, issue
> decisions. It could flag and recommend; that's all. What information it used, and which city
> system each fact came from — and what it did *not* consider: identity, demographics, property
> value, neighborhood income. Who decided — a human planner, named, with final authority. And how to
> challenge it.

Point at the **High risk — City AI Risk Model** badge.

> That's Portland's own risk tier, from Portland's own rule — effective March 6th of this year. The
> rule says automated decision-making without human review proportionate to the risk is a
> *prohibited use*. This badge is where a resident finds out which tier their case sat in.

### 1:30 — The trace

Open the trace / Exhibit H view.

> Level three. Every step, timestamped, each one marked system or human. Records read at 9:12 on
> July 10th, flagged thirteen minutes past nine, recommendation three seconds later — then nothing
> until a human planner picked it up on July 15th and decided on August 7th. This is the log —
> except it's written for the person the decision happened to, not for an auditor.

### 1:50 — Recourse

Click **Report incorrect information**, then open the **amended decision**.

> Here's the part that makes it governance instead of a disclosure form. The system flagged this
> house as a possible historic resource because city records said it was built in 1923. It was built
> in 1993. The owner could see the fact the system relied on — so the owner could correct it.
>
> Amended decision. Same case, superseding trace, condition dropped. Transparency **with** recourse.
> Without the receipt, that error is invisible and that condition just stands.

### 2:20 — The system record and the inventory

Open `/ai/inventory/development-review-triage/`, then `/ai/inventory/`.

> Behind every receipt is the system's own record: who runs it, what it's allowed to do, what data
> it touches, what human review is required, and every decision it touched.
>
> And this is Portland's real AI inventory. Today it has one entry — Microsoft Copilot Chat Basic.
> That row is real; the others are ours, labeled hypothetical. Registries like this exist in
> Amsterdam, in the UK, in New York. They all tell you about the *system*. None of them tell you
> about *your case*. This is what the citizen-facing end of an inventory looks like.

### 2:50 — The mail

Hold up the PDF (or show it full-screen).

> And this is what arrives in the mail. Same case, same trace, same rule text — as **Exhibit H**.
> Portland's decision notices already attach exhibits; we didn't invent a new document, we used the
> mechanism the city already has. One trace, two media, no hand-syncing: the web page and this PDF
> both render from one JSON file that validates against the schema in the repo.

### 3:15 — Close

> France prints the thin version of this today — a mandatory line in decision letters saying an
> algorithm was involved. Credit denials in this country have named the scorer since 1970. Canada
> and OMB require notice and recourse in the abstract. Portland's own rule has required disclosure
> and proportionate human review since March.
>
> What nobody had built is the instrument — the full per-case account, with a machine-readable
> trace, inside the notice the resident already gets. That's this.
>
> And the honest coda: everything AI here is hypothetical and labeled. But Portland already sends
> machine-initiated decisions to people's mailboxes — the safety cameras are automated enforcement
> today. This problem isn't hypothetical. Only our example is.

**Optional +30s — prove the coda.** Open
`/transportation/photo-enforcement/citation-tsc-26-004417/`:

> We didn't leave that as a talking point — we built it. A speed-camera citation as a receipt: the
> camera measured and photographed, and it was *not allowed* to issue a citation, decide who was
> driving, or set the fine — a sworn officer reviewed the evidence and decided. Real program, real
> human-review requirement; only the citation is fictional. The receipt format works for the
> automation Portland has today, not just the AI that's coming.

---

## If you have 60 extra seconds

- The schema: `schema/decision-trace.schema.json` — `status` is a required enum, so a hypothetical
  trace cannot silently pass as a production one.
- The authority table (can ✓ / cannot ✗) is the direct answer to the hackathon's governance prompt:
  what it did, on whose authority, and how to stop it.

## If judges push back

- **"Isn't this just a mockup?"** — The standard is the product: a schema where a hypothetical
  trace can't pass as production, two conforming traces, three renderers reading one file. The
  cloned pages are the delivery vehicle.
- **"Would the city actually do this?"** — It rides mechanisms Portland already has: the notices,
  the exhibits, the inventory, the rule. Adding a section, not procuring a system.
- **"What's the governance angle?"** — The six questions answer the prompt for one person's case:
  what it did, on whose authority, and how to stop it — legible to a non-engineer.
- **"Why before the AI arrives?"** — Retrofitted transparency is how you get registries nobody
  reads. And the cameras already mail machine-initiated citations today.

**One sentence to keep if you keep nothing else:** *Portland has the rule; we built the missing
instrument — the receipt a resident actually gets.*

## If something breaks

Every page is static and self-contained — no network needed. If the server misbehaves, open the HTML
files directly from `site/root/`, or present from the PDF, which contains the whole story: the
disclosure section, Exhibit H, and the trace.
