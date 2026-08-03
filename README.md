# Portfolio Website

A full-stack portfolio website built with React (Vite) on the frontend and Node.js/Express with MongoDB on the backend.

## Project Structure

- `client/`: Frontend React application (Vite)
- `server/`: Backend Node.js/Express API

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB installed locally or a MongoDB Atlas account

### Installation

1. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```

2. Install frontend dependencies:
   ```bash
   cd client
   npm install
   ```

### Running the Application

1. Start the backend server:
   ```bash
   cd server
   npm run dev
   ```

2. Start the frontend development server:
   ```bash
   cd client
   npm run dev
   ```

## Environment Variables

Check the `server/.env` file for backend configuration (PORT, MONGO_URI, JWT_SECRET, etc.).
