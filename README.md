# Full-Stack Notes App

A secure, full-stack personal notes application built with the MERN stack and Tailwind CSS.

## Features

- **User Authentication:** Secure signup and login using JSON Web Tokens (JWT) and bcrypt password hashing.
- **CRUD Operations:** Create, read, update, and delete personal notes.
- **Modern UI:** Built with React 19, Vite, and Tailwind CSS v4 for a fast, responsive, and minimalist user experience.
- **RESTful API:** Robust Node.js and Express backend handling data and authentication routes.
- **Database:** MongoDB integration via Mongoose for persistent data storage.

## Tech Stack

**Frontend:**
- React 19
- Vite
- Tailwind CSS v4
- React Router DOM
- Axios

**Backend:**
- Node.js
- Express.js
- MongoDB & Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- dotenv

## Prerequisites

Before running this project locally, make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (Local installation or MongoDB Atlas URI)

## Getting Started

Follow these steps to set up the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/notes-app.git
cd notes-app
```

### 2. Setup the Server (Backend)

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` directory and add the following variables:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   The backend API will run on `http://localhost:5000`.

### 3. Setup the Client (Frontend)

1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend application will be available at `http://localhost:5173`.

## Folder Structure

```
notes-app/
├── client/                 # Frontend React/Vite application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── routes/         # Page components
│   │   ├── index.css       # Tailwind configuration and global styles
│   │   └── main.jsx        # React entry point
│   ├── package.json
│   └── vite.config.js
├── server/                 # Backend Node.js/Express API
│   ├── src/
│   │   ├── controllers/    # Route logic handlers
│   │   ├── routes/         # Express API routes
│   │   └── models/         # Mongoose schema definitions
│   ├── server.js           # Server entry point
│   └── package.json
├── .gitignore
└── README.md
```


