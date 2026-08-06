import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Mail, FileText, Lock, Save } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminProfile = () => {
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    email: '',
    bio: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const res = await axios.get('http://localhost:5000/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFormData({
        username: res.data.username || '',
        name: res.data.name || '',
        email: res.data.email || '',
        bio: res.data.bio || '',
        password: '', // keep password empty
      });
    } catch (err) {
      console.error('Error fetching profile:', err);
      setError('Failed to load profile');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    setError('');

    try {
      const token = localStorage.getItem('adminToken');
      const payload = { ...formData };
      if (!payload.password) {
        delete payload.password; // Don't send empty password
      }

      const res = await axios.put('http://localhost:5000/api/auth/profile', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (res.data.token) {
        localStorage.setItem('adminToken', res.data.token); // update token in case username changed
      }

      setMessage('Profile updated successfully!');
      setFormData({ ...formData, password: '' }); // Clear password field
    } catch (err) {
      console.error('Error updating profile:', err);
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Profile</h1>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass p-6 md:p-8 rounded-2xl"
      >
        {message && (
          <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500 font-medium">
            {message}
          </div>
        )}
        
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <User size={20} />
                </div>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-gray-300 dark:border-gray-700 focus:border-highlight outline-none transition-all"
                  placeholder="Your Name"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <Mail size={20} />
                </div>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-gray-300 dark:border-gray-700 focus:border-highlight outline-none transition-all"
                  placeholder="admin@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <User size={20} />
                </div>
                <input
                  type="text"
                  required
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-gray-300 dark:border-gray-700 focus:border-highlight outline-none transition-all"
                  placeholder="Admin Username"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">New Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <Lock size={20} />
                </div>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-gray-300 dark:border-gray-700 focus:border-highlight outline-none transition-all"
                  placeholder="Leave blank to keep current"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bio</label>
            <div className="relative">
              <div className="absolute top-3 left-0 pl-4 pointer-events-none text-gray-400">
                <FileText size={20} />
              </div>
              <textarea
                rows="4"
                value={formData.bio}
                onChange={(e) => setFormData({...formData, bio: e.target.value})}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/50 dark:bg-slate-800/50 border border-gray-300 dark:border-gray-700 focus:border-highlight outline-none transition-all"
                placeholder="Short bio about yourself"
              ></textarea>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full md:w-auto px-8 py-3 rounded-xl text-white font-bold bg-gradient-to-r from-highlight to-accent hover:shadow-lg transition-all flex justify-center items-center gap-2"
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                <Save size={20} />
                Save Profile
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminProfile;
