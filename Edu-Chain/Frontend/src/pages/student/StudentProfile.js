import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { API_URL } from '../../utils/constants';

const inputStyle = {
  width:'100%', padding:'9px 12px', border:'1px solid #DDE3EC',
  borderRadius:'8px', fontSize:'13px', color:'#0F172A',
  background:'white', outline:'none', boxSizing:'border-box'
};
const labelStyle = {
  display:'block', fontSize:'12px', fontWeight:700,
  color:'#64748B', textTransform:'uppercase',
  letterSpacing:'0.4px', marginBottom:'5px'
};

export default function StudentProfile() {
  const [form, setForm] = useState({});
  const [tab, setTab]   = useState('personal');
  const [msg, setMsg]   = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      axios.get(`${API_URL}/students/profile/${payload.walletAddress}`)
        .then(r => setForm(r.data));
    } catch(e) {}
}, [token]);
  const set = useCallback((key, val) => {
    setForm(prev => ({...prev, [key]: val}));
  }, []);

  const save = async () => {
    try {
      await axios.put(`${API_URL}/students/profile/full`, form,
        { headers:{ Authorization:`Bearer ${token}` }});
      setMsg('success');
      setTimeout(() => setMsg(''), 3000);
    } catch { setMsg('error'); }
  };

  return (
    <div>
      {msg==='success' && <div className="alert alert-success">✅ Profile updated successfully!</div>}
      {msg==='error'   && <div className="alert alert-error">❌ Update failed. Try again.</div>}

      <div className="tab-bar">
        {[
          { key:'personal',      label:'Personal Info' },
          { key:'preuniversity', label:'Pre-University' },
          { key:'contact',       label:'Contact & Parent' },
        ].map(t => (
          <button key={t.key} className={`tab-btn ${tab===t.key?'active':''}`}
            onClick={()=>setTab(t.key)}>{t.label}</button>
        ))}
      </div>

      {tab === 'personal' && (
        <div className="card">
          <div className="card-header"><div className="card-title">👤 Personal Information</div></div>
          <div className="card-body">
            <div className="two-col">
              {[
                { label:'Full Name',       key:'name',          placeholder:'Jane Smith' },
                { label:'USN / Roll No',   key:'usn',           placeholder:'1KS21CS042' },
                { label:'Branch',          key:'branch',        placeholder:'Computer Science' },
                { label:'Section',         key:'section',       placeholder:'A' },
                { label:'Gender',          key:'gender',        placeholder:'Male / Female' },
                { label:'Date of Birth',   key:'dob',           type:'date' },
                { label:'Blood Group',     key:'bloodGroup',    placeholder:'O+' },
                { label:'Category',        key:'category',      placeholder:'General / OBC / SC / ST' },
                { label:'Aadhaar (last 4)', key:'aadhaar',      placeholder:'XXXX XXXX 1234' },
                { label:'Wallet Address',  key:'walletAddress', placeholder:'0x...' },
              ].map(f => (
                <div key={f.key} style={{marginBottom:'12px'}}>
                  <label style={labelStyle}>{f.label}</label>
                  <input style={inputStyle} type={f.type||'text'}
                    placeholder={f.placeholder||''}
                    value={form[f.key]||''}
                    onChange={e => set(f.key, e.target.value)}/>
                </div>
              ))}
              <div style={{marginBottom:'12px'}}>
                <label style={labelStyle}>Semester</label>
                <input style={inputStyle} type="number" min="1" max="8"
                  value={form.semester||''} onChange={e=>set('semester',e.target.value)}/>
              </div>
              <div style={{marginBottom:'12px'}}>
                <label style={labelStyle}>Admission Year</label>
                <input style={inputStyle} type="number" placeholder="2021"
                  value={form.admissionYear||''} onChange={e=>set('admissionYear',e.target.value)}/>
              </div>
            </div>
            <button className="btn btn-primary" onClick={save}>Save Personal Info</button>
          </div>
        </div>
      )}

      {tab === 'preuniversity' && (
        <>
          <div className="card">
            <div className="card-header"><div className="card-title">📖 10th Standard Details</div></div>
            <div className="card-body">
              <div className="two-col">
                {[
                  { label:'School Name',     key:'tenth_school',  placeholder:'Delhi Public School' },
                  { label:'Board',           key:'tenth_board',   placeholder:'CBSE / ICSE / State' },
                  { label:'Register Number', key:'tenth_regNo',   placeholder:'1234567' },
                ].map(f => (
                  <div key={f.key} style={{marginBottom:'12px'}}>
                    <label style={labelStyle}>{f.label}</label>
                    <input style={inputStyle} placeholder={f.placeholder}
                      value={form[f.key]||''} onChange={e=>set(f.key, e.target.value)}/>
                  </div>
                ))}
                <div style={{marginBottom:'12px'}}>
                  <label style={labelStyle}>Year of Passing</label>
                  <input style={inputStyle} type="number" placeholder="2019"
                    value={form.tenth_year||''} onChange={e=>set('tenth_year',e.target.value)}/>
                </div>
                <div style={{marginBottom:'12px'}}>
                  <label style={labelStyle}>Percentage / CGPA</label>
                  <input style={inputStyle} type="number" step="0.1" placeholder="94.5"
                    value={form.tenth_percent||''} onChange={e=>set('tenth_percent',e.target.value)}/>
                </div>
              </div>
              <button className="btn btn-primary" onClick={save}>Save 10th Details</button>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><div className="card-title">📖 PUC / 12th Standard Details</div></div>
            <div className="card-body">
              <div className="two-col">
                {[
                  { label:'College Name',    key:'puc_college', placeholder:'Govt PU College' },
                  { label:'Board',           key:'puc_board',   placeholder:'PUC / CBSE / ICSE' },
                  { label:'Register Number', key:'puc_regNo',   placeholder:'PU2021001' },
                ].map(f => (
                  <div key={f.key} style={{marginBottom:'12px'}}>
                    <label style={labelStyle}>{f.label}</label>
                    <input style={inputStyle} placeholder={f.placeholder}
                      value={form[f.key]||''} onChange={e=>set(f.key, e.target.value)}/>
                  </div>
                ))}
                <div style={{marginBottom:'12px'}}>
                  <label style={labelStyle}>Year of Passing</label>
                  <input style={inputStyle} type="number" placeholder="2021"
                    value={form.puc_year||''} onChange={e=>set('puc_year',e.target.value)}/>
                </div>
                <div style={{marginBottom:'12px'}}>
                  <label style={labelStyle}>Overall Percentage</label>
                  <input style={inputStyle} type="number" step="0.1" placeholder="91.5"
                    value={form.puc_percent||''} onChange={e=>set('puc_percent',e.target.value)}/>
                </div>
                <div style={{marginBottom:'12px'}}>
                  <label style={labelStyle}>PCM Percentage</label>
                  <input style={inputStyle} type="number" step="0.1" placeholder="93.0"
                    value={form.puc_pcm||''} onChange={e=>set('puc_pcm',e.target.value)}/>
                </div>
              </div>
              <button className="btn btn-primary" onClick={save}>Save PUC Details</button>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><div className="card-title">🏆 Entrance Exam Details</div></div>
            <div className="card-body">
              <div className="two-col">
                <div style={{marginBottom:'12px'}}>
                  <label style={labelStyle}>Exam Type</label>
                  <select style={{...inputStyle, cursor:'pointer'}}
                    value={form.cet_type||'KCET'} onChange={e=>set('cet_type',e.target.value)}>
                    {['KCET','COMEDK','JEE Main','JEE Advanced','NEET','GATE','CAT','GRE','TOEFL','IELTS','Other']
                      .map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                {[
                  { label:'Rank',           key:'cet_rank',  type:'number', placeholder:'4821' },
                  { label:'Score',          key:'cet_score', type:'number', placeholder:'142.5' },
                  { label:'Application No', key:'cet_appNo', placeholder:'KCE2021001' },
                  { label:'Year',           key:'cet_year',  type:'number', placeholder:'2021' },
                ].map(f => (
                  <div key={f.key} style={{marginBottom:'12px'}}>
                    <label style={labelStyle}>{f.label}</label>
                    <input style={inputStyle} type={f.type||'text'} placeholder={f.placeholder}
                      value={form[f.key]||''} onChange={e=>set(f.key, e.target.value)}/>
                  </div>
                ))}
              </div>
              <button className="btn btn-primary" onClick={save}>Save Entrance Details</button>
            </div>
          </div>
        </>
      )}

      {tab === 'contact' && (
        <div className="card">
          <div className="card-header"><div className="card-title">📞 Contact & Parent Details</div></div>
          <div className="card-body">
            <div className="two-col">
              {[
                { label:'Phone Number',        key:'phone',       placeholder:'+91 98765 43210' },
                { label:'Parent/Guardian Name', key:'parentName', placeholder:'Mr. Kumar' },
                { label:'Parent Phone',        key:'parentPhone', placeholder:'+91 98765 11111' },
                { label:'GitHub Profile',      key:'github',      placeholder:'github.com/username' },
                { label:'LinkedIn Profile',    key:'linkedin',    placeholder:'linkedin.com/in/username' },
              ].map(f => (
                <div key={f.key} style={{marginBottom:'12px'}}>
                  <label style={labelStyle}>{f.label}</label>
                  <input style={inputStyle} placeholder={f.placeholder}
                    value={form[f.key]||''} onChange={e=>set(f.key, e.target.value)}/>
                </div>
              ))}
            </div>
            <div style={{marginBottom:'12px'}}>
              <label style={labelStyle}>Address</label>
              <textarea style={{...inputStyle, resize:'vertical'}} rows={3}
                placeholder="Full residential address..."
                value={form.address||''} onChange={e=>set('address',e.target.value)}/>
            </div>
            <div style={{marginBottom:'16px'}}>
              <label style={labelStyle}>University Email</label>
              <input style={inputStyle} type="email" placeholder="usn@university.edu"
                value={form.email||''} onChange={e=>set('email',e.target.value)}/>
            </div>
            <button className="btn btn-primary" onClick={save}>Save Contact Info</button>
          </div>
        </div>
      )}
    </div>
  );
}
