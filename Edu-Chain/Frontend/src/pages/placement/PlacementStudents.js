import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL, RECORD_TYPES } from '../../utils/constants';

export default function PlacementStudents() {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(null);
  const [filters, setFilters]   = useState({ cgpa:'', semester:'', branch:'', search:'' });
  const [notifForm, setNotifForm] = useState({ message:'', type:'general' });
  const [notifMsg, setNotifMsg]   = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get(`${API_URL}/students/all`,{ headers:{ Authorization:`Bearer ${token}` }})
      .then(r=>setStudents(r.data)).catch(()=>{});
  }, []);

  const filtered = students.filter(s => {
    if(filters.cgpa && s.cgpa < parseFloat(filters.cgpa)) return false;
    if(filters.semester && s.semester !== parseInt(filters.semester)) return false;
    if(filters.branch && !s.branch?.toLowerCase().includes(filters.branch.toLowerCase())) return false;
    if(filters.search && !s.name?.toLowerCase().includes(filters.search.toLowerCase()) &&
       !s.usn?.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  const sendNotif = async () => {
    if(!notifForm.message||!selected) return;
    try {
      await axios.post(`${API_URL}/students/notify`,
        { studentWallet:selected.walletAddress, studentEmail:selected.email, ...notifForm },
        { headers:{ Authorization:`Bearer ${token}` }});
      setNotifMsg('✅ Notification sent!');
      setNotifForm({ message:'', type:'general' });
      setTimeout(()=>setNotifMsg(''),3000);
    } catch { setNotifMsg('❌ Failed'); }
  };

  const cgpaColor = c => c>=8.5?'green':c>=7?'amber':'red';

  return (
    <div style={{display:'grid', gridTemplateColumns: selected ? '1fr 340px' : '1fr', gap:'16px'}}>
      <div>
        <div className="card" style={{marginBottom:'12px'}}>
          <div className="card-body">
            <div className="filter-bar" style={{marginBottom:'0'}}>
              <input className="form-input" placeholder="Search name / USN..." style={{flex:1,minWidth:'140px'}}
                value={filters.search} onChange={e=>setFilters({...filters,search:e.target.value})}/>
              <input className="form-input" placeholder="Min CGPA" type="number" step="0.5" style={{width:'110px'}}
                value={filters.cgpa} onChange={e=>setFilters({...filters,cgpa:e.target.value})}/>
              <select className="form-select" style={{width:'130px'}} value={filters.semester}
                onChange={e=>setFilters({...filters,semester:e.target.value})}>
                <option value="">All Semesters</option>
                {[1,2,3,4,5,6,7,8].map(n=><option key={n} value={n}>Sem {n}</option>)}
              </select>
              <input className="form-input" placeholder="Branch" style={{width:'100px'}}
                value={filters.branch} onChange={e=>setFilters({...filters,branch:e.target.value})}/>
              <button className="btn btn-ghost btn-sm" onClick={()=>setFilters({cgpa:'',semester:'',branch:'',search:''})}>Clear</button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">👥 Student List</div>
            <span className="badge badge-blue">{filtered.length} students</span>
          </div>
          <div className="card-body" style={{padding:'0'}}>
            <table className="data-table">
              <thead><tr><th>Student</th><th>Branch</th><th>Sem</th><th>CGPA</th><th>Credentials</th><th>Resume</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {filtered.map((s,i) => (
                  <tr key={i} style={{cursor:'pointer',background:selected?._id===s._id?'#EFF6FF':'white'}}
                    onClick={()=>setSelected(s)}>
                    <td>
                      <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
                        <div style={{width:'30px',height:'30px',borderRadius:'50%',background:'var(--primary)',color:'white',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'11px',fontWeight:700}}>
                          {s.name?.charAt(0)||'S'}
                        </div>
                        <div>
                          <div style={{fontWeight:600,fontSize:'13px'}}>{s.name}</div>
                          <div style={{fontSize:'11px',color:'var(--muted)',fontFamily:'monospace'}}>{s.walletAddress?.slice(0,8)}...</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge badge-purple">{s.branch||'—'}</span></td>
                    <td><span className="badge badge-gray">S{s.semester||'—'}</span></td>
                    <td><span className={`badge badge-${cgpaColor(s.cgpa)}`} style={{fontWeight:800}}>{s.cgpa||'—'}</span></td>
                    <td><span className="badge badge-green">{s.credentialCount||0}</span></td>
                    <td>{s.resumeUrl?<span className="badge badge-blue">✓ Yes</span>:<span className="badge badge-gray">No</span>}</td>
                    <td><span className={`badge badge-${s.placementStatus==='placed'?'green':s.placementStatus==='eligible'?'blue':'gray'}`}>{s.placementStatus||'—'}</span></td>
                    <td><button className="btn btn-sm btn-outline" onClick={e=>{e.stopPropagation();setSelected(s);}}>View</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {selected && (
        <div>
          <div className="card" style={{position:'sticky',top:'72px'}}>
            <div className="card-header">
              <div className="card-title">Student Profile</div>
              <button className="btn btn-sm btn-ghost" onClick={()=>setSelected(null)}>✕</button>
            </div>
            <div className="card-body">
              <div style={{textAlign:'center',marginBottom:'16px'}}>
                <div style={{width:'56px',height:'56px',borderRadius:'50%',background:'var(--primary)',color:'white',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'20px',fontWeight:700,margin:'0 auto 8px'}}>
                  {selected.name?.charAt(0)}
                </div>
                <div style={{fontWeight:700,fontSize:'15px'}}>{selected.name}</div>
                <div style={{color:'var(--muted)',fontSize:'12px'}}>{selected.email}</div>
              </div>

              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'8px',marginBottom:'16px'}}>
                <div style={{textAlign:'center',background:'var(--bg)',borderRadius:'8px',padding:'8px'}}>
                  <div style={{fontWeight:800,fontSize:'18px',color:'var(--primary)'}}>{selected.cgpa||0}</div>
                  <div style={{fontSize:'10px',color:'var(--muted)'}}>CGPA</div>
                </div>
                <div style={{textAlign:'center',background:'var(--bg)',borderRadius:'8px',padding:'8px'}}>
                  <div style={{fontWeight:800,fontSize:'18px'}}>{selected.semester||'—'}</div>
                  <div style={{fontSize:'10px',color:'var(--muted)'}}>Semester</div>
                </div>
                <div style={{textAlign:'center',background:'var(--bg)',borderRadius:'8px',padding:'8px'}}>
                  <div style={{fontWeight:800,fontSize:'18px'}}>{selected.credentialCount||0}</div>
                  <div style={{fontSize:'10px',color:'var(--muted)'}}>Certs</div>
                </div>
              </div>

              <div style={{fontSize:'12px',color:'var(--muted)',marginBottom:'4px'}}>Branch</div>
              <div style={{fontSize:'13px',fontWeight:600,marginBottom:'12px'}}>{selected.branch||'Not set'}</div>

              {selected.resumeUrl && (
                <a href={`http://localhost:5000${selected.resumeUrl}`} target="_blank" rel="noreferrer"
                  style={{display:'block',marginBottom:'12px'}}>
                  <button className="btn btn-outline" style={{width:'100%'}}>📄 View Resume</button>
                </a>
              )}

              {selected.credentials?.length > 0 && (
                <>
                  <div style={{fontSize:'12px',fontWeight:700,color:'var(--muted)',textTransform:'uppercase',letterSpacing:'0.5px',marginBottom:'8px'}}>Verified Certificates</div>
                  {selected.credentials.map((c,i) => {
                    const rt = RECORD_TYPES[c.recordType]||RECORD_TYPES.academic;
                    return (
                      <div key={i} style={{display:'flex',alignItems:'center',gap:'8px',padding:'6px 0',borderBottom:'1px solid #F1F5F9'}}>
                        <span style={{fontSize:'16px'}}>{rt.icon}</span>
                        <span style={{fontSize:'12px',flex:1}}>{c.degree||c.recordTitle||c.jobTitle||'Record'}</span>
                        <span className="chain-chip">✓</span>
                      </div>
                    );
                  })}
                </>
              )}

              <div style={{marginTop:'16px',paddingTop:'16px',borderTop:'1px solid var(--border)'}}>
                <div style={{fontSize:'12px',fontWeight:700,color:'var(--muted)',textTransform:'uppercase',marginBottom:'8px'}}>Send Notification</div>
                <select className="form-select" style={{marginBottom:'8px'}} value={notifForm.type}
                  onChange={e=>setNotifForm({...notifForm,type:e.target.value})}>
                  <option value="general">📢 General</option>
                  <option value="shortlist">🎯 Shortlisted</option>
                  <option value="interview">📅 Interview Call</option>
                  <option value="offer">🎉 Job Offer</option>
                </select>
                <textarea rows={3} className="form-input" placeholder="Type your message..."
                  style={{resize:'vertical',marginBottom:'8px'}}
                  value={notifForm.message} onChange={e=>setNotifForm({...notifForm,message:e.target.value})}/>
                {notifMsg && <div className={`alert ${notifMsg.includes('✅')?'alert-success':'alert-error'}`} style={{padding:'8px',fontSize:'12px',marginBottom:'8px'}}>{notifMsg}</div>}
                <button className="btn btn-primary" style={{width:'100%'}} onClick={sendNotif}>📤 Send</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
