# Meeting Report Retrieval Guide for Team Assistant

**Purpose:** Instructions for Team Assistant to retrieve and send meeting reports on request  
**When to Use:** Whenever Stefan or team members request meeting notes from within the app

---

## How to Handle Meeting Report Requests

### Request Format (Examples)

**From Stefan or team:**
```
"Get me the meeting report from May 5"
"Show me Sprint 1.1 Planning notes"
"What was discussed in the May 6 standup?"
"Send me all Phase 1 meeting reports"
"I need the action items from last Friday's review"
```

---

## Retrieval Process

### Step 1: Identify the Meeting
- **Extract date** from the request (e.g., "May 5", "Friday last week")
- **Extract meeting type** (e.g., "standup", "planning", "review")
- **Confirm sprint/phase** if possible

### Step 2: Search the Repository
1. Go to: `/meeting-reports/INDEX.md`
2. Find the matching meeting in the index table:
   - Match by date
   - Match by type
   - Match by sprint
3. Note the **filename** (e.g., `2026-05-05_Sprint-Planning.md`)

### Step 3: Retrieve the Report
1. Read the corresponding markdown file:
   - `/meeting-reports/[filename]`
2. Extract relevant sections based on request:
   - **Full report?** Send entire document
   - **Action items only?** Extract action items table
   - **Decisions?** Extract decisions made section
   - **Progress?** Extract progress reports section

### Step 4: Send to Requester
- **If in app:** Display the report or relevant sections
- **If requested:** Format nicely and send via email to stefan@harijono.com
- **Include:** Meeting title, date, time, relevant details

---

## Common Requests & Responses

### Request: "Get me the May 5 sprint planning notes"

**Retrieval:**
1. Check INDEX.md → Find "2026-05-05 Sprint Planning"
2. Open: `2026-05-05_Sprint-Planning.md`
3. Send full document to Stefan

**Response Format:**
```
Here's the full Sprint 1.1 Planning meeting report from May 5, 2026:

[Full document content]

Key highlights:
- Team: Stefan, Lennart, Darius, Latha, Niels
- Scope: 16+ endpoints, database schema, error handling
- Success criteria: All endpoints tested, zero critical bugs by Friday
- Confidence: Green - team fully committed
```

---

### Request: "What are the action items from today?"

**Retrieval:**
1. Determine today's date
2. Check INDEX.md for today's meeting
3. Open that meeting's markdown file
4. Extract "Action Items" section

**Response Format:**
```
Action items from [Meeting Date]:

| Owner | Task | Due Date | Priority |
|-------|------|----------|----------|
| Darius | Begin endpoint implementation (1-5) | May 7 | 🔴 Critical |
| Latha | Create detailed test plan | May 6 | 🔴 Critical |
...
```

---

### Request: "Show me all Phase 1 decisions"

**Retrieval:**
1. Check INDEX.md for all Phase 1 meetings
2. Extract "Decisions Made" section from each
3. Compile into unified decision list

**Response Format:**
```
Phase 1 Decisions (across all sprints):

From Sprint 1.1 Planning (May 5):
1. Backend Framework: Node.js + Express.js
2. Database: MySQL 8.0+
3. Authentication: Clerk integration

From Sprint 1.1 Review (May 8):
[Continue with other decisions...]
```

---

### Request: "What blockers came up in the standup?"

**Retrieval:**
1. Check INDEX.md for standup date
2. Open standup markdown file
3. Extract "Blockers Identified" or "Blockers" section

**Response Format:**
```
Blockers from [Date] Standup:

🚨 URGENT:
- [If any]

⚠️ MEDIUM:
- [If any]

🟡 LOW:
- [If any]

Mitigation: [How team is addressing each]
```

---

## If Report Not Found

**Possible reasons:**
1. **Meeting hasn't been filed yet** - It's a future meeting
2. **Date/type mismatch** - Request clarification
3. **Typo in meeting name** - Check INDEX.md for exact name

**Response:**
```
I couldn't find a report for [date/type]. 

Possible reasons:
- That meeting hasn't happened yet
- It hasn't been filed in the repository
- There might be a date/time mismatch

Could you clarify:
- Exact date (YYYY-MM-DD)?
- Meeting type (standup, planning, review)?
- Sprint or phase?

Available meetings:
[List recent meetings from INDEX.md]
```

---

## Report Sections Reference

All meeting reports contain these sections:

| Section | Use Case |
|---------|----------|
| **Attendees** | Who was there |
| **Objectives** | What the meeting aimed to accomplish |
| **Progress Reports** | Individual team member updates |
| **Decisions Made** | What was decided |
| **Blockers** | What's blocking progress |
| **Action Items** | Tasks with owners and due dates |
| **Risks & Mitigation** | Identified risks and how to handle them |
| **Success Criteria** | Definition of done |
| **Confidence Level** | Team's confidence rating |

---

## Archival Structure

**Active Sprints:**
- `/meeting-reports/2026-05-05_Sprint-Planning.md`
- `/meeting-reports/2026-05-06_Standup.md`

**Archived by Phase:**
- `/meeting-reports/Phase1/[all Phase 1 meetings]`
- `/meeting-reports/Phase2/[all Phase 2 meetings]`

**Search tip:** Check INDEX.md first for exact filename

---

## Quick Commands

**Search for a date:**
```
"Find all meetings from May 5"
→ Check INDEX.md for "2026-05-05"
→ Open matching files
```

**Search by meeting type:**
```
"Show me all standups"
→ Check INDEX.md for meetings with "Standup" in Type column
→ Open all matching files
```

**Search by person:**
```
"What has Darius been assigned?"
→ Search all meeting reports for "Darius" in Action Items
→ Return tasks assigned to Darius
```

---

## Format for Sending to Stefan

When sending meeting report via email:

**Subject line:**
```
Meeting Report: [Meeting Type] - [Date]
(e.g., "Meeting Report: Sprint 1.1 Planning - May 5, 2026")
```

**Email body:**
```
Hi Stefan,

Here's the meeting report you requested:

[Key highlights: 2-3 bullet points]

Full report:
[Meeting details]

Action items for you:
[Any items assigned to Stefan]

Next meeting: [Date/Time]

Best,
Team Assistant
```

---

## Important Notes

✅ **Never delete reports** - They're permanent archive  
✅ **Maintain exact filenames** - For consistency and searchability  
✅ **Update INDEX.md** after each new meeting  
✅ **Send promptly** - When Stefan requests, respond immediately  
✅ **Archive quarterly** - Move completed sprints to Phase folders  

---

**This guide is for Team Assistant only.**  
**Stefan or team members: Request meeting reports anytime via the app.**
