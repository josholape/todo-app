# Todo App

A full-stack todo list application with Google authentication, built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- ✅ Create, edit, complete, and delete todos
- 📅 Due dates
- 🏷️ Categories (Work, Personal, Shopping, Other)
- 🗑️ Soft delete with a Trash view (restore or permanently delete)
- 🔐 Google Sign-In authentication
- 👤 Per-user data — each account only sees their own todos

## Tech Stack

**Frontend**
- React (Vite)
- Plain CSS
- [Lucide React](https://lucide.dev/) for icons
- [@react-oauth/google](https://www.npmjs.com/package/@react-oauth/google) for Google Sign-In

**Backend**
- Node.js + Express
- MongoDB (via Mongoose), hosted on MongoDB Atlas
- Google OAuth verification (`google-auth-library`)
- JWT-based sessions (`jsonwebtoken`)

## Project Structure

```
todo-app/
  backend/
    models/       # Mongoose schemas (Todo, User)
    routes/       # Express routes (todos, auth)
    middleware/   # Auth middleware (JWT verification)
    index.js      # Server entry point
  frontend/
    src/
      App.jsx     # Main app component
      App.css     # Styling
```

## Running Locally

### Prerequisites
- Node.js installed
- A MongoDB Atlas account (or local MongoDB instance)
- A Google Cloud project with OAuth credentials

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
JWT_SECRET=your_random_secret_string
```

Start the server:

```bash
node index.js
```

### Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/` with:

```
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

Start the dev server:

```bash
npm run dev
```

The app will be running at `http://localhost:5173`, with the backend API at `http://localhost:5000`.

## What I Learned

This project was built step by step as a way to learn full-stack development from scratch, covering:
- REST API design (CRUD operations)
- MongoDB schema design with Mongoose
- React state management (`useState`, `useEffect`)
- Connecting a frontend to a backend API
- Authentication with Google OAuth and JWT
- Git and GitHub for version control
