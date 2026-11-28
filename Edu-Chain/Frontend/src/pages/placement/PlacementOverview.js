import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../../utils/constants';

export default function PlacementOverview() {
  const [students, setStudents] = useState([]);
  const [drives,   setDrives]   = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get(`${API_URL}/students/all`,{ headers:{ Authorization:`Bearer ${token}` }}).then(r=>setStudents(r.data)).catch(()=>{});
    axios.get(`${API_URL}/students/drives`).then(r=>setDrives(r.data)).catch(()=>{});
  }, []);

  const placed    = students.filter(s=>s.placementStatus==='placed').length;
  const eligible  = students.filter(s=>s.placementStatus==='eligible').length;
  const highCgpa  = students.filter(s=>s.cgpa>=8.5).length;

  return (
    <div>
      <div className="stats-grid">
        <div className="stat-card blue"><div className="stat-val">{students.length}</div><div className="stat-label">Total Students</div></div>
        <div className="stat-card green"><div className="stat-val">{placed}</div><div className="stat-label">Placed</div><div className="stat-sub up">{students.length?Math.round((placed/students.length)*100):0}%</div></div>
        <div className="stat-card amber"><div className="stat-val">{eligible}</div><div className="stat-label">Eligible</div></div>
        <div className="stat-card purple"><div className="stat-val">{drives.length}</div><div className="stat-label">Drives</div></div>
        <div className="stat-card blue"><div className="stat-val">{highCgpa}</div><div className="stat-label">CGPA ≥ 8.5</div></div>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-header"><div className="card-title">🏢 Recent Drives</div></div>
          <div className="card-body" style={{padding:'0'}}>
            {drives.length === 0
              ? <div className="empty-state"><p>No drives created yet</p></div>
              : drives.slice(0,5).map((d,i) => (
                <div key={i} style={{display:'flex',alignItems:'center',gap:'10px',padding:'10px 16px',borderBottom:'1px solid #F1F5F9'}}>
                  <div style={{width:'36px',height:'36px',borderRadius:'8px',background:'var(--primary-pale)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:'11px',color:'var(--primary)'}}>
                    {d.companyName?.slice(0,3).toUpperCase()}
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:600,fontSize:'13px'}}>{d.companyName} — {d.roleOffered}</div>
                    <div style={{fontSize:'11px',color:'var(--muted)'}}>{d.ctc} · Min CGPA {d.minCgpa}</div>
                  </div>
                  <span className={`badge badge-${d.status==='active'?'green':d.status==='upcoming'?'amber':'gray'}`}>{d.status}</span>
                </div>
              ))
            }
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">🎓 Top Students by CGPA</div></div>
          <div className="card-body" style={{padding:'0'}}>
            {students.sort((a,b)=>b.cgpa-a.cgpa).slice(0,6).map((s,i) => (
              <div key={i} style={{display:'flex',alignItems:'center',gap:'10px',padding:'8px 16px',borderBottom:'1px solid #F1F5F9'}}>
                <div style={{width:'22px',height:'22px',borderRadius:'50%',background:i<3?'#F59E0B':'var(--bg)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'10px',fontWeight:700,color:i<3?'white':'var(--muted)'}}>
                  {i+1}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:600,fontSize:'13px'}}>{s.name}</div>
                  <div style={{fontSize:'11px',color:'var(--muted)'}}>{s.branch} · Sem {s.semester}</div>
                </div>
                <span style={{fontWeight:800,color:'var(--primary)',fontSize:'14px'}}>{s.cgpa}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
