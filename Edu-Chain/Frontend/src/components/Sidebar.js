import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV = {
  admin: [
    { group: 'Main', items: [
      { path: '/admin',          icon: '📊', label: 'Overview' },
      { path: '/admin/verify',   icon: '✅', label: 'Verify Documents', badge: '18' },
      { path: '/admin/students', icon: '👥', label: 'Students' },
      { path: '/admin/records',  icon: '📋', label: 'Issue Records' },
    ]},
    { group: 'Blockchain', items: [
      { path: '/admin/blockchain', icon: '⛓', label: 'Audit Log' },
      { path: '/admin/qr',         icon: '🔲', label: 'QR Verification' },
    ]},
    { group: 'System', items: [
      { path: '/admin/analytics', icon: '📈', label: 'Analytics' },
    ]},
  ],
student: [
    { group: 'My Profile', items: [
      { path: '/student',           icon: '🏠', label: 'Overview' },
      { path: '/student/profile',   icon: '👤', label: 'Personal Info' },
      { path: '/student/academic',  icon: '🎓', label: 'Academic Records' },
      { path: '/student/documents', icon: '📄', label: 'My Documents' },
    ]},
    { group: 'Career', items: [
      { path: '/student/resume',    icon: '📝', label: 'Resume & Skills' },
      { path: '/student/projects',  icon: '💻', label: 'Projects' },
      { path: '/student/placement', icon: '💼', label: 'Placement Status' },
    ]},
    { group: 'Alerts', items: [
      { path: '/student/notifications', icon: '🔔', label: 'Notifications' },
    ]},
     ],
  employer: [
    { group: 'Placement', items: [
      { path: '/placement',          icon: '📊', label: 'Overview' },
      { path: '/placement/students', icon: '👥', label: 'Student List' },
      { path: '/placement/drives',   icon: '🏢', label: 'Company Drives', badge: '2' },
      { path: '/placement/tracker',  icon: '📅', label: 'Interview Tracker' },
    ]},
    { group: 'Reports', items: [
      { path: '/placement/analytics', icon: '📈', label: 'Analytics' },
      { path: '/placement/notify',    icon: '🔔', label: 'Notifications' },
    ]},
  ],
};

export default function Sidebar({ role, name, onLogout }) {
  const location = useLocation();
  const navGroups = NAV[role] || NAV.student;

  const roleLabels = { admin: 'Institution Admin', student: 'Student', employer: 'Placement Cell' };

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">
          <div className="logo-grid">
            <div className="logo-dot"/><div className="logo-dot"/>
            <div className="logo-dot"/><div className="logo-dot"/>
          </div>
        </div>
        <div>
          <div className="logo-text">EduChain</div>
          <div className="logo-sub">University Portal</div>
        </div>
      </div>

      <div className="sidebar-user">
        <div className="sidebar-user-role">{roleLabels[role] || role}</div>
        <div className="sidebar-user-name">{name || 'User'}</div>
      </div>

      <div className="nav-section">
        {navGroups.map((group, gi) => (
          <div key={gi}>
            <div className="nav-group-label">{group.group}</div>
            {group.items.map((item, ii) => (
              <Link key={ii} to={item.path}
                className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}>
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </Link>
            ))}
          </div>
        ))}
      </div>

      <div style={{padding:'12px', borderTop:'1px solid rgba(255,255,255,0.1)'}}>
        <button onClick={onLogout} className="nav-item"
          style={{width:'100%', background:'none', border:'none', cursor:'pointer', color:'rgba(255,255,255,0.6)'}}>
          <span className="nav-icon">🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
