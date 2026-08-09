Yes. Based on the slides, I’d optimize ruthlessly for the judging rubric rather than trying to build the biggest thing.

You have three problem areas: **AI literacy**, **worker displacement**, and **AI governance**. The judges appear to weight **technical skill (25), problem fit (25), local Portland impact (20), ingenuity (15), and clarity/honesty (15)**.

### My strongest idea: “AI Receipt” — make an agent explain itself to normal people

Pick **Governance: “You can’t govern what you can’t see.”**

Build a wrapper around an AI agent that automatically generates a plain-English **receipt** every time the agent does something:

> **AI RECEIPT — Portland Permit Assistant**
> **Asked to:** Review this permit application
> **AI did:** Read 4 documents → extracted addresses → checked requirements → drafted recommendation
> **Data used:** Application.pdf, zoning rules
> **External actions:** None
> **AI decided:** Suggested that the application needs additional information
> **Human decided:** Nothing yet
> **Confidence:** Medium
> **Authority:** ⚠️ This AI can recommend, but cannot approve or deny
> **Stop / undo:** [STOP AGENT] [DELETE OUTPUT]
> **See exactly what happened →**

The killer feature would be a **“What is this thing allowed to do?”** panel. Give each capability a very obvious status:

**READ** documents ✓
**WRITE** drafts ✓
**EMAIL** people ✗
**SPEND MONEY** ✗
**MAKE FINAL DECISIONS** ✗

That directly answers the challenge's “what it did, on whose authority, and how to stop it.”

For the demo, make it Portland-specific. A city employee, nonprofit worker, environmental consultant, small-business owner, or neighborhood organization gives an agent a realistic task. The agent does several things and your system records them as an understandable timeline.

The technical part can be genuinely impressive without becoming impossible tonight: have the LLM use 3–4 mocked tools (`search_documents`, `read_policy`, `draft_email`, `submit_decision`), intercept every tool call, log inputs/outputs/authority, and transform the event log into the human-readable receipt. Then deliberately have the agent attempt something it **isn't authorized to do**. Your governance layer blocks it.

**Demo moment:**

> Agent: “I'll submit the recommendation now.”
>
> 🛑 **BLOCKED**
> This agent only has authority to *draft* recommendations.
> A human must approve submission.

That is extremely demoable.

---

There are a few other directions I'd seriously consider:

| Idea                                       | Challenge    | What you build                                                                                                                      | Why it could win                                 |
| ------------------------------------------ | ------------ | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| **AI Receipt** ⭐                           | Governance   | Observable audit/authority layer for agents                                                                                         | Strong technical demo + unusually understandable |
| **Rose City AI Driving School**            | Literacy     | Interactive simulator where nontechnical Portlanders learn AI by doing real tasks                                                   | Fun, polished, accessible                        |
| **“Show Me, Don't Tell Me” AI translator** | Literacy     | Paste a person's actual job/task and it demonstrates AI concepts entirely in *their* vocabulary                                     | Directly nails “their context, their vocabulary” |
| **Bridge**                                 | Displacement | Worker enters “AI just replaced this part of my job”; system extracts their hidden skills and finds adjacent Portland work/projects | Emotionally compelling + local                   |
| **Human Required**                         | Displacement | Analyze a workflow and identify which pieces AI can automate vs. where human judgment remains valuable                              | More interesting than another job matcher        |
| **Portland Agent 911**                     | Governance   | Emergency kill switch/dashboard showing every autonomous agent operating for an organization                                        | Visually excellent demo                          |

### One potentially weird idea

Build **“AI Nutrition Facts.”**

Every AI product/agent gets a standardized label, like packaged food:

> **AI NUTRITION FACTS**
> Autonomy ............. HIGH
> Human oversight .... LOW
> Personal data ....... YES
> Can contact others .. YES
> Can spend money ..... NO
> Memory .............. 30 days
>
> **Ingredients:** Claude, Google Maps, customer database
>
> ⚠️ May make decisions based on incomplete information.

Then build a scanner/browser interface that generates the label from an agent's actual behavior rather than trusting what its developer claims.

That's memorable, understandable to a non-engineer in **five seconds**, and fits the governance prompt exceptionally well.

If I were sitting at the hackathon with you right now, I'd build **AI Receipt + Nutrition Facts together**: Nutrition Facts tells me **what this agent is capable of**, while the Receipt tells me **what it actually did**. That's a coherent project, technically feasible, and gives you a very crisp pitch:

> **“AI agents are becoming coworkers, but they don't have managers. We built the management layer humans can actually understand.”**

That gives you a strong shot at all five judging criteria without needing an enormous build.


Yes — I think this is a **much stronger framing** than a generic “AI audit log.” The interesting thing isn't explaining AI in the abstract. It's giving a Portland resident a way to interrogate an **AI-assisted government decision that affects them**.

There is also unusually good local grounding for it. Portland is actively rolling out approved generative AI to most city employees and adopted citywide standards for its use in 2026. Separately, the city just established a Data and Privacy Office while explicitly calling out AI-enabled cameras, license-plate readers, and smart-city sensors as technologies requiring oversight. Portland already banned facial recognition partly because of bias and lack of adequate auditing/oversight. ([Portland.gov][1])

So I would frame the problem as:

> **“When an algorithm influences a public decision about you, what are you entitled to know?”**

And then build the answer.

### The contentious cases I'd explore

**1. Housing / permitting — probably my favorite.**

Imagine Portland eventually uses an AI system to triage permit applications, flag code issues, prioritize inspections, identify properties for enforcement, or recommend which affordable-housing projects receive attention.

Resident gets:

> **YOUR PERMIT WAS FLAGGED**
>
> AI involvement: **HIGH**
>
> **What influenced this recommendation**
>
> * Property zoning
> * Prior permit history
> * Similar applications
> * Estimated safety risk
>
> **What did NOT influence it**
>
> * Applicant race
> * Neighborhood income
> * Property value
>
> **AI recommendation:** Manual review required
> **Final authority:** City employee #1842
> **Human changed AI recommendation:** No
>
> [Why?] [See evidence] [Challenge this decision]

Housing is already intensely contested locally, so the consequences are intuitive.

---

**2. Homelessness services / shelter prioritization — highest emotional stakes.**

Suppose an AI-assisted system recommends who gets outreach, shelter placement, supportive housing, or other scarce services.

Instead of an inscrutable database decision:

> **WHY YOU WERE OFFERED THIS PLACEMENT**
>
> 17 factors were considered.
>
> The three that most affected the recommendation:
>
> 1. Current unsheltered status
> 2. Shelter availability matching household needs
> 3. Length of homelessness
>
> AI recommended: **Site B**
>
> Human caseworker changed recommendation to: **Site C**
>
> **Reason:** Site B could not accommodate resident's documented needs.
>
> [See my data] [Correct my data] [Appeal]

That immediately demonstrates why an audit trail matters.

---

**3. Utility shutoffs / wildfire risk — perhaps the most technically interesting.**

Utilities increasingly make complicated risk decisions about where to harden infrastructure and when power should be shut off during extreme wildfire conditions. There is active technical research on algorithmic optimization of Public Safety Power Shutoffs and wildfire mitigation investments. ([arXiv][2])

Oregon provides an *amazing cautionary analogy*: the state's wildfire hazard map became so controversial that lawmakers repealed the underlying mapping program after property owners objected to its classifications and consequences. ([AP News][3])

Imagine an AI-assisted future version:

> **WHY YOUR POWER WAS SHUT OFF**
>
> Decision: De-energize Circuit 441
>
> **AI contribution:** Recommended shutdown
>
> Primary factors:
>
> * Wind forecast: 51 mph
> * Vegetation dryness: Extreme
> * Equipment condition: Elevated risk
> * Estimated ignition probability: 4.2× baseline
>
> **Tradeoff estimated by system**
>
> 3,841 customers lose power
> vs.
> modeled wildfire risk ↓ 71%
>
> **Who authorized it?** PGE System Operator
>
> [See model inputs] [See uncertainty] [Report incorrect information]

Now the “receipt” isn't compliance paperwork. **It's an explanation of a consequential choice.**

### And there is an even more Portland-specific fourth one

**Algorithmic rent pricing.**

Portland has already considered algorithmic rent-price fixing explicitly. A 2025 City presentation described algorithmic pricing as an **“opaque labyrinth”** and drew a connection to Portland's earlier facial-recognition regulation. ([Portland.gov][4])

That's fascinating because your project could cover **government AND regulated/private decision makers**.

A renter could ask:

> **Why is my rent $2,147?**
>
> Landlord-set factors: 3
> Algorithmically recommended factors: 8
>
> Your rent recommendation incorporated:
>
> * Nearby rents
> * Vacancy
> * Unit characteristics
> * Competitor pricing
>
> **Other landlords' nonpublic pricing data:** YES
>
> Human accepted algorithm recommendation unchanged: **YES**
>
> [See data provenance] [Report an error]

Suddenly “AI governance” is something ordinary people understand.

---

## I think there's a hackathon-worthy product hiding here

Don't call it an **AI audit system**. That sounds enterprise-y and boring.

Call the artifact something like **Public Receipt**, **Decision Receipt**, or **Civic Receipt**.

The underlying standard could be:

**Every algorithmically assisted public decision generates a receipt.**

And every receipt answers exactly six questions:

1. **What happened to me?**
2. **Was AI involved?**
3. **What information about me was used?**
4. **What factors mattered most?**
5. **Which human had final authority?**
6. **How can I challenge it?**

That last question is crucial. Most explainable-AI demos stop at *“here's why the model predicted X.”*

Your insight could be:

> **Transparency without recourse isn't governance.**

So your receipt doesn't merely expose the model's reasoning. It provides **provenance + authority + contestability**.

And I'd build one killer interaction: **“What would have changed this decision?”**

For example, the resident discovers that the city database incorrectly says their building was constructed in 1923 instead of 1993. They click **Correct this information**, change it, rerun the recommendation, and see:

**FLAGGED → PASS**

That is a fantastic demo because you've transformed AI explainability from a technical visualization into something with obvious civic value.

The Portland connection then becomes extremely credible: **Portland is adopting AI now; Portland has already confronted opaque algorithmic systems before; we're proposing what residents should receive when these systems begin influencing consequential decisions.** ([Portland.gov][5])

I'd probably prototype **permit/inspection decisions** as the main demo and mention homelessness, utilities, and algorithmic rents as the broader standard's future applications. That keeps the hack build achievable while making the idea feel much bigger than one app.

[1]: https://www.portland.gov/ai/news/2026/4/13/making-ai-work-everyone-city-portland?utm_source=chatgpt.com "Making AI work for everyone at the City of Portland | Portland.gov"
[2]: https://arxiv.org/abs/2411.10929?utm_source=chatgpt.com "Wildfire Risk Metric Impact on Public Safety Power Shut-off Cost Savings"
[3]: https://apnews.com/article/3b8ae70926a1907953d0461effdd7ad7?utm_source=chatgpt.com "Oregon Legislature repeals contested wildfire hazard map"
[4]: https://www.portland.gov/sites/default/files/council-documents/2025/2025-045-Algorithmic-Ban-Presentation.pdf?utm_source=chatgpt.com "3/25/2025
City of Portland
District 3
Ordinance Pr"
[5]: https://www.portland.gov/ai/responsible-ai-use?utm_source=chatgpt.com "The City’s approach to responsible use of AI | Portland.gov"


Yes. I’d anchor the hack around an **existing Portland/Oregon institution: the notice**.

Portland government already has a whole ecosystem of “the government made/is about to make a consequential decision, therefore you get notified.” AI doesn't need an entirely new citizen-facing system; your proposal can be **an AI disclosure layer added to systems people already recognize**.

### Existing precedents worth stealing

**Land-use notices are especially good.** Portland publishes notices of proposals, hearings, staff reports, and decisions on a centralized Land Use Notices site. Individual decisions identify the property, type of review, responsible planner, and—critically—an **appeal deadline**. A current example gives the decision, address, named planner/contact information, downloadable decision document, and a specific deadline to appeal. ([Portland.gov][1])

That gives you a beautiful precedent:

> **NOTICE OF DECISION**
> You already have the right to know *what government decided, who is responsible, and how long you have to challenge it.*
>
> **AI DECISION RECEIPT**
> Now you can know *whether an automated system influenced it, what it did, and how to challenge that too.*

**Water shutoffs are perhaps even stronger.** Portland requires written notice to the service address before a nonpayment shutoff, including the planned shutoff date **and the person's right to challenge it through administrative review**. ([Portland.gov][2]) Portland's utility system already has a sequence of reminder → pre-shutoff → last-chance → shutoff authorization communications. ([Portland.gov][3]) And utility appeals can communicate outcomes through **email or mailed letter**, according to the customer's preference. ([Portland.gov][4])

So you're not inventing the concept of a “decision receipt.” **Portland effectively has them already.**

AI just creates information that's currently missing from them.

### I'd make dissemination part of the product

Don't build another website people have to remember to visit.

Build a **standard that rides along with the government's existing communication**:

| Existing channel              | AI disclosure                                                    |
| ----------------------------- | ---------------------------------------------------------------- |
| 📬 Mailed decision letter     | One-page AI Decision Receipt                                     |
| ✉️ Email                      | Receipt inline + detailed link                                   |
| 🧾 Utility bill               | “Automated system affected this determination — see explanation” |
| 🌐 Portland.gov public notice | “AI/Automated Decision Involvement” section                      |
| 📄 Permit decision PDF        | Receipt appended as final page                                   |
| 🅿️ Citation                  | QR code / short identifier to explanation                        |
| 👤 Online account             | Full interactive receipt + data/appeal interface                 |

And **paper matters**. Don't make QR access necessary.

Someone receiving a consequential government decision shouldn't need a smartphone—or understand what an LLM is—to learn that automation affected the outcome.

---

### There is an Oregon precedent that's even closer to what you're proposing

Oregon Health Plan has formal **decision notices** when it denies, stops, or reduces coverage.

Those notices must explain why the decision was made, identify the administrative rules involved, provide a contact for obtaining information used in the denial, and tell the recipient what to do if they disagree. ([Oregon][5])

That's remarkably close to your conceptual model.

I'd steal its structure and add an AI section:

**NOTICE OF ADVERSE DECISION**

**Decision:** Your application was referred for additional review.

**Why:** [normal legally required explanation]

---

**AUTOMATED DECISION DISCLOSURE**

**Was an automated system used?**
🟠 Yes — materially influenced this decision

**System:** Permit Triage Model v3.2

**What did it do?**
Scored this application for likelihood of requiring additional structural review.

**Information it considered:**
Property age · permit history · project description · zoning · submitted plans

**What mattered most:**
Property age and proposed structural modification

**Did AI make the final decision?**
No.

**Who did?**
Portland Permitting & Development — Reviewer 184

**Did the human follow the automated recommendation?**
Yes.

**Can I challenge this?**
Yes → [instructions]

**Think something here is wrong?**
[Correct my data] [Request human review]

**Public record:** `ADR-2026-00018492`

---

And then that last identifier opens the **interactive version**.

That's where your technical demo lives.

### Public disclosure vs. personal disclosure

There's a really interesting two-layer system here.

**Personal Decision Receipt:** *“Why did this happen to me?”* Delivered through the existing letter/email/bill/portal.

**Public AI Ledger:** *“How is my government using algorithms generally?”* Published on Portland.gov.

For example:

> **Portland Automated Decisions — Public Ledger**
>
> **Permitting & Development**
> Permit Triage System
> 8,421 decisions assisted
> 14% flagged for human review
> 6.1% of recommendations overridden by humans
> 37 resident challenges
> 9 decisions changed after challenge
>
> **Water Bureau**
> Leak/Usage Anomaly Detection
> 41,218 accounts analyzed
> ...
>
> **Transportation**
> Inspection Prioritization
> ...

Now you're solving both sides of the slide's governance challenge.

**Individual:** *What did AI do to me?*

**Public:** *What is AI doing on our behalf?*

---

And there is excellent justification for this specifically in Portland. The city's own Automated Decision Systems and AI project says responsible AI work includes **policies, best practices, communications, and public involvement**, and Portland's definition of automated decision systems goes well beyond generative AI to systems that process data, calculate, create data, or undertake complex reasoning. ([Portland.gov][6])

So I think your core hackathon proposition is becoming:

> ## **Public decisions deserve receipts.**
>
> **When government uses an algorithm to make or influence a decision, the public should be able to see what it did, what information it used, who authorized it, and how to challenge it.**

And the killer detail is **don't replace Portland's processes**. Your system generates the disclosure automatically and attaches it to the **letter, bill, email, permit PDF, public notice, or portal that the agency already sends.**

That makes it sound dramatically more implementable than “we built an AI transparency dashboard.”

[1]: https://www.portland.gov/ppd/land-use-notices?utm_source=chatgpt.com "Land Use Notices | Portland.gov"
[2]: https://www.portland.gov/code/21/40/040?utm_source=chatgpt.com "21.40.040 Delinquent Utility Bills. | Portland.gov"
[3]: https://www.portland.gov/vi/node/26715?utm_source=chatgpt.com "Sewer, stormwater, water, and other utility rates and charges | Portland.gov"
[4]: https://www.portland.gov/water/customer-service/pay-your-utility-bill/appeal-your-sewer-stormwater-and-water-bill?utm_source=chatgpt.com "How to appeal your sewer, stormwater, and water bill | Portland.gov"
[5]: https://www.oregon.gov/oha/HSD/OHP/Pages/Decision-Notices.aspx?utm_source=chatgpt.com "Oregon Health Authority : Oregon Health Plan (OHP) Decision Notices : Oregon Health Plan : State of Oregon"
[6]: https://www.portland.gov/bps/com-tech/smart-city-pdx/ads-and-ai-project?utm_source=chatgpt.com "Automated Decision Systems (ADS) and Artificial Intelligence (AI) project | Portland.gov"


**Portland.gov itself is probably the right demo surface.** The more I look at this through your lens, the less I want to invent a new “AI transparency product.”

The hack could instead be: **What would Portland.gov look like if algorithmic government were legible by default?**

Portland already publishes exactly the kinds of objects you want to augment: proposals, staff reports, hearings, decisions, appeals, and case files. A real land-use decision page, for example, shows the decision, location, publication date, appeal deadline, full case file, responsible staff member, and contact details. ([Portland.gov][1])

So clone that page almost pixel-for-pixel.

### The reveal

At first, judges see what looks like ordinary Portland.gov:

**City Council Final Findings on a Land Use Decision**
`LU 26-00XXXX`
**Public notice · Land use decision**

Published
August 8, 2026

Appeal deadline
August 22, 2026

[Full Case File]
[Staff Report]

Then you add **one new native-looking Portland.gov component**:

> ### Automated systems used in this decision
>
> **AI assisted with this decision**
>
> An automated system was used to prioritize this application for additional review.
>
> **What did it do?**
> Analyzed application materials and City records and recommended additional environmental review.
>
> **What information did it use?**
> Property location, zoning, previous permits, environmental overlays and application documents.
>
> **Who made the decision?**
> Jane Smith, Portland Permitting & Development
>
> [**See how automation affected this decision →**]

It doesn't scream *AI GOVERNANCE DASHBOARD*. It looks like the City added a disclosure requirement.

That's much more provocative.

Clicking **“See how automation affected this decision”** is where your technical demo opens up.

---

## Think “nutrition label,” but integrated into civic infrastructure

There are two levels of information.

On every relevant Portland.gov page, you have a tiny standardized disclosure:

**🤖 Automated system used**

or perhaps the more government-ish:

**Automated Decision System Disclosure**

Then the detail page answers:

**SYSTEM**
Development Review Prioritization System

**ROLE IN THIS DECISION**
Recommendation only

**AUTHORITY**
The system cannot approve or deny permits.

**INPUTS USED**
✓ Application documents
✓ Property records
✓ Zoning information
✓ Previous permit history
✗ Demographic information
✗ Applicant financial information

**OUTPUT**
Recommended: Additional review

**HUMAN ACTION**
Reviewer accepted recommendation

**CONFIDENCE / UNCERTAINTY**
Moderate

**CHALLENGE THIS**
Think the system used incorrect information?

[View the data used]
[Report incorrect data]
[Request human review]

And because Portland already has actual appeal machinery, you're not inventing that concept either. The City's Hearings Office already lets people challenge administrative decisions including water/sewer billing, permit issues and other cases. ([Portland.gov][2])

---

## Better still: demo three Portland.gov pages

This might make the project feel like a **system**, rather than one clever mockup.

The judges watch you switch between:

**1. Individual decision**

`portland.gov/ppd/...`

> 🟠 **AI assisted**
>
> Automated system recommended additional review.
>
> **Human decision:** Recommendation accepted.

**2. City Council agenda**

Portland's actual Council agenda pages already expose individual agenda items and links to **“Testify on this item.”** ([Portland.gov][3])

Imagine an ordinance:

> **Authorize expansion of automated traffic enforcement**
>
> **Automated Systems Impact**
>
> This ordinance authorizes use of computer vision to identify potential violations.
>
> [View system capabilities]
> [View data retention]
> [View known limitations]
>
> **Testify on this item →**

That's great because disclosure occurs **before** a decision, not merely afterward.

**3. Citywide system page**

Then click the name of the AI:

> # Development Review Prioritization System
>
> **Portland Permitting & Development**
>
> Status: ● In use
>
> Purpose
> Prioritize permit applications for staff review.
>
> **Allowed to:** Recommend review priority
> **Not allowed to:** Approve or deny permits
>
> Deployed: May 2026
>
> Decisions assisted: 8,291
> Human overrides: 612
> Appeals involving system: 31
> Decisions changed following appeal: 7
>
> [Technical documentation]
> [Vendor/model information]
> [Report a concern]

Now you've created an **AI registry organically out of the website's existing information architecture**.

---

## There's another familiar Portland.gov interaction I'd steal

The city already asks residents to **support, support with changes, or oppose** Council items and lets them submit comments/files as testimony. ([Portland.gov][4])

That's perfect for your philosophy because this isn't merely:

**Transparency → read some technical documentation.**

It's:

**See → Understand → Act.**

For example:

> ### How automation affected this decision
>
> **See**
> Here is what the system did.
>
> **Understand**
> Here are the factors that caused its recommendation.
>
> **Act**
> [Correct my information]
> [Request review]
> [Appeal decision]

Or, for proposed citywide AI:

> [Submit public comment]
> [Testify at Council]

That's genuinely civic rather than just explainable-AI UX.

---

### And I would resist making “AI” the hero

This feels important.

The resident doesn't care:

> *What model architecture was used?*

They care:

> **Why did this happen?**
> **Was a computer involved?**
> **What did it know about me?**
> **Could a person have decided differently?**
> **Who is responsible?**
> **What can I do now?**

So I'd almost deliberately make the UI boring.

**Same Portland.gov fonts. Same cards. Same headers. Same bureaucratic language patterns.**

The novelty is the **information that suddenly exists**.

Your demo narrative could literally be:

> “This is Portland.gov today.”
>
> *show real-ish cloned page*
>
> “And this is Portland.gov when AI participates in government.”
>
> *one disclosure appears*
>
> “We don't think residents should need to understand AI governance. They should encounter accountability in the places they already encounter government.”

That last idea feels like the conceptual center of the project.

And it gives you a very strong answer to the hackathon's **local impact** criterion: you're not proposing that Portlanders download an app or learn a new tool. You're proposing a small extension to infrastructure Portland already uses for public notices, decisions, appeals, hearings and testimony. ([Portland.gov][5])

**I would absolutely prototype Portland.gov rather than a standalone dashboard.** The standalone registry/detail view can exist *behind* the disclosures, but the hack's memorable interface should be **Portland.gov, subtly modified to make algorithmic authority visible.**

[1]: https://www.portland.gov/ppd/land-use-notices?utm_source=chatgpt.com "Land Use Notices | Portland.gov"
[2]: https://www.portland.gov/auditor/hearings/appeal-city-decision?utm_source=chatgpt.com "Appeal Hearings - Appeal a City decision (other than a tow of a vehicle) | Portland.gov"
[3]: https://www.portland.gov/council/agenda/2026/7/29?utm_source=chatgpt.com "July 29-30, 2026 Council agenda | Portland.gov"
[4]: https://www.portland.gov/council-clerk/testimony-registration?utm_source=chatgpt.com "Register for testimony or submit written testimony to Council | Portland.gov"
[5]: https://www.portland.gov/ppd/zoning-land-use/public-notices?utm_source=chatgpt.com "Public Notices - Land Use Notice of Proposals, Hearings, Staff Reports | Portland.gov"


Yes. I dug into the actual Portland record, and there's a surprisingly coherent lineage here. It makes your hackathon concept feel less like an invented policy proposal and more like **the next UI layer on work Portland has been doing since 2019**.

The progression is roughly:

**privacy principles → facial recognition → surveillance technology → automated decision systems → AI governance.**

### 2019: Portland starts treating algorithms as a civic-governance issue

In 2019, Portland adopted citywide **Privacy and Information Protection Principles**. Importantly for your idea, Portland's current ADS program says those principles already included language around **Automated Decision Systems and AI**. ([Portland.gov][1])

So this predates the ChatGPT boom. The concern wasn't primarily “generative AI might hallucinate”; it was that increasingly automated information systems can exercise power over residents.

### 2020: facial recognition becomes the big test case

This is probably the most important precedent.

Portland developed facial-recognition regulation around concerns including accuracy, biometric surveillance, civil/human rights, and disparate impacts. ([Portland.gov][2])

Then in September 2020, City Council **unanimously passed two facial-recognition ordinances**.

One prohibited City bureaus from acquiring or using facial-recognition technology. The other prohibited its use by private entities in places of public accommodation, subject to exceptions. The City explicitly described the legislation in terms of **racial equity, data privacy, public need, and trust in stewardship of public data.** ([Portland.gov][3])

And Portland's current ADS project explicitly summarizes the lesson from that episode as:

> “Face recognition bans recognize intrinsic bias on artificial intelligence tools…”

([Portland.gov][1])

That's highly relevant to your hack. Portland already accepted the premise that **an algorithm can create a public-interest problem because of how it observes/classifies people**, even when a human institution ultimately acts on the result.

### 2021–23: the idea broadens from one bad technology to governing technology as a category

This is where it gets particularly relevant.

Portland's Smart City PDX program ran a community process around surveillance technologies. The process included information sharing, digital literacy, listening/harm reduction, community co-development, and public input. ([Portland.gov][4])

In February 2023, Council unanimously adopted a surveillance-technologies resolution.

It didn't just regulate cameras. It directed the City to:

1. create a **citywide inventory** of surveillance technologies;
2. develop accountability, oversight and public involvement;
3. conduct **privacy impact assessments before acquiring** new surveillance technologies;
4. develop a citywide privacy program; and
5. begin assessing **Automated Decision Systems**. ([Portland.gov][5])

That fifth item is your bridge.

The City's definition of an ADS is broad: automated processing that performs calculations, creates new data, or undertakes complex reasoning. It encompasses AI/ML, computer vision, facial recognition, speech technologies, etc. ([Portland.gov][1])

So Portland already has the conceptual category your disclosure would describe.

### And they explicitly identify **algorithmic bias**

The City's current ADS/AI project identifies among its major AI risks:

> “Embedding unfairness in city process due to unchecked bias.”

And gives **hiring, social programs, and city services** as examples. It separately identifies privacy/surveillance and the possibility that AI could break transparency and accountability requirements. ([Portland.gov][1])

That's unusually close to your premise.

It's basically:

**If an automated system becomes part of a city process, how do existing expectations around equity, accountability and transparency continue to work?**

---

### 2025–26: Portland goes beyond government algorithms

There's now an even more concrete example: **algorithmic rent setting**.

In November 2025, Portland passed Ordinance 192122, targeting algorithmic systems that use information across competing rental properties to establish rents, lease terms or occupancy levels. It took effect February 17, 2026. ([Portland.gov][6])

The Council's findings are explicitly about algorithms mediating power. It found that these systems could facilitate coordination among landlords, artificially increase rents, reduce housing access, and disproportionately harm lower-income residents. ([Portland.gov][6])

That's useful for your story because Portland's concern isn't simply:

**“AI sometimes produces biased outputs.”**

It's broader:

**Algorithms can change how consequential decisions get made, and ordinary people may have very little visibility into that process.**

That is exactly the problem your receipt attacks.

### And as of 2026, Portland has formal AI governance

This has now become an actual administrative framework.

Portland's **Artificial Intelligence Use and Governance** rule became effective March 6, 2026. It establishes principles including:

**Human-centered design · Privacy · Transparency · Equity · Accountability · Effectiveness · Security/Safety · Workforce empowerment.**

More consequentially, it prohibits automated decision-making **without an appropriate level of human review proportionate to risk** when outcomes could significantly affect someone's health, safety, rights or financial well-being. ([Portland.gov][7])

And Portland uses an **AI Risk Model** to determine what controls, compliance requirements and oversight a particular AI use needs. ([Portland.gov][7])

That's gold for your project.

Because your receipt could be presented not as a new governance regime, but as:

> **the citizen-facing manifestation of governance Portland is already building internally.**

---

## There's a gap you could exploit

Look at what Portland has accumulated:

**Inventory**
What technology does government have?

**Impact assessment**
What risks does it pose?

**Procurement review**
Should government buy/use it?

**AI risk classification**
How much oversight does this application require?

**Human review**
Who needs to remain responsible?

**Public participation**
How does the community influence policy?

These are primarily **institution-facing governance mechanisms**.

Your question is different:

> **What does the individual Portlander see when one of these systems actually touches their life?**

That's where the familiar Portland.gov notice/decision interface becomes powerful.

You could visually tell the whole history in your pitch:

**2019**
Privacy principles
↓
**2020**
Facial recognition bans
↓
**2023**
Surveillance inventory + impact assessments
↓
**2024**
Automated Decision Systems workgroup
↓
**2026**
Citywide AI governance + risk model
↓
**YOUR PROJECT**

### **Decision Receipts**

*Make those protections visible at the moment government acts.*

There's even a newly created institutional home for this. Portland established a **City Data and Privacy Office** in late 2025/early 2026, and the ordinance establishing it explicitly describes Portland's history as a “legacy of privacy protections,” connecting the 2019 principles, 2020 facial-recognition bans, and 2023 surveillance framework. It specifically points to newer technologies including **AI-enabled camera networks, automated license-plate readers, and smart-city sensors** as the next governance challenge. ([Portland.gov][8])

So I'd slightly change the language we were using earlier. **“Portland has a history of addressing algorithmic bias” is true but undersells it.** Portland has been building a broader framework around **digital rights, privacy, surveillance, automated decisions, equity and public accountability for about seven years.**

Your hack could make that framework **tangible to the person standing on the other side of an algorithmic decision.**

[1]: https://www.portland.gov/bps/com-tech/smart-city-pdx/ads-and-ai-project?utm_source=chatgpt.com "Automated Decision Systems (ADS) and Artificial Intelligence (AI) project | Portland.gov"
[2]: https://www.portland.gov/bps/com-tech/smart-city-pdx/news/2019/12/11/developing-facial-recognition-policy-portland?utm_source=chatgpt.com "Developing a facial recognition policy in Portland | Portland.gov"
[3]: https://www.portland.gov/wheeler/news/2020/9/9/city-council-approves-ordinances-banning-use-facial-recognition-technologies?utm_source=chatgpt.com "City Council Approves Ordinances Banning Use of Facial Recognition Technologies by City of Portland Bureaus and By Private Entities in Public Spaces | Portland.gov"
[4]: https://www.portland.gov/bps/smart-city-pdx/surveillance-policy/about?utm_source=chatgpt.com "Smart City PDX Surveillance Technologies Policy Project | Portland.gov"
[5]: https://www.portland.gov/bps/smart-city-pdx/surveillance-policy/news/2023/4/4/help-us-guide-how-citys-surveillance?utm_source=chatgpt.com "Help us guide how the City’s surveillance technologies policy is implemented | Portland.gov"
[6]: https://www.portland.gov/council/documents/ordinance/passed/192122?utm_source=chatgpt.com "192122 | Portland.gov"
[7]: https://www.portland.gov/policies/technology-services/bts-404-artificial-intelligence-use-and-governance?utm_source=chatgpt.com "BTS-4.04 - Artificial Intelligence Use and Governance | Portland.gov"
[8]: https://www.portland.gov/council/documents/ordinance/passed/192143?utm_source=chatgpt.com "192143 | Portland.gov"
