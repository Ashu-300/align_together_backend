# Backend Setup Guide

## Prerequisites

Before setting up the backend, ensure you have the following installed:

- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js)
- **MongoDB** (local installation or MongoDB Atlas account)

---

## Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd backend
```

### 2. Install Dependencies

```bash
npm install
```

This will install the following packages:
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variable management
- `express-validator` - Request validation
- `morgan` - HTTP request logger

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
touch .env
```

Add the following variables to the `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/your_database_name
JWT_SECRET=your_jwt_secret_key_here
FRONTEND_URL=http://localhost:5000
```

| Variable | Description |
|----------|-------------|
| `PORT` | Port number for the server (default: 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT token signing |
| `FRONTEND_URL` | Frontend application URL for CORS |

### 4. Start MongoDB

If using local MongoDB:

```bash
mongod
```

Or use MongoDB Atlas cloud service with your connection string in `MONGO_URI`.

### 5. Run the Server

**Development mode** (with auto-restart on file changes):

```bash
npm run dev
```

**Production mode**:

```bash
node server.js
```

---

## API Endpoints

The server runs on `http://localhost:5000` by default.

### Base Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API health check |

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

### Todo Routes (`/api/todos`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |

---

## Project Structure

```
backend/
├── server.js              # Entry point
├── package.json           # Dependencies and scripts
├── .env                   # Environment variables (create this)
└── src/
    ├── app.js             # Express app configuration
    ├── config/
    │   └── db.js          # MongoDB connection
    ├── controller/
    │   ├── auth.controller.js
    │   └── todo.controller.js
    ├── middleware/
    │   ├── auth.middleware.js
    │   └── todoValidation.middleware.js
    ├── model/
    │   ├── user.model.js
    │   └── todo.model.js
    ├── routes/
    │   ├── auth.routes.js
    │   └── todo.routes.js
    └── utils/
        └── jwt.js
```

---

## Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB is running
- Verify `MONGO_URI` in `.env` is correct
- Check network connectivity for Atlas

### Port Already in Use
- Change the `PORT` value in `.env`
- Kill the process using the port: `npx kill-port 5000`

### CORS Errors
- Ensure `FRONTEND_URL` matches your frontend's URL exactly
- Check if credentials are properly configured

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start server with nodemon (hot reload) |
| `npm test` | Run tests |
