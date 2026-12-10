# CMS Backend - Backend Structure & Guide

Welcome to the backend part of the CMS project. This guide will help you understand how the code is structured and the best sequence to read the files to learn the system from scratch.

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or later)
- MongoDB account (or local MongoDB)

### Installation
```bash
cd server
npm install
```

### Running the server
- **Development mode (with nodemon):** `npm run dev`
- **Production mode:** `npm start`

---

## 📖 Recommended Reading Sequence (for Learning)

If you want to understand how this backend works from start to finish, please follow this sequence:

### 1. `index.js` (The Entry Point)
Start here to see how the server is initialized.
- Look at the `express` app setup.
- See how `mongoose` connects to the database.
- Notice the `app.use()` calls which define the middle-wares and routes.

### 2. `models/` (Data Structure)
Open this folder to understand what data we are storing.
- Each file (e.g., `User.js`, `News.js`) defines a "Schema" – which is like a blueprint for the data in MongoDB.

### 3. `routes/` (API Endpoints)
This folder contains the routes that the frontend calls.
- It maps URLs (like `/api/news`) to specific functions in the Controllers.

### 4. `controllers/` (Business Logic)
This is where the actual logic happens.
- It handles the requests, communicates with the Database (via Models), and sends back responses.

### 5. `middleware/` (Security & Control)
These are scripts that run before the controllers.
- Commonly used for authentication check (e.g., checking if a user is logged in).

---

## 🛠 Tech Stack
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** Clerk (@clerk/express)
- **Emailing:** Nodemailer
- **Webhooks:** Svix
- **Real-time:** Socket.io

## 📁 Folder Structure
- `/controllers`: Request handlers logic
- `/middleware`: Custom middleware (auth, error handling)
- `/models`: Mongoose schemas for data
- `/routes`: Definition of all API endpoints
- `index.js`: Main server configuration and initialization
- `package.json`: Dependencies and scripts
- `.env`: Environment variables (Database URL, Port, Secret Keys)

---

Happy coding! If you have any questions, feel free to ask.
