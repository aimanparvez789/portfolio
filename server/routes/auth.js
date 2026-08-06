const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const { protect } = require('../middleware/auth');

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

        let admin = await Admin.findOne({ username }).catch(() => null);

        // Auto-seed default admin if database is empty and credentials match default
        if (!admin) {
            try {
                const adminCount = await Admin.countDocuments();
                if (adminCount === 0 && username === 'Aimankhan' && password === 'aimanportfolio') {
                    admin = await Admin.create({
                        username: 'Aimankhan',
                        password: 'aimanportfolio'
                    });
                }
            } catch (err) {
                console.error('Failed to auto-seed admin:', err.message);
            }
        }

        // Fallback for hardcoded credentials if DB is not connected/accessible
        if (!admin && username === 'Aimankhan' && password === 'aimanportfolio') {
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

// @route   GET /api/auth/profile
// @desc    Get admin profile
// @access  Private
router.get('/profile', protect, async (req, res) => {
    try {
        const admin = await Admin.findById(req.admin.id).select('-password');
        if (admin) {
            res.json(admin);
        } else {
            res.status(404).json({ message: 'Admin not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @route   PUT /api/auth/profile
// @desc    Update admin profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
    try {
        const admin = await Admin.findById(req.admin.id);

        if (admin) {
            admin.username = req.body.username || admin.username;
            admin.name = req.body.name || admin.name;
            admin.email = req.body.email || admin.email;
            admin.bio = req.body.bio || admin.bio;

            if (req.body.password) {
                admin.password = req.body.password;
            }

            const updatedAdmin = await admin.save();

            res.json({
                _id: updatedAdmin._id,
                username: updatedAdmin.username,
                name: updatedAdmin.name,
                email: updatedAdmin.email,
                bio: updatedAdmin.bio,
                token: generateToken(updatedAdmin._id),
            });
        } else {
            res.status(404).json({ message: 'Admin not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
