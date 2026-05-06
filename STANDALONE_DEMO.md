# Standalone Demo Package

Copy these files to deploy the demo on your server.

## Quick Copy-Paste Files

### 1. package.json
```json
{
  "name": "steam-cs-demo",
  "version": "1.0.0",
  "description": "AI Customer Service Demo",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "helmet": "^7.1.0",
    "dotenv": "^16.3.1",
    "@anthropic-ai/sdk": "^0.24.0"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

### 2. server.js
```javascript
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/demo', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/demo.html'));
});

// Demo API endpoint
const Anthropic = require('@anthropic-ai/sdk');
const client = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY
});

app.post('/api/demo/generate-response', async (req, res) => {
  try {
    const { email, factors } = req.body;

    if (!email || email.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Email content is required'
      });
    }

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
    console.error('Error:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to generate response',
      message: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Demo available at http://localhost:${PORT}/demo`);
});
```

### 3. .env
```
PORT=3000
NODE_ENV=production
CLAUDE_API_KEY=your_api_key_here
```

### 4. public/demo.html
See `demo.html` in the repo

### 5. public/demo.js
See `demo.js` in the repo

## Deployment Instructions

### For cPanel / Shared Hosting

1. Create folder: `public_html/steam-demo/`
2. Upload all files above
3. Create folders: `node_modules`, `public`
4. Run in terminal:
   ```bash
   npm install
   ```
5. Update `.env` with your Claude API key
6. Start with Node:
   ```bash
   node server.js
   ```

### For Linux VPS / Linode / DigitalOcean

```bash
# SSH into server
ssh user@your-server.com

# Create directory
mkdir -p ~/steam-demo
cd ~/steam-demo

# Upload files (via SFTP or git clone)
# Then:
npm install

# Create .env with your API key
echo "CLAUDE_API_KEY=sk-ant-api03-..." > .env

# Start with PM2
npm install -g pm2
pm2 start server.js --name "steam-demo"
pm2 startup
pm2 save
```

### For Docker

Create `Dockerfile`:
```dockerfile
FROM node:18
WORKDIR /app
COPY . .
RUN npm install
ENV PORT=3000
EXPOSE 3000
CMD ["node", "server.js"]
```

Then:
```bash
docker build -t steam-demo .
docker run -e CLAUDE_API_KEY=sk-ant-api03-... -p 3000:3000 steam-demo
```

---

## Files Structure After Setup

```
steam-demo/
├── public/
│   ├── demo.html
│   └── demo.js
├── node_modules/
├── server.js
├── package.json
├── .env
└── .gitignore
```

## Accessing Your Demo

Once running:
- **Demo URL:** `http://your-domain.com/demo`
- **API Endpoint:** `http://your-domain.com/api/demo/generate-response`

## Troubleshooting

**"Module not found"**
- Run: `npm install`

**"Claude API key error"**
- Check `.env` file has correct API key

**"Port already in use"**
- Change `PORT` in `.env` or kill existing process

**Can't access from outside**
- Check firewall allows port 3000
- Or use reverse proxy (nginx)
