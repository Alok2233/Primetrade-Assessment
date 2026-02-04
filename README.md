# Task Management Application

A production-ready full-stack task management application with authentication and CRUD operations.

## 🚀 Tech Stack

### Frontend
- **React.js** (Vite) - Fast, modern React setup
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **JWT** - Token-based authentication

### Backend
- **Node.js** + **Express** - REST API server
- **MongoDB** (Mongoose) - NoSQL database
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT generation and verification
- **CORS** - Cross-origin resource sharing

## 📋 Features

### Authentication
- ✅ User signup with email, password, and name
- ✅ User login with JWT token generation
- ✅ Password hashing with bcrypt (salt rounds: 10)
- ✅ Protected routes using JWT middleware
- ✅ Token stored in localStorage
- ✅ Auto-redirect on authentication status

### User Profile
- ✅ GET /api/v1/users/me - Fetch logged-in user profile
- ✅ PUT /api/v1/users/me - Update name or email
- ✅ Authentication required for all profile operations

### Task Management (CRUD)
- ✅ POST /api/v1/tasks - Create new task
- ✅ GET /api/v1/tasks - List all tasks (with search & filter)
- ✅ GET /api/v1/tasks/:id - Get specific task
- ✅ PUT /api/v1/tasks/:id - Update task
- ✅ DELETE /api/v1/tasks/:id - Delete task
- ✅ Search by title or description
- ✅ Filter by status (pending/completed)
- ✅ User-specific tasks (data isolation)

### UI/UX
- ✅ Responsive design (mobile + desktop)
- ✅ Loading states for all async operations
- ✅ Error handling with user-friendly messages
- ✅ Success notifications
- ✅ Form validation (client + server)
- ✅ Clean, modern interface

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (running locally or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskapp
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

5. Start MongoDB (if running locally):
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

6. Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

Backend will run on **http://localhost:5000**

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on **http://localhost:3000**

## 🔐 Environment Variables

### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/taskapp |
| JWT_SECRET | Secret key for JWT signing | your-secret-key |
| JWT_EXPIRES_IN | Token expiration time | 7d |
| NODE_ENV | Environment mode | development |

## 📡 API Overview

### Base URL
```
http://localhost:5000/api/v1
```

### Authentication Endpoints

#### Signup
```http
POST /auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### User Endpoints

#### Get Profile
```http
GET /users/me
Authorization: Bearer <token>
```

#### Update Profile
```http
PUT /users/me
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

### Task Endpoints

#### Create Task
```http
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the task manager app",
  "status": "pending"
}
```

#### Get All Tasks
```http
GET /tasks?search=project&status=pending
Authorization: Bearer <token>
```

#### Get Task by ID
```http
GET /tasks/:id
Authorization: Bearer <token>
```

#### Update Task
```http
PUT /tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated title",
  "status": "completed"
}
```

#### Delete Task
```http
DELETE /tasks/:id
Authorization: Bearer <token>
```

## 👤 Demo Credentials (Optional)

You can create a test account or use:
- **Email**: demo@example.com
- **Password**: demo12345

## 📁 Project Structure

```
task-app/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── userController.js
│   │   │   └── taskController.js
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Task.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── userRoutes.js
│   │   │   └── taskRoutes.js
│   │   ├── utils/
│   │   │   ├── jwt.js
│   │   │   └── response.js
│   │   └── app.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Alert.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   └── TaskForm.jsx
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── routes/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   ├── auth.js
│   │   │   └── validation.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .gitignore
│   └── package.json
└── README.md
```

## 🚀 Production Scaling Considerations

### 1. **Database Optimization**
- Implement database indexing on frequently queried fields (userId, status, createdAt)
- Use MongoDB Atlas for managed, scalable database hosting
- Implement connection pooling and optimize Mongoose queries
- Add database read replicas for high-traffic read operations

### 2. **Authentication & Security**
- Implement refresh tokens for better security and UX
- Add rate limiting to prevent brute force attacks (express-rate-limit)
- Use helmet.js for security headers
- Implement CSRF protection
- Move JWT secrets to environment-specific secret managers (AWS Secrets Manager, HashiCorp Vault)
- Add OAuth2 providers (Google, GitHub) for social login

### 3. **API Performance**
- Implement Redis caching for frequently accessed data
- Add pagination for task lists (cursor-based or offset-based)
- Use compression middleware (gzip/brotli)
- Implement API versioning strategy for backward compatibility
- Add GraphQL layer for flexible queries and reduced over-fetching

### 4. **Infrastructure & Deployment**
- Containerize with Docker for consistent deployments
- Use Kubernetes or AWS ECS for orchestration and auto-scaling
- Deploy behind a CDN (CloudFlare, AWS CloudFront) for static assets
- Implement CI/CD pipeline (GitHub Actions, GitLab CI)
- Use load balancers (NGINX, AWS ALB) for horizontal scaling

### 5. **Monitoring & Logging**
- Implement centralized logging (ELK stack, Datadog, Splunk)
- Add APM tools (New Relic, Datadog APM) for performance monitoring
- Set up error tracking (Sentry, Rollbar)
- Create health check endpoints for uptime monitoring
- Implement distributed tracing for microservices architecture

### 6. **Code Quality & Testing**
- Add comprehensive unit tests (Jest, Mocha)
- Implement integration and E2E tests (Cypress, Playwright)
- Set up code quality gates (ESLint, Prettier, SonarQube)
- Use TypeScript for better type safety
- Implement API documentation (Swagger/OpenAPI)

### 7. **Frontend Optimization**
- Implement code splitting and lazy loading
- Add service workers for PWA capabilities and offline support
- Use CDN for static assets
- Implement image optimization and lazy loading
- Add state management library (Redux, Zustand) for complex state

### 8. **Data & Compliance**
- Implement data backup and disaster recovery strategies
- Add GDPR compliance features (data export, account deletion)
- Implement audit logging for compliance requirements
- Use encryption at rest and in transit
- Add multi-factor authentication (MFA)

### 9. **Scalability Architecture**
- Migrate to microservices architecture for independent scaling
- Implement message queues (RabbitMQ, Kafka) for async processing
- Use WebSockets or Server-Sent Events for real-time updates
- Implement feature flags for gradual rollouts (LaunchDarkly, Unleash)

### 10. **Cost Optimization**
- Implement auto-scaling based on metrics
- Use serverless functions (AWS Lambda) for sporadic workloads
- Optimize database queries and indexes to reduce compute costs
- Implement caching strategies to reduce database load
- Use spot instances for non-critical workloads

---


