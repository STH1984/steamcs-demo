# AI Customer Service Automation Platform

An AI-powered customer service automation tool that handles omnichannel inquiries (email, chat, social, Slack) using Claude AI, with human-in-the-loop workflow and CRM integrations.

## Quick Start

### Prerequisites
- Node.js 18+
- MySQL 8.0+
- npm 9+

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd NBI\ 2026
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your local database credentials
```

4. **Create database and tables**
```bash
mysql -u root -p < src/database/schema.sql
```

5. **Start development server**
```bash
npm run dev
```

Server runs on `http://localhost:3000`

## Project Structure

```
src/
├── server.js              # Express app entry point
├── config/
│   └── database.js        # MySQL connection setup
├── routes/
│   ├── auth.js            # Authentication endpoints
│   ├── inquiries.js       # Inquiry management endpoints
│   ├── responses.js       # Response handling endpoints
│   └── knowledge-base.js  # Knowledge base endpoints
├── middleware/
│   ├── auth.js            # JWT verification (future)
│   ├── errorHandler.js    # Global error handling
│   └── validation.js      # Input validation
├── models/
│   ├── User.js
│   ├── Inquiry.js
│   ├── Response.js
│   └── KnowledgeBase.js
├── database/
│   ├── schema.sql         # Database schema
│   └── migrations.js      # Database migrations
└── utils/
    └── logger.js          # Logging utility
```

## API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication
All endpoints (except health check) require valid Clerk JWT token in header:
```
Authorization: Bearer <clerk_jwt_token>
```

### Core Endpoints

#### Inquiries
- `GET /inquiries` - List all inquiries (paginated)
- `POST /inquiries` - Create new inquiry
- `GET /inquiries/:id` - Get inquiry details
- `PUT /inquiries/:id` - Update inquiry

#### Responses
- `GET /inquiries/:id/responses` - Get response for inquiry
- `POST /inquiries/:id/responses` - Create AI response
- `PUT /inquiries/:id/responses/:responseId` - Edit response
- `POST /inquiries/:id/responses/:responseId/approve` - Approve response
- `POST /inquiries/:id/responses/:responseId/reject` - Reject response

#### Knowledge Base
- `GET /knowledge-base` - List KB documents
- `POST /knowledge-base` - Create KB document
- `PUT /knowledge-base/:id` - Update KB document
- `DELETE /knowledge-base/:id` - Delete KB document

#### Utilities
- `GET /health` - Health check (no auth required)
- `GET /stats` - Basic statistics

See [SPRINT_1.1_SPEC.md](./SPRINT_1.1_SPEC.md) for full endpoint documentation.

## Development Workflow

### Daily Development
```bash
# Start development server (watches for changes)
npm run dev

# Run tests
npm test

# Run tests in watch mode
npm test:watch
```

### Database Changes
```bash
# Create migration
npm run migrate

# Apply migrations (via migration file)
node src/database/migrate.js
```

### Code Quality
```bash
# Lint code
npm run lint
```

## Database Schema

See [SPRINT_1.1_SPEC.md](./SPRINT_1.1_SPEC.md) for complete database schema documentation.

Key tables:
- `users` - Application users
- `inquiries` - Customer inquiries
- `responses` - AI-generated and human-approved responses
- `knowledge_base` - SOP and policy documents
- `historical_responses` - Training data for AI learning
- `audit_log` - Activity tracking

## Environment Variables

Required for local development:
```
NODE_ENV=development
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=ai_customer_service
DB_USER=root
DB_PASSWORD=your_password
```

See `.env.example` for full list.

## Testing

### Manual Testing
Use Postman or curl to test endpoints. Example:
```bash
curl -X GET http://localhost:3000/api/health
```

### Unit Tests
```bash
npm test
```

### Integration Tests
```bash
npm run test:watch
```

## Sprint Phases

**Phase 1: Foundation (Weeks 1-3)**
- Sprint 1.1: Backend Skeleton (this sprint)
- Sprint 1.2: Clerk Authentication
- Sprint 1.3: Vue.js Frontend

**Phase 2: Email Intake (Weeks 4-5)**
- Email webhook integration
- Inquiry dashboard

**Phase 3: Response Generation (Weeks 6-7)**
- Claude API integration
- Knowledge base integration

**Phase 4: Review Workflow (Week 8)**
- Human review interface

**Phase 5: Email Sending (Week 9)**
- Response sending & tracking

**Phase 6: Analytics (Week 10)**
- Dashboard & metrics

**Phase 7: Hardening & Polish (Week 11)**
- Security, error handling, documentation

## Deployment

### Local Deployment
```bash
npm start
```

### Production Deployment
See DevOps documentation for DirectAdmin setup and server configuration.

## Error Handling

All API responses follow this format:

**Success:**
```json
{
  "success": true,
  "data": { ... },
  "message": "optional message"
}
```

**Error:**
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message"
  }
}
```

## Logging

Structured logging via Winston:
```javascript
logger.info('message', { context: 'data' });
logger.error('error message', { error: err });
logger.warn('warning message');
logger.debug('debug message');
```

See `src/utils/logger.js` for configuration.

## Contributing

1. Create feature branch: `git checkout -b feature/feature-name`
2. Commit changes: `git commit -m "feature: description"`
3. Push to branch: `git push origin feature/feature-name`
4. Create Pull Request

## Coding Standards

- Use async/await for promises
- Validate all inputs
- Return consistent error responses
- Add meaningful comments only for complex logic
- Use timestamps in ISO 8601 format
- Use parameterized queries to prevent SQL injection

## Support

For questions or issues, contact the Lead Developer or create an issue in GitHub.

## License

MIT License - See LICENSE file for details

---

**Sprint 1.1 Status:** In Progress  
**Target Go-Live:** July 18, 2026  
**Team:** Lead Dev, Junior Dev, QA Agent, DevOps Agent
