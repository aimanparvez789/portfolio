const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
        type: String, // Store image URL or path
        required: true,
    },
    tech: {
        type: [String], // Array of strings (e.g., ['React', 'Node.js'])
        required: true,
    },
    features: {
        type: [String], // Array of strings
        required: true,
    },
    github: {
        type: String,
    },
    demo: {
        type: String,
    }
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
