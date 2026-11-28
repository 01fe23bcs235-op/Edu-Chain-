import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL, RECORD_TYPES } from '../../utils/constants';
import { Link } from 'react-router-dom';

export default function StudentOverview() {
  const [profile, setProfile]     = useState({});
  const [records, setRecords]     = useState([]);
  const [academic, setAcademic]   = useState([]);
  const [notifs, setNotifs]       = useState([]);
  const token  = localStorage.getItem('token');

  useEffect(() => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const wallet  = payload.walletAddress;
      if (!wallet) return;
      axios.get(`${API_URL}/students/profile/${wallet}`)
        .then(r => setProfile(r.data));
      axios.get(`${API_URL}/credentials/student/${wallet}`)
        .then(r => setRecords(r.data));
      axios.get(`${API_URL}/students/academic/${wallet}`)
        .then(r => setAcademic(r.data));
      axios.get(`${API_URL}/students/notifications/${wallet}`,
        { headers:{ Authorization:`Bearer ${token}` }})
        .then(r => setNotifs(r.data));
    } catch(e) {}
  }, []);

  const latestCgpa = academic.length ? academic[academic.length-1].cgpa : profile.cgpa || 0;
  const unread = notifs.filter(n => !n.isRead).length;

  return (
    <div>
      {/* Welcome banner */}
      <div style={{background:'linear-gradient(135deg,#0B3D91,#2F80ED)', borderRadius:'12px', padding:'24px', color:'white', marginBottom:'24px', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div>
          <h2 style={{fontSize:'22px', fontWeight:800, marginBottom:'4px'}}>Welcome back, {profile.name || 'Student'} 👋</h2>
          <p style={{opacity:0.8, fontSize:'14px'}}>{profile.branch || 'Department'} · Semester {profile.semester} · {profile.usn || 'USN not set'}</p>
        </div>
        <div style={{textAlign:'right'}}>
          <div style={{fontSize:'36px', fontWeight:900}}>{latestCgpa || '—'}</div>
          <div style={{fontSize:'12px', opacity:0.7}}>Current CGPA</div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-val">{latestCgpa || '—'}</div>
          <div className="stat-label">CGPA</div>
          <div className="stat-sub neutral">Semester {profile.semester}</div>
        </div>
        <div className="stat-card green">
          <div className="stat-val">{records.filter(r=>r.isValid).length}</div>
          <div className="stat-label">Verified Records</div>
          <div className="stat-sub up">On blockchain</div>
        </div>
        <div className="stat-card amber">
          <div className="stat-val">{academic.length ? academic[academic.length-1].attendance+'%' : '—'}</div>
          <div className="stat-label">Attendance</div>
          <div className="stat-sub neutral">Current sem</div>
        </div>
        <div className="stat-card red">
          <div className="stat-val">{academic.reduce((a,r)=>a+r.backlogs,0)}</div>
          <div className="stat-label">Active Backlogs</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-val">{unread}</div>
          <div className="stat-label">Notifications</div>
          <div className="stat-sub down">{unread > 0 ? 'Unread' : 'All read'}</div>
        </div>
      </div>

      <div className="two-col">
        {/* Recent credentials */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">🏆 Recent Credentials</div>
            <Link to="/student/documents" style={{fontSize:'12px', color:'var(--primary)'}}>View all</Link>
          </div>
          <div className="card-body" style={{padding:'8px 0'}}>
            {records.length === 0
              ? <div className="empty-state"><p>No credentials yet</p></div>
              : records.slice(0,4).map((rec,i) => {
                const rt = RECORD_TYPES[rec.recordType] || RECORD_TYPES.academic;
                return (
                  <div key={i} style={{display:'flex', alignItems:'center', gap:'10px', padding:'10px 16px', borderBottom:'1px solid #F1F5F9'}}>
                    <div style={{width:'32px', height:'32px', borderRadius:'8px', background:rt.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'16px'}}>{rt.icon}</div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:'13px', fontWeight:600}}>{rec.degree||rec.recordTitle||rec.jobTitle||rec.licenseType||'Record'}</div>
                      <div style={{fontSize:'11px', color:'var(--muted)'}}>{rec.institution||rec.hospital||rec.issuedBy}</div>
                    </div>
                    <span className={`badge ${rec.isValid?'badge-green':'badge-red'}`}>{rec.isValid?'✓ Valid':'Revoked'}</span>
                  </div>
                );
              })
            }
          </div>
        </div>

        {/* Academic summary */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">📚 Academic Summary</div>
            <Link to="/student/academic" style={{fontSize:'12px', color:'var(--primary)'}}>View details</Link>
          </div>
          <div className="card-body" style={{padding:'8px 0'}}>
            {academic.length === 0
              ? <div className="empty-state"><p>No academic records yet</p></div>
              : <table className="data-table">
                  <thead><tr><th>Sem</th><th>SGPA</th><th>CGPA</th><th>Attend</th><th>Status</th></tr></thead>
                  <tbody>
                    {academic.map((r,i) => (
                      <tr key={i}>
                        <td><strong>{r.semester}</strong></td>
                        <td>{r.sgpa}</td>
                        <td>{r.cgpa}</td>
                        <td>{r.attendance}%</td>
                        <td><span className={`badge badge-${r.resultStatus==='pass'?'green':r.resultStatus==='fail'?'red':'amber'}`}>{r.resultStatus}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            }
          </div>
        </div>
      </div>

      {/* Notifications preview */}
      {notifs.length > 0 && (
        <div className="card">
          <div className="card-header">
            <div className="card-title">🔔 Recent Notifications</div>
            <Link to="/student/notifications" style={{fontSize:'12px', color:'var(--primary)'}}>View all</Link>
          </div>
          <div className="card-body" style={{padding:'8px 0'}}>
            {notifs.slice(0,3).map((n,i) => (
              <div key={i} style={{display:'flex', alignItems:'flex-start', gap:'10px', padding:'10px 16px', borderBottom:'1px solid #F1F5F9', background:n.isRead?'white':'#EFF6FF'}}>
                <div style={{fontSize:'18px'}}>{n.type==='shortlist'?'🎯':n.type==='interview'?'📅':n.type==='offer'?'🎉':'📢'}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:'13px', fontWeight:n.isRead?400:600}}>{n.message}</div>
                  <div style={{fontSize:'11px', color:'var(--muted)', marginTop:'2px'}}>From: {n.sentBy} · {new Date(n.createdAt).toLocaleDateString()}</div>
                </div>
                {!n.isRead && <span className="badge badge-blue">New</span>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
