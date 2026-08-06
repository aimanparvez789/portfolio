const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Project = require('../models/Project');
const { protect } = require('../middleware/auth');

// Setup multer for image uploads
const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename(req, file, cb) {
        cb(
            null,
            `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
        );
    },
});

function checkFileType(file, cb) {
    const filetypes = /jpg|jpeg|png|webp/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb('Images only!');
    }
}

const upload = multer({
    storage,
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    },
});

// @route   GET /api/projects
// @desc    Get all projects
// @access  Public
router.get('/', async (req, res) => {
    try {
        const projects = await Project.find({}).sort({ createdAt: -1 });
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @route   POST /api/projects
// @desc    Create a project
// @access  Private
router.post('/', protect, upload.single('image'), async (req, res) => {
    try {
        const { title, description, tech, features, github, demo } = req.body;
        
        let imageUrl = '';
        if (req.file) {
            // Store the path relative to the server so frontend can access it via /uploads/...
            imageUrl = `/${req.file.path.replace(/\\/g, '/')}`;
        }

        const project = new Project({
            title,
            description,
            image: imageUrl,
            tech: tech ? JSON.parse(tech) : [],
            features: features ? JSON.parse(features) : [],
            github,
            demo,
        });

        const createdProject = await project.save();
        res.status(201).json(createdProject);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @route   DELETE /api/projects/:id
// @desc    Delete a project
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (project) {
            await Project.findByIdAndDelete(req.params.id);
            res.json({ message: 'Project removed' });
        } else {
            res.status(404).json({ message: 'Project not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @route   PUT /api/projects/:id
// @desc    Update a project
// @access  Private
router.put('/:id', protect, upload.single('image'), async (req, res) => {
    try {
        const { title, description, tech, features, github, demo } = req.body;
        const project = await Project.findById(req.params.id);

        if (project) {
            project.title = title || project.title;
            project.description = description || project.description;
            project.tech = tech ? JSON.parse(tech) : project.tech;
            project.features = features ? JSON.parse(features) : project.features;
            project.github = github !== undefined ? github : project.github;
            project.demo = demo !== undefined ? demo : project.demo;

            if (req.file) {
                project.image = `/${req.file.path.replace(/\\/g, '/')}`;
            }

            const updatedProject = await project.save();
            res.json(updatedProject);
        } else {
            res.status(404).json({ message: 'Project not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
