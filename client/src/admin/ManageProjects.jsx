import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, Link as LinkIcon, Edit2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { motion } from 'framer-motion';

const ManageProjects = () => {
  const [projects, setProjects] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    tech: '', // comma separated
    features: '', // comma separated
    github: '',
    demo: ''
  });
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/projects');
      setProjects(res.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        const token = localStorage.getItem('adminToken');
        await axios.delete(`http://localhost:5000/api/projects/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchProjects();
      } catch (error) {
        console.error('Error deleting project:', error);
      }
    }
  };

  const handleEditClick = (project) => {
    setIsAdding(true);
    setEditingId(project._id);
    setFormData({
      title: project.title,
      description: project.description,
      tech: project.tech.join(', '),
      features: project.features.join(', '),
      github: project.github || '',
      demo: project.demo || ''
    });
    setImageFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ title: '', description: '', tech: '', features: '', github: '', demo: '' });
    setImageFile(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('adminToken');
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      
      // Convert comma separated strings to JSON arrays for sending
      const techArray = formData.tech.split(',').map(item => item.trim()).filter(Boolean);
      const featuresArray = formData.features.split(',').map(item => item.trim()).filter(Boolean);
      
      data.append('tech', JSON.stringify(techArray));
      data.append('features', JSON.stringify(featuresArray));
      data.append('github', formData.github);
      data.append('demo', formData.demo);
      if (imageFile) {
        data.append('image', imageFile);
      }

      if (editingId) {
        await axios.put(`http://localhost:5000/api/projects/${editingId}`, data, {
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        });
      } else {
        await axios.post('http://localhost:5000/api/projects', data, {
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        });
      }

      handleCancel();
      fetchProjects();
    } catch (error) {
      console.error('Error adding project:', error);
      alert('Failed to add project');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Projects</h1>
        <button
          onClick={() => isAdding ? handleCancel() : setIsAdding(true)}
          className="flex items-center gap-2 px-4 py-2 bg-highlight text-white rounded-xl hover:bg-highlight/90 transition-all font-medium"
        >
          <Plus size={20} />
          {isAdding ? 'Cancel' : 'Add Project'}
        </button>
      </div>

      {isAdding && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="glass p-6 rounded-2xl"
        >
          <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
            {editingId ? 'Edit Project' : 'Add New Project'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input type="text" placeholder="Title" required
                value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-800 border border-gray-300 dark:border-gray-700 outline-none focus:border-highlight" />
              
              <input type="file" accept="image/*" required={!editingId}
                onChange={e => setImageFile(e.target.files[0])}
                className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-800 border border-gray-300 dark:border-gray-700 outline-none focus:border-highlight" />
              
              <input type="text" placeholder="Tech Stack (comma separated)" required
                value={formData.tech} onChange={e => setFormData({...formData, tech: e.target.value})}
                className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-800 border border-gray-300 dark:border-gray-700 outline-none focus:border-highlight" />
              
              <input type="text" placeholder="Features (comma separated)" required
                value={formData.features} onChange={e => setFormData({...formData, features: e.target.value})}
                className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-800 border border-gray-300 dark:border-gray-700 outline-none focus:border-highlight" />
              
              <input type="url" placeholder="GitHub URL (optional)"
                value={formData.github} onChange={e => setFormData({...formData, github: e.target.value})}
                className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-800 border border-gray-300 dark:border-gray-700 outline-none focus:border-highlight" />
              
              <input type="url" placeholder="Live Demo URL (optional)"
                value={formData.demo} onChange={e => setFormData({...formData, demo: e.target.value})}
                className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-800 border border-gray-300 dark:border-gray-700 outline-none focus:border-highlight" />
            </div>
            
            <textarea placeholder="Description" required rows="4"
              value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}
              className="w-full px-4 py-2 rounded-xl bg-white/50 dark:bg-slate-800 border border-gray-300 dark:border-gray-700 outline-none focus:border-highlight"></textarea>
            
            <button type="submit" className="px-6 py-2 bg-gradient-to-r from-highlight to-accent text-white rounded-xl font-bold hover:shadow-lg transition-all">
              {editingId ? 'Update Project' : 'Save Project'}
            </button>
          </form>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map(project => (
          <div key={project._id} className="glass rounded-2xl overflow-hidden flex flex-col group relative border border-gray-200 dark:border-gray-700">
            <img src={`http://localhost:5000${project.image}`} alt={project.title} className="w-full h-48 object-cover" />
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h3>
              <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-1">{project.description}</p>
              <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex gap-2">
                  {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-gray-900 dark:hover:text-white"><FaGithub size={18} /></a>}
                  {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-highlight"><LinkIcon size={18} /></a>}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEditClick(project)} className="text-blue-500 hover:text-blue-700 bg-blue-500/10 p-2 rounded-lg transition-colors">
                    <Edit2 size={18} />
                  </button>
                  <button onClick={() => handleDelete(project._id)} className="text-red-500 hover:text-red-700 bg-red-500/10 p-2 rounded-lg transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        {projects.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500">
            No projects found. Add your first project!
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageProjects;
