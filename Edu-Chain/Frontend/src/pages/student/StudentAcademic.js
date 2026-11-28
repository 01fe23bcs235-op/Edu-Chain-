import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../../utils/constants';

export default function StudentAcademic() {
  const [records, setRecords] = useState([]);
  const [tab, setTab]         = useState('summary');
  const [selected, setSelected] = useState(null);
  const token  = localStorage.getItem('token');

  useEffect(() => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      axios.get(`${API_URL}/students/academic/${payload.walletAddress}`)
        .then(r => { setRecords(r.data); if(r.data.length) setSelected(r.data[r.data.length-1]); });
    } catch(e) {}
  }, []);

  const latestCgpa = records.length ? records[records.length-1].cgpa : 0;

  return (
    <div>
      <div className="tab-bar">
        <button className={`tab-btn ${tab==='summary'?'active':''}`} onClick={()=>setTab('summary')}>Summary</button>
        <button className={`tab-btn ${tab==='semester'?'active':''}`} onClick={()=>setTab('semester')}>Semester Detail</button>
      </div>

      {tab === 'summary' && (
        <>
          <div className="stats-grid">
            <div className="stat-card blue"><div className="stat-val">{latestCgpa||'—'}</div><div className="stat-label">Current CGPA</div></div>
            <div className="stat-card green"><div className="stat-val">{records.length}</div><div className="stat-label">Semesters Completed</div></div>
            <div className="stat-card amber"><div className="stat-val">{records.reduce((a,r)=>a+r.creditsEarned,0)}</div><div className="stat-label">Total Credits</div></div>
            <div className="stat-card red"><div className="stat-val">{records.reduce((a,r)=>a+r.backlogs,0)}</div><div className="stat-label">Total Backlogs</div></div>
          </div>

          <div className="card">
            <div className="card-header"><div className="card-title">📊 Semester-wise Performance</div></div>
            <div className="card-body" style={{padding:'0'}}>
              {records.length === 0
                ? <div className="empty-state"><div className="empty-icon">📚</div><h3>No academic records</h3><p>Admin will add your semester results here</p></div>
                : <table className="data-table">
                    <thead><tr><th>Sem</th><th>SGPA</th><th>CGPA</th><th>Credits</th><th>Attendance</th><th>Backlogs</th><th>Status</th><th>Blockchain</th></tr></thead>
                    <tbody>
                      {records.map((r,i) => (
                        <tr key={i} style={{cursor:'pointer'}} onClick={()=>{setSelected(r);setTab('semester');}}>
                          <td><strong>Sem {r.semester}</strong></td>
                          <td><strong>{r.sgpa}</strong></td>
                          <td>{r.cgpa}</td>
                          <td>{r.creditsEarned}</td>
                          <td>
                            <div style={{display:'flex',alignItems:'center',gap:'6px'}}>
                              {r.attendance}%
                              <div className="progress-wrap" style={{width:'60px'}}>
                                <div className="progress-fill" style={{width:`${r.attendance}%`, background: r.attendance>=75?'var(--success)':'var(--danger)'}}/>
                              </div>
                            </div>
                          </td>
                          <td>{r.backlogs > 0 ? <span className="badge badge-red">{r.backlogs}</span> : <span className="badge badge-green">0</span>}</td>
                          <td><span className={`badge badge-${r.resultStatus==='pass'?'green':r.resultStatus==='fail'?'red':'amber'}`}>{r.resultStatus}</span></td>
                          <td>{r.blockchainHash ? <span className="chain-chip">⛓ Verified</span> : <span className="badge badge-gray">Pending</span>}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
              }
            </div>
          </div>
        </>
      )}

      {tab === 'semester' && selected && (
        <div>
          <div style={{display:'flex', gap:'8px', marginBottom:'16px', flexWrap:'wrap'}}>
            {records.map((r,i) => (
              <button key={i} className={`btn btn-sm ${selected._id===r._id?'btn-primary':'btn-ghost'}`}
                onClick={()=>setSelected(r)}>Sem {r.semester}</button>
            ))}
          </div>
          <div className="two-col">
            <div className="card">
              <div className="card-header"><div className="card-title">📋 Semester {selected.semester} Overview</div></div>
              <div className="card-body">
                <div className="info-grid">
                  <div className="info-item"><div className="info-label">SGPA</div><div className="info-val" style={{fontSize:'22px',color:'var(--primary)'}}>{selected.sgpa}</div></div>
                  <div className="info-item"><div className="info-label">CGPA</div><div className="info-val" style={{fontSize:'22px'}}>{selected.cgpa}</div></div>
                  <div className="info-item"><div className="info-label">Attendance</div><div className="info-val">{selected.attendance}%</div></div>
                  <div className="info-item"><div className="info-label">Credits Earned</div><div className="info-val">{selected.creditsEarned}</div></div>
                  <div className="info-item"><div className="info-label">Backlogs</div><div className="info-val">{selected.backlogs}</div></div>
                  <div className="info-item"><div className="info-label">Result</div><div className="info-val"><span className={`badge badge-${selected.resultStatus==='pass'?'green':'red'}`}>{selected.resultStatus}</span></div></div>
                </div>
                {selected.blockchainHash && <>
                  <div style={{marginTop:'12px'}}><span className="chain-chip">⛓ On Blockchain</span></div>
                  <div className="hash-box">{selected.txHash || selected.blockchainHash}</div>
                </>}
              </div>
            </div>
            <div className="card">
              <div className="card-header"><div className="card-title">📚 Subject-wise Marks</div></div>
              <div className="card-body" style={{padding:'0'}}>
                {selected.subjects?.length === 0
                  ? <div className="empty-state"><p>No subject details added yet</p></div>
                  : <table className="data-table">
                      <thead><tr><th>Code</th><th>Subject</th><th>Int</th><th>Ext</th><th>Grade</th><th>Credits</th></tr></thead>
                      <tbody>
                        {selected.subjects.map((s,i) => (
                          <tr key={i}>
                            <td><code>{s.code}</code></td>
                            <td>{s.name}</td>
                            <td>{s.internal}</td>
                            <td>{s.external}</td>
                            <td><strong>{s.grade}</strong></td>
                            <td>{s.credits}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                }
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
