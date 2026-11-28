import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../../utils/constants';

export default function StudentPlacement() {
  const [profile, setProfile] = useState({});
  const [drives,  setDrives]  = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      axios.get(`${API_URL}/students/profile/${payload.walletAddress}`)
        .then(r => setProfile(r.data));
      axios.get(`${API_URL}/students/drives`)
        .then(r => setDrives(r.data));
    } catch(e) {}
}, [token]);
  const statusConfig = {
    eligible:       { color:'badge-blue',   label:'Eligible for Placement' },
    placed:         { color:'badge-green',  label:'Placed' },
    ineligible:     { color:'badge-red',    label:'Not Eligible' },
    not_applicable: { color:'badge-gray',   label:'Not Applicable' },
  };

  const sc = statusConfig[profile.placementStatus] || statusConfig.eligible;

  return (
    <div>
      {/* Status banner */}
      <div style={{background: profile.placementStatus==='placed' ? '#ECFDF5' : '#EEF2FF', border:`1px solid ${profile.placementStatus==='placed'?'#BBF7D0':'#BFDBFE'}`, borderRadius:'12px', padding:'24px', marginBottom:'24px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'12px'}}>
        <div>
          <div style={{fontWeight:800, fontSize:'18px', color:'#0F172A', marginBottom:'4px'}}>
            {profile.placementStatus==='placed' ? '🎉 Congratulations! You are Placed' : '💼 Placement Status'}
          </div>
          <span className={`badge ${sc.color}`} style={{fontSize:'13px'}}>{sc.label}</span>
        </div>
        {profile.placementStatus==='placed' && (
          <div style={{textAlign:'right'}}>
            <div style={{fontWeight:800, fontSize:'22px', color:'#059669'}}>{profile.placedPackage||'—'}</div>
            <div style={{fontSize:'13px', color:'#64748B'}}>{profile.placedCompany}</div>
          </div>
        )}
      </div>

      <div className="two-col">
        {/* Eligibility criteria */}
        <div className="card">
          <div className="card-header"><div className="card-title">✅ Your Eligibility Profile</div></div>
          <div className="card-body">
            {[
              { label:'CGPA',         val: profile.cgpa||0,        pass: (profile.cgpa||0)>=6.0,  req:'Min 6.0' },
              { label:'Attendance',   val: '87%',                  pass: true,                     req:'Min 75%' },
              { label:'Active Backlogs', val: 0,                   pass: true,                     req:'Zero backlogs' },
              { label:'Resume',       val: profile.resumeUrl?'Uploaded':'Not uploaded', pass:!!profile.resumeUrl, req:'Required' },
            ].map((item,i) => (
              <div key={i} style={{display:'flex', alignItems:'center', justifyContent:'space-between', padding:'10px 0', borderBottom:'1px solid #F1F5F9'}}>
                <div>
                  <div style={{fontSize:'13px', fontWeight:600}}>{item.label}</div>
                  <div style={{fontSize:'11px', color:'var(--muted)'}}>Required: {item.req}</div>
                </div>
                <div style={{display:'flex', alignItems:'center', gap:'8px'}}>
                  <span style={{fontSize:'13px', fontWeight:700}}>{item.val}</span>
                  <span style={{fontSize:'16px'}}>{item.pass ? '✅' : '❌'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active drives */}
        <div className="card">
          <div className="card-header"><div className="card-title">🏢 Active Placement Drives</div></div>
          <div className="card-body" style={{padding:'0'}}>
            {drives.filter(d=>d.status!=='completed').length === 0
              ? <div className="empty-state"><p>No active drives currently</p></div>
              : drives.filter(d=>d.status!=='completed').map((d,i) => (
                <div key={i} style={{padding:'12px 16px', borderBottom:'1px solid #F1F5F9'}}>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'6px'}}>
                    <div style={{fontWeight:700, fontSize:'13px'}}>{d.companyName}</div>
                    <span className={`badge badge-${d.status==='active'?'green':'amber'}`}>{d.status}</span>
                  </div>
                  <div style={{fontSize:'12px', color:'var(--muted)'}}>
                    {d.roleOffered} · {d.ctc} · Min CGPA {d.minCgpa}
                  </div>
                  <div style={{fontSize:'11px', color:'var(--muted)', marginTop:'4px'}}>
                    📅 {d.driveDate||'Date TBD'} · {d.driveMode}
                  </div>
                  {(profile.cgpa||0) >= d.minCgpa
                    ? <span className="badge badge-green" style={{marginTop:'6px', fontSize:'11px'}}>✓ You are eligible</span>
                    : <span className="badge badge-red"   style={{marginTop:'6px', fontSize:'11px'}}>✗ CGPA below requirement</span>
                  }
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
}
