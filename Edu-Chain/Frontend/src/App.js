import StudentProjects from './pages/student/StudentProjects';
import StudentPlacement from './pages/student/StudentPlacement';import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentOverview from './pages/student/StudentOverview';
import StudentProfile from './pages/student/StudentProfile';
import StudentAcademic from './pages/student/StudentAcademic';
import StudentDocuments from './pages/student/StudentDocuments';
import StudentResume from './pages/student/StudentResume';
import StudentNotifications from './pages/student/StudentNotifications';
import AdminOverview from './pages/admin/AdminOverview';
import AdminVerify from './pages/admin/AdminVerify';
import AdminStudents from './pages/admin/AdminStudents';
import PlacementOverview from './pages/placement/PlacementOverview';
import PlacementStudents from './pages/placement/PlacementStudents';
import PlacementDrives from './pages/placement/PlacementDrives';
import VerifyPage from './pages/VerifyCredential';

function DashboardLayout({ role, name, onLogout, children, title, subtitle }) {
  return (
    <div className="app-layout">
      <Sidebar role={role} name={name} onLogout={onLogout} />
      <div className="main-content">
        <Topbar title={title} subtitle={subtitle} name={name} />
        <div className="page-content">{children}</div>
      </div>
    </div>
  );
}

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [role,  setRole]  = useState(localStorage.getItem('role'));
  const [name,  setName]  = useState(localStorage.getItem('userName'));

  const handleLogin = (newToken, userRole, userName) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('role', userRole);
    localStorage.setItem('userName', userName || '');
    setToken(newToken); setRole(userRole); setName(userName);
  };

  const handleLogout = () => {
    localStorage.clear();
    setToken(null); setRole(null); setName(null);
  };

  const wrap = (Component, title, subtitle) => (
    <DashboardLayout role={role} name={name} onLogout={handleLogout} title={title} subtitle={subtitle}>
      <Component />
    </DashboardLayout>
  );

  return (
    <Router>
      <Routes>
        <Route path="/"        element={<Landing />} />
        <Route path="/verify"  element={<VerifyPage />} />
        <Route path="/login"   element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/student/projects" element={token && role==='student' ? wrap(StudentProjects,'My Projects','Academic and personal projects') : <Navigate to="/login"/>} />
        <Route path="/student/placement" element={token && role==='student' ? wrap(StudentPlacement,'Placement Status','Your placement journey') : <Navigate to="/login"/>} />
        {/* Student routes */}
        <Route path="/student" element={token && role==='student' ? wrap(StudentOverview,'Student Dashboard',`Welcome back, ${name}`) : <Navigate to="/login"/>} />
        <Route path="/student/profile" element={token && role==='student' ? wrap(StudentProfile,'Personal Information','Manage your profile details') : <Navigate to="/login"/>} />
        <Route path="/student/academic" element={token && role==='student' ? wrap(StudentAcademic,'Academic Records','Semester-wise performance') : <Navigate to="/login"/>} />
        <Route path="/student/documents" element={token && role==='student' ? wrap(StudentDocuments,'My Documents','Uploaded & verified documents') : <Navigate to="/login"/>} />
        <Route path="/student/resume" element={token && role==='student' ? wrap(StudentResume,'Resume & Skills','Manage your career profile') : <Navigate to="/login"/>} />
        <Route path="/student/notifications" element={token && role==='student' ? wrap(StudentNotifications,'Notifications','Placement alerts & updates') : <Navigate to="/login"/>} />

        {/* Admin routes */}
        <Route path="/admin" element={token && role==='admin' ? wrap(AdminOverview,'Admin Dashboard','Institution management portal') : <Navigate to="/login"/>} />
        <Route path="/admin/verify" element={token && role==='admin' ? wrap(AdminVerify,'Verify Documents','Review and approve submissions') : <Navigate to="/login"/>} />
        <Route path="/admin/students" element={token && role==='admin' ? wrap(AdminStudents,'Student Management','All registered students') : <Navigate to="/login"/>} />

        {/* Placement routes */}
        <Route path="/placement" element={token && role==='employer' ? wrap(PlacementOverview,'Placement Cell','Campus recruitment dashboard') : <Navigate to="/login"/>} />
        <Route path="/placement/students" element={token && role==='employer' ? wrap(PlacementStudents,'Student List','Filter and manage students') : <Navigate to="/login"/>} />
        <Route path="/placement/drives" element={token && role==='employer' ? wrap(PlacementDrives,'Company Drives','Manage placement drives') : <Navigate to="/login"/>} />
      </Routes>
    </Router>
  );
}
