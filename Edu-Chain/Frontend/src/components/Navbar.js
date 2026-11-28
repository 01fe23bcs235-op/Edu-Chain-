import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ token, role, onLogout }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={s.nav}>
      <div style={s.inner}>
        <Link to="/" style={s.brand}>
          <span style={s.brandIcon}>⛓️</span>
          <span>Edu<span style={{color:'#3b4fd8'}}>Chain</span></span>
        </Link>

        <div style={s.links}>
          <Link to="/" style={{...s.link, ...(isActive('/') ? s.activeLink : {})}}>Home</Link>
          <Link to="/verify" style={{...s.link, ...(isActive('/verify') ? s.activeLink : {})}}>Verify</Link>
          {token && role === 'admin' &&
            <Link to="/admin" style={{...s.link, ...(isActive('/admin') ? s.activeLink : {})}}>Dashboard</Link>}
          {token && role === 'student' &&
            <Link to="/student" style={{...s.link, ...(isActive('/student') ? s.activeLink : {})}}>My Records</Link>}
          {token && role === 'employer' &&
  <Link to="/placement" style={{...s.link, ...(isActive('/placement') ? s.activeLink : {})}}>Placement Cell</Link>}
        </div>

        <div style={s.actions}>
          {!token ? <>
            <Link to="/login" style={s.loginBtn}>Login</Link>
            <Link to="/register" style={s.registerBtn}>Get Started</Link>
          </> : <>
            <span style={s.roleTag}>{role?.toUpperCase()}</span>
            <button style={s.logoutBtn} onClick={onLogout}>Logout</button>
          </>}
        </div>
      </div>
    </nav>
  );
}

const s = {
  nav: { position:'sticky', top:0, zIndex:100, background:'rgba(10,14,26,0.95)', backdropFilter:'blur(20px)', borderBottom:'1px solid rgba(255,255,255,0.08)', padding:'0 32px' },
  inner: { maxWidth:'1200px', margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between', height:'64px' },
  brand: { display:'flex', alignItems:'center', gap:'8px', textDecoration:'none', color:'white', fontWeight:700, fontSize:'20px' },
  brandIcon: { fontSize:'22px' },
  links: { display:'flex', gap:'4px' },
  link: { color:'#94a3b8', textDecoration:'none', padding:'6px 14px', borderRadius:'8px', fontSize:'14px', fontWeight:500, transition:'all 0.2s' },
  activeLink: { color:'white', background:'rgba(59,79,216,0.2)' },
  actions: { display:'flex', alignItems:'center', gap:'12px' },
  loginBtn: { color:'#94a3b8', textDecoration:'none', padding:'8px 16px', fontSize:'14px', fontWeight:500 },
  registerBtn: { background:'linear-gradient(135deg,#3b4fd8,#6366f1)', color:'white', textDecoration:'none', padding:'8px 18px', borderRadius:'10px', fontSize:'14px', fontWeight:600 },
  roleTag: { background:'rgba(59,79,216,0.2)', color:'#818cf8', padding:'4px 12px', borderRadius:'20px', fontSize:'12px', fontWeight:700, letterSpacing:'1px' },
  logoutBtn: { background:'rgba(239,68,68,0.15)', color:'#f87171', border:'1px solid rgba(239,68,68,0.3)', padding:'7px 16px', borderRadius:'8px', fontSize:'13px' }
};
