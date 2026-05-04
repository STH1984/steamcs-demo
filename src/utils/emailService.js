const sgMail = require('@sendgrid/mail');
const logger = require('./logger');

// Initialize SendGrid with API key
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const emailService = {
  /**
   * Send a meeting summary email to the Product Owner
   * @param {string} meetingType - Type of meeting (Standup, Review, Handoff, etc.)
   * @param {string} meetingDate - Date of meeting (YYYY-MM-DD)
   * @param {object} meetingData - Complete meeting information
   */
  async sendMeetingSummary(meetingType, meetingDate, meetingData) {
    try {
      const emailContent = buildMeetingSummaryEmail(meetingType, meetingDate, meetingData);

      const msg = {
        to: process.env.EMAIL_TO_PRODUCT_OWNER || 'stefan@harijono.com',
        from: {
          email: process.env.EMAIL_FROM || 'noreply@harijono.com',
          name: process.env.EMAIL_FROM_NAME || 'Team Assistant'
        },
        subject: emailContent.subject,
        html: emailContent.html,
        text: emailContent.text,
      };

      const result = await sgMail.send(msg);
      logger.info(`Meeting summary email sent successfully`, {
        meetingType,
        meetingDate,
        to: msg.to,
        messageId: result[0].headers['x-message-id']
      });
      return result;
    } catch (error) {
      logger.error(`Failed to send meeting summary email`, {
        meetingType,
        meetingDate,
        error: error.message
      });
      throw error;
    }
  },

  /**
   * Send test email to verify SendGrid integration
   */
  async sendTestEmail(testRecipient = null) {
    try {
      const recipient = testRecipient || process.env.EMAIL_TO_PRODUCT_OWNER || 'stefan@harijono.com';

      const msg = {
        to: recipient,
        from: {
          email: process.env.EMAIL_FROM || 'noreply@harijono.com',
          name: process.env.EMAIL_FROM_NAME || 'Team Assistant'
        },
        subject: '✅ Test Email - Team Assistant Email Service Working',
        html: `
          <h2>Test Email Successful! 🎉</h2>
          <p>The Team Assistant email service is working correctly.</p>
          <p><strong>Details:</strong></p>
          <ul>
            <li>Service: SendGrid</li>
            <li>Sent by: Team Assistant</li>
            <li>Timestamp: ${new Date().toISOString()}</li>
            <li>Recipient: ${recipient}</li>
          </ul>
          <p>You will receive meeting summary emails after each standup, sprint review, and other team meetings.</p>
          <hr/>
          <p><em>This is an automated message from the AI Customer Service Automation project.</em></p>
        `,
        text: `Test email from Team Assistant. Email service is working. You will receive meeting summaries after each meeting.`
      };

      const result = await sgMail.send(msg);
      logger.info(`Test email sent successfully`, {
        to: recipient,
        messageId: result[0].headers['x-message-id']
      });
      return {
        success: true,
        message: `Test email sent to ${recipient}`,
        messageId: result[0].headers['x-message-id']
      };
    } catch (error) {
      logger.error(`Failed to send test email`, {
        error: error.message
      });
      throw error;
    }
  }
};

/**
 * Build HTML and text content for meeting summary email
 */
function buildMeetingSummaryEmail(meetingType, meetingDate, data) {
  const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Europe/Amsterdam' });

  let htmlContent = `
    <h2>📋 ${meetingType} Summary</h2>
    <p><strong>Date:</strong> ${meetingDate}</p>
    <p><strong>Sent:</strong> ${timestamp} CET</p>
    <hr/>
  `;

  let textContent = `${meetingType} SUMMARY\n`;
  textContent += `Date: ${meetingDate}\n`;
  textContent += `Sent: ${timestamp} CET\n`;
  textContent += `---\n\n`;

  // Add meeting-specific content
  if (data.attendees) {
    htmlContent += `<p><strong>Attendees:</strong> ${data.attendees.join(', ')}</p>`;
    textContent += `Attendees: ${data.attendees.join(', ')}\n`;
  }

  if (data.duration) {
    htmlContent += `<p><strong>Duration:</strong> ${data.duration} minutes</p>`;
    textContent += `Duration: ${data.duration} minutes\n`;
  }

  htmlContent += '<hr/>';
  textContent += '\n---\n';

  // Progress reports
  if (data.progressReports && Object.keys(data.progressReports).length > 0) {
    htmlContent += '<h3>✅ Progress Reports</h3><ul>';
    textContent += 'PROGRESS REPORTS\n';

    Object.entries(data.progressReports).forEach(([name, report]) => {
      htmlContent += `<li><strong>${name}:</strong> "${report}"</li>`;
      textContent += `- ${name}: "${report}"\n`;
    });

    htmlContent += '</ul>';
    textContent += '\n';
  }

  // Blockers
  if (data.blockers && data.blockers.length > 0) {
    htmlContent += '<h3>🚨 Blockers</h3><ul>';
    textContent += 'BLOCKERS\n';

    data.blockers.forEach(blocker => {
      htmlContent += `<li>${blocker}</li>`;
      textContent += `- ${blocker}\n`;
    });

    htmlContent += '</ul>';
  } else {
    htmlContent += '<p><em>No blockers reported</em></p>';
    textContent += 'No blockers reported\n';
  }

  // Action items
  if (data.actionItems && data.actionItems.length > 0) {
    htmlContent += '<h3>📋 Action Items</h3><ul>';
    textContent += '\nACTION ITEMS\n';

    data.actionItems.forEach(item => {
      htmlContent += `<li><strong>${item.owner}:</strong> ${item.task} | Due: ${item.dueDate}</li>`;
      textContent += `- ${item.owner}: ${item.task} | Due: ${item.dueDate}\n`;
    });

    htmlContent += '</ul>';
  }

  // Confidence level
  if (data.confidenceLevel) {
    const levelEmoji = {
      'green': '🟢',
      'yellow': '🟡',
      'red': '🔴'
    }[data.confidenceLevel.toLowerCase()] || '⚪';

    htmlContent += `<p><strong>${levelEmoji} Confidence Level:</strong> ${data.confidenceLevel}</p>`;
    textContent += `\nConfidence Level: ${data.confidenceLevel}\n`;
  }

  htmlContent += `
    <hr/>
    <p><em>This email was automatically generated by Team Assistant.</em></p>
    <p><small>AI Customer Service Automation Project | Sprint 1.1</small></p>
  `;

  textContent += `\n---\nThis email was automatically generated by Team Assistant.\n`;

  return {
    subject: `${meetingType} Summary - ${meetingDate}`,
    html: htmlContent,
    text: textContent
  };
}

module.exports = emailService;
