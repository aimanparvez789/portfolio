const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the uploads directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then((conn) => {
    console.log(`\n✅ MongoDB Connected Successfully!`);
    console.log(`🌍 Database Host: ${conn.connection.host}\n`);
})
.catch(err => {
    console.log(`\n❌ MongoDB Connection Error:`, err.message);
    console.log(`👉 Hint: If you are using MongoDB Atlas, make sure your current IP address is added to the 'Network Access' whitelist in your Atlas dashboard.\n`);
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/projects', require('./routes/projects'));
app.use('/api/messages', require('./routes/messages'));

// Connection Check Endpoint
app.get('/api/status', (req, res) => {
    res.json({ status: 'connected', message: '✅ Backend is connected successfully!' });
});

// Root Endpoint
app.get('/', (req, res) => {
    res.send(`
        <div style="font-family: sans-serif; text-align: center; margin-top: 50px;">
            <h1 style="color: #4CAF50;">✅ Welcome!</h1>
            <h2>Your Backend API and Database are successfully connected!</h2>
            <p>Ready to receive requests.</p>
        </div>
    `);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
