import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../../utils/constants';

export default function AdminOverview() {
  const [stats, setStats]   = useState({});
  const [pending, setPending] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get(`${API_URL}/credentials/stats/platform`)
      .then(r => setStats(r.data));
    axios.get(`${API_URL}/students/documents/admin/pending`,
      { headers:{ Authorization:`Bearer ${token}` }})
      .then(r => setPending(r.data)).catch(()=>{});
  }, []);

  return (
    <div>
      <div className="stats-grid">
        <div className="stat-card blue"><div className="stat-val">{stats.total||0}</div><div className="stat-label">Total Records</div><div className="stat-sub up">On blockchain</div></div>
        <div className="stat-card amber"><div className="stat-val">{pending.length}</div><div className="stat-label">Pending Verifications</div><div className="stat-sub down">Needs review</div></div>
        <div className="stat-card green"><div className="stat-val">{stats.academic||0}</div><div className="stat-label">Academic Records</div></div>
        <div className="stat-card purple"><div className="stat-val">{stats.health||0}</div><div className="stat-label">Health Records</div></div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">⏳ Recent Pending Documents</div>
          <span className="badge badge-amber">{pending.length} pending</span>
        </div>
        <div className="card-body" style={{padding:'0'}}>
          {pending.length === 0
            ? <div className="empty-state"><h3>All caught up!</h3><p>No pending documents to verify</p></div>
            : <table className="data-table">
                <thead><tr><th>Student</th><th>Document</th><th>Uploaded</th><th>Status</th></tr></thead>
                <tbody>
                  {pending.slice(0,8).map((d,i) => (
                    <tr key={i}>
                      <td><div style={{fontWeight:600}}>{d.studentName||d.studentUsn||'Student'}</div><div style={{fontSize:'11px',color:'var(--muted)'}}>{d.studentWallet?.slice(0,10)}...</div></td>
                      <td>{d.docTitle}</td>
                      <td>{new Date(d.createdAt).toLocaleDateString()}</td>
                      <td><span className="badge badge-amber">Pending Review</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
          }
        </div>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-header"><div className="card-title">⛓ Blockchain Stats</div></div>
          <div className="card-body">
            {[
              { label:'Academic Records', val:stats.academic||0, color:'var(--primary)' },
              { label:'Health Records',   val:stats.health||0,   color:'var(--success)' },
              { label:'Identity Docs',    val:stats.identity||0, color:'var(--warning)' },
              { label:'Employment',       val:stats.employment||0,color:'#7C3AED' },
              { label:'Licenses',         val:stats.license||0,  color:'var(--danger)' },
            ].map((item,i) => (
              <div key={i} style={{marginBottom:'10px'}}>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:'13px',marginBottom:'4px'}}>
                  <span>{item.label}</span><strong>{item.val}</strong>
                </div>
                <div className="progress-wrap">
                  <div className="progress-fill" style={{width:`${Math.min((item.val/(stats.total||1))*100,100)}%`, background:item.color}}/>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title">📋 Quick Actions</div></div>
          <div className="card-body">
            {[
              { label:'Issue Academic Record', path:'/admin/records', color:'btn-primary' },
              { label:'Verify Pending Docs',   path:'/admin/verify',  color:'btn-success' },
              { label:'View All Students',     path:'/admin/students',color:'btn-outline' },
              { label:'Blockchain Audit Log',  path:'/admin/blockchain',color:'btn-ghost' },
            ].map((a,i) => (
              <a key={i} href={a.path} style={{display:'block',marginBottom:'8px'}}>
                <button className={`btn ${a.color}`} style={{width:'100%'}}>{a.label}</button>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
