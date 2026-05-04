require('dotenv').config();
const Airtable = require('airtable');

const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(process.env.AIRTABLE_BASE_ID);

const meetings = [
  // WEEK 1: May 5-9
  { date: '2026-05-05', time: '10:00', type: 'Sprint Planning', title: 'Sprint 1.1 Planning - Backend Skeleton', duration: 60, phase: 'Phase 1: Foundation', sprint: '1.1', description: 'Review requirements for backend setup. Create test plan. Assign tasks to Junior Dev.' },
  { date: '2026-05-07', time: '09:00', type: 'Standup', title: 'Mid-Sprint Standup', duration: 30, phase: 'Phase 1: Foundation', sprint: '1.1', description: 'Progress update. Blockers? Risks?' },
  { date: '2026-05-08', time: '14:00', type: 'Handoff Meeting', title: 'DevOps Handoff - DirectAdmin Setup', duration: 45, phase: 'Phase 1: Foundation', sprint: '1.1', description: 'Transfer DirectAdmin access. Configure subdomains, Node.js, MySQL, environment variables.' },
  { date: '2026-05-09', time: '14:00', type: 'Sprint Review', title: 'Sprint 1.1 Review - Backend Ready', duration: 60, phase: 'Phase 1: Foundation', sprint: '1.1', description: 'Demo: API endpoints working. Database connected. QA sign-off. Go/No-Go decision.' },

  // WEEK 2: May 12-16
  { date: '2026-05-12', time: '10:00', type: 'Sprint Planning', title: 'Sprint 1.2 Planning - Authentication', duration: 60, phase: 'Phase 1: Foundation', sprint: '1.2', description: 'Clerk integration. Auth endpoints. Protected routes.' },
  { date: '2026-05-14', time: '09:00', type: 'Standup', title: 'Mid-Sprint Standup', duration: 30, phase: 'Phase 1: Foundation', sprint: '1.2', description: 'Progress update. Blockers? Risks?' },
  { date: '2026-05-16', time: '14:00', type: 'Sprint Review', title: 'Sprint 1.2 Review - Auth Working', duration: 60, phase: 'Phase 1: Foundation', sprint: '1.2', description: 'Demo: Login/logout working. Protected API calls. QA sign-off.' },

  // WEEK 3: May 19-23
  { date: '2026-05-19', time: '10:00', type: 'Sprint Planning', title: 'Sprint 1.3 Planning - Vue Frontend', duration: 60, phase: 'Phase 1: Foundation', sprint: '1.3', description: 'Vue setup. Clerk UI. Dashboard skeleton. Authenticated routes.' },
  { date: '2026-05-21', time: '09:00', type: 'Standup', title: 'Mid-Sprint Standup', duration: 30, phase: 'Phase 1: Foundation', sprint: '1.3', description: 'Progress update. Blockers? Risks?' },
  { date: '2026-05-23', time: '14:00', type: 'Sprint Review', title: 'Sprint 1.3 Review - Frontend Ready', duration: 60, phase: 'Phase 1: Foundation', sprint: '1.3', description: 'Demo: Can login, see dashboard. API calls authenticated. QA sign-off.' },
  { date: '2026-05-23', time: '15:15', type: 'Retrospective', title: 'Phase 1 Retrospective', duration: 45, phase: 'Phase 1: Foundation', sprint: '1.3', description: 'What went well? What to improve? Foundation is complete and working!' },

  // WEEK 4: May 26-30
  { date: '2026-05-26', time: '10:00', type: 'Sprint Planning', title: 'Sprint 2.1 Planning - Email Webhook', duration: 60, phase: 'Phase 2: Email Intake', sprint: '2.1', description: 'Email webhook setup. Parse emails. Store in database.' },
  { date: '2026-05-28', time: '09:00', type: 'Standup', title: 'Mid-Sprint Standup', duration: 30, phase: 'Phase 2: Email Intake', sprint: '2.1', description: 'Progress update. Blockers? Risks?' },
  { date: '2026-05-30', time: '14:00', type: 'Sprint Review', title: 'Sprint 2.1 Review - Email Receiving', duration: 60, phase: 'Phase 2: Email Intake', sprint: '2.1', description: 'Demo: Send test email → appears in database. Parsing works. QA sign-off.' },

  // WEEK 5: June 2-6
  { date: '2026-06-02', time: '10:00', type: 'Sprint Planning', title: 'Sprint 2.2 Planning - Inquiry Dashboard', duration: 60, phase: 'Phase 2: Email Intake', sprint: '2.2', description: 'Dashboard shows all inquiries. View details. Update status.' },
  { date: '2026-06-04', time: '09:00', type: 'Standup', title: 'Mid-Sprint Standup', duration: 30, phase: 'Phase 2: Email Intake', sprint: '2.2', description: 'Progress update. Blockers? Risks?' },
  { date: '2026-06-06', time: '14:00', type: 'Sprint Review', title: 'Sprint 2.2 Review - Dashboard Working', duration: 60, phase: 'Phase 2: Email Intake', sprint: '2.2', description: 'Demo: See all emails. Click to view. Mark as processing. QA sign-off.' },
  { date: '2026-06-06', time: '15:15', type: 'Retrospective', title: 'Phase 2 Retrospective', duration: 45, phase: 'Phase 2: Email Intake', sprint: '2.2', description: 'Email intake complete! Can receive and view inquiries.' },

  // WEEK 6: June 9-13
  { date: '2026-06-09', time: '10:00', type: 'Sprint Planning', title: 'Sprint 3.1 Planning - Claude API Integration', duration: 60, phase: 'Phase 3: Response Generation', sprint: '3.1', description: 'Claude API integration. Generate responses. Store responses.' },
  { date: '2026-06-11', time: '09:00', type: 'Standup', title: 'Mid-Sprint Standup', duration: 30, phase: 'Phase 3: Response Generation', sprint: '3.1', description: 'Progress update. Blockers? Risks?' },
  { date: '2026-06-13', time: '14:00', type: 'Sprint Review', title: 'Sprint 3.1 Review - Claude Integration', duration: 60, phase: 'Phase 3: Response Generation', sprint: '3.1', description: 'Demo: Send message → AI generates response. Stored in DB. QA sign-off.' },

  // WEEK 7: June 16-20
  { date: '2026-06-16', time: '10:00', type: 'Sprint Planning', title: 'Sprint 3.2 Planning - Knowledge Base', duration: 60, phase: 'Phase 3: Response Generation', sprint: '3.2', description: 'Upload KB documents. Retrieve relevant KB. Include sources in response.' },
  { date: '2026-06-18', time: '09:00', type: 'Standup', title: 'Mid-Sprint Standup', duration: 30, phase: 'Phase 3: Response Generation', sprint: '3.2', description: 'Progress update. Blockers? Risks?' },
  { date: '2026-06-20', time: '14:00', type: 'Sprint Review', title: 'Sprint 3.2 Review - KB Integration', duration: 60, phase: 'Phase 3: Response Generation', sprint: '3.2', description: 'Demo: Upload KB → AI uses it → Response cites sources. QA sign-off.' },
  { date: '2026-06-20', time: '15:15', type: 'Retrospective', title: 'Phase 3 Retrospective + Claude Demo', duration: 60, phase: 'Phase 3: Response Generation', sprint: '3.2', description: 'AI response generation complete! Demo Claude capabilities.' },

  // WEEK 8: June 23-27
  { date: '2026-06-23', time: '10:00', type: 'Sprint Planning', title: 'Sprint 4.1 Planning - Review Workflow', duration: 60, phase: 'Phase 4: Review Workflow', sprint: '4.1', description: 'Human review interface. Edit response. Approve/reject buttons.' },
  { date: '2026-06-25', time: '09:00', type: 'Standup', title: 'Mid-Sprint Standup', duration: 30, phase: 'Phase 4: Review Workflow', sprint: '4.1', description: 'Progress update. Blockers? Risks?' },
  { date: '2026-06-25', time: '14:00', type: 'Milestone/Checkpoint', title: 'Mid-Project Checkpoint', duration: 60, phase: 'Phase 4: Review Workflow', sprint: '4.1', description: 'YOU + LEAD DEV: Progress review. Any scope changes? Performance OK? On track?' },
  { date: '2026-06-27', time: '14:00', type: 'Sprint Review', title: 'Sprint 4.1 Review - Review Ready', duration: 60, phase: 'Phase 4: Review Workflow', sprint: '4.1', description: 'Demo: See message + response. Edit text. Approve/reject. Status updates. QA sign-off.' },

  // WEEK 9: June 30-July 4
  { date: '2026-06-30', time: '10:00', type: 'Sprint Planning', title: 'Sprint 5.1 Planning - Email Reply', duration: 60, phase: 'Phase 5: Sending', sprint: '5.1', description: 'Send approved response as email reply. Track sent status. Error handling.' },
  { date: '2026-07-02', time: '09:00', type: 'Standup', title: 'Mid-Sprint Standup', duration: 30, phase: 'Phase 5: Sending', sprint: '5.1', description: 'Progress update. Blockers? Risks?' },
  { date: '2026-07-04', time: '14:00', type: 'Sprint Review', title: 'Sprint 5.1 Review - Email Sending', duration: 60, phase: 'Phase 5: Sending', sprint: '5.1', description: 'Demo: Approve response → Email sent to customer. Status updated. QA sign-off.' },
  { date: '2026-07-04', time: '15:15', type: 'Retrospective', title: 'Phase 5 Retrospective - Core MVP Complete!', duration: 45, phase: 'Phase 5: Sending', sprint: '5.1', description: 'CORE WORKFLOW COMPLETE! Can receive → process → review → send!' },

  // WEEK 10: July 7-11
  { date: '2026-07-07', time: '10:00', type: 'Sprint Planning', title: 'Sprint 6.1 Planning - Analytics', duration: 60, phase: 'Phase 6: Analytics', sprint: '6.1', description: 'Dashboard metrics. Charts. Performance stats.' },
  { date: '2026-07-09', time: '09:00', type: 'Standup', title: 'Mid-Sprint Standup', duration: 30, phase: 'Phase 6: Analytics', sprint: '6.1', description: 'Progress update. Blockers? Risks?' },
  { date: '2026-07-11', time: '14:00', type: 'Sprint Review', title: 'Sprint 6.1 Review - Analytics Working', duration: 60, phase: 'Phase 6: Analytics', sprint: '6.1', description: 'Demo: Dashboard shows metrics. Charts accurate. Can see performance. QA sign-off.' },

  // WEEK 11: July 14-18
  { date: '2026-07-14', time: '10:00', type: 'Sprint Planning', title: 'Sprint 7.1 Planning - Hardening & Polish', duration: 60, phase: 'Phase 7: Hardening', sprint: '7.1', description: 'Error handling. Security. Testing. Documentation. Production-ready.' },
  { date: '2026-07-16', time: '09:00', type: 'Standup', title: 'Mid-Sprint Standup', duration: 30, phase: 'Phase 7: Hardening', sprint: '7.1', description: 'Progress update. Final push! Any blockers?' },
  { date: '2026-07-18', time: '14:00', type: 'Sprint Review', title: 'Sprint 7.1 Final Review - MVP Complete', duration: 60, phase: 'Phase 7: Hardening', sprint: '7.1', description: 'Demo: Full system working. No errors. Secure. Tested. Ready for production!' },
  { date: '2026-07-18', time: '15:15', type: 'Milestone/Checkpoint', title: 'MVP Complete - Go Live Decision', duration: 60, phase: 'Phase 7: Hardening', sprint: '7.1', description: 'FINAL DECISION: Ready for first customers? Go/No-Go. Launch plan.' },
];

async function populateCalendar() {
  try {
    console.log(`\n📅 Starting calendar population...`);
    console.log(`   Airtable Base ID: ${process.env.AIRTABLE_BASE_ID}`);
    console.log(`   Table Name: ${process.env.AIRTABLE_TABLE_NAME}`);
    console.log(`   Total Meetings: ${meetings.length}\n`);

    let created = 0;
    for (const meeting of meetings) {
      try {
        await base(process.env.AIRTABLE_TABLE_NAME).create([
          {
            fields: {
              'Date': meeting.date,
              'Time': meeting.time,
              'Meeting Type': meeting.type,
              'Title': meeting.title,
              'Duration': meeting.duration,
              'Phase': meeting.phase,
              'Sprint': meeting.sprint,
              'Description': meeting.description,
              'Attendees': meeting.type === 'Handoff Meeting' ? 'You, DevOps Agent' : meeting.type === 'Milestone/Checkpoint' ? 'You, Lead Dev' : 'Team',
              'Status': 'Scheduled',
            }
          }
        ]);
        created++;
        console.log(`✓ [${created}/${meetings.length}] ${meeting.date} ${meeting.time} - ${meeting.title}`);
      } catch (error) {
        console.error(`✗ Failed to create meeting: ${meeting.title}`);
        console.error(`  Error: ${error.message}`);
      }
    }

    console.log(`\n✅ CALENDAR POPULATED!`);
    console.log(`   Successfully created: ${created}/${meetings.length} meetings`);
    console.log(`\n📊 View your calendar at:`);
    console.log(`   https://airtable.com/app${process.env.AIRTABLE_BASE_ID}\n`);
    console.log(`🎯 Your 11-week sprint schedule is ready!`);
    console.log(`   Next Monday (May 5): Sprint 1.1 Planning @ 10:00 CET\n`);
  } catch (error) {
    console.error('\n❌ Fatal Error:', error.message);
    process.exit(1);
  }
}

populateCalendar();
