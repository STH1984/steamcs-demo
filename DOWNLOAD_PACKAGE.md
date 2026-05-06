# Download & Deploy Package

Here are all the files you need to download and host the demo on your own server.

## Files to Download

From your project, download these files:

### Backend Files
```
✓ src/routes/demo.js          → Copy to: routes/demo.js
✓ src/server.js               → Copy to: server.js
✓ src/utils/logger.js         → Copy to: utils/logger.js
✓ package.json                → Keep as is
```

### Frontend Files
```
✓ public/demo.html            → Keep as is
✓ public/demo.js              → Keep as is
```

### Configuration
```
✓ .env.example                → Rename to .env and fill in:
                                 PORT=3000
                                 CLAUDE_API_KEY=your_api_key_here
```

---

## Directory Structure

After downloading, organize like this:

```
your-server/steam-demo/
│
├── src/
│   ├── routes/
│   │   └── demo.js
│   ├── utils/
│   │   └── logger.js
│   └── server.js
│
├── public/
│   ├── demo.html
│   └── demo.js
│
├── package.json
├── .env
└── .gitignore
```

---

## Step-by-Step Setup

### 1. Download & Upload Files

**From GitHub/Local:**
```bash
# Download the files above
# Upload to your server via FTP/SFTP
```

### 2. Install Node.js

On your server (if not already installed):
```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# macOS
brew install node
```

Check installation:
```bash
node --version  # Should be v18+
npm --version   # Should be v9+
```

### 3. Configure Environment

Create `.env` file in your project root:
```
PORT=3000
NODE_ENV=production
CLAUDE_API_KEY=sk-ant-api03-[your-actual-key]
```

Get your Claude API key from: https://claude.ai/settings/api

### 4. Install Dependencies

```bash
cd /path/to/steam-demo
npm install
```

### 5. Start Server

**Option A: Direct (Development)**
```bash
npm start
# Visit: http://localhost:3000/demo
```

**Option B: PM2 (Production Recommended)**
```bash
npm install -g pm2
pm2 start server.js --name "steam-demo"
pm2 startup
pm2 save
# Visit: http://localhost:3000/demo
```

**Option C: Docker**
```bash
docker build -t steam-demo .
docker run -e CLAUDE_API_KEY=sk-ant-api03-... -p 3000:3000 steam-demo
```

### 6. Configure Domain/Port

**If using different port:**
- Update `PORT` in `.env`
- Restart server

**If using reverse proxy (Nginx):**
```nginx
location /steam-demo/ {
    proxy_pass http://localhost:3000/;
}
```

---

## Verify It Works

1. Open: `http://your-domain.com:3000/demo`
2. You should see the demo form
3. Test with sample email:
   - Email: "My order arrived damaged"
   - Factor: "no refund"
   - Click "Generate Responses"
   - Should get 3 response options in 3-5 seconds

---

## Using Your Own Server Providers

### Vercel (Easiest)
```bash
npm i -g vercel
vercel
# Login and follow prompts
# Add CLAUDE_API_KEY in dashboard
```

### Railway.app
```bash
npm i -g @railway/cli
railway login
railway init
railway up
```

### Render.com
1. Push code to GitHub
2. Connect to Render
3. Set environment variables
4. Deploy

### Traditional VPS (Linode/AWS)
See "Step-by-Step Setup" above

### Shared Hosting (cPanel)
1. Upload files via File Manager
2. SSH: `npm install` 
3. Create `.env` with your API key
4. Keep running with Node process manager
   - Or use forever: `npm install -g forever`
   - Then: `forever start server.js`

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "Cannot find module 'express'" | Run `npm install` |
| "Port 3000 already in use" | Change `PORT` in `.env` or kill process |
| "CLAUDE_API_KEY is undefined" | Check `.env` file exists and has correct key |
| "CORS error" | Already configured in `server.js` |
| "Module not found: logger" | Check `utils/logger.js` exists in correct path |
| "Cannot POST /api/demo/generate-response" | Check `routes/demo.js` is loaded |

---

## Security Checklist

- [ ] `.env` is in `.gitignore` (never commit secrets)
- [ ] Using production Claude API key (not test key)
- [ ] Server is behind HTTPS (if public)
- [ ] Firewall only opens necessary ports
- [ ] Running as non-root user
- [ ] Have backups of `.env` file

---

## Support Resources

- **Claude API Docs:** https://docs.anthropic.com
- **Express Docs:** https://expressjs.com
- **Node.js Docs:** https://nodejs.org/docs
- **PM2 Docs:** https://pm2.keymetrics.io

---

## Need Help?

Check the logs:
```bash
pm2 logs steam-demo
# Or for direct run:
# Check console output
```

All error messages include details on what went wrong.
