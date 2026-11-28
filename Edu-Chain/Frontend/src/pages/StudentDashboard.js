import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { API_URL, RECORD_TYPES } from '../utils/constants';

export default function StudentDashboard() {
  const [records, setRecords] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [profile, setProfile] = useState({});
  const [filter, setFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('records');
  const [loading, setLoading] = useState(true);
  const [resumeMsg, setResumeMsg] = useState('');
  const [profileMsg, setProfileMsg] = useState('');
  const [editProfile, setEditProfile] = useState({ cgpa:'', semester:'', branch:'' });
  const [wallet, setWallet] = useState('');
  const fileRef = useRef();
  const token = localStorage.getItem('token');

  useEffect(() => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const w = payload.walletAddress;
      setWallet(w);
      if (w) {
        Promise.all([
          axios.get(`${API_URL}/credentials/student/${w}`),
          axios.get(`${API_URL}/students/notifications/${w}`, { headers:{ Authorization:`Bearer ${token}` }}),
          axios.get(`${API_URL}/students/profile/${w}`),
        ]).then(([creds, notifs, prof]) => {
          setRecords(creds.data);
          setNotifications(notifs.data);
          setProfile(prof.data);
          setEditProfile({ cgpa: prof.data.cgpa||'', semester: prof.data.semester||'', branch: prof.data.branch||'' });
          setLoading(false);
        }).catch(() => setLoading(false));
      } else setLoading(false);
    } catch { setLoading(false); }
  }, []);

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('resume', file);
    try {
      const res = await axios.post(`${API_URL}/students/resume`, fd,
        { headers:{ Authorization:`Bearer ${token}`, 'Content-Type':'multipart/form-data' }});
      setResumeMsg('✅ Resume uploaded successfully!');
      setProfile(p => ({...p, resumeUrl: res.data.resumeUrl, resumeName: res.data.resumeName}));
    } catch { setResumeMsg('❌ Upload failed. Try again.'); }
  };

  const handleProfileSave = async () => {
    try {
      await axios.put(`${API_URL}/students/profile`, editProfile,
        { headers:{ Authorization:`Bearer ${token}` }});
      setProfileMsg('✅ Profile updated!');
      setProfile(p => ({...p, ...editProfile}));
      setTimeout(() => setProfileMsg(''), 3000);
    } catch { setProfileMsg('❌ Update failed'); }
  };

  const markRead = async (id) => {
    await axios.patch(`${API_URL}/students/notifications/${id}/read`, {},
      { headers:{ Authorization:`Bearer ${token}` }});
    setNotifications(n => n.map(x => x._id===id ? {...x, isRead:true} : x));
  };

  const filtered = filter === 'all' ? records : records.filter(r => r.recordType === filter);
  const unread = notifications.filter(n => !n.isRead).length;

  const notifTypeStyle = { shortlist:'#10b981', interview:'#3b4fd8', offer:'#f59e0b', general:'#94a3b8' };

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div>
          <h1 style={s.title}>🎓 My Dashboard</h1>
          <p style={s.sub}>{profile.name} · {profile.branch} · Semester {profile.semester} · CGPA {profile.cgpa}</p>
        </div>
        <div style={s.walletTag}>🔗 {wallet?.slice(0,6)}...{wallet?.slice(-4)}</div>
      </div>

      {/* Tab switcher */}
      <div style={s.tabs}>
        <button style={{...s.tab,...(activeTab==='records'?s.tabActive:{})}} onClick={()=>setActiveTab('records')}>
          📋 My Records ({records.length})
        </button>
        <button style={{...s.tab,...(activeTab==='resume'?s.tabActive:{})}} onClick={()=>setActiveTab('resume')}>
          📄 Resume & Profile
        </button>
        <button style={{...s.tab,...(activeTab==='notifications'?s.tabActive:{})}} onClick={()=>setActiveTab('notifications')}>
          🔔 Notifications {unread > 0 && <span style={s.badge}>{unread}</span>}
        </button>
      </div>

      {/* RECORDS TAB */}
      {activeTab === 'records' && <>
        <div style={s.filterBar}>
          {['all',...Object.keys(RECORD_TYPES)].map(f => (
            <button key={f} style={{...s.filterBtn,...(filter===f?s.filterActive:{})}}
              onClick={()=>setFilter(f)}>
              {f==='all'?'📋 All':`${RECORD_TYPES[f].icon} ${RECORD_TYPES[f].label}`}
            </button>
          ))}
        </div>
        {loading && <p style={s.empty}>Loading...</p>}
        {!loading && filtered.length===0 && <p style={s.empty}>No records found.</p>}
        <div style={s.grid}>
          {filtered.map((rec,i) => {
            const rt = RECORD_TYPES[rec.recordType] || RECORD_TYPES.academic;
            return (
              <div key={i} className="glass" style={s.card}>
                <div style={s.cardTop}>
                  <div style={{...s.typeBadge, background:rt.bg, color:rt.color}}>{rt.icon} {rt.label}</div>
                  <div style={{...s.validBadge, background:rec.isValid?'rgba(16,185,129,0.15)':'rgba(239,68,68,0.15)', color:rec.isValid?'#34d399':'#f87171'}}>
                    {rec.isValid?'✓ Verified':'✗ Revoked'}
                  </div>
                </div>
                <h3 style={s.cardTitle}>{rec.degree||rec.recordTitle||rec.jobTitle||rec.licenseType||rec.documentType||'Record'}</h3>
                <div style={s.details}>
                  <div style={s.detail}><span style={s.dk}>Issued by</span><span style={s.dv}>{rec.institution||rec.hospital||rec.company||rec.issuingBody||rec.issuedBy}</span></div>
                  {rec.graduationYear && <div style={s.detail}><span style={s.dk}>Year</span><span style={s.dv}>{rec.graduationYear}</span></div>}
                  {rec.grade && <div style={s.detail}><span style={s.dk}>Grade</span><span style={s.dv}>{rec.grade}</span></div>}
                  <div style={s.detail}><span style={s.dk}>Date</span><span style={s.dv}>{new Date(rec.createdAt).toLocaleDateString()}</span></div>
                </div>
              </div>
            );
          })}
        </div>
      </>}

      {/* RESUME & PROFILE TAB */}
      {activeTab === 'resume' && (
        <div style={s.profileGrid}>
          {/* Update profile */}
          <div className="glass" style={s.profileCard}>
            <h3 style={s.cardTitle}>📊 Academic Profile</h3>
            <div style={s.field}>
              <label style={s.label}>CGPA (out of 10)</label>
              <input type="number" step="0.1" min="0" max="10" placeholder="8.5"
                value={editProfile.cgpa} onChange={e=>setEditProfile({...editProfile,cgpa:e.target.value})}/>
            </div>
            <div style={s.field}>
              <label style={s.label}>Current Semester</label>
              <input type="number" min="1" max="8" placeholder="6"
                value={editProfile.semester} onChange={e=>setEditProfile({...editProfile,semester:e.target.value})}/>
            </div>
            <div style={s.field}>
              <label style={s.label}>Branch / Department</label>
              <input placeholder="Computer Science Engineering"
                value={editProfile.branch} onChange={e=>setEditProfile({...editProfile,branch:e.target.value})}/>
            </div>
            {profileMsg && <p style={{color:profileMsg.includes('✅')?'#34d399':'#f87171',fontSize:'14px',marginBottom:'12px'}}>{profileMsg}</p>}
            <button style={s.btn} onClick={handleProfileSave}>Save Profile</button>
          </div>

          {/* Resume upload */}
          <div className="glass" style={s.profileCard}>
            <h3 style={s.cardTitle}>📄 Resume</h3>
            {profile.resumeName
              ? <div style={s.resumeExists}>
                  <span style={{fontSize:'32px'}}>📄</span>
                  <div>
                    <p style={{color:'white',fontWeight:700,marginBottom:'4px'}}>{profile.resumeName}</p>
                    <a href={`http://localhost:5000${profile.resumeUrl}`} target="_blank" rel="noreferrer"
                      style={{color:'#818cf8',fontSize:'13px'}}>View Resume →</a>
                  </div>
                </div>
              : <div style={s.noResume}>No resume uploaded yet</div>}
            <input type="file" accept=".pdf,.doc,.docx" ref={fileRef} style={{display:'none'}} onChange={handleResumeUpload}/>
            {resumeMsg && <p style={{color:resumeMsg.includes('✅')?'#34d399':'#f87171',fontSize:'14px',margin:'12px 0'}}>{resumeMsg}</p>}
            <button style={s.btn} onClick={()=>fileRef.current.click()}>
              {profile.resumeName ? '🔄 Update Resume' : '⬆️ Upload Resume (PDF)'}
            </button>
            <p style={{color:'#64748b',fontSize:'12px',marginTop:'8px'}}>Max 5MB · PDF, DOC, DOCX</p>
          </div>
        </div>
      )}

      {/* NOTIFICATIONS TAB */}
      {activeTab === 'notifications' && (
        <div>
          {notifications.length === 0
            ? <div style={s.empty}>No notifications yet. The placement cell will notify you here.</div>
            : notifications.map((n,i) => (
              <div key={i} className="glass" style={{...s.notifCard,...(!n.isRead?s.notifUnread:{})}}>
                <div style={s.notifTop}>
                  <div style={{...s.notifType, color: notifTypeStyle[n.type]||'#94a3b8'}}>
                    {n.type==='shortlist'?'🎯':n.type==='interview'?'📅':n.type==='offer'?'🎉':'📢'}
                    {' '}{n.type?.charAt(0).toUpperCase()+n.type?.slice(1)}
                  </div>
                  <div style={s.notifDate}>{new Date(n.createdAt).toLocaleDateString()}</div>
                </div>
                <p style={s.notifMsg}>{n.message}</p>
                <div style={s.notifBottom}>
                  <span style={s.notifFrom}>From: {n.sentBy}</span>
                  {!n.isRead && <button style={s.readBtn} onClick={()=>markRead(n._id)}>Mark as Read</button>}
                  {n.isRead && <span style={s.readTag}>✓ Read</span>}
                </div>
              </div>
            ))
          }
        </div>
      )}
    </div>
  );
}

const s = {
  page:{maxWidth:'1100px',margin:'0 auto',padding:'40px 24px'},
  header:{display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:'16px',marginBottom:'28px'},
  title:{fontSize:'30px',fontWeight:800,color:'white',marginBottom:'6px'},
  sub:{color:'#64748b',fontSize:'14px'},
  walletTag:{background:'rgba(59,79,216,0.15)',border:'1px solid rgba(59,79,216,0.3)',color:'#818cf8',padding:'6px 14px',borderRadius:'20px',fontSize:'13px',fontFamily:'monospace'},
  tabs:{display:'flex',gap:'8px',flexWrap:'wrap',marginBottom:'24px'},
  tab:{padding:'10px 20px',borderRadius:'10px',border:'1px solid rgba(255,255,255,0.1)',background:'rgba(255,255,255,0.04)',color:'#94a3b8',fontSize:'14px',fontWeight:600,position:'relative'},
  tabActive:{background:'rgba(59,79,216,0.2)',border:'1px solid #3b4fd8',color:'#818cf8'},
  badge:{background:'#e94560',color:'white',borderRadius:'10px',padding:'1px 7px',fontSize:'11px',fontWeight:700,marginLeft:'6px'},
  filterBar:{display:'flex',gap:'8px',flexWrap:'wrap',marginBottom:'20px'},
  filterBtn:{padding:'8px 14px',borderRadius:'8px',border:'1px solid rgba(255,255,255,0.1)',background:'rgba(255,255,255,0.04)',color:'#94a3b8',fontSize:'13px',fontWeight:600},
  filterActive:{background:'rgba(59,79,216,0.2)',border:'1px solid #3b4fd8',color:'#818cf8'},
  empty:{textAlign:'center',color:'#64748b',padding:'60px',fontSize:'15px'},
  grid:{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:'16px'},
  card:{padding:'24px'},
  cardTop:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'14px'},
  typeBadge:{padding:'4px 12px',borderRadius:'20px',fontSize:'12px',fontWeight:700},
  validBadge:{padding:'4px 12px',borderRadius:'20px',fontSize:'12px',fontWeight:700},
  cardTitle:{fontSize:'16px',fontWeight:700,color:'white',marginBottom:'14px'},
  details:{display:'flex',flexDirection:'column',gap:'8px'},
  detail:{display:'flex',justifyContent:'space-between'},
  dk:{color:'#64748b',fontSize:'13px'},
  dv:{color:'#e2e8f0',fontSize:'13px',fontWeight:600,textAlign:'right'},
  profileGrid:{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(340px,1fr))',gap:'20px'},
  profileCard:{padding:'28px'},
  field:{marginBottom:'14px'},
  label:{display:'block',color:'#94a3b8',fontSize:'12px',fontWeight:700,marginBottom:'6px',textTransform:'uppercase',letterSpacing:'0.5px'},
  btn:{width:'100%',padding:'12px',background:'linear-gradient(135deg,#3b4fd8,#6366f1)',color:'white',border:'none',borderRadius:'10px',fontSize:'14px',fontWeight:700,marginTop:'4px'},
  resumeExists:{display:'flex',alignItems:'center',gap:'16px',background:'rgba(59,79,216,0.1)',border:'1px solid rgba(59,79,216,0.2)',padding:'16px',borderRadius:'10px',marginBottom:'16px'},
  noResume:{color:'#64748b',textAlign:'center',padding:'24px',fontSize:'14px',marginBottom:'12px'},
  notifCard:{padding:'20px',marginBottom:'12px'},
  notifUnread:{borderColor:'rgba(59,79,216,0.4)',background:'rgba(59,79,216,0.08)'},
  notifTop:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'10px'},
  notifType:{fontWeight:700,fontSize:'14px'},
  notifDate:{color:'#64748b',fontSize:'12px'},
  notifMsg:{color:'#e2e8f0',fontSize:'15px',lineHeight:1.6,marginBottom:'12px'},
  notifBottom:{display:'flex',justifyContent:'space-between',alignItems:'center'},
  notifFrom:{color:'#64748b',fontSize:'12px'},
  readBtn:{background:'rgba(59,79,216,0.15)',color:'#818cf8',border:'1px solid rgba(59,79,216,0.3)',padding:'4px 12px',borderRadius:'6px',fontSize:'12px'},
  readTag:{color:'#34d399',fontSize:'12px'},
};
