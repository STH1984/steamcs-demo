# Team Escalation Guide - Getting Stefan's Decision

**When you need Stefan to make a decision or answer a question only he can answer**

---

## Quick Start

### Got a Question for Stefan?

1. **Tell the Team Assistant**
   - In standup: "Team Assistant, I need Stefan's input on X"
   - Anytime: Call ad-hoc meeting with Team Assistant
   - Slack: Message Team Assistant with your question

2. **Team Assistant emails Stefan immediately**
   - If blocking work: Marked **[URGENT]**
   - If not blocking: Regular priority

3. **Stefan responds ASAP via Claude Code**
   - Standard questions: Within business hours
   - Urgent blockers: Within 15 minutes

4. **You get the answer**
   - Team Assistant relays: "Stefan says: [answer]"
   - Unblock and continue work

---

## What Needs Stefan's Input?

### ✅ YES - Escalate These:
- Scope decisions ("Can we add X to this sprint?")
- Architecture decisions ("Which database: MySQL or PostgreSQL?")
- Business decisions ("What's our priority: A or B?")
- Blocker resolution ("We're stuck and need your decision")
- Timeline changes ("Can we extend the deadline?")
- Budget/resource decisions ("Can we hire help?")

### ❌ NO - Don't Escalate These:
- Technical implementation questions → Ask Lennart (Lead Dev)
- Testing questions → Ask Latha (QA)
- Server setup questions → Ask Niels (DevOps)
- Code review → Ask Lennart
- Debugging help → Ask Lennart

---

## How to Escalate

### Option 1: In Standup (Planned)
```
During Wednesday standup:
"Team Assistant, Stefan needs to decide: [your question]
Needed by: [when]"
```

### Option 2: Ad-hoc (Urgent)
```
Call impromptu meeting:
"Team Assistant, we hit a blocker: [problem]
Need Stefan's decision: [what you're asking]
This is blocking our work."
```

### Option 3: Slack (Quick)
```
DM Team Assistant:
"Question for Stefan: [your question]
Blocker: Yes/No
Needed by: [time]"
```

---

## Example Escalations

### Example 1: Standard Question
```
QUESTION: "Should we use JWT or session-based auth for Clerk?"
CONTEXT: Affects how we implement endpoint security
BLOCKER: No - we can work on other endpoints first
NEEDED BY: End of day Tuesday
```
→ Regular email, Stefan answers within business hours

### Example 2: Urgent Blocker
```
BLOCKER: We're stuck on database design
QUESTION: "Should we use single DB or separate dev/staging/prod databases?"
IMPACT: Can't create schema, team is waiting
NEEDED BY: ASAP - blocking all endpoint work
```
→ Marked **[URGENT]**, Stefan responds within 15 minutes

### Example 3: Scope Decision
```
QUESTION: "DevOps setup is taking longer than expected. 
Can we push 'production deployment' to Sprint 1.2?"
CONTEXT: Need to keep dev/staging environments only for now
BLOCKER: No - we can still test in dev environment
NEEDED BY: By Friday sprint review
```
→ Regular email, Stefan answers before Friday review

---

## What Happens Next

1. **Team Assistant sends email** (within minutes)
2. **Stefan gets the email** (immediately in inbox)
3. **Stefan answers via Claude** (ASAP for urgent, same day for standard)
4. **Team Assistant gets response** (from Claude conversation)
5. **You get the answer** (Team Assistant tells you)
6. **Work continues** (unblocked!)

---

## Example Email You'll Send

**Subject:** Team Question - Database Decision Needed

**From:** Darius (Junior Dev)  
**To:** Team Assistant  
**Time:** Mon 10:30 AM

**Message:**
```
Hi Team Assistant,

We need Stefan's decision on something:

QUESTION:
Should we create a single MySQL database for all environments 
(dev/staging/production) or separate databases for each?

CONTEXT:
This affects our schema setup and how we manage data.
We want to decide now before Darius starts building the schema.

BLOCKER: No - we can continue with other tasks, but DB schema is blocked
NEEDED BY: Tuesday EOD before we start the schema
```

**Team Assistant will:**
- Send to Stefan immediately
- Get answer back
- Tell you: "Stefan says: Use separate databases for each environment
  because it prevents dev data from mixing with production"
- You proceed with schema knowing the decision ✅

---

## Key Points

✅ **Always tell Team Assistant** - they handle the escalation  
✅ **Be specific** - include context and why you need the answer  
✅ **Mark if urgent** - blockers get faster response  
✅ **Give timeline** - let Stefan know when you need it  
✅ **Trust the process** - Stefan will get back to you quickly  

---

## Questions About Escalation?

Ask Lennart (Lead Dev) or Team Assistant  
They'll make sure you get Stefan's input when you need it.

---

**Remember:** Stefan is available ASAP for urgent blockers.  
Your job is to unblock the team and keep moving forward! 🚀
