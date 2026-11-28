import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../utils/constants';

export default function Login({ onLogin }) {
  const [form, setForm]     = useState({ email:'', password:'' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handle = async () => {
    setLoading(true); setError('');
    try {
      const res = await axios.post(`${API_URL}/auth/login`, form);
      onLogin(res.data.token, res.data.role, res.data.name);
      navigate(res.data.role==='admin' ? '/admin' : res.data.role==='employer' ? '/placement' : '/student');
    } catch(err) { setError(err.response?.data?.message||'Login failed'); }
    setLoading(false);
  };

  return (
    <div style={{minHeight:'100vh', background:'#F5F7FA', display:'flex', alignItems:'center', justifyContent:'center', padding:'24px'}}>
      <div style={{width:'100%', maxWidth:'400px'}}>

        {/* Logo */}
        <div style={{textAlign:'center', marginBottom:'28px'}}>
          <div style={{width:'44px', height:'44px', background:'#0B3D91', borderRadius:'10px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4px', padding:'9px', margin:'0 auto 12px'}}>
            <div style={{background:'white', borderRadius:'2px'}}/><div style={{background:'white', borderRadius:'2px'}}/>
            <div style={{background:'white', borderRadius:'2px'}}/><div style={{background:'white', borderRadius:'2px'}}/>
          </div>
          <h1 style={{fontSize:'22px', fontWeight:800, color:'#0F172A', marginBottom:'4px'}}>Welcome Back</h1>
          <p style={{fontSize:'13px', color:'#64748B'}}>Sign in to your EduChain account</p>
        </div>

        {/* Card */}
        <div style={{background:'white', border:'1px solid #DDE3EC', borderRadius:'12px', padding:'32px'}}>
          {error && <div style={{background:'#FEF2F2', border:'1px solid #FECACA', color:'#991B1B', padding:'10px 14px', borderRadius:'8px', fontSize:'13px', marginBottom:'16px'}}>{error}</div>}

          <div style={{marginBottom:'16px'}}>
            <label style={{display:'block', fontSize:'12px', fontWeight:700, color:'#64748B', textTransform:'uppercase', letterSpacing:'0.4px', marginBottom:'6px'}}>Email Address</label>
            <input style={{width:'100%', padding:'10px 12px', border:'1px solid #DDE3EC', borderRadius:'8px', fontSize:'13px', outline:'none', boxSizing:'border-box'}}
              placeholder="you@example.com" value={form.email}
              onChange={e=>setForm({...form,email:e.target.value})}
              onKeyDown={e=>e.key==='Enter'&&handle()}/>
          </div>

          <div style={{marginBottom:'20px'}}>
            <label style={{display:'block', fontSize:'12px', fontWeight:700, color:'#64748B', textTransform:'uppercase', letterSpacing:'0.4px', marginBottom:'6px'}}>Password</label>
            <input type="password" style={{width:'100%', padding:'10px 12px', border:'1px solid #DDE3EC', borderRadius:'8px', fontSize:'13px', outline:'none', boxSizing:'border-box'}}
              placeholder="••••••••" value={form.password}
              onChange={e=>setForm({...form,password:e.target.value})}
              onKeyDown={e=>e.key==='Enter'&&handle()}/>
          </div>

          <button style={{width:'100%', padding:'11px', background:'#0B3D91', color:'white', border:'none', borderRadius:'8px', fontSize:'14px', fontWeight:700, cursor:'pointer'}}
            onClick={handle} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In →'}
          </button>
        </div>

        <p style={{textAlign:'center', fontSize:'13px', color:'#64748B', marginTop:'16px'}}>
          Don't have an account? <Link to="/register" style={{color:'#0B3D91', fontWeight:700, textDecoration:'none'}}>Register here</Link>
        </p>
        <p style={{textAlign:'center', fontSize:'13px', color:'#64748B', marginTop:'8px'}}>
          <Link to="/verify" style={{color:'#64748B', textDecoration:'none'}}>← Verify a certificate without logging in</Link>
        </p>
      </div>
    </div>
  );
}
