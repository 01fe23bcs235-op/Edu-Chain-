import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { API_URL } from '../../utils/constants';

export default function StudentResume() {
  const [profile, setProfile] = useState({});
  const [skills, setSkills]   = useState([]);
  const [newSkill, setNewSkill] = useState('');
  const [msg, setMsg]         = useState('');
  const [resumeMsg, setResumeMsg] = useState('');
  const fileRef = useRef();
  const token   = localStorage.getItem('token');

  useEffect(() => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      axios.get(`${API_URL}/students/profile/${payload.walletAddress}`)
        .then(r => { setProfile(r.data); setSkills(r.data.skills||[]); });
    } catch(e) {}
}, [token]);
  const saveSkills = async () => {
    try {
      await axios.put(`${API_URL}/students/profile/full`, { skills },
        { headers:{ Authorization:`Bearer ${token}` }});
      setMsg('✅ Skills saved!');
      setTimeout(()=>setMsg(''),3000);
    } catch { setMsg('❌ Failed'); }
  };

  const uploadResume = async (e) => {
    const file = e.target.files[0]; if(!file) return;
    const fd = new FormData(); fd.append('resume', file);
    try {
      const res = await axios.post(`${API_URL}/students/resume`, fd,
        { headers:{ Authorization:`Bearer ${token}`, 'Content-Type':'multipart/form-data' }});
      setProfile(p=>({...p, resumeUrl:res.data.resumeUrl, resumeName:res.data.resumeName}));
      setResumeMsg('✅ Resume uploaded!');
    } catch { setResumeMsg('❌ Upload failed'); }
  };

  const TECH_SUGGESTIONS = ['React.js','Node.js','Python','Java','C++','MongoDB','MySQL','Solidity','AWS','Docker','Git','Kubernetes','Machine Learning','Data Science','Android','Flutter'];

  return (
    <div>
      {msg && <div className="alert alert-success">{msg}</div>}

      <div className="two-col">
        {/* Resume upload */}
        <div className="card">
          <div className="card-header"><div className="card-title">📄 Resume</div></div>
          <div className="card-body">
            {profile.resumeName
              ? <div style={{display:'flex',alignItems:'center',gap:'12px',background:'var(--bg)',borderRadius:'8px',padding:'12px',marginBottom:'12px'}}>
                  <span style={{fontSize:'28px'}}>📄</span>
                  <div>
                    <div style={{fontWeight:700,fontSize:'13px'}}>{profile.resumeName}</div>
                    <a href={`http://localhost:5000${profile.resumeUrl}`} target="_blank" rel="noreferrer"
                      style={{color:'var(--primary)',fontSize:'12px'}}>View Resume →</a>
                  </div>
                </div>
              : <div style={{textAlign:'center',padding:'24px',background:'var(--bg)',borderRadius:'8px',marginBottom:'12px',color:'var(--muted)'}}>No resume uploaded yet</div>
            }
            {resumeMsg && <div className={`alert ${resumeMsg.includes('✅')?'alert-success':'alert-error'}`} style={{marginBottom:'8px'}}>{resumeMsg}</div>}
            <input type="file" ref={fileRef} accept=".pdf,.doc,.docx" style={{display:'none'}} onChange={uploadResume}/>
            <button className="btn btn-primary" style={{width:'100%'}} onClick={()=>fileRef.current.click()}>
              {profile.resumeName ? '🔄 Update Resume' : '⬆️ Upload Resume'}
            </button>
            <p style={{fontSize:'11px',color:'var(--muted)',marginTop:'8px',textAlign:'center'}}>PDF, DOC, DOCX · Max 5MB</p>
          </div>
        </div>

        {/* Social links */}
        <div className="card">
          <div className="card-header"><div className="card-title">🔗 Social & Portfolio</div></div>
          <div className="card-body">
            <div className="form-group">
              <label className="form-label">GitHub</label>
              <input className="form-input" placeholder="github.com/username" value={profile.github||''}
                onChange={e=>setProfile({...profile,github:e.target.value})}/>
            </div>
            <div className="form-group">
              <label className="form-label">LinkedIn</label>
              <input className="form-input" placeholder="linkedin.com/in/username" value={profile.linkedin||''}
                onChange={e=>setProfile({...profile,linkedin:e.target.value})}/>
            </div>
            <button className="btn btn-primary" onClick={async()=>{
              await axios.put(`${API_URL}/students/profile/full`,{ github:profile.github, linkedin:profile.linkedin },
                { headers:{ Authorization:`Bearer ${token}` }});
              setMsg('✅ Links saved!');
            }}>Save Links</button>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="card">
        <div className="card-header"><div className="card-title">⚡ Technical Skills</div></div>
        <div className="card-body">
          <div style={{marginBottom:'12px',display:'flex',flexWrap:'wrap',gap:'4px',minHeight:'40px',background:'var(--bg)',borderRadius:'8px',padding:'8px'}}>
            {skills.length === 0 && <span style={{color:'var(--muted)',fontSize:'13px'}}>No skills added yet</span>}
            {skills.map((s,i) => (
              <span key={i} className="skill-tag" style={{cursor:'pointer'}}
                onClick={()=>setSkills(skills.filter((_,j)=>j!==i))}>
                {s} ✕
              </span>
            ))}
          </div>
          <div style={{display:'flex',gap:'8px',marginBottom:'12px'}}>
          <input style={{width:'100%',padding:'9px 12px',border:'1px solid #DDE3EC',borderRadius:'8px',fontSize:'13px',outline:'none',boxSizing:'border-box'}} placeholder="Add a skill..."              value={newSkill} onChange={e=>setNewSkill(e.target.value)}
              onKeyDown={e=>{if(e.key==='Enter'&&newSkill.trim()){setSkills([...skills,newSkill.trim()]);setNewSkill('');}}}/>
            <button className="btn btn-primary" onClick={()=>{if(newSkill.trim()){setSkills([...skills,newSkill.trim()]);setNewSkill('');}}}>Add</button>
          </div>
          <div style={{marginBottom:'12px'}}>
            <div style={{fontSize:'12px',color:'var(--muted)',marginBottom:'6px'}}>Quick add:</div>
            <div style={{display:'flex',flexWrap:'wrap',gap:'4px'}}>
              {TECH_SUGGESTIONS.filter(s=>!skills.includes(s)).map((s,i)=>(
                <span key={i} style={{background:'var(--bg)',border:'1px solid var(--border)',borderRadius:'4px',padding:'3px 10px',fontSize:'12px',cursor:'pointer'}}
                  onClick={()=>setSkills([...skills,s])}>{s}</span>
              ))}
            </div>
          </div>
          <button className="btn btn-primary" onClick={saveSkills}>Save Skills</button>
        </div>
      </div>
    </div>
  );
}
