# Authentication and Role-Based Access Control (RBAC) — Node.js, Express & MongoDB

A full-stack web application built with **Node.js**, **Express**, and **MongoDB Atlas** implementing session-based authentication, password hashing with `bcryptjs`, and Role-Based Access Control (`user` vs. `admin`).

## Features

- **User Registration (`POST /api/auth/register`)**: Validates user input, prevents duplicate emails (`409 Conflict`), hashes passwords using `bcryptjs`, and assigns the default `user` role.
- **Login & Session Management (`POST /api/auth/login`)**: Verifies credentials against hashed passwords and stores sessions in MongoDB using `express-session` and `connect-mongo`.
- **Protected User Dashboard (`/dashboard` & `GET /api/users/me`)**: Accessible only to authenticated users (`isAuthenticated` middleware).
- **Logout (`POST /api/auth/logout`)**: Destroys the server session and clears the session cookie.
- **Administrator Directory (`/admin` & `GET /api/users`)**: Restricted to authenticated users with the `admin` role (`isAdmin` middleware); returns `403 Forbidden` for regular users.

## Project Structure

```text
auth-rbac-app/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── userController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   └── User.js
├── public/
│   ├── register.html
│   ├── login.html
│   ├── dashboard.html
│   ├── admin.html
│   ├── style.css
│   └── js/
├── routes/
│   ├── authRoutes.js
│   └── userRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Setup & Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and fill in your values:
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_atlas_connection_string
   SESSION_SECRET=your_session_secret_key
   ```

3. **Run the server**
   ```bash
   npm start
   ```
   *(Or `npm run dev` if using `nodemon`)*

4. **Open in browser**
   Visit `http://localhost:3000/login` (or `/register`).

## Roles & Admin Access

- Newly registered users receive `role: "user"` by default.
- To test administrator access, update a user's `role` field to `"admin"` in MongoDB Atlas (`university_auth_db` -> `users`) and log in through `/login`.