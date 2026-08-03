# Portfolio Backend API

This is the Node.js/Express backend for the Portfolio website. It uses MongoDB for data storage and Mongoose for object modeling.

## API Endpoints

- `/api/auth`: Authentication and user management
- `/api/projects`: Fetching, adding, updating, and deleting portfolio projects
- `/api/messages`: Handling contact form submissions and messages

## Setup & Configuration

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in this directory with the following variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:5000`.
