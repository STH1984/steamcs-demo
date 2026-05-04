# SendGrid Email Integration Setup

**Purpose:** Send automated meeting summary emails to Product Owner after each meeting  
**Service:** SendGrid (free tier: 100 emails/day)

---

## Step 1: Create SendGrid Account

1. Go to: https://sendgrid.com/
2. Click **Sign Up**
3. Enter your email (stefanharijono84@gmail.com)
4. Create password
5. Verify email address
6. Complete signup flow

---

## Step 2: Create API Key

1. Log into SendGrid dashboard
2. Go to **Settings** → **API Keys** (left sidebar)
3. Click **Create API Key**
4. Name it: `AI Customer Service - Team Assistant`
5. **Copy the full API key** (you won't see it again!)
6. Click **Create & Continue**

---

## Step 3: Verify Sender Email

1. Go to **Settings** → **Sender Authentication** (left sidebar)
2. Click **Create New Sender**
3. Enter details:
   - **From Name:** Team Assistant
   - **From Email:** noreply@harijono.com (or any email you control)
   - **Reply To Email:** stefan@harijono.com
   - **Company:** Harijono
4. Click **Create**
5. **Verify the email address** (check your inbox)
6. Click verification link from SendGrid

---

## Step 4: Update .env File

1. Open `.env` in your project
2. Add these values:
```
SENDGRID_API_KEY=SG.xxxxxxxxxxxxx_your_full_api_key_here
EMAIL_FROM=noreply@harijono.com
EMAIL_FROM_NAME=Team Assistant
EMAIL_TO_PRODUCT_OWNER=stefan@harijono.com
```

**IMPORTANT:** Replace `SG.xxxxx...` with your actual API key from Step 2

---

## Step 5: Install Dependencies

```bash
npm install @sendgrid/mail nodemailer
```

This adds the SendGrid email package to your project.

---

## Step 6: Test Email Service

Run this command to send a test email:

```bash
node -e "require('dotenv').config(); const emailService = require('./src/utils/emailService'); emailService.sendTestEmail().then(r => console.log('✅ Email sent!', r.messageId)).catch(e => console.error('❌ Error:', e.message));"
```

You should receive a test email at stefan@harijono.com within 2-3 minutes.

---

## What Happens Now

### Meeting Summary Emails

After each meeting (standup, review, handoff), Team Assistant will:
1. Collect notes from all attendees
2. Compile into a summary
3. Send via SendGrid to your email
4. Arrive in your inbox within 2 minutes

### Email Format

```
Subject: Daily Standup Summary - May 6, 2026

📋 DAILY STANDUP SUMMARY
Date: May 6, 2026
Sent: 09:30 CET

Attendees: Lennart, Darius, Latha, Niels

✅ Progress Reports
- Darius: "Completed endpoints 1-3..."
- Latha: "Test plan done..."
- Niels: "Dev env ready..."
- Lennart: "Code reviews complete..."

🚨 Blockers
None

📋 Action Items
- Darius: Complete endpoints 4-6 | Due: May 6
- Latha: Test endpoints | Due: May 7
...

🟢 Confidence Level: Green
```

---

## Troubleshooting

### Email not arriving?
1. Check spam/junk folder
2. Verify `.env` has correct `SENDGRID_API_KEY`
3. Check that sender email is verified in SendGrid
4. Review SendGrid Activity Dashboard for errors

### API Key not working?
1. Ensure full key is copied (starts with `SG.`)
2. Check no extra spaces in .env
3. Restart your application
4. Create a new API key if needed

### Domain authentication (optional, for production)
SendGrid recommends authenticating your domain for better deliverability:
1. SendGrid Dashboard → Settings → Sender Authentication
2. Click **Authenticate Your Domain**
3. Add DNS records to harijono.com
4. Verify after DNS updates propagate (24-48 hours)

---

## Security Notes

⚠️ **NEVER commit `.env` file to GitHub**
- `.env` contains sensitive API key
- Already in `.gitignore` ✅
- Keep API key confidential

✅ **API Key Rotation**
- SendGrid → Settings → API Keys
- Can delete old keys and create new ones anytime
- Useful if you suspect key was exposed

---

## Pricing

**SendGrid Free Tier:**
- 100 emails/day (free)
- Daily standup = 1 email
- Friday review = 1 email
- DevOps handoff = 1 email
- **Total:** ~10 emails/week
- **Cost:** $0 (well within free tier)

**If you exceed 100/day:**
- $0.10 per email after free quota
- Pro plans available at SendGrid.com

---

## Next Steps

1. Create SendGrid account (5 min)
2. Get API key (2 min)
3. Verify sender email (2 min)
4. Update `.env` file (2 min)
5. Test email (1 min)
6. **Total setup time: ~15 minutes**

---

## Questions?

- SendGrid Docs: https://docs.sendgrid.com/
- Email Service Code: `src/utils/emailService.js`
- Configuration: `.env` file

---

**Setup Date:** May 5, 2026  
**Status:** Ready for Testing  
**First Automated Email:** Wednesday, May 6 @ 09:30 CET (after standup)
