# DevOps Handoff Document - Sprint 1.1

**Handoff Meeting:** Thursday, May 7, 2026 @ 14:00 CET  
**Duration:** 45 minutes  
**Attendees:** You (Product Owner), DevOps Agent

---

## Server Access & Credentials

**DirectAdmin Access:**
- URL: https://harijono.com:2222
- Username: harijonocom
- Password: Gspa#213
- Server Domain: harijono.com

---

## Subdomain Configuration Required

Set up three subdomains for the Node.js application:

| Environment | Subdomain | Purpose |
|---|---|---|
| Development | steam-dev1.harijono.com | Team development & testing |
| Staging | steam-stg1.harijono.com | Pre-production validation |
| Production | steam.harijono.com | Live customer-facing API |

Each subdomain should:
- Point to the same server (harijono.com)
- Route to different Node.js ports or directories
- Have SSL/TLS certificate (auto-renew recommended)

---

## Tasks for DevOps Agent

### Phase 1: Server Preparation (May 4-6)

- [ ] Log into DirectAdmin
- [ ] Verify Node.js 18+ is installed on server
- [ ] Verify MySQL 8.0+ is installed on server
- [ ] Test database connectivity
- [ ] Create application directories:
  - `/home/harijonocom/steam-dev1/` - Development
  - `/home/harijonocom/steam-stg1/` - Staging
  - `/home/harijonocom/steam/` - Production

### Phase 2: Subdomain Setup (May 4-6)

- [ ] Create subdomain: `steam-dev1.harijono.com`
  - Point to development directory
  - Port: 3001 (dev environment)
  - SSL certificate enabled
  
- [ ] Create subdomain: `steam-stg1.harijono.com`
  - Point to staging directory
  - Port: 3002 (staging environment)
  - SSL certificate enabled
  
- [ ] Create subdomain: `steam.harijono.com`
  - Point to production directory
  - Port: 3000 (production environment)
  - SSL certificate enabled

### Phase 3: Environment Configuration (May 4-6)

Create `.env` files for each environment:

**Development (.env.dev):**
```
NODE_ENV=development
PORT=3001
DB_HOST=localhost
DB_PORT=3306
DB_NAME=ai_customer_service_dev
DB_USER=dev_user
DB_PASSWORD=[secure_password]
API_URL=https://steam-dev1.harijono.com
```

**Staging (.env.stg):**
```
NODE_ENV=staging
PORT=3002
DB_HOST=localhost
DB_PORT=3306
DB_NAME=ai_customer_service_stg
DB_USER=staging_user
DB_PASSWORD=[secure_password]
API_URL=https://steam-stg1.harijono.com
```

**Production (.env.prod):**
```
NODE_ENV=production
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=ai_customer_service
DB_USER=prod_user
DB_PASSWORD=[secure_password]
API_URL=https://steam.harijono.com
```

### Phase 4: Application Deployment Structure (May 4-6)

- [ ] Clone GitHub repo to each directory:
  ```bash
  git clone https://github.com/STH1984/ai-customer-service-automation.git
  ```

- [ ] Install dependencies in each environment:
  ```bash
  cd /home/harijonocom/steam-dev1
  npm install
  ```

- [ ] Set up process management (PM2 recommended):
  - Install globally: `npm install -g pm2`
  - Create PM2 ecosystem file for each environment
  - Start services with: `pm2 start ecosystem.config.js`

### Phase 5: Database Setup (May 4-6)

- [ ] Create three separate databases:
  - `ai_customer_service_dev`
  - `ai_customer_service_stg`
  - `ai_customer_service` (production)

- [ ] Run schema migrations on each database:
  ```bash
  mysql -u prod_user -p ai_customer_service < src/database/schema.sql
  ```

- [ ] Test database connections from each Node.js environment

### Phase 6: Testing & Verification (May 6-7)

- [ ] Test each subdomain DNS resolution
- [ ] Verify SSL certificates are valid
- [ ] Test API health check endpoints:
  - `https://steam-dev1.harijono.com/api/health`
  - `https://steam-stg1.harijono.com/api/health`
  - `https://steam.harijono.com/api/health`
- [ ] Verify each environment uses correct database
- [ ] Check application logs are being captured
- [ ] Document any issues or special configurations

---

## Handoff Meeting Agenda (Thursday, May 7 @ 14:00)

**15 min:** Environment walkthrough
- Show server setup completed
- Verify subdomain DNS & SSL working
- Confirm database access from each Node.js instance

**15 min:** Credentials & Access Transfer
- Provide DirectAdmin credentials securely
- Document any custom configurations
- Set up SSH key access (if preferred over password)

**10 min:** Deployment & Monitoring Setup
- Explain PM2 process management
- Show application logs location
- Discuss monitoring/alerting setup
- Provide emergency contact procedures

**5 min:** Questions & Next Steps
- Any questions about production deployment?
- Timeline for moving from dev → staging → production?
- Who handles deployments going forward?

---

## Important Notes

- **Security:** Never commit `.env` files with credentials to GitHub
- **Database Access:** Create separate DB users for dev/staging/production
- **SSL Certificates:** Set up auto-renewal to prevent downtime
- **Backups:** Document backup strategy for production database
- **Logs:** Set up log rotation to prevent disk space issues
- **Monitoring:** Consider setting up monitoring for:
  - API response times
  - Database connection pool
  - Server CPU/Memory usage
  - Error rates

---

## Success Criteria

By Friday, May 8 @ 14:00 (Sprint Review):
- ✅ All three subdomains resolving to server
- ✅ SSL certificates working on all subdomains
- ✅ Node.js applications runnable locally on server
- ✅ Databases created and accessible from each environment
- ✅ Application logs accessible
- ✅ Documentation of server setup completed
- ✅ Ready for Junior Dev to deploy endpoints when ready

---

## Contacts

**Product Owner:** Stefan Harijono  
**Email:** stefanharijono84@gmail.com  
**Next Meeting:** Friday, May 8 @ 14:00 CET (Sprint Review)

---

**Document Version:** 1.0  
**Created:** May 4, 2026  
**Ready for Handoff:** Yes ✅
