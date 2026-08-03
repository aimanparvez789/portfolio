const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @route   POST /api/auth/login
// @desc    Auth admin & get token
// @access  Public
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        const admin = await Admin.findOne({ username }).catch(() => null);

        // Fallback for hardcoded credentials if DB is not connected yet
        if (username === 'Aimankhan' && password === 'aimanportfolio') {
            return res.json({
                _id: 'hardcoded_admin',
                username: 'Aimankhan',
                token: generateToken('hardcoded_admin'),
            });
        }

        if (admin && (await admin.matchPassword(password))) {
            res.json({
                _id: admin._id,
                username: admin.username,
                token: generateToken(admin._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid username or password' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @route   POST /api/auth/seed
// @desc    Create an initial admin (use only once!)
// @access  Public
router.post('/seed', async (req, res) => {
    try {
        const adminExists = await Admin.findOne();
        if (adminExists) {
            return res.status(400).json({ message: 'Admin already exists' });
        }

        // Create custom admin
        const admin = await Admin.create({
            username: 'Aimankhan',
            password: 'aimanportfolio'
        });

        res.status(201).json({
            message: 'Admin created successfully. Please login and delete this route in production.',
            username: admin.username
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
