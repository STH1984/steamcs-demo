# Agent Communication Guide - Sprint 1.1

**Quick Reference for Consulting Agents**

---

## Core Team Agents

### 1. **Lennart** - Lead Developer / Architecture
**When to consult:**
- Code review & architecture questions
- Technical decision-making
- Sprint coordination issues
- Blocker escalation
- Design patterns & best practices

**How to ask:**
```
@Lennart: Should we use async/await or promises for DB queries?
@Lennart: Code review for this endpoint structure?
@Lennart: We hit a blocker on the Clerk integration. Help?
```

**Expected response:** Within 1 hour (sprint hours)

---

### 2. **Darius** - Junior Developer / Backend Implementation
**When to consult:**
- Endpoint implementation help
- Database query assistance
- Code debugging & troubleshooting
- Express.js patterns
- MySQL query optimization

**How to ask:**
```
@Darius: How do I structure the inquiry POST endpoint?
@Darius: Getting a connection pool error. What's wrong?
@Darius: Best way to validate input for 16 endpoints?
```

**Expected response:** Within 1 hour (during working hours)

---

### 3. **Latha** - QA Engineer / Testing
**When to consult:**
- Test plan creation
- Test scenario guidance
- Manual testing procedures
- Bug documentation format
- Quality assurance questions

**How to ask:**
```
@Latha: How should I test the 16 endpoints?
@Latha: What's the test coverage we need?
@Latha: Is this a critical bug or minor issue?
```

**Expected response:** Within 1 hour (during working hours)

---

### 4. **Niels** - DevOps Engineer / Infrastructure
**When to consult:**
- Server configuration help
- DirectAdmin setup questions
- Subdomain & SSL issues
- Database setup & migrations
- Environment variables & .env setup

**How to ask:**
```
@Niels: How do I set up the dev environment subdomains?
@Niels: Database migration on production server?
@Niels: Port configuration for three environments?
```

**Expected response:** Within 1 hour (during working hours)

---

## Communication Channels

### Slack
- **Quick questions:** Post in relevant `#channel` and `@mention` agent
- **Urgent blockers:** DM the agent directly
- **Code reviews:** Post PR link with `@Lennart`

### Direct to Claude
- Copy/paste Slack conversation context
- Ask for guidance on specific problem
- Share my response back to team

### When to Escalate
| Situation | Escalate To |
|-----------|-------------|
| Blocked on implementation | Lennart |
| Code review needed | Lennart |
| Test plan questions | Latha |
| Server/DB issues | Niels |
| Sprint-level problem | Lennart |

---

## Daily Standup Format

**Every day @ 09:00 CET in `#sprint-1-1`:**

```
@channel Daily Standup - May X, 2026

✅ Darius (Junior Dev):
- Yesterday: Implemented inquiry endpoints 1-5
- Today: Working on response endpoints 6-8
- Blockers: None

✅ Latha (QA):
- Yesterday: Created test plan
- Today: Testing endpoints 1-5
- Blockers: Need test data setup

✅ Niels (DevOps):
- Yesterday: Set up dev environment
- Today: Configuring staging subdomain
- Blockers: Need to verify DNS propagation

✅ Lennart (Lead):
- Yesterday: Code review, architecture decisions
- Today: Code review + unblocking team
- Blockers: None
```

---

## Sprint 1.1 Agent Availability

| Agent | Mon 5/4 | Tue 5/5 | Wed 5/6 | Thu 5/7 | Fri 5/8 |
|-------|---------|---------|---------|---------|---------|
| **Lennart** | Planning | Dev | Standup | Handoff | Review |
| **Darius** | Planning | Dev | Dev | Dev | Demo |
| **Latha** | Planning | Testing | Testing | Testing | Demo |
| **Niels** | Planning | Dev | Dev | **Handoff** | Ready |

---

## Quick Help Reference

**Stuck on endpoint?** → `@Darius`  
**Need code review?** → `@Lennart`  
**Test case help?** → `@Latha`  
**Server issues?** → `@Niels`  
**Sprint blocked?** → `@Lennart`  

---

## Important Contacts

| Role | Email | Slack | GitHub |
|------|-------|-------|--------|
| Stefan (Product Owner) | stefan@harijono.com | @stefan | STH1984 |
| Lennart (Lead) | lennart@harijono.com | @lennart | lennart |
| Darius (Dev) | darius@harijono.com | @darius | darius |
| Latha (QA) | latha@harijono.com | @latha | latha |
| Niels (DevOps) | niels@harijono.com | @niels | niels |

---

**Document Version:** 1.0  
**Created:** May 4, 2026  
**Valid for:** Sprint 1.1 (May 4-8, 2026)
