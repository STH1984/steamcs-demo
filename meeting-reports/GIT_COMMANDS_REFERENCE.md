# Git Commands Reference for Team Assistant

**Purpose:** Simple guide to commit and push meeting reports to GitLab  
**When to use:** After creating each meeting report  
**Time required:** 2-3 minutes per meeting

---

## Quick Start (Copy & Paste Ready)

### After Creating a New Meeting Report

**Step 1: Open terminal/command prompt in the project directory**
```
cd C:\Users\stefa\Documents\NBI 2026
```

**Step 2: Stage your files (choose one below)**

**Option A - Single meeting report:**
```bash
git add meeting-reports/2026-05-XX_Meeting-Type.md
git add meeting-reports/INDEX.md
```

**Option B - All changes:**
```bash
git add meeting-reports/
```

**Step 3: Commit with message**
```bash
git commit -m "docs: add 2026-05-XX Meeting Type meeting notes"
```

**Step 4: Push to GitLab**
```bash
git push origin main
```

---

## Full Workflow Examples

### Example 1: After May 6 Standup

```bash
# Navigate to project directory
cd C:\Users\stefa\Documents\NBI 2026

# Stage files
git add meeting-reports/2026-05-06_Standup.md
git add meeting-reports/INDEX.md

# Commit with clear message
git commit -m "docs: add standup notes (May 6, 09:00 CET)"

# Push to GitLab
git push origin main

# Check status (should say "everything up-to-date")
git status
```

### Example 2: After Sprint Review (Friday)

```bash
cd C:\Users\stefa\Documents\NBI 2026

git add meeting-reports/2026-05-08_Sprint-Review.md
git add meeting-reports/INDEX.md

git commit -m "docs: add Sprint 1.1 Review meeting notes (May 8, 14:00 CET)"

git push origin main

git status
```

---

## Common Commands

| Command | What it does | When to use |
|---------|-------------|-----------|
| `git status` | Shows which files changed | Before committing (check what you're pushing) |
| `git add [file]` | Stages a file for commit | After creating/editing meeting report |
| `git commit -m "msg"` | Creates a commit with message | After staging files |
| `git push origin main` | Pushes to GitLab | After committing (uploads to server) |
| `git log --oneline -5` | Shows last 5 commits | To verify your report was pushed |
| `git pull origin main` | Downloads latest from GitLab | If someone else updated INDEX.md |

---

## Commit Message Format

**Good format:**
```
docs: add [Date] [Meeting Type] meeting notes
```

**Examples:**
```
docs: add 2026-05-06 standup meeting notes
docs: add 2026-05-08 Sprint Review meeting notes
docs: add 2026-05-07 DevOps Handoff meeting notes
```

**Why this matters:**
- Clear history in GitLab
- Stefan can see what was changed when
- Easy to find reports in commit log

---

## Troubleshooting

### Problem: "fatal: not a git repository"
**Cause:** You're not in the project directory
**Fix:** Run: `cd C:\Users\stefa\Documents\NBI 2026`

### Problem: "nothing to commit, working tree clean"
**Cause:** You didn't create or change any files
**Fix:** Make sure you saved the meeting report file

### Problem: "error: failed to push some refs"
**Cause:** GitLab has changes you don't have locally
**Fix:** Run: `git pull origin main` first, then `git push origin main`

### Problem: "fatal: Authentication failed"
**Cause:** Token not configured or expired
**Fix:** Ask Lennart or Stefan for help

---

## After Successful Push

When you see this message:
```
To https://gitlab.com/steam-cs-group/ai-cs-automation.git
   abc1234..def5678  main -> main
```

✅ **Your report is now on GitLab!**

The team can access it at:
```
https://gitlab.com/steam-cs-group/ai-cs-automation/-/tree/main/meeting-reports
```

---

## Full Checklist (After Every Meeting)

- [ ] Create markdown file: `2026-05-XX_Meeting-Type.md`
- [ ] Write complete meeting notes
- [ ] Update `INDEX.md` with new entry
- [ ] Run: `git status` (check files)
- [ ] Run: `git add meeting-reports/` (stage files)
- [ ] Run: `git commit -m "docs: add [date] [type] notes"` (commit)
- [ ] Run: `git push origin main` (push to GitLab)
- [ ] Verify no errors in output
- [ ] Send email summary to Stefan
- [ ] Done! ✅

---

## Need Help?

If something goes wrong:
1. Take a screenshot of the error
2. Ask Lennart or Stefan
3. Don't panic - Git never loses data, we can fix it

---

**Last Updated:** May 5, 2026  
**For:** Team Assistant  
**Purpose:** Filing meeting reports in GitLab
