# Study Planner App

A simple, production-ready study planner application with a React frontend and Express backend.

## Features
- **Task Management**: Add, view, toggle completion, and delete tasks.
- **Pomodoro Timer**: Focus (25m) and Break (5m) modes.
- **Data Persistence**: Currently uses in-memory storage (resets on restart). Ideally, connect a database like MongoDB for production.

## Project Structure
- `client/`: React + Vite frontend (Tailwind CSS).
- `server/`: Express + Node.js backend API.
- `vercel.json`: Configuration for deploying both apps to Vercel as a monorepo.

## How to Run Locally

### Prerequisites
- Node.js (v14+ recommended)
- NPM

### 1. Backend Setup
Open a terminal in the root directory:
```bash
cd server
npm install
npm start
```
The server will run on `http://localhost:5000`.

### 2. Frontend Setup
Open a **new** terminal in the root directory:
```bash
cd client
npm install
npm run dev
```
The frontend will run on `http://localhost:5173`.

## Deployment (Vercel)

This project is configured for easy deployment on [Vercel](https://vercel.com).

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel.
3. Vercel should automatically detect the `vercel.json` configuration.
4. Deploy!

> **Note:** The backend uses in-memory storage. On Vercel, serverless functions are stateless, so data will be lost when the function spins down. For permanent storage, update `server/index.js` to use a database (e.g., MongoDB Atlas).
