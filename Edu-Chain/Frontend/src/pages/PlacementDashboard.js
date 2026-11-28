import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL, RECORD_TYPES } from '../utils/constants';

export default function PlacementDashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cgpaFilter, setCgpaFilter] = useState('');
  const [semFilter, setSemFilter] = useState('');
  const [branchFilter, setBranchFilter] = useState('');
  const [selected, setSelected] = useState(null);
  const [notifForm, setNotifForm] = useState({ message:'', type:'general' });
  const [notifMsg, setNotifMsg] = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get(`${API_URL}/students/all`, { headers:{ Authorization:`Bearer ${token}` }})
      .then(r => { setStudents(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = students.filter(s => {
    if (cgpaFilter && s.cgpa < parseFloat(cgpaFilter)) return false;
    if (semFilter && s.semester !== parseInt(semFilter)) return false;
    if (branchFilter && !s.branch?.toLowerCase().includes(branchFilter.toLowerCase())) return false;
    return true;
  });

  const sendNotification = async () => {
    if (!notifForm.message || !selected) return;
    try {
      await axios.post(`${API_URL}/students/notify`,
        { studentWallet: selected.walletAddress, studentEmail: selected.email,
          message: notifForm.message, type: notifForm.type },
        { headers:{ Authorization:`Bearer ${token}` }});
      setNotifMsg('✅ Notification sent!');
      setNotifForm({ message:'', type:'general' });
      setTimeout(() => setNotifMsg(''), 3000);
    } catch { setNotifMsg('❌ Failed to send'); }
  };

  const cgpaColor = (cgpa) => {
    if (cgpa >= 8.5) return '#10b981';
    if (cgpa >= 7) return '#f59e0b';
    return '#ef4444';
  };

  const branches = [...new Set(students.map(s => s.branch).filter(Boolean))];

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div>
          <h1 style={s.title}>💼 Placement Cell Dashboard</h1>
          <p style={s.sub}>{filtered.length} of {students.length} students shown</p>
        </div>
      </div>

      {/* Stats */}
      <div style={s.statsRow}>
        <div className="glass" style={s.stat}>
          <span style={s.statNum}>{students.length}</span>
          <span style={s.statLabel}>Total Students</span>
        </div>
        <div className="glass" style={s.stat}>
          <span style={{...s.statNum, color:'#10b981'}}>{students.filter(s=>s.cgpa>=8.5).length}</span>
          <span style={s.statLabel}>CGPA ≥ 8.5</span>
        </div>
        <div className="glass" style={s.stat}>
          <span style={{...s.statNum, color:'#3b4fd8'}}>{students.filter(s=>s.resumeUrl).length}</span>
          <span style={s.statLabel}>Resume Uploaded</span>
        </div>
        <div className="glass" style={s.stat}>
          <span style={{...s.statNum, color:'#f59e0b'}}>{students.reduce((a,s)=>a+s.credentialCount,0)}</span>
          <span style={s.statLabel}>Total Credentials</span>
        </div>
      </div>

      {/* Filters */}
      <div className="glass" style={s.filterBox}>
        <h3 style={s.filterTitle}>🔍 Filter Students</h3>
        <div style={s.filterRow}>
          <div style={s.filterField}>
            <label style={s.label}>Min CGPA</label>
            <input type="number" step="0.5" min="0" max="10" placeholder="e.g. 7.5"
              value={cgpaFilter} onChange={e=>setCgpaFilter(e.target.value)}/>
          </div>
          <div style={s.filterField}>
            <label style={s.label}>Semester</label>
            <select value={semFilter} onChange={e=>setSemFilter(e.target.value)}>
              <option value="">All Semesters</option>
              {[1,2,3,4,5,6,7,8].map(n=><option key={n} value={n}>Semester {n}</option>)}
            </select>
          </div>
          <div style={s.filterField}>
            <label style={s.label}>Branch</label>
            <input placeholder="e.g. CSE" value={branchFilter} onChange={e=>setBranchFilter(e.target.value)}/>
          </div>
          <button style={s.clearBtn} onClick={()=>{setCgpaFilter('');setSemFilter('');setBranchFilter('');}}>
            Clear Filters
          </button>
        </div>
      </div>

      <div style={s.mainGrid}>
        {/* Students table */}
        <div style={s.tableSection}>
          <div className="glass" style={s.tableWrap}>
            <table style={s.table}>
              <thead>
                <tr style={s.thead}>
                  <th style={s.th}>Student</th>
                  <th style={s.th}>Branch</th>
                  <th style={s.th}>Sem</th>
                  <th style={s.th}>CGPA</th>
                  <th style={s.th}>Certs</th>
                  <th style={s.th}>Resume</th>
                  <th style={s.th}>Action</th>
                </tr>
              </thead>
              <tbody>
                {loading && <tr><td colSpan={7} style={{textAlign:'center',padding:'32px',color:'#64748b'}}>Loading...</td></tr>}
                {!loading && filtered.length===0 && <tr><td colSpan={7} style={{textAlign:'center',padding:'32px',color:'#64748b'}}>No students found.</td></tr>}
                {filtered.map((stu,i) => (
                  <tr key={i} style={{...s.tr,...(selected?._id===stu._id?s.trSelected:{})}}
                    onClick={()=>setSelected(selected?._id===stu._id?null:stu)}>
                    <td style={s.td}>
                      <div style={{fontWeight:700,color:'white',fontSize:'14px'}}>{stu.name}</div>
                      <div style={{color:'#64748b',fontSize:'11px',fontFamily:'monospace'}}>{stu.walletAddress?.slice(0,10)}...</div>
                    </td>
                    <td style={s.td}><span style={s.branchTag}>{stu.branch||'—'}</span></td>
                    <td style={{...s.td,textAlign:'center'}}><span style={s.semTag}>S{stu.semester||'—'}</span></td>
                    <td style={{...s.td,textAlign:'center'}}>
                      <span style={{...s.cgpaTag, color:cgpaColor(stu.cgpa), background:cgpaColor(stu.cgpa)+'20'}}>
                        {stu.cgpa||'—'}
                      </span>
                    </td>
                    <td style={{...s.td,textAlign:'center'}}>
                      <span style={s.certCount}>{stu.credentialCount}</span>
                    </td>
                    <td style={{...s.td,textAlign:'center'}}>
                      {stu.resumeUrl
                        ? <a href={`http://localhost:5000${stu.resumeUrl}`} target="_blank" rel="noreferrer"
                            style={s.viewResume} onClick={e=>e.stopPropagation()}>View</a>
                        : <span style={{color:'#64748b',fontSize:'12px'}}>None</span>}
                    </td>
                    <td style={s.td}>
                      <button style={s.selectBtn} onClick={e=>{e.stopPropagation();setSelected(stu);}}>
                        Select
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Student detail + notification panel */}
        {selected && (
          <div style={s.detailPanel}>
            <div className="glass" style={s.detailCard}>
              <div style={s.detailHeader}>
                <div style={s.avatar}>{selected.name?.charAt(0)}</div>
                <div>
                  <h3 style={{color:'white',fontWeight:700,fontSize:'18px'}}>{selected.name}</h3>
                  <p style={{color:'#64748b',fontSize:'13px'}}>{selected.email}</p>
                </div>
              </div>

              <div style={s.detailStats}>
                <div style={s.dStat}><span style={{...s.dStatNum,color:cgpaColor(selected.cgpa)}}>{selected.cgpa||0}</span><span style={s.dStatLabel}>CGPA</span></div>
                <div style={s.dStat}><span style={s.dStatNum}>{selected.semester||'—'}</span><span style={s.dStatLabel}>Semester</span></div>
                <div style={s.dStat}><span style={s.dStatNum}>{selected.credentialCount||0}</span><span style={s.dStatLabel}>Certs</span></div>
              </div>

              <div style={s.detailInfo}>
                <p><span style={s.dk}>Branch:</span> {selected.branch||'Not set'}</p>
                <p><span style={s.dk}>Wallet:</span> <span style={{fontFamily:'monospace',fontSize:'11px'}}>{selected.walletAddress}</span></p>
                {selected.resumeUrl && <p><span style={s.dk}>Resume:</span> <a href={`http://localhost:5000${selected.resumeUrl}`} target="_blank" rel="noreferrer" style={{color:'#818cf8'}}>View Resume →</a></p>}
              </div>

              {/* Certificates */}
              {selected.credentials?.length > 0 && <>
                <h4 style={s.secTitle}>Verified Certificates</h4>
                {selected.credentials.map((c,i) => {
                  const rt = RECORD_TYPES[c.recordType]||RECORD_TYPES.academic;
                  return (
                    <div key={i} style={{...s.certItem, borderLeftColor:rt.color}}>
                      <span>{rt.icon} {c.degree||c.recordTitle||c.licenseType||c.jobTitle||'Record'}</span>
                      <span style={{color:'#34d399',fontSize:'12px'}}>✓ Verified</span>
                    </div>
                  );
                })}
              </>}

              {/* Send notification */}
              <h4 style={s.secTitle}>Send Notification</h4>
              <select style={{marginBottom:'10px'}} value={notifForm.type}
                onChange={e=>setNotifForm({...notifForm,type:e.target.value})}>
                <option value="general">📢 General</option>
                <option value="shortlist">🎯 Shortlisted</option>
                <option value="interview">📅 Interview Call</option>
                <option value="offer">🎉 Job Offer</option>
              </select>
              <textarea rows={3} placeholder="Type your message to the student..."
                style={{width:'100%',padding:'12px',background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.15)',borderRadius:'10px',color:'#e2e8f0',fontSize:'14px',resize:'vertical',boxSizing:'border-box'}}
                value={notifForm.message} onChange={e=>setNotifForm({...notifForm,message:e.target.value})}/>
              {notifMsg && <p style={{color:notifMsg.includes('✅')?'#34d399':'#f87171',fontSize:'13px',margin:'8px 0'}}>{notifMsg}</p>}
              <button style={s.notifyBtn} onClick={sendNotification}>📤 Send Notification</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  page:{maxWidth:'1300px',margin:'0 auto',padding:'40px 24px'},
  header:{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'24px'},
  title:{fontSize:'30px',fontWeight:800,color:'white',marginBottom:'6px'},
  sub:{color:'#64748b'},
  statsRow:{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))',gap:'14px',marginBottom:'24px'},
  stat:{padding:'20px',textAlign:'center',display:'flex',flexDirection:'column',gap:'4px'},
  statNum:{fontSize:'28px',fontWeight:800,color:'white'},
  statLabel:{color:'#64748b',fontSize:'12px',fontWeight:600,textTransform:'uppercase'},
  filterBox:{padding:'20px',marginBottom:'20px'},
  filterTitle:{color:'white',fontWeight:700,fontSize:'15px',marginBottom:'14px'},
  filterRow:{display:'flex',gap:'12px',flexWrap:'wrap',alignItems:'flex-end'},
  filterField:{flex:'1',minWidth:'140px'},
  label:{display:'block',color:'#94a3b8',fontSize:'12px',fontWeight:700,marginBottom:'6px',textTransform:'uppercase'},
  clearBtn:{padding:'12px 20px',background:'rgba(255,255,255,0.06)',color:'#94a3b8',border:'1px solid rgba(255,255,255,0.1)',borderRadius:'10px',fontWeight:600,height:'44px',alignSelf:'flex-end',whiteSpace:'nowrap'},
  mainGrid:{display:'grid',gridTemplateColumns:selected=>'1fr',gap:'20px'},
  tableSection:{overflowX:'auto'},
  tableWrap:{padding:'0',overflowX:'auto'},
  table:{width:'100%',borderCollapse:'collapse'},
  thead:{borderBottom:'1px solid rgba(255,255,255,0.08)'},
  th:{padding:'14px 16px',color:'#64748b',fontSize:'12px',fontWeight:700,textAlign:'left',textTransform:'uppercase',letterSpacing:'0.5px'},
  tr:{borderBottom:'1px solid rgba(255,255,255,0.05)',cursor:'pointer',transition:'background 0.15s'},
  trSelected:{background:'rgba(59,79,216,0.1)'},
  td:{padding:'14px 16px',verticalAlign:'middle'},
  branchTag:{background:'rgba(139,92,246,0.15)',color:'#a78bfa',padding:'3px 10px',borderRadius:'6px',fontSize:'12px',fontWeight:600},
  semTag:{background:'rgba(59,79,216,0.15)',color:'#818cf8',padding:'3px 8px',borderRadius:'6px',fontSize:'12px',fontWeight:700},
  cgpaTag:{padding:'4px 10px',borderRadius:'6px',fontSize:'13px',fontWeight:800},
  certCount:{background:'rgba(16,185,129,0.15)',color:'#34d399',padding:'3px 10px',borderRadius:'6px',fontSize:'13px',fontWeight:700},
  viewResume:{color:'#818cf8',fontSize:'12px',fontWeight:600},
  selectBtn:{background:'rgba(59,79,216,0.15)',color:'#818cf8',border:'1px solid rgba(59,79,216,0.3)',padding:'5px 12px',borderRadius:'6px',fontSize:'12px',fontWeight:600},
  detailPanel:{},
  detailCard:{padding:'24px'},
  detailHeader:{display:'flex',alignItems:'center',gap:'14px',marginBottom:'20px'},
  avatar:{width:'48px',height:'48px',borderRadius:'50%',background:'linear-gradient(135deg,#3b4fd8,#6366f1)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'20px',fontWeight:800,color:'white',flexShrink:0},
  detailStats:{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'12px',marginBottom:'16px'},
  dStat:{textAlign:'center',background:'rgba(255,255,255,0.04)',padding:'12px',borderRadius:'10px'},
  dStatNum:{display:'block',fontSize:'22px',fontWeight:800,color:'white'},
  dStatLabel:{color:'#64748b',fontSize:'11px',fontWeight:600,textTransform:'uppercase'},
  detailInfo:{display:'flex',flexDirection:'column',gap:'8px',marginBottom:'16px',color:'#94a3b8',fontSize:'13px'},
  dk:{color:'#64748b',marginRight:'6px'},
  secTitle:{color:'white',fontWeight:700,fontSize:'14px',margin:'16px 0 10px',paddingTop:'16px',borderTop:'1px solid rgba(255,255,255,0.08)'},
  certItem:{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'8px 12px',background:'rgba(255,255,255,0.04)',borderRadius:'8px',marginBottom:'6px',borderLeft:'3px solid',fontSize:'13px',color:'#e2e8f0'},
  notifyBtn:{width:'100%',padding:'12px',background:'linear-gradient(135deg,#10b981,#059669)',color:'white',border:'none',borderRadius:'10px',fontSize:'14px',fontWeight:700,marginTop:'10px'},
};
