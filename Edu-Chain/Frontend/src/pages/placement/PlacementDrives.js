import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../../utils/constants';

export default function PlacementDrives() {
  const [drives, setDrives]   = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]       = useState({ companyName:'', roleOffered:'', ctc:'', minCgpa:7.0, driveDate:'', location:'', jobType:'full_time', driveMode:'offline', description:'' });
  const [msg, setMsg]         = useState('');
  const token = localStorage.getItem('token');

  const load = () => axios.get(`${API_URL}/students/drives`)
    .then(r=>setDrives(r.data)).catch(()=>{});

  useEffect(()=>{ load(); },[]);

  const createDrive = async () => {
    try {
      await axios.post(`${API_URL}/students/drives`, form,
        { headers:{ Authorization:`Bearer ${token}` }});
      setMsg('✅ Drive created!');
      setShowForm(false);
      load();
    } catch { setMsg('❌ Failed'); }
  };

  const statusColor = { upcoming:'amber', active:'green', completed:'gray' };

  return (
    <div>
      {msg && <div className={`alert ${msg.includes('✅')?'alert-success':'alert-error'}`}>{msg}</div>}

      <div style={{display:'flex',justifyContent:'flex-end',marginBottom:'16px'}}>
        <button className="btn btn-primary" onClick={()=>setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Create Drive'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{marginBottom:'16px'}}>
          <div className="card-header"><div className="card-title">🏢 Create Placement Drive</div></div>
          <div className="card-body">
            <div className="two-col">
              <div className="form-group"><label className="form-label">Company Name</label><input className="form-input" value={form.companyName} onChange={e=>setForm({...form,companyName:e.target.value})}/></div>
              <div className="form-group"><label className="form-label">Role Offered</label><input className="form-input" value={form.roleOffered} onChange={e=>setForm({...form,roleOffered:e.target.value})}/></div>
              <div className="form-group"><label className="form-label">CTC / Package</label><input className="form-input" placeholder="e.g. 7 LPA" value={form.ctc} onChange={e=>setForm({...form,ctc:e.target.value})}/></div>
              <div className="form-group"><label className="form-label">Min CGPA</label><input className="form-input" type="number" step="0.5" value={form.minCgpa} onChange={e=>setForm({...form,minCgpa:e.target.value})}/></div>
              <div className="form-group"><label className="form-label">Drive Date</label><input className="form-input" type="date" value={form.driveDate} onChange={e=>setForm({...form,driveDate:e.target.value})}/></div>
              <div className="form-group"><label className="form-label">Location</label><input className="form-input" value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/></div>
              <div className="form-group"><label className="form-label">Job Type</label>
                <select className="form-select" value={form.jobType} onChange={e=>setForm({...form,jobType:e.target.value})}>
                  <option value="full_time">Full Time</option>
                  <option value="intern">Internship</option>
                  <option value="ppo">PPO</option>
                </select>
              </div>
              <div className="form-group"><label className="form-label">Mode</label>
                <select className="form-select" value={form.driveMode} onChange={e=>setForm({...form,driveMode:e.target.value})}>
                  <option value="offline">Offline</option>
                  <option value="online">Online</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
            </div>
            <div className="form-group"><label className="form-label">Description</label>
              <textarea className="form-input" rows={3} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} style={{resize:'vertical'}}/>
            </div>
            <button className="btn btn-primary" onClick={createDrive}>Create Drive</button>
          </div>
        </div>
      )}

      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:'16px'}}>
        {drives.length === 0
          ? <div className="empty-state" style={{gridColumn:'1/-1'}}><div className="empty-icon">🏢</div><h3>No drives yet</h3><p>Create your first placement drive</p></div>
          : drives.map((d,i) => (
            <div key={i} className="card" style={{marginBottom:0}}>
              <div className="card-header">
                <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
                  <div style={{width:'36px',height:'36px',borderRadius:'8px',background:'var(--primary-pale)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:'12px',color:'var(--primary)'}}>
                    {d.companyName?.slice(0,3).toUpperCase()}
                  </div>
                  <div>
                    <div style={{fontWeight:700,fontSize:'14px'}}>{d.companyName}</div>
                    <div style={{fontSize:'12px',color:'var(--muted)'}}>{d.roleOffered}</div>
                  </div>
                </div>
                <span className={`badge badge-${statusColor[d.status]}`}>{d.status}</span>
              </div>
              <div className="card-body">
                <div className="info-grid" style={{gridTemplateColumns:'1fr 1fr'}}>
                  <div className="info-item"><div className="info-label">Package</div><div className="info-val" style={{color:'var(--success)'}}>{d.ctc||'—'}</div></div>
                  <div className="info-item"><div className="info-label">Min CGPA</div><div className="info-val">{d.minCgpa}</div></div>
                  <div className="info-item"><div className="info-label">Date</div><div className="info-val">{d.driveDate||'TBD'}</div></div>
                  <div className="info-item"><div className="info-label">Mode</div><div className="info-val">{d.driveMode}</div></div>
                </div>
                <div style={{marginTop:'10px',fontSize:'12px',color:'var(--muted)'}}>
                  Applicants: <strong>{d.applicants?.length||0}</strong>
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}
