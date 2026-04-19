# 🚀 ChatApp

A production-ready, microservices-based real-time chat application built with **TypeScript** and **Node.js**.  
This project implements an **API Gateway pattern** with **event-driven architecture**, featuring JWT authentication, multi-database persistence, and Redis caching.

---

## 📚 Table of Contents

- [Architecture](#architecture)
- [Services](#services)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [API Reference](#api-reference)
- [Development](#development)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

---

## 🏗️ Architecture

The application follows a **microservices architecture** with the following patterns:

- **API Gateway Pattern**  
  All client requests go through a single gateway handling authentication, validation, and routing.

- **Event-Driven Architecture**  
  Services communicate asynchronously via RabbitMQ.

- **Database per Service**  
  Each service owns its own database for scalability and independence.

- **Request Flow**

Client → Gateway → Internal Services (Auth/User/Chat)
↓
RabbitMQ Events

---

## 🔧 Services

### 🌐 Gateway Service (Port 4000)

- JWT authentication
- Request routing
- Security (Helmet, rate limiting)

### 🔐 Auth Service (Port 4003)

- User registration (bcrypt)
- Login & credential validation
- JWT access & refresh tokens
- Token rotation & revocation
- Publishes events to RabbitMQ

### 👤 User Service (Port 4001)

- User profile management
- User search
- Consumes auth events

### 💬 Chat Service (Port 4002)

- Conversations & messaging
- Redis caching
- Cursor-based pagination

---

## ⚙️ Technology Stack

| Category         | Technology       |
| ---------------- | ---------------- |
| Runtime          | Node.js 22       |
| Language         | TypeScript (ESM) |
| Package Manager  | pnpm 10          |
| Framework        | Express 5        |
| Auth DB          | MySQL 8          |
| User DB          | PostgreSQL 16    |
| Chat DB          | MongoDB 7        |
| Cache            | Redis 7          |
| Broker           | RabbitMQ 3       |
| ORM              | Sequelize 6      |
| Validation       | Zod              |
| Logging          | Pino             |
| Containerization | Docker           |

---

## 📦 Prerequisites

- Node.js 22+
- pnpm 10+
- Docker & Docker Compose
- Git

---

## 🚀 Getting Started

### 1. Clone Repository

```bash
git clone https://github.com/fiston-user/chatapp-yt.git
cd chatapp-yt



2. Install Dependencies
pnpm install
3. Setup Environment
cp .env.example .env

Update variables as needed.

4. Start Infrastructure
docker compose up -d rabbitmq redis mongo user-db auth-db
5. Build Common Package
pnpm --filter @chatapp/common build
6. Start Services
pnpm dev

Or individually:

pnpm --filter gateway-service dev
pnpm --filter @chatapp/auth-service dev
pnpm --filter @chatapp/user-service dev
pnpm --filter chat-service dev
🐳 Production (Docker)
docker compose up -d
🔑 Configuration
Environment Variables
Variable	Description	Default
NODE_ENV	Environment mode	development
GATEWAY_PORT	Gateway port	4000
AUTH_SERVICE_PORT	Auth port	4003
USER_SERVICE_PORT	User port	4001
CHAT_SERVICE_PORT	Chat port	4002
JWT_SECRET	Access token secret	-
JWT_EXPIRES_IN	Token expiry	1d
JWT_REFRESH_SECRET	Refresh secret	-
JWT_REFRESH_EXPIRES_IN	Refresh expiry	30d
📡 API Reference
🔐 Auth Endpoints

Base URL: http://localhost:4000

Register
POST /auth/register
Login
POST /auth/login
Refresh Token
POST /auth/refresh
Revoke Token
POST /auth/revoke
💬 Conversations
Create
POST /conversations
List
GET /conversations
Get One
GET /conversations/:id
✉️ Messages
Send Message
POST /conversations/:id/messages
List Messages
GET /conversations/:id/messages?limit=50&after=<id>
❤️ Health Check
GET /health
🛠️ Development
Scripts
Command	Description
pnpm dev	Run all services
pnpm build	Build all
pnpm lint	Run ESLint
pnpm format	Prettier check
pnpm typecheck	TypeScript check
Code Quality
ESLint
Prettier
TypeScript strict mode
📁 Project Structure
packages/
  common/

services/
  gateway-service/
  auth-service/
  user-service/
  chat-service/
common → shared utilities
gateway-service → API gateway
auth-service → authentication logic
user-service → user management
chat-service → messaging system
🤝 Contributing
Fork repo

Create branch

git checkout -b feature/amazing-feature
Commit changes
Push branch
Open Pull Request
📄 License

This project is licensed under the ISC License.


---

If you want, I can also:
- :contentReference[oaicite:0]{index=0}
- :contentReference[oaicite:1]{index=1}
- :contentReference[oaicite:2]{index=2}
```
