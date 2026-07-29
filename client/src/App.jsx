import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Portfolio from './pages/Portfolio';
import AdminLogin from './admin/AdminLogin';
import DashboardLayout from './admin/DashboardLayout';
import ManageProjects from './admin/ManageProjects';
import ManageMessages from './admin/ManageMessages';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      
      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<DashboardLayout />}>
        <Route path="projects" element={<ManageProjects />} />
        <Route path="messages" element={<ManageMessages />} />
        <Route index element={<ManageProjects />} />
      </Route>
    </Routes>
  );
}

export default App;
