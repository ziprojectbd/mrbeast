import React, { useState } from 'react';
import { useNavigate, useLocation, Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from './AdminLogin';
import AdminLayout from './AdminLayout';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Tasks from './pages/Tasks';
import Withdrawals from './pages/Withdrawals';
import Deposits from './pages/Deposits';
import Ads from './pages/Ads';
import SpinWheel from './pages/SpinWheel';
import Activities from './pages/Activities';
import AdminsPage from './pages/AdminsPage';

const AdminPanel: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [token, setToken] = useState<string | null>(localStorage.getItem('admin_token'));

  const handleLogin = () => {
    setToken(localStorage.getItem('admin_token'));
    navigate('/admin/dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    setToken(null);
    navigate('/admin');
  };

  if (!token) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  // Derive active page from the URL path
  const currentPath = location.pathname.replace('/admin/', '') || 'dashboard';

  return (
    <AdminLayout activeKey={currentPath} onNavigate={(key) => navigate(`/admin/${key}`)} onLogout={handleLogout}>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="withdrawals" element={<Withdrawals />} />
        <Route path="deposits" element={<Deposits />} />
        <Route path="ads" element={<Ads />} />
        <Route path="spin-wheel" element={<SpinWheel />} />
        <Route path="activities" element={<Activities />} />
        <Route path="admins" element={<AdminsPage />} />
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>
    </AdminLayout>
  );
};

export default AdminPanel;
