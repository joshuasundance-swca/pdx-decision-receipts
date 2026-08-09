Yes. I searched across Portland.gov’s current land-use and permitting notices, Council agendas and legislation, utilities, BES enforcement, code appeals, traffic/photo enforcement, 311 and campsite workflows, grants, Revenue appeals, procurement, hiring, surveillance governance, and the City’s new AI pages.

The pattern that emerges is pretty clear:

**The best hack is not “clone Portland.gov.” It is “add one missing civic primitive to Portland.gov.”**

That primitive is something like **Automated System Disclosure / Decision Receipt**, inserted into places where Portland already tells somebody: *a proposal exists, a decision was made, this affected you, and here is what you can do about it.*

## My ranking of the actual Portland.gov surfaces

| Rank   | Portland.gov surface                                                   | Why it fits your concept                                                                                                                                                                                                                                                                                 | What I would add                                                                                                       | Main weakness                                                                |
| ------ | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| **1**  | **PP&D → Zoning & Land Use → Public Notices / Land Use Decisions**     | Portland already publishes proposals, staff reports, hearings, decisions and appeals as standardized public notices, filterable by neighborhood and type. Individual decisions have appeal windows. ([Portland.gov][1])                                                                                  | **“Automated systems used in this review”** directly on the notice/decision                                            | Need to be explicit that the AI use is hypothetical                          |
| **2**  | **City Council → Agenda + individual Council document pages**          | Perhaps the best *pre-decision* interface. Agenda items already lead to testimony; document pages contain findings, attachments, impact statements, history, responsible department and contacts. ([Portland.gov][2])                                                                                    | **“Automated Systems Impact”** beside the existing Impact Statement                                                    | More about policy/public decisions than a personalized adverse decision      |
| **3**  | **AI at the City → Inventory of AI use**                               | This literally exists now. Portland says it is intended to show how the City uses AI. At present, the published approved-use table only lists Microsoft Copilot Chat Basic for City staff except Police. ([Portland.gov][3])                                                                             | Turn every system name into a detailed **system card / public record**, then link receipts to it                       | Citizens won't naturally visit an AI registry when something happens to them |
| **4**  | **BES → Environmental enforcement notices / administrative review**    | Very clean due-process structure: City issues an enforcement action, notice or decision; recipient can challenge it within a fixed period; evidence can be submitted; City produces a final determination. ([Portland.gov][4])                                                                           | Receipt attached to the enforcement notice: **what system flagged this, evidence used, human who approved it, appeal** | More specialized than land use                                               |
| **5**  | **Water → Customer Service / billing appeals**                         | Excellent ordinary-person use case. People can dispute water/sewer/stormwater decisions; written appeals go by mail/email and the committee sends its decision in writing. Portland law also requires written notice before nonpayment shutoff and information about challenging it. ([Portland.gov][5]) | “How this bill/action was calculated” + data provenance + challenge button                                             | The actual letter/bill is more compelling than the Portland.gov page itself  |
| **6**  | **PBOT/PPB → Safety-camera citation pages**                            | Portland already calls this **automated enforcement**, provides citation-resolution pathways, and has a huge live automated decision workflow. ([Portland.gov][6])                                                                                                                                       | “How this citation was generated” including sensor evidence, rule applied, human/automated roles                       | It's automation, not necessarily AI; don't pretend otherwise                 |
| **7**  | **Impact Reduction Program → campsite reporting/assessment/dashboard** | Very consequential and politically contentious. Reports are assessed, and the City says it focuses resources on locations posing the greatest health and safety risks. ([Portland.gov][7])                                                                                                               | Explain **why a location was prioritized**, what observations/data mattered, who authorized next action                | Ethically complicated and could swallow the entire presentation              |
| **8**  | **PCEF → Community Grants scoring/review**                             | Explicit scoring, ranking, equity and transparency objectives make algorithmic assistance very plausible. ([Portland.gov][8])                                                                                                                                                                            | AI involvement in eligibility/scoring/reviewer assistance + exact human override                                       | Applicant-facing rather than general-public-facing                           |
| **9**  | **Revenue → tax/business determinations and Appeals Board**            | Genuine consequential decisions and established appeal rights. ([Portland.gov][9])                                                                                                                                                                                                                       | Calculation/provenance receipt                                                                                         | Tax is complicated and visually dull for a 3-minute hack demo                |
| **10** | **PP&D building/code appeals**                                         | Surprisingly strong procedural precedent: decisions are recorded and posted online; appellants can receive them by email/mail. ([Portland.gov][10])                                                                                                                                                      | Explain code interpretation, AI assistance, evidence, responsible reviewer                                             | More professional/technical audience                                         |

## #1 is substantially better than the others for the main demo

The **Land Use Public Notices** section is almost tailor-made for this.

Look at its existing information architecture. Portland currently publishes things with titles such as:

**Notice of a Land Use Decision LU 26-026841 AD**
Adjustment Review
4623 SE Division St
*Public notice — Land use decision*

and

**Notice of a Land Use Proposal LU 26-049185 DZ**
Design Review
1895 NW Front Ave
*Public notice — Proposal*

The page currently lets people filter by **land-use decision, proposal, delay, request for response, appeal, staff report, and neighborhood**. ([Portland.gov][1])

That's a gift for you because **“public notice” is already the product category**.

You're not arguing:

> Portland needs an AI-transparency website.

You're arguing:

> Portland already has a system for publicly noticing consequential government actions.
> **Algorithmic involvement should simply become something that gets noticed.**

That is much sharper.

---

# The exact prototype I would build

Clone the Portland.gov land-use public notice feed closely.

The first screen should be almost boringly authentic:

**Public notices**

Filter by type
Filter by neighborhood

---

### Notice of a Land Use Decision LU 26-XXXXX EN

Environmental Review
SE Portland

August 8, 2026
**Public notice — Land use decision**

**● Automated system disclosure**

---

That tiny addition is enough to make the judge curious.

They click into the notice.

The ordinary Portland.gov page contains the normal case information. Then, preferably after the basic decision summary but **before the giant attachments/docs section**, add:

> ### Automated systems used in this review
>
> **An automated system materially influenced this review.**
>
> **System:** Development Review Triage
> **Used by:** Portland Permitting & Development
>
> **What it did**
> Reviewed application materials and City records and recommended additional environmental review.
>
> **What it did not do**
> It did not approve or deny this application.
>
> **Information considered**
> Property location
> Environmental overlay
> Previous permits
> Submitted project description
> City GIS records
>
> **Result**
> Recommended: additional environmental review
>
> **Human action**
> Planner accepted the recommendation after review.
>
> **Responsible official**
> [Planner / role]
>
> [**See how this recommendation was made →**]
> [**Report incorrect information →**]
> [**Appeal this decision →**]

That's your receipt *inside* something a Portlander already understands.

And land-use decisions already have formal appeal windows, so the **appeal** isn't fake product theater bolted onto the end. Portland says these decisions can generally be appealed within the period specified in the individual decision, commonly 14–21 days. ([Portland.gov][11])

## There's an even better Portland precedent inside land use

A current Council land-use case shows just how many channels already surround one decision.

For LU 26-007966, Portland's Council page contains the application, Hearings Officer recommendation, findings, zoning maps, public hearing notice, staff presentation, document history, responsible planner and Council actions. The City says the process included **mailed public notice and a sign posted at the affected site**. ([Portland.gov][12])

That's incredibly useful for your dissemination argument.

The disclosure doesn't merely live on a webpage.

The same standardized icon/identifier can appear on:

**mailed notice → physical site notice → Portland.gov case page → staff report → Council document → final decision**

One disclosure standard, many existing channels.

That feels like actual civic infrastructure.

---

# #2: Council documents are possibly your best *second screen*

Portland Council documents have a fantastic existing concept called an **Impact Statement**.

A Council document page already contains sections like:

**Purpose of proposed legislation and background information**
**Financial and budgetary impacts**
**Economic and real estate development impacts**
**Community impacts and community involvement**

plus exhibits, document history, department, responsible official and contact information. ([Portland.gov][13])

So I would add exactly one more native section:

> ### Automated systems impact
>
> **Does this action authorize or materially rely upon an automated decision system?**
> Yes.
>
> **System**
> Traffic Safety Prioritization Model
>
> **Purpose**
> Identify intersections recommended for intervention.
>
> **Decision authority**
> Recommendation only. PBOT staff select projects; Council authorizes funding.
>
> **Data sources**
> Crash reports, street geometry, speed observations, pedestrian counts.
>
> **Known limitations**
> Areas with incomplete historical reporting may be underrepresented.
>
> [View full system disclosure]

That is *very* Portland-government-looking.

And the Agenda is even better before passage because Portland already tells people to **“Testify on this item”** and accepts written/verbal testimony on applicable agenda items. ([Portland.gov][14])

So your disclosure becomes actionable:

> **Automated system proposed for use**
>
> [Understand it]
> **[Testify on this item]**

That establishes a second important principle:

**AI accountability should happen before deployment, not just after somebody is harmed.**

---

# #3 should be the glue: Portland's actual AI Inventory

I did not realize how perfectly timed your idea is until finding this.

Portland.gov now has:

**AI at the City → Inventory of AI use**

The City describes it as a transparent view of how AI systems support public services. At the moment, the visible approved-use inventory is extremely minimal: one row for **Microsoft Copilot Chat Basic**, available to City staff except Police, for drafting, analysis and brainstorming. ([Portland.gov][3])

This means you don't even have to invent the concept of an AI registry.

You can say:

> **Portland has started the inventory. We're showing what the citizen-facing end of that inventory could become.**

Take:

**Development Review Triage System**

from your land-use receipt and make it clickable.

It lands at:

`Portland.gov/ai/inventory/development-review-triage`

Hypothetically:

> # Development Review Triage
>
> Portland Permitting & Development
>
> **Status**
> Approved — in use
>
> **Risk classification**
> Elevated
>
> **Purpose**
> Prioritize applications requiring additional staff review.
>
> **Authority**
>
> Can analyze applications ✓
> Can recommend additional review ✓
> Can deny an application ✗
> Can approve a permit ✗
>
> **Uses personal information?**
> Limited
>
> **Human review required?**
> Yes
>
> **First deployed**
> June 2026
>
> **Vendor / model**
>
> **Evaluations**
>
> **Known limitations**
>
> **Decisions involving this system**
>
> 8,427 recommendations
>
> [View methodology]
> [View audit history]
> [Report a concern]

And this has a beautiful information hierarchy:

**Decision → System → Governance**

The normal resident starts with:

> Why did this happen to me?

They can go deeper to:

> What is this system?

And a researcher/journalist/advocate can go deeper to:

> How does Portland govern this system across thousands of cases?

That's far better than forcing everyone to begin at an AI registry.

---

# BES enforcement may actually be your strongest adverse-decision example

This one is less sexy visually, but conceptually it is excellent.

Environmental Services says a person can request review of a City **“enforcement action, notice, or decision.”** The appeal has a deadline tied to the mailing date; the appellant can present evidence; the City reviews whether rules were applied accurately and consistently; then it issues a final determination letter. A further appeal can go to the Code Hearings Office. ([Portland.gov][4])

Imagine:

> **NOTICE OF ENVIRONMENTAL CODE VIOLATION**
>
> $1,250 penalty
>
> ---
>
> ### Automated system disclosure
>
> **How this case was opened**
>
> A computer-vision system flagged imagery associated with this property as showing a possible prohibited discharge.
>
> **Evidence used**
>
> [View image]
>
> **Automated confidence**
>
> 82%
>
> **Human review**
>
> Environmental Compliance Specialist reviewed the evidence and issued this notice.
>
> **Think the evidence is wrong?**
>
> [Request administrative review]

That is basically the purest expression of your concept:

**machine observation → government inference → government action → human responsibility → contestability.**

---

# Water is better for “everyone understands this immediately”

Portland Water's appeals process is similarly interesting. Customers can appeal sewer, stormwater and water billing issues; the Administrative Review Committee reviews them and provides a written decision. ([Portland.gov][5])

And City Code provides an even stronger precedent for notices: before water is shut off for nonpayment, the Bureau gives **written notice to the service address**, including the planned shutoff date and the right to challenge it through administrative review. ([Portland.gov][15])

So imagine the hack demo switching to:

> # Your City of Portland utility account
>
> ### High-usage adjustment denied
>
> **Automated analysis used**
>
> Your water-use history was analyzed for patterns consistent with a qualifying leak.
>
> **System result**
> Leak not detected
>
> **Primary reason**
> Usage pattern appeared continuous rather than abrupt.
>
> **Human decision**
> Customer Service reviewer accepted recommendation.
>
> [See usage considered]
> [Correct account information]
> **[Appeal this decision]**

Judges don't need any explanation of why a water shutoff or $700 bill is consequential.

The disadvantage for *your specific hack* is that **the familiar artifact is the bill/letter**, rather than Portland.gov itself.

So I'd mention Water in the pitch, not make it screen #1.

---

# Safety cameras are a really valuable precedent—just don't call them AI

This is worth showing for about 15 seconds in the presentation.

Portland itself currently describes its speed and intersection cameras as **automated enforcement**, and Portland.gov provides a dedicated page explaining how someone can resolve a safety-camera citation. ([Portland.gov][6])

That's your bridge to public intuition:

> Portlanders already interact with consequential decisions initiated by machines.

Don't claim that the present camera system is AI. Instead say:

> “Automated enforcement gives us a preview of the UX problem. As systems become more complex and probabilistic, a photo and violation code are no longer enough explanation.”

Then show a hypothetical future computer-vision decision:

**System detected:** prohibited turn
**Evidence:** frames 841–862
**Rule applied:** X
**System certainty:** 93%
**Reviewed by:** authorized employee
**Citation issued by:** [responsible authority]

It's a very strong analogy.

---

# Campsite assessment is perhaps the most politically powerful example

This is where I'd be careful.

The City's Impact Reduction Program says campsite reports are assessed and that the program focuses on locations presenting the greatest health and safety risks. It also provides a public status dashboard. ([Portland.gov][7])

That screams **future prioritization algorithm**.

Suppose AI ranked reports:

> **Why was this site prioritized?**
>
> Priority score: High
>
> Contributing observations:
>
> * sidewalk obstruction
> * reported fire hazard
> * proximity to traffic
> * repeated reports
>
> **AI role:** Prioritization recommendation
>
> **Human role:** Field team assessed location
>
> **Removal authorized by:** [role]
>
> [View assessment criteria]

But this one changes the character of the whole hack. Suddenly the conversation is homelessness policy, complaint bias, unequal reporting rates, what data should be admissible, and whether disclosure creates risks to vulnerable people.

Those are *excellent questions*, but they can consume a seven-minute presentation.

I'd use it as:

> “Here's why this standard matters beyond permits.”

Not as the main implementation.

---

# What I would **not** make the primary demo

I would not use the **AI at the City** homepage itself as screen one. Portland already has it, but it's institution-centered: “here are our safeguards.” Your insight is about the resident encountering algorithmic power **in context**. ([Portland.gov][16])

I also wouldn't lead with the surveillance inventory. Portland already has a surveillance inventory and has framed it explicitly as a transparency mechanism, which is excellent precedent, but again it requires the person to go looking for government technology. ([Portland.gov][17])

And I wouldn't lead with hiring, procurement, or tax. They're legitimate consequential decisions, but hiring jumps to GovernmentJobs rather than remaining naturally inside Portland.gov, while procurement and Revenue have more specialized audiences. ([Portland.gov][18])

---

# This gives you a really elegant architecture

I'd make the demo only **three connected Portland.gov screens**:

### Screen 1 — where the citizen already is

**PP&D Public Notices**

One familiar notice now has:

**● Automated system disclosure**

No futuristic interface.

### Screen 2 — the individual decision receipt

Click it.

Now answer:

**What did the system do?**
**What information did it use?**
**What did it conclude?**
**What was it allowed to do?**
**Who actually made the decision?**
**Can I correct the information?**
**Can I appeal?**

### Screen 3 — the City's system record

Click the system's name.

Now you're in the existing:

**AI at the City → Inventory**

but your imagined version has meaningful details: owner, purpose, authority limits, risk category, datasets, evaluations, complaints, changes, aggregate outcomes.

And then perhaps the demo zooms back out to show:

**Council agenda → Automated Systems Impact → Testify on this item**

That demonstrates the lifecycle:

**Before use:** democratic scrutiny
**During use:** traceability
**After a decision:** explanation and recourse
**Across all uses:** public inventory

---

## There's also an important factual guardrail for the hack

I would put **“Concept demonstration — hypothetical AI use”** somewhere unobtrusive.

Portland's public AI Inventory, as currently published, does **not** list an AI land-use triage system, utility decision model, campsite prioritizer, etc.; its currently displayed approved-use inventory lists Microsoft Copilot Chat Basic. ([Portland.gov][3])

That's actually beneficial.

You can truthfully say:

> “We're not alleging Portland is secretly using AI to decide permits. We're asking what the public interface should look like **before those systems arrive**.”

And Portland's governance framework makes that a timely question. Its current AI rule explicitly establishes **transparency, equity and accountability** as principles and says the City's AI risk model determines the controls and oversight required for particular uses. ([Portland.gov][19])

Your project is essentially:

> **What does “transparency and accountability” look like when it reaches Portland.gov?**

I think **PP&D Public Notices → Decision Receipt → AI Inventory** is the strongest answer. It feels native, locally specific, plausible to implement, and—crucially—the innovation isn't a dashboard. It's a **new disclosure convention embedded in existing civic infrastructure.**

[1]: https://www.portland.gov/ppd/zoning-land-use/news/notices "Public notices | Zoning and Land Use | Portland.gov"
[2]: https://www.portland.gov/council/agenda/2026/8/12 "August 12, 2026 Council agenda | Portland.gov"
[3]: https://www.portland.gov/ai/inventory "Inventory of AI use | Portland.gov"
[4]: https://www.portland.gov/bes/enforcement-actions-taken-violations-environmental-regulations/request-administrative-review "Request an administrative review from the Bureau of Environmental Services | Portland.gov"
[5]: https://www.portland.gov/water/customer-service/pay-your-utility-bill/appeal-your-sewer-stormwater-and-water-bill "How to appeal your sewer, stormwater, and water bill | Portland.gov"
[6]: https://www.portland.gov/transportation/vision-zero/safety-cameras?utm_source=chatgpt.com "Speed and intersection safety cameras - Portland.gov"
[7]: https://www.portland.gov/homelessness-impact-reduction/report-campsite "Report a Campsite | Portland.gov"
[8]: https://www.portland.gov/bps/cleanenergy/community-grants/scoring-and-review "Scoring and review | Portland.gov"
[9]: https://www.portland.gov/revenue/rdab "Revenue Division Appeals Board | Portland.gov"
[10]: https://www.portland.gov/ppd/file-appeal/appeal-process?utm_source=chatgpt.com "Administrative Board Appeal Process, Review, Reconsiderations"
[11]: https://www.portland.gov/ppd/zoning-land-use/land-use-decisions "Land Use Decisions | Portland.gov"
[12]: https://www.portland.gov/council/documents/ordinance/lu-26-007966-cp-zc "Amend the Comprehensive Plan Map and Zoning Map for a vacant lot on NW 31st Ave described as Willamette Heights Addition, Block 18, Lot 14 at the request of Portland Parks and Recreation (LU 26-007966 CP ZC) | Portland.gov"
[13]: https://www.portland.gov/council/documents/ordinance/appropriate-section-108-loan-guarantee-program "Appropriate grant award of $35 million for Section 108 Loan Guarantee Program | Portland.gov"
[14]: https://www.portland.gov/council/agenda "City Council | Portland.gov"
[15]: https://www.portland.gov/code/21/40?utm_source=chatgpt.com "Chapter 21.40 Rates and Charges - Portland.gov"
[16]: https://www.portland.gov/ai "AI at the City | Portland.gov"
[17]: https://www.portland.gov/bps/com-tech/news/2025/11/3/city-portland-releases-first-ever-inventory-surveillance-technologies?utm_source=chatgpt.com "City of Portland releases first-ever inventory of surveillance ..."
[18]: https://www.portland.gov/bhr/career-center?utm_source=chatgpt.com "Career Center - Portland.gov"
[19]: https://www.portland.gov/policies/technology-services/bts-404-artificial-intelligence-use-and-governance "BTS-4.04 - Artificial Intelligence Use and Governance | Portland.gov"
