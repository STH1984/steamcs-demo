# Steam CS Demo - Deployment Guide

This guide covers deploying the AI Customer Service Demo on your own server.

## Option 1: Full Stack Deployment (Recommended)

Deploy the entire Node.js/Express application with the demo.

### Files to Upload

```
steam-cs-demo/
├── src/
│   ├── routes/
│   │   └── demo.js
│   ├── utils/
│   │   └── logger.js
│   └── server.js
├── public/
│   ├── demo.html
│   └── demo.js
├── .env
├── package.json
└── README.md
```

### Setup Steps

1. **Upload all files** to your server
2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure .env file:**
   ```
   NODE_ENV=production
   PORT=3000
   CLAUDE_API_KEY=your_claude_api_key_here
   ```

4. **Start the server:**
   ```bash
   npm start
   ```
   Or with PM2 (recommended for production):
   ```bash
   pm2 start src/server.js --name "steam-cs-demo"
   ```

5. **Access the demo:**
   ```
   http://your-domain.com:3000/demo
   ```

### Requirements

- Node.js 18+ 
- npm 9+
- Claude API key
- Port 3000 (or configure `PORT` in .env)

---

## Option 2: Frontend Only (Simple HTTP Server)

Deploy just the frontend and point to an external API.

### Files to Upload

```
public/
├── demo.html
└── demo.js
```

### Setup Steps

1. **Upload files** to your web server's public directory
2. **Update API endpoint** in demo.js (line ~45):
   ```javascript
   const response = await fetch('https://your-api.com/api/demo/generate-response', {
   ```

3. **Access the demo:**
   ```
   http://your-domain.com/demo.html
   ```

### Requirements

- Any web server (Apache, Nginx, etc.)
- External API endpoint to call (can point to your main app)

---

## Option 3: Vercel / Railway / Heroku (Easiest)

Deploy the full stack to a serverless platform.

1. **Install CLI:**
   ```bash
   npm install -g vercel  # or railway/heroku
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Set environment variables** in dashboard:
   - `CLAUDE_API_KEY`

4. **Access:**
   ```
   https://your-project.vercel.app/demo
   ```

---

## File Descriptions

### demo.html
- The main demo UI
- Contains all styling
- Loads demo.js script

### demo.js (Frontend)
- Handles user interactions
- Sends requests to API
- Displays responses

### demo.js (Backend - `src/routes/demo.js`)
- Express route handler
- Calls Claude API
- Processes email + factors

### server.js
- Main Express server
- Serves static files
- Handles routing

### .env
- Environment variables
- Contains Claude API key
- Configure per environment

---

## Testing After Deployment

1. Open `/demo` page
2. Enter a test email: "Hi, my order arrived broken, can I get a refund?"
3. Enter a factor: "no refund policy"
4. Click "Generate Responses"
5. Should see 3 response options within 5 seconds

---

## Security Notes

- Never commit `.env` with real API keys
- Use environment variables for sensitive data
- Add rate limiting for production
- Consider adding authentication if needed

---

## Support

All files are in the project root under `ai-customer-service-automation/`
