<h1 align="center">
🔐 Backend Authentication API
</h1>

<p align="center">
A production-inspired authentication system built while learning modern backend development with Node.js, Express & MongoDB.
</p>

<p align="center">

<a href="#-overview">
<img src="https://img.shields.io/badge/Overview-6E40C9?style=for-the-badge"/>
</a>

<a href="#-features">
<img src="https://img.shields.io/badge/Features-2EA043?style=for-the-badge"/>
</a>

<a href="#-architecture">
<img src="https://img.shields.io/badge/Architecture-0969DA?style=for-the-badge"/>
</a>

<a href="#-tech-stack">
<img src="https://img.shields.io/badge/Tech_Stack-F7931E?style=for-the-badge"/>
</a>

<a href="#-project-structure">
<img src="https://img.shields.io/badge/Structure-8A2BE2?style=for-the-badge"/>
</a>

<a href="#-api-endpoints">
<img src="https://img.shields.io/badge/API-FF6B00?style=for-the-badge"/>
</a>

<a href="#-security">
<img src="https://img.shields.io/badge/Security-DC3545?style=for-the-badge"/>
</a>

<a href="#-learning-outcomes">
<img src="https://img.shields.io/badge/Learning-20C997?style=for-the-badge"/>
</a>

</p>

---

# 👋 Overview

Authentication is something every backend developer builds, but I wanted to understand **how it actually works under the hood** instead of treating it as a black box.

This project is my implementation of a modular authentication backend using **Express.js**, **MongoDB**, and **JWT**, following practices commonly used in production applications.

Along the way I explored request validation, secure password handling, refresh token authentication, middleware design, reusable utilities, and clean project organization.

---

# ✨ Features

### 🔐 Authentication

- User Registration
- User Login
- User Logout
- JWT Access Tokens
- JWT Refresh Tokens
- Cookie Authentication

---

### 👤 User Management

- Password Hashing (bcrypt)
- Email Verification
- Forgot Password Flow
- Password Reset
- Avatar Support
- Username Validation

---

### ⚙️ Backend

- Express MVC Architecture
- MongoDB Integration
- Request Validation
- Authentication Middleware
- Centralized Error Handling
- Async Handler Wrapper
- API Response Utilities
- Environment Variables

---

# 🏗 Architecture

```text
                        Client
                           │
                           ▼
                    Express Router
                           │
             ┌─────────────┴─────────────┐
             │                           │
             ▼                           ▼
      Validation Middleware      Authentication Middleware
             │                           │
             └─────────────┬─────────────┘
                           ▼
                      Controllers
                           │
              ┌────────────┼────────────┐
              ▼            ▼            ▼
          JWT Logic    User Model    Utilities
              │            │            │
              └──────┬─────┴──────┬─────┘
                     ▼            ▼
              MongoDB (Mongoose)
                     │
                     ▼
              JSON + Cookies Response
```

---

# 🛠 Tech Stack

| Category | Technologies |
|----------|--------------|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT |
| Password Security | bcrypt |
| Validation | Express Validator |
| Cookies | cookie-parser |
| Environment | dotenv |
| API Testing | Postman |

---

# 📂 Project Structure

```bash
backend-auth-learning
│
├── public/
│
├── src/
│   ├── controllers/
│   │      ├── auth.controller.js
│   │      └── healthCheck.controller.js
│   │
│   ├── db/
│   │      └── index.js
│   │
│   ├── middlewares/
│   │      ├── auth.middleware.js
│   │      └── validator.middleware.js
│   │
│   ├── models/
│   │      └── user.model.js
│   │
│   ├── routes/
│   │      ├── auth.routes.js
│   │      └── healthCheck.routes.js
│   │
│   ├── utils/
│   │      ├── apiError.js
│   │      ├── apiResponse.js
│   │      ├── asyncHandler.js
│   │      ├── constants.js
│   │      └── mail.js
│   │
│   ├── validators/
│   │
│   ├── app.js
│   └── index.js
│
├── package.json
└── README.md
```

---

# 🔑 Authentication Flow

```text
Register
    │
    ▼
Validate Input
    │
    ▼
Hash Password (bcrypt)
    │
    ▼
Save User
    │
    ▼
Generate Access Token
Generate Refresh Token
    │
    ▼
Store Refresh Token
    │
    ▼
Return Cookies + Response
```

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/v1/auth/register` | Register User |
| POST | `/api/v1/auth/login` | Login User |
| POST | `/api/v1/auth/logout` | Logout User |
| POST | `/api/v1/auth/refresh-token` | Generate New Access Token |
| POST | `/api/v1/auth/forgot-password` | Forgot Password |
| POST | `/api/v1/auth/reset-password` | Reset Password |
| GET | `/api/v1/auth/verify-email` | Verify Email |

---

## Health Check

| Method | Endpoint |
|---------|----------|
| GET | `/api/v1/healthcheck` |

---

# 🛡 Security

✔ Password Hashing using bcrypt

✔ JWT Access Tokens

✔ Refresh Token Authentication

✔ Secure Cookie Handling

✔ Password Reset Tokens

✔ Email Verification Tokens

✔ Temporary SHA-256 Tokens

✔ Request Validation

✔ Authentication Middleware

✔ Environment Variable Configuration

---

# 📖 What I Learned

This project helped me understand:

- How authentication actually works
- JWT lifecycle
- Access Token vs Refresh Token
- Password hashing
- Cookie-based authentication
- MongoDB with Mongoose
- Express Middleware
- MVC Architecture
- Error handling patterns
- Async wrapper pattern
- Validation using Express Validator
- Clean backend folder structure
- Writing reusable backend utilities

---

# 🚀 Future Improvements

- Google OAuth
- GitHub OAuth
- Role Based Authorization (RBAC)
- Redis for Refresh Tokens
- Docker
- Swagger Documentation
- Unit & Integration Tests
- Rate Limiting
- Account Lockout Protection
- CI/CD Pipeline

---

# 💡 Why I Built This

Most authentication tutorials focus on getting things to work.

For this project, I wanted to understand **why** each component exists and how everything fits together—from request validation to JWT generation and secure password management.

It became less about building a login page and more about understanding the architecture behind authentication systems used in real applications.

---

<div align="center">

### ⭐ Thanks for checking out the project!

If you have suggestions or spot something that could be improved, I'd love to hear your feedback.

</div>
