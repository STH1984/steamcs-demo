const express = require('express');
const router = express.Router();
const Anthropic = require('@anthropic-ai/sdk');
const logger = require('../utils/logger');

const client = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY
});

router.post('/generate-response', async (req, res) => {
  try {
    const { email, factors } = req.body;

    if (!email || email.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Email content is required'
      });
    }

    logger.info('Generating response for email', { hasFactors: !!factors });

    let prompt = `You are a helpful customer service representative. Generate 2-3 different response options ONLY. Do not include any preamble or explanation text. Each response should:
- Be professional and friendly
- Address the customer's concern directly
- Be solution-focused
- Be concise (2-3 sentences max)

Format: Start each response on a new line with "1.", "2.", "3.", etc.

Customer Email:
${email}`;

    if (factors && factors.trim().length > 0) {
      prompt += `

Important Context & Constraints:
${factors}

Please take these constraints into account when generating your responses.`;
    }

    const message = await client.messages.create({
      model: 'claude-opus-4-7',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    });

    const responseText = message.content[0].type === 'text' ? message.content[0].text : '';
    const responses = responseText.split('\n').filter(line => line.trim().length > 0);

    res.json({
      success: true,
      suggestions: responses,
      fullResponse: responseText
    });
  } catch (error) {
    logger.error('Error generating response:', { error: error.message });
    res.status(500).json({
      success: false,
      error: 'Failed to generate response',
      message: error.message
    });
  }
});

module.exports = router;
