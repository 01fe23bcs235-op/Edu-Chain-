import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../utils/constants';

export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'student', walletAddress:'', cgpa:'', semester:'1', branch:'' });
  const [msg, setMsg]   = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handle = async () => {
    setLoading(true);
    try {
      await axios.post(`${API_URL}/auth/register`, form);
      setMsg('success');
      setTimeout(()=>navigate('/login'), 2000);
    } catch(err) { setMsg(err.response?.data?.message||'Registration failed'); }
    setLoading(false);
  };

  const roles = [
    { value:'student',  label:'Student',          icon:'🎓', desc:'View & share records' },
    { value:'employer', label:'Placement Cell',    icon:'💼', desc:'Manage placements' },
    { value:'admin',    label:'Institution Admin', icon:'🏛️', desc:'Issue & verify records' },
  ];

  const F = ({ label, fkey, type='text', placeholder='' }) => (
    <div style={{marginBottom:'14px'}}>
      <label style={{display:'block', fontSize:'12px', fontWeight:700, color:'#64748B', textTransform:'uppercase', letterSpacing:'0.4px', marginBottom:'5px'}}>{label}</label>
      <input type={type} placeholder={placeholder}
        style={{width:'100%', padding:'9px 12px', border:'1px solid #DDE3EC', borderRadius:'8px', fontSize:'13px', outline:'none', boxSizing:'border-box', background:'white'}}
        value={form[fkey]||''} onChange={e=>setForm({...form,[fkey]:e.target.value})}/>
    </div>
  );

  return (
    <div style={{minHeight:'100vh', background:'#F5F7FA', display:'flex', alignItems:'center', justifyContent:'center', padding:'24px'}}>
      <div style={{width:'100%', maxWidth:'520px'}}>

        <div style={{textAlign:'center', marginBottom:'24px'}}>
          <div style={{width:'44px', height:'44px', background:'#0B3D91', borderRadius:'10px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4px', padding:'9px', margin:'0 auto 12px'}}>
            <div style={{background:'white', borderRadius:'2px'}}/><div style={{background:'white', borderRadius:'2px'}}/>
            <div style={{background:'white', borderRadius:'2px'}}/><div style={{background:'white', borderRadius:'2px'}}/>
          </div>
          <h1 style={{fontSize:'22px', fontWeight:800, color:'#0F172A', marginBottom:'4px'}}>Create Account</h1>
          <p style={{fontSize:'13px', color:'#64748B'}}>Join EduChain University Portal</p>
        </div>

        <div style={{background:'white', border:'1px solid #DDE3EC', borderRadius:'12px', padding:'28px'}}>
          {msg==='success' && <div style={{background:'#ECFDF5', border:'1px solid #BBF7D0', color:'#166534', padding:'10px 14px', borderRadius:'8px', fontSize:'13px', marginBottom:'16px', textAlign:'center'}}>✅ Account created! Redirecting to login...</div>}
          {msg && msg!=='success' && <div style={{background:'#FEF2F2', border:'1px solid #FECACA', color:'#991B1B', padding:'10px 14px', borderRadius:'8px', fontSize:'13px', marginBottom:'16px'}}>{msg}</div>}

          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px'}}>
            <F label="Full Name"    fkey="name"  placeholder="Jane Smith" />
            <F label="Email"        fkey="email" placeholder="you@example.com" />
          </div>
          <F label="Password"       fkey="password" type="password" placeholder="Min 6 characters" />
          <F label="Wallet Address" fkey="walletAddress" placeholder="0x..." />

          {/* Role selector */}
          <div style={{marginBottom:'16px'}}>
            <label style={{display:'block', fontSize:'12px', fontWeight:700, color:'#64748B', textTransform:'uppercase', letterSpacing:'0.4px', marginBottom:'8px'}}>I am a...</label>
            <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'8px'}}>
              {roles.map(r => (
                <div key={r.value}
                  style={{padding:'12px 8px', borderRadius:'9px', border:`1.5px solid ${form.role===r.value?'#0B3D91':'#DDE3EC'}`, background:form.role===r.value?'#EEF2FF':'white', cursor:'pointer', textAlign:'center', transition:'all 0.15s'}}
                  onClick={()=>setForm({...form,role:r.value})}>
                  <div style={{fontSize:'20px', marginBottom:'4px'}}>{r.icon}</div>
                  <div style={{fontWeight:700, fontSize:'12px', color:form.role===r.value?'#0B3D91':'#374151'}}>{r.label}</div>
                  <div style={{fontSize:'10px', color:'#94A3B8', marginTop:'2px'}}>{r.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Student extra fields */}
          {form.role === 'student' && (
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'10px'}}>
              <F label="CGPA"     fkey="cgpa"     type="number" placeholder="8.5" />
              <F label="Semester" fkey="semester" type="number" placeholder="6"   />
              <F label="Branch"   fkey="branch"   placeholder="CSE" />
            </div>
          )}

          <button style={{width:'100%', padding:'11px', background:'#0B3D91', color:'white', border:'none', borderRadius:'8px', fontSize:'14px', fontWeight:700, cursor:'pointer', marginTop:'4px'}}
            onClick={handle} disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account →'}
          </button>
        </div>

        <p style={{textAlign:'center', fontSize:'13px', color:'#64748B', marginTop:'14px'}}>
          Already have an account? <Link to="/login" style={{color:'#0B3D91', fontWeight:700, textDecoration:'none'}}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
