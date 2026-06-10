# Role Based User Access Project

A full-stack web application featuring a community feed and Role-Based Access Control (RBAC).

## Features
- **User Roles:** Super Admin, Moderator, Regular User, and Guest
- **Community Feed:** Users can view, create, and delete posts and comments depending on their permissions
- **Authentication:** Secure JWT-based authentication

## Tech Stack
- **Frontend:** Next.js (App Router), React, Tailwind CSS, Axios
- **Backend:** Node.js, Express, MongoDB, Mongoose, JSON Web Tokens (JWT)

## How to Run

### 1. Start the Backend
1. Open a terminal and navigate to the `backend` folder: `cd backend`
2. Install dependencies: `npm install`
3. Ensure you have your `.env` file set up with your `MONGODB_URI` and `JWT_SECRET`
4. Start the server: `node index.js`

The API will run on `http://localhost:5000`.

### 2. Start the Frontend
1. Open a new terminal and navigate to the `frontend` folder: `cd frontend`
2. Install dependencies: `npm install`
3. Start the Next.js development server: `npm run dev`

Open your browser to `http://localhost:3000` to view the application!
