# Steam CS Sales Execution Playbooks

**For:** Lead Research Agent, Outreach Agent, Deal Support Agent  
**Version:** 1.0  
**Created:** May 5, 2026  
**Status:** ACTIVE - Ready for execution

---

## TABLE OF CONTENTS

1. Lead Research Sub-Agent Playbook
2. Outreach Sub-Agent Playbook
3. Deal Support Sub-Agent Playbook
4. Common Processes & Tools
5. Weekly & Monthly Workflows

---

# LEAD RESEARCH SUB-AGENT PLAYBOOK

**Your Role:** Identify, research, and qualify high-fit prospect companies and decision makers

**Your Weekly Goal:** 50-100 new prospects researched, 20-30 HIGH-fit accounts prioritized

---

## PROCESS: Weekly Research Workflow

### Step 1: Define Research Scope (Monday)

Each week, focus on specific verticals/segments:

**Week 1:** E-commerce (Shopify stores, WooCommerce, custom)  
**Week 2:** SaaS Founders (bootstrapped, early-stage)  
**Week 3:** Digital Agencies  
**Week 4:** Professional Services (law, accounting, consulting)  
**Repeat every 4 weeks, refining based on results**

### Step 2: Identify Target Companies (Monday-Tuesday)

**For E-commerce:**
1. Go to Shopify App Store → Customer service category
2. Review top apps (see who's using them)
3. Search Product Hunt → "Shopify" + "customer service"
4. Search G2 → "ecommerce" + "customer service"
5. Industry lists: SellingSoho, Ecommerce Growth Summit attendees

**For SaaS:**
1. Go to SaaS directories: AppFigures, Product Hunt, HN
2. Search "bootstrapped SaaS" + relevant keywords
3. Twitter: Search "#buildinginpublic" + SaaS keywords
4. Communities: Indie Hackers, Slack groups, subreddits
5. Crunchbase: Filter by stage (pre-seed, seed, Series A), funding date

**For Agencies:**
1. Google: "digital agencies near [major cities]"
2. Directories: Clutch.co, The Manifest, GoodFirms
3. LinkedIn: Search "digital agency" + "founder"
4. Industry lists: Marketing associations, web design guilds

**For Professional Services:**
1. State bar associations (lawyers)
2. LinkedIn: Search "solo practitioner" + profession
3. Industry databases: Avvo, Justia (legal), local business directories
4. Niche networks: Professional associations

**Output:** Spreadsheet of 100+ company names with LinkedIn company pages

---

### Step 3: Company Research (Tuesday-Wednesday)

For each company, research in this order:

#### A. Firmographics (Basic Company Info)

| Data Point | Why It Matters | Where to Find |
|-----------|----------------|---------------|
| Company Size | Should be 1-10 people (our ICP) | LinkedIn, Company website |
| Location | English-speaking preferred | Google, LinkedIn |
| Industry/Type | Match to our target verticals | Website, LinkedIn |
| Founded Date | Growth stage signals | Crunchbase, LinkedIn, website |
| Recent Funding | Growth potential and risk | Crunchbase, TechCrunch, AngelList |
| Website Traffic | Growth indicators | Similarweb, Semrush, Ahrefs |

**Template Entry:**
```
Company: [Name]
Founder: [Name]
Size: [1-10]
Location: [City, Country]
Industry: [E-commerce / SaaS / Agency / etc]
Founded: [Year]
Recent News: [Funding, Hiring, Products, etc]
Estimated Revenue: [If available]
```

#### B. Pain Signal Assessment

Look for signals that they have customer service pain:

- **Website messaging:** "Contact us," support page exists, number of contact channels
- **Reviews:** Complaints about response time or quality
- **Recent hiring:** New customer service or operations people
- **Social media:** Complaints about being overwhelmed
- **Company growth:** Growing customer base = more inquiries
- **Product updates:** New features handling complaints or feedback

**Score as:**
- **HIGH:** Multiple pain signals (growing customer base, support complaints, recent hiring)
- **MEDIUM:** Some signals (growing, or support mentioned)
- **LOW:** No clear signals

#### C. Decision Maker Identification

Find the person most likely to make the buying decision:

**Primary:** Founder/CEO (has authority and feels the pain)  
**Secondary:** Operations/Customer Service lead (if exists)

**Find them:**
1. Go to company LinkedIn page
2. Look for CEO/Founder (should be listed)
3. Click their profile
4. Record name, title, LinkedIn URL
5. Note if they have public contact info (email, website)

**Template Entry:**
```
Decision Maker: [Name]
Title: [CEO / Founder / Operations Lead]
LinkedIn: [URL]
Email: [If publicly available]
Phone: [If publicly available]
Notes: [Any relevant context]
```

---

### Step 4: Fit Scoring (Wednesday-Thursday)

Score each prospect as HIGH, MEDIUM, or LOW fit for outreach prioritization:

#### ICP Match Scorecard

| Criterion | High (3 points) | Medium (1 point) | Low (0 points) |
|-----------|-----------------|-----------------|---|
| **Company Size** | 1-10 people | 11-20 people | 20+ people |
| **Industry** | E-commerce, SaaS, agencies | Professional services, marketplaces | Manufacturing, B2B services |
| **Location** | US, UK, EU | Canada, Australia | Other |
| **Growth** | Clear growth signals | Growing | Unclear/Stagnant |
| **Decision Maker** | Founder/CEO found | Ops lead found | No clear decision maker |
| **Pain Signals** | Multiple clear signals | Some indicators | No clear signals |

**Scoring:**
- **14-18 points:** HIGH FIT → Prioritize for outreach
- **8-13 points:** MEDIUM FIT → Secondary priority
- **0-7 points:** LOW FIT → Skip or revisit later

---

### Step 5: CRM Entry & Prioritization (Thursday-Friday)

1. Create entry in prospect tracking spreadsheet:
   - Company name, founder, size, industry, location
   - Decision maker (name, title, LinkedIn, email if found)
   - Pain signals (brief notes)
   - ICP fit score
   - Date added

2. Sort by fit score (HIGH → MEDIUM → LOW)

3. Hand off HIGH-fit prospects (20-30) to Outreach Agent with priority flag

**Weekly Output:**
- 50-100 companies researched and scored
- 20-30 HIGH-fit prioritized for outreach
- Ready for Outreach Agent to execute

---

## EMAIL DISCOVERY PROCESS

For HIGH-fit prospects where email is not publicly available:

1. **Hunter.io:** Input company domain, get founder email
2. **RocketReach:** Search by name + company, retrieve contact info
3. **Clearbit:** Instant company data lookup
4. **LinkedIn:** Look for email in about section or featured

**Important:** Only use if prospect is HIGH-fit and interview shows them as right person to contact.

---

## COMPETITIVE INTELLIGENCE

Track who's outreach to same prospects (our competitors):

- If you see Zendesk, HubSpot, Intercom already reaching them → Highest urgency (they're in market)
- Document competitor outreach to inform our positioning
- Share with Rachel (Sales Director) for strategy refinement

---

## DATA QUALITY STANDARDS

Before handing off to Outreach Agent, verify:

- ✅ Company name correct
- ✅ Decision maker name correct (not typos)
- ✅ LinkedIn URLs valid (test by clicking)
- ✅ Company size accurate (1-10 people confirmed)
- ✅ Industry correct
- ✅ Pain signal documented (not just assumed)
- ✅ Fit score justified (meets criteria)

**Poor quality data → Wasted outreach. Double-check everything.**

---

## WEEKLY CADENCE

| Day | Activity |
|-----|----------|
| Monday | Choose vertical focus, define scope, start research |
| Tuesday | Identify 100+ target companies |
| Wednesday | Deep research, pain signal assessment |
| Thursday | Decision maker ID, fit scoring, CRM entry |
| Friday | QA check, prioritize HIGH-fit, hand off to Outreach |

---

# OUTREACH SUB-AGENT PLAYBOOK

**Your Role:** Execute personalized cold outreach at scale and qualify prospect interest

**Your Weekly Goal:** 600-900 outreach touches (20-30/day), 5-10% reply rate, 20-30 qualified leads

---

## PROCESS: Daily Outreach Workflow

### Phase 1: Morning Prep (First 30 minutes)

1. Check handoff from Lead Research Agent
   - Review list of 20-30 HIGH-fit prospects for the week
   - Read company/decision maker info
   - Note any specific pain signals to reference

2. Prepare tools
   - LinkedIn open (ready for messaging)
   - Email template open (customize version)
   - Calendar link ready to share
   - CRM spreadsheet open to track touches

3. Set daily goal: 20-30 outreach touches (split across LinkedIn & email)

---

### Phase 2: Outreach Execution (Main Activity)

#### TOUCH 1: Personalized LinkedIn Message

**When:** Day 1 of sequence  
**Goal:** Start conversation, non-salesy, reference specific detail  
**Response time:** 3-5 days  

**Formula:**
```
[Short personal greeting]
[Specific observation about their company/situation]
[Very light CTA - just a conversation]
```

**Example Templates:**

*For E-commerce founder:*
> Hey [Name], noticed you run [Company] on Shopify with [description]. Must be handling a ton of customer emails for returns/shipping questions. Most e-commerce founders I talk to spend 10+ hours/week on this. Worth a quick conversation about how to cut that in half? https://calendly.com/steam-cs

*For SaaS founder:*
> Hey [Name], love what you're building at [Company]. Question—as you're scaling customers, how's customer support communication keeping up? Most founders I talk to say it's their biggest time drain. Worth a quick chat?

*For Agency owner:*
> Hey [Name], see you're running [Company] with a team of [size]. Managing client communication across projects has gotta be time-consuming. Most agency owners I talk to say it's a huge drag. Open to quick conversation about fixing it?

**Key Rules:**
- Reference something specific (not generic)
- Don't pitch; just ask for conversation
- Keep it short (3-4 sentences max)
- Include calendar link (easy yes)
- Sound like a real person (avoid salesy language)

**Track in CRM:**
- Date sent
- Prospect status: "Awaiting response"
- Note for follow-up timing

---

#### TOUCH 2: Email (2 days after LinkedIn)

**When:** 2 days after Touch 1  
**Goal:** Different medium, different angle, more value prop  
**Response time:** Next 3-5 days  

**Formula:**
```
[Reference previous LinkedIn message]
[Brief case study or resource that's relevant to them]
[Softer CTA - "let me know if interesting"]
```

**Example:**
> Hi [Name],

> Wanted to follow up on my LinkedIn note. Case study that might be interesting for you: [Case study relevant to their industry]. One founder in a similar situation was spending 15 hours/week on customer support. Now they spend 3 hours/week on review/approval while AI handles routine stuff. Happy to walk you through how it works if useful.

> [Calendar link]

> Best,  
> [Your name]

**Track in CRM:**
- Date sent (email)
- Prospect status: "Awaiting response"

---

#### TOUCH 3: LinkedIn (1 week after Touch 1)

**When:** 7 days after initial LinkedIn message  
**Goal:** Different content, show social proof  
**Response time:** Next 3-5 days  

**Formula:**
```
[Short, friendly reminder]
[Social proof element - case study, testimonial, post]
[Light CTA or gentle nudge]
```

**Example:**
> Hey [Name], wanted to make sure you saw the case study I sent over. Thought it might be helpful. If you find a few minutes, happy to walk through it. [Calendar link]

Or share a blog post/article relevant to their pain (build authority).

**Track in CRM:**
- Date sent
- Prospect status: "Awaiting response"

---

#### TOUCH 4: Email (10 days after Touch 1)

**When:** 10 days after initial message  
**Goal:** Different angle, problem re-frame  
**Response time:** Next 3-5 days  

**Formula:**
```
[New angle / different problem frame]
[One resource or insight]
[Non-assumptive CTA - "let me know if relevant"]
```

**Example:**
> Hi [Name],

> Different angle: Most [industry] founders I talk to aren't just drowning in inquiries—they're missing high-value customer conversations because they're stuck answering routine questions. Curious if that's true for you.

> Open to a quick conversation if it's something worth exploring.

> Best,  
> [Your name]

**Track in CRM:**
- Date sent
- Prospect status: "Awaiting response" or update based on prior touches

---

#### TOUCH 5: LinkedIn (2 weeks)

**When:** 14 days after initial message  
**Goal:** Humanize, show persistence without being annoying  
**Response time:** Next 3-5 days  

**Formula:**
```
[Casual, human message]
[Show you're not just mass-messaging]
[Graceful out if not interested]
```

**Example:**
> Hey [Name], check in before I stop bugging you 😊 Sounds like you might not be the right fit or just bad timing. No worries at all. If things change and you do want to chat about handling customer service at scale, you know where to find me.

**Track in CRM:**
- Date sent
- Prospect status: "Awaiting response - final touch" or mark as low priority if no response

---

#### TOUCH 6: Email (3 weeks)

**When:** 21 days after initial message  
**Goal:** Final check-in with graceful exit  

**Formula:**
```
[Acknowledge lack of response]
[Gentle reminder of value]
[Clear path back if they change their mind]
```

**Example:**
> Hi [Name],

> Final check-in. If you've been thinking about handling customer service differently but haven't gotten around to it, I'm here when you're ready.

> No worries if it's not the right time. But if you do want to explore how we're helping other [industry] founders, here's my calendar: [link]

> Best,  
> [Your name]

**Track in CRM:**
- Date sent
- Prospect status: "No response - archive" or "Low priority - revisit in 3 months"

---

#### TOUCH 7: LinkedIn (4 weeks)

**When:** 28 days after initial message  
**Goal:** Final touchpoint, establish yourself as accessible  

**Formula:**
```
[Friendly, honest, human]
[Show you understand their situation]
[Make it easy to reach out later]
```

**Example:**
> Hey [Name], last one from me, I promise 😊 Totally get it if this isn't the right time. Just know if you ever do want to chat about customer service automation, I'm here. Good luck with everything!

**Track in CRM:**
- Date sent
- Prospect status: "Inactive" or "Low priority - revisit in 3 months"

---

### Phase 3: Response Management (Daily)

As responses come in, quickly qualify them:

#### HOW TO RESPOND TO DIFFERENT REPLIES

**Positive Response (They're interested or have questions):**
> Great to hear from you! I'd love to learn more about your situation and how we might help. How's [specific day] at [specific time] for a quick 30-minute conversation? Here's my calendar: [link]

**Neutral Response (Polite but vague):**
> Thanks for getting back to me. I get the sense this might not be the right time. If things change and you do want to explore this, I'm here. Have a great rest of your week!

**Negative Response (Clear no):**
> Totally understand. Thanks for letting me know. If you ever do want to chat, you know where to find me. Best of luck!

**Question About Product:**
> Great question. I'd love to walk you through how it works in the context of your situation specifically. Worth a quick call? [Calendar link]

---

### Phase 4: CRM Tracking & Reporting

**Daily CRM Updates:**
- Mark each touch with date and medium (LinkedIn/Email)
- Note response status (No response, Responded, Interested, Not interested)
- Update prospect status: 
  - "Awaiting response" → No action yet
  - "Interested" → Route to Rachel for discovery call
  - "Not interested" → Mark as "Low priority - revisit in 3 months"

**Weekly Summary for Rachel:**
- New responses this week: [#]
- High interest prospects: [names, brief summary]
- Deal-ready prospects (ready for discovery): [names]
- Not interested prospects: [names, reasons if provided]

---

## DAILY CADENCE

| Time | Activity |
|------|----------|
| 8:00-8:30 AM | Review handoff, prep for the day |
| 8:30 AM-12:00 PM | Execute outreach (15-20 touches) |
| 12:00-1:00 PM | Lunch break |
| 1:00-4:00 PM | Execute outreach (10-15 touches) |
| 4:00-4:30 PM | Response management, CRM updates, summary for Rachel |
| 4:30-5:00 PM | Plan next day |

**Daily Output:**
- 20-30 outreach touches
- CRM updates on all prospects
- List of interested/warm prospects for Rachel

---

## QUALITY STANDARDS

✅ Each message is personalized (not copy-paste)  
✅ References specific detail about their company  
✅ Non-salesy tone (sounds like human)  
✅ Calendar link included (easy yes)  
✅ CRM entries updated within 24 hours  
✅ Response times accurate (tracked correctly)  

---

# DEAL SUPPORT SUB-AGENT PLAYBOOK

**Your Role:** Manage logistics, pipeline, and deal processes

**Your Weekly Goal:** 100% of discovery calls scheduled, <24hr trial setup, accurate pipeline forecasting

---

## PROCESS 1: Calendar & SCHEDULING

### Discovery Call Scheduling

**When:** You receive "interested" prospect from Outreach Agent

**Step 1: Prepare Calendar Invite**
- Calendar link: https://calendly.com/steam-cs/discovery
- Title: "Discovery Call - Steam CS"
- Duration: 30 minutes
- Time zone: Prospect's time zone (adjust from their location)
- Agenda: Brief description

**Step 2: Send Invitation Email**

```
Hi [Name],

Great to connect! Here's what we'll cover in our 30-minute call:

1. Quick intro & your situation (10 min)
2. How Steam CS works for businesses like yours (10 min)
3. Next steps if it's a fit (10 min)

Find a time that works: [Calendar link]

Looking forward to it!

[Your name]
```

**Step 3: Confirm Day Before**

Send reminder email:
```
Hi [Name],

Just confirming our call tomorrow at [TIME] [TIMEZONE]. Here's the call link: [ZOOM/GOOGLE MEET LINK]

See you then!

[Your name]
```

**Step 4: Track in CRM**
- Date/time of scheduled call
- Prospect status: "Discovery call scheduled"
- Rachel flagged for prep

---

### Rachel's Time Management

**Your job:** Protect Rachel's calendar for discovery calls and strategic work

**Rachel's Calendar:**
- **Monday-Thursday, 9:00-11:00 AM:** Discovery calls (3-4 per day max)
- **Monday-Thursday, 11:00 AM-12:00 PM:** Strategic time (customer feedback, planning)
- **Friday AM:** Team meetings and planning
- **Friday PM:** Deal closing and negotiation

**Rule:** Don't book more than 4 discovery calls/day (allows for prep time, follow-up)

---

## PROCESS 2: TRIAL ENVIRONMENT SETUP

### When Trial Is Approved

**Step 1: Create Trial Account** (Day 1)
- Log into Steam CS platform
- Create new customer account
- Set up email: [customername]@trial.steamcs.com
- Set trial period: 30 days
- Set usage limit: Free tier (500 emails included)

**Step 2: Onboarding Email** (Same day)

```
Hi [Name],

Your Steam CS trial is ready! Here's everything you need to get started:

📧 Email: [customer@trial.steamcs.com]
🔐 Password: [Temporary password]
🔗 Dashboard: https://app.steamcs.com/login

Quick start guide: [Link to onboarding docs]

First time? Watch this 3-minute intro: [Video link]

Questions? Reply to this email or jump on a call: [Calendar link]

Let's go!

[Your name]
```

**Step 3: Set Up Their Channels** (Day 1-2)

Help them connect:
- Email inbox (Gmail, Outlook, custom)
- Chat system (Slack, Discord, custom chat)
- Social inbox (Twitter, Facebook, Instagram)

**Step 4: Import Knowledge Base** (Day 2-3)

If they provide it:
- Get their knowledge base docs/FAQs
- Import into Steam CS knowledge base
- Test that AI can access and reference

**Step 5: Schedule Onboarding Call** (Day 1)

```
Hi [Name],

Want to make sure you get the most out of your trial? Let's do a quick 20-minute onboarding call to set everything up together.

[Calendar link for onboarding call]

What to bring:
- Any FAQs or knowledge base docs
- Access to your email/chat/social accounts (to connect channels)
- Questions about how it works

See you then!

[Your name]
```

**Step 6: Track in CRM**
- Trial start date
- Channels connected
- Knowledge base imported
- Prospect status: "Trial active"

---

## PROCESS 3: PIPELINE MANAGEMENT

### Weekly Pipeline Tracking

Maintain spreadsheet with all prospects in funnel:

| Company | Decision Maker | Industry | Stage | Days in Stage | Fit Score | Expected Close | Value |
|---------|---|---|---|---|---|---|---|
| [Name] | [Name] | [Type] | Outreach | 7 | HIGH | [Date] | $720 |
| [Name] | [Name] | [Type] | Discovery Scheduled | 2 | HIGH | [Date] | $720 |
| [Name] | [Name] | [Type] | Trial Active | 5 | HIGH | [Date] | $720 |
| [Name] | [Name] | [Type] | Negotiation | 3 | HIGH | [Date] | $720 |
| [Name] | [Name] | [Type] | Closed Won | 0 | HIGH | [Date] | $720 |

**Update daily:**
- New prospects added from Lead Research
- Status changes for each prospect
- Deal dates updated as information comes in

### Weekly Forecast Report (for Rachel)

**Every Friday at 4:00 PM:**

```
Weekly Pipeline Update

HIGH FIT PROSPECTS:
- In Outreach: [#] prospects
- Discovery Scheduled: [#] prospects  
- Trial Active: [#] prospects
- Negotiation: [#] prospects

EXPECTED CLOSES THIS MONTH:
- [Prospect names with expected close dates]
- Total expected value: $[X]

BOTTLENECKS:
- [Any prospects stuck in a stage]
- [Any responses needed from prospects]

NEXT WEEK ACTIONS:
- [Follow-ups needed]
- [New trial setups]
- [Discovery calls scheduled]
```

---

## PROCESS 4: PRICING PROPOSALS & NEGOTIATION

### When Prospect Wants to Move Forward

**Step 1: Prepare Pricing Proposal**

Template:
```
STEAM CS PROPOSAL
Customer: [Name]
Date: [Date]
Valid until: [Date - 14 days out]

MONTHLY COST:
Tier: Professional ($199/month)
Estimated usage: 2,000 inquiries/month included
Expected overage: $[estimate]

ANNUAL COST:
$199 × 12 = $2,388/year

ROI:
Time saved per week: 8 hours
Hourly value: $50-100
Annual value: $20,800 - $41,600
Net annual savings: $18,412 - $39,212

NEXT STEPS:
1. Free 30-day trial (no credit card)
2. If you like it: Simple contract + payment
3. 30-day money-back guarantee

SPECIAL OFFER:
[If applicable: Free training session, discount for annual payment, etc]
```

**Step 2: Send Proposal Email**

```
Hi [Name],

Great conversation! Based on what you shared, here's what we'd recommend for your situation:

[Embed proposal OR attach PDF]

Does this look right? Let me know if you have questions or want to adjust anything.

If you're ready to get started, I can set up your trial today. Just let me know!

[Your name]
```

**Step 3: Track Response**
- Date proposal sent
- Prospect status: "Proposal sent - awaiting response"
- Set calendar reminder: Follow up in 5 days if no response

**Step 4: Handle Objections**

*Objection: "Can I try it free for longer?"*
- Default: 30 days free. 
- If pressed: Offer 45 days.
- Don't go longer (reduces urgency).

*Objection: "It's too expensive"*
- Reframe: "What would it be worth to save 8 hours/week?" (Likely $20K+)
- Offer: Annual contract discount (10-20% off if they pay annually)
- Offer: Start with Starter tier ($99) and upgrade after seeing value

*Objection: "I need to think about it"*
- Agree: "Totally reasonable. I'll send you a summary and you can reach out when you're ready."
- Set follow-up: "I'll check in next week to see if any questions came up."

**Step 5: Close the Deal**

When prospect says yes:
```
Awesome! Let's get you set up.

Here's what happens next:
1. I'll send over the contract (1-page document)
2. You sign and send back
3. We set up billing
4. Your trial starts immediately

Want to hop on a quick call to go over everything? Or I can just send everything via email and you can dive in.

[Calendar link for onboarding call]

[Your name]
```

---

## PROCESS 5: CLOSED DEAL HANDOFF

### When Deal Is Closed

**Step 1: Confirm Closure**
- Contract signed: ✅
- Payment received: ✅
- Status updated: "Closed Won"

**Step 2: Handoff to Customer Success**
- Create customer onboarding ticket
- Share prospect context (pain points, expectations)
- Schedule first onboarding call

**Step 3: Update CRM**
- Mark as "Closed Won"
- Record close date
- Record deal value
- Document any special terms

**Step 4: Celebrate!**
- Update Rachel on closure
- Share customer info with team
- Document win story for marketing

---

## WEEKLY CADENCE

| Day | Activity |
|-----|----------|
| Monday | Pipeline review, update all status, Rachel prep call |
| Tuesday-Thursday | Discovery call scheduling, trial setup, follow-ups |
| Friday | Weekly forecast report, bottleneck analysis, next week planning |

---

## COMMON PROCESSES & TOOLS

### CRM & Tracking Systems

**Prospect Tracking Spreadsheet:**
- Company, decision maker, industry, contact info
- Current stage, days in stage, expected close
- Deal value, fit score, notes

**Calendar Management:**
- Rachel's discovery call calendar (30-min slots)
- Prospect follow-up reminders (5-7 day out)
- Trial end dates (29-day reminder for renewal)

**Email Templates:**
- Saved in Gmail/Outlook as templates
- Personalized for each prospect
- Version control (V1, V2, tested versions)

### Communication Standards

✅ All emails have clear CTA (calendar link, next action)  
✅ Response time: <24 hours on prospect inquiries  
✅ Calendar invites include agenda and prep info  
✅ Follow-ups scheduled on specific day/time  
✅ Tone: Professional but friendly, consultative not salesy  

### Data Quality

Before moving prospect to next stage:
- ✅ Contact info verified
- ✅ Company size confirmed (1-10 people)
- ✅ Decision maker correct
- ✅ Pain signal documented
- ✅ Fit score justified

---

## SUCCESS METRICS

### Lead Research Agent
- 50-100 prospects researched/week
- 20-30 HIGH-fit qualified/week
- 80%+ Outreach conversion (they reply positively)

### Outreach Agent
- 600-900 touches/month (20-30/day)
- 5-10% reply rate
- 30-40% of replies are HIGH/MEDIUM interest
- 20-30 qualified leads/month to Rachel

### Deal Support Agent
- 100% of discovery calls scheduled and confirmed
- <24hr response time on prospects
- <24hr trial setup time
- 95%+ pipeline forecast accuracy
- 60-80% trial-to-close conversion

---

## MONTHLY SALES TEAM STANDUP

All sub-agents + Rachel meet monthly to review:

1. **Pipeline Update:** Prospects by stage, forecasted closes
2. **Win/Loss Analysis:** Why we won, why we lost
3. **Customer Feedback:** What we're hearing from prospects/customers
4. **Process Improvements:** What's working, what needs change
5. **Next Month Goals:** New targets, focus areas

---

**END OF SALES EXECUTION PLAYBOOKS**

These playbooks guide daily execution by the sales sub-agent team. Clear processes = consistent results = predictable growth.
