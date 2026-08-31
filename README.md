# Todo App

A full-stack todo list application with Google authentication, built with the MERN stack (MongoDB, Express, React, Node.js).
This is just a beginner friendly application I made for my progression making Full-stack developer journey!
My journey will be more self learning and understanding the fundamental of being a full-stack developer (enhancing  myself to learn more and using AI as a tool that help me code than being a VIBE CODER).

## Features

- Create, edit, complete, and delete todos
- Due dates
- Categories (Work, Personal, Shopping, Other)
- Soft delete with a Trash view (restore or permanently delete)
- Google Sign-In authentication
- Per-user data — each account only sees their own todos

## Screenshots

### Main Todo List
![Dark themed todo dashboard with a task list, category filters, and a clean productivity layout; the app presents a simple, modern interface with soft white text on a black background and a centered list of tasks.](docs/screenshots/mainview.png)

### Login Screen (GoogleOAUTH)
![Google sign in screen for a todo app with a centered dark background, large Todos heading, subtitle reading Sign in to manage your todos, and a prominent Google sign in button labeled Mag-sign in sa Google; the tone is clean, minimal, and welcoming.](docs/screenshots/googleauthlogin.png)

### Trash View
![Todo app trash view showing deleted tasks with restore and permanent delete options in a minimalist dark interface; the screen is simple and organized, with a clear focus on managing soft-deleted items.](docs/screenshots/trashview.png)

- with soft delete function

### Login view

![Centered login screen for the Todos app on a dark background, with the heading Todos, the text Sign in to manage your todos, and a Google sign in button reading Mag-sign in sa Google; the design is clean, modern, and calm.](docs/screenshots/loginscreen.png)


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