# Sprint 1.1 Specification: Backend Skeleton

**Sprint:** 1.1  
**Phase:** Phase 1: Foundation  
**Duration:** May 5-9, 2026 (1 week)  
**Team:** Lead Dev, Junior Dev, DevOps Agent, QA Agent  

---

## Sprint Overview

Build the backend foundation for the AI Customer Service Automation platform. This sprint establishes the core infrastructure, database, and API endpoints needed for all subsequent phases. At the end of this sprint, we will have a working Node.js backend with database connectivity and authentication scaffolding.

---

## Goals

1. ✅ Node.js + Express boilerplate with production-ready structure
2. ✅ MySQL database schema for inquiries, responses, knowledge base, users
3. ✅ Initial API endpoints for core workflow (POST inquiry, GET inquiry, etc.)
4. ✅ Environment configuration (.env) for local + production
5. ✅ Error handling & logging system
6. ✅ Clerk authentication integration layer (ready for frontend)
7. ✅ Docker setup for local development (optional but recommended)
8. ✅ GitHub repository initialized with CI/CD basics

---

## Deliverables

1. **GitHub Repository** - Public or private repo with full source code, .gitignore, README
2. **Backend Boilerplate** - Node.js/Express with folder structure, middleware setup
3. **Database Schema** - MySQL schema with all tables, indexes, relationships
4. **API Endpoints** - 12+ endpoints (see section below) ready for testing
5. **Environment Setup** - .env template, docker-compose.yml, setup instructions
6. **Documentation** - API docs (Swagger/OpenAPI), database diagram, setup guide
7. **Test Infrastructure** - Jest/Mocha setup ready for integration tests
8. **Clerk Integration Layer** - Middleware scaffold for JWT validation (not functional yet)

---

## Technical Stack (Confirmed)

- **Backend:** Node.js + Express.js
- **Database:** MySQL
- **Authentication:** Clerk (integration layer ready)
- **Frontend:** Vue.js (next sprint)
- **Hosting:** DirectAdmin (handled by DevOps in parallel)
- **Version Control:** GitHub

---

## Database Schema

### Table: `users`
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  clerk_id VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  company_name VARCHAR(255),
  plan_tier ENUM('starter', 'professional', 'enterprise') DEFAULT 'starter',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Table: `inquiries`
```sql
CREATE TABLE inquiries (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  channel ENUM('email', 'chat', 'social', 'slack') NOT NULL,
  sender_name VARCHAR(255),
  sender_email VARCHAR(255),
  sender_phone VARCHAR(20),
  message TEXT NOT NULL,
  issue_type VARCHAR(100),
  urgency ENUM('low', 'medium', 'high') DEFAULT 'medium',
  sentiment VARCHAR(50),
  status ENUM('new', 'analyzing', 'responded', 'closed') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  INDEX idx_user_status (user_id, status),
  INDEX idx_created (created_at)
);
```

### Table: `responses`
```sql
CREATE TABLE responses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  inquiry_id INT NOT NULL,
  ai_generated_response TEXT NOT NULL,
  human_edited_response TEXT,
  status ENUM('pending_review', 'approved', 'rejected') DEFAULT 'pending_review',
  reviewed_by INT,
  response_metadata JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (inquiry_id) REFERENCES inquiries(id) ON DELETE CASCADE,
  FOREIGN KEY (reviewed_by) REFERENCES users(id),
  INDEX idx_inquiry (inquiry_id),
  INDEX idx_status (status)
);
```

### Table: `knowledge_base`
```sql
CREATE TABLE knowledge_base (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  category VARCHAR(100) NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  source_type ENUM('sop', 'policy', 'faq', 'custom') DEFAULT 'custom',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  INDEX idx_user_category (user_id, category)
);
```

### Table: `historical_responses`
```sql
CREATE TABLE historical_responses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  inquiry_hash VARCHAR(255),
  original_inquiry TEXT,
  response TEXT,
  satisfaction_rating INT,
  issue_type VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  INDEX idx_user_issue (user_id, issue_type),
  INDEX idx_created (created_at)
);
```

### Table: `audit_log`
```sql
CREATE TABLE audit_log (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  action VARCHAR(255),
  resource_type VARCHAR(100),
  resource_id INT,
  changes JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  INDEX idx_user_created (user_id, created_at)
);
```

---

## API Endpoints

### Authentication & Users
- `POST /api/auth/verify` - Verify Clerk JWT token
- `POST /api/auth/sync` - Sync user data from Clerk to local DB
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update user profile

### Inquiries (Core Workflow)
- `POST /api/inquiries` - Create new inquiry (from webhook or manual)
- `GET /api/inquiries` - List all inquiries (paginated, filterable)
- `GET /api/inquiries/:id` - Get single inquiry details
- `PUT /api/inquiries/:id` - Update inquiry (status, urgency, etc.)
- `GET /api/inquiries/:id/history` - Get related historical cases

### Responses
- `POST /api/inquiries/:id/responses` - Create AI response (placeholder for Claude integration)
- `GET /api/inquiries/:id/responses` - Get response for inquiry
- `PUT /api/inquiries/:id/responses/:responseId` - Update response (human edit)
- `POST /api/inquiries/:id/responses/:responseId/approve` - Approve response
- `POST /api/inquiries/:id/responses/:responseId/reject` - Reject response

### Knowledge Base
- `GET /api/knowledge-base` - List KB documents
- `POST /api/knowledge-base` - Create KB document
- `PUT /api/knowledge-base/:id` - Update KB document
- `DELETE /api/knowledge-base/:id` - Delete KB document

### Utilities
- `GET /api/health` - Health check endpoint
- `GET /api/stats` - Basic stats (for future analytics)

---

## Acceptance Criteria

### Must Have (Definition of Done)
- [ ] All 12+ endpoints documented and returning correct response structure
- [ ] MySQL database initialized with all 6 tables and relationships
- [ ] .env configuration supports local and production environments
- [ ] Error handling returns consistent error response format (code + message)
- [ ] All endpoints have input validation
- [ ] GitHub repo initialized with clean commit history
- [ ] README with setup instructions (npm install, npm run dev, migrations)
- [ ] Clerk authentication middleware added (not yet functional, but integrated)
- [ ] All endpoints tested with curl/Postman, results documented
- [ ] QA can run backend locally and test all endpoints

### Nice to Have (Post Sprint)
- [ ] Docker Compose for local development
- [ ] Swagger/OpenAPI documentation
- [ ] Unit tests for helper functions
- [ ] Database migrations system (Knex or Sequelize)

---

## Team Assignments

### Lead Dev
- Architecture & code review
- Set up GitHub repo structure
- Design API response schema
- Create error handling middleware
- Oversee Junior Dev tasks

### Junior Dev
- Implement all API endpoints
- Create database schema
- Set up Express routes
- Add input validation
- Document endpoints

### DevOps Agent (Parallel Task)
- Set up DirectAdmin with Node.js + MySQL
- Configure subdomains
- Set up environment variables on server
- Prepare deployment pipeline
- **Handoff Meeting:** Thursday May 8 @ 14:00 CET

### QA Agent
- Create test plan for all 12+ endpoints
- Test manually (Postman/curl)
- Document any bugs found
- Verify database integrity
- Create test scenarios document

---

## Definition of Ready (Prerequisites)

- [ ] Node.js 18+ and npm installed locally
- [ ] MySQL 8.0+ running locally or accessible
- [ ] GitHub account and repo access
- [ ] Clerk account set up (for token structure reference)
- [ ] Team has Postman or similar API testing tool
- [ ] All team members have .env template

---

## Sprint Timeline

**Monday, May 5 @ 10:00 CET - Sprint Planning**
- Review spec, clarify requirements
- Assign tasks to Junior Dev
- Establish coding standards

**Wednesday, May 7 @ 09:00 CET - Mid-Sprint Standup**
- Progress update: endpoints? database?
- Any blockers or risks?

**Thursday, May 8 @ 14:00 CET - DevOps Handoff Meeting**
- Transfer DirectAdmin login details
- Configure Node.js + MySQL on server
- Set environment variables

**Friday, May 9 @ 14:00 CET - Sprint Review**
- Demo: API endpoints working
- Demo: Database connected
- QA sign-off on test results
- **Go/No-Go Decision:** Ready to move to Sprint 1.2?

---

## Risk Mitigation

| Risk | Mitigation |
|------|-----------|
| Database schema too complex | Start with core tables, add others incrementally |
| Clerk integration unclear | Use JWT token structure, full integration in Sprint 1.2 |
| API design changes mid-sprint | Lock down endpoint schema by EOD May 5 |
| DevOps delays server setup | DevOps Agent works in parallel, can test locally first |

---

## Success Metrics

- ✅ 12+ API endpoints fully functional
- ✅ All database tables created with no errors
- ✅ All endpoints tested by QA, zero critical bugs
- ✅ Backend runs locally with `npm run dev`
- ✅ Clean GitHub repo with organized code structure
- ✅ Team ready to start Sprint 1.2 (Clerk authentication)

---

## Notes for Development

1. **API Response Format** - Use consistent structure:
```json
{
  "success": true,
  "data": { ... },
  "message": "optional message"
}
```

2. **Error Response Format**:
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message"
  }
}
```

3. **Pagination** - Use `?page=1&limit=20` for list endpoints

4. **Timestamps** - Use ISO 8601 format (e.g., `2026-05-05T10:00:00Z`)

5. **Database Indexes** - Already included in schema for performance

6. **Logging** - Use Winston or similar for structured logging

---

**Document Version:** 1.0  
**Last Updated:** May 4, 2026  
**Created By:** Lead Developer
