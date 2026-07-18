# Backend README

## Overview
This backend powers a secure full-stack todo application with JWT-based authentication, MongoDB persistence, and protected todo routes.

## Features
- User registration and login
- Password hashing with bcrypt
- JWT authentication and protected routes
- Todo creation, reading, updating, completion toggling, and deletion
- Per-user authorization so users only access their own todos
- Validation for todo input

## Tech Stack
- Node.js
- Express.js
- MongoDB with Mongoose
- JSON Web Tokens
- bcryptjs
- dotenv
- express-validator

## Project Structure
- src/app.js: Express app setup
- src/routes: Authentication and todo API routes
- src/controller: Request handlers
- src/middleware: Auth and validation middleware
- src/model: Mongoose schemas
- src/utils: JWT helpers

## Environment Variables
Create a .env file in the backend folder with:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

## Installation
```bash
npm install
```

## Run Locally
```bash
npm run dev
```

The server will start on the port defined in your .env file.
