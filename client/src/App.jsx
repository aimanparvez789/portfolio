import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Portfolio from './pages/Portfolio';
import AdminLogin from './admin/AdminLogin';
import DashboardLayout from './admin/DashboardLayout';
import ManageProjects from './admin/ManageProjects';
import ManageMessages from './admin/ManageMessages';
import AdminProfile from './admin/AdminProfile';

function App() {
  const [backendStatus, setBackendStatus] = useState(null);

  useEffect(() => {
    // Check connection to backend
    fetch('/api/status')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'connected') {
          setBackendStatus('connected');
          // Hide badge after 5 seconds
          setTimeout(() => setBackendStatus(null), 5000);
        }
      })
      .catch(err => console.log('Backend connection pending or failed:', err));
  }, []);

  return (
    <>
      {backendStatus === 'connected' && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 flex items-center gap-2 animate-bounce">
          <span>✅</span>
          <span className="font-semibold">Backend Connected!</span>
        </div>
      )}
      <Routes>
        <Route path="/" element={<Portfolio />} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<DashboardLayout />}>
          <Route path="projects" element={<ManageProjects />} />
          <Route path="messages" element={<ManageMessages />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route index element={<ManageProjects />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
