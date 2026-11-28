import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { API_URL, RECORD_TYPES } from '../../utils/constants';

const DOC_TYPES = [
  { value:'tenth_marks',    label:'10th Marks Card' },
  { value:'puc_marks',      label:'PUC/12th Marks Card' },
  { value:'cet_scorecard',  label:'CET/JEE/NEET Scorecard' },
  { value:'semester_marks', label:'Semester Marks Card' },
  { value:'degree_certificate', label:'Degree Certificate' },
  { value:'aws_cert',       label:'AWS Certification' },
  { value:'nptel_cert',     label:'NPTEL Certificate' },
  { value:'coursera_cert',  label:'Coursera Certificate' },
  { value:'cisco_cert',     label:'Cisco Certification' },
  { value:'google_cert',    label:'Google Cloud Cert' },
  { value:'hackathon',      label:'Hackathon Certificate' },
  { value:'research_paper', label:'Research Paper' },
  { value:'internship_offer','label':'Internship Offer Letter' },
  { value:'internship_completion', label:'Internship Completion' },
  { value:'sports_cert',    label:'Sports Certificate' },
  { value:'nss_ncc',        label:'NSS/NCC Certificate' },
  { value:'other',          label:'Other Document' },
];

export default function StudentDocuments() {
  const [docs, setDocs]     = useState([]);
  const [creds, setCreds]   = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]     = useState({ docType:'tenth_marks', docTitle:'', issuer:'', issueDate:'' });
  const [msg, setMsg]       = useState('');
  const fileRef = useRef();
  const token   = localStorage.getItem('token');

  useEffect(() => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const wallet  = payload.walletAddress;
      axios.get(`${API_URL}/students/documents/${wallet}`,{ headers:{ Authorization:`Bearer ${token}` }})
        .then(r => setDocs(r.data));
      axios.get(`${API_URL}/credentials/student/${wallet}`)
        .then(r => setCreds(r.data));
    } catch(e) {}
  }, []);

  const handleUpload = async () => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const fd = new FormData();
      Object.entries(form).forEach(([k,v]) => fd.append(k,v));
      fd.append('studentWallet', payload.walletAddress);
      if(fileRef.current?.files[0]) fd.append('file', fileRef.current.files[0]);
      const res = await axios.post(`${API_URL}/students/documents`, fd,
        { headers:{ Authorization:`Bearer ${token}`, 'Content-Type':'multipart/form-data' }});
      setDocs(d => [res.data.doc, ...d]);
      setMsg('✅ Document uploaded!');
      setShowForm(false);
    } catch { setMsg('❌ Upload failed'); }
  };

  const statusColor = { pending:'amber', approved:'green', rejected:'red' };

  return (
    <div>
      {msg && <div className={`alert ${msg.includes('✅')?'alert-success':'alert-error'}`}>{msg}</div>}

      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'16px'}}>
        <div/>
        <button className="btn btn-primary" onClick={()=>setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Upload Document'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{marginBottom:'16px'}}>
          <div className="card-header"><div className="card-title">📤 Upload New Document</div></div>
          <div className="card-body">
            <div className="two-col">
              <div className="form-group">
                <label className="form-label">Document Type</label>
                <select className="form-select" value={form.docType}
                  onChange={e=>setForm({...form,docType:e.target.value})}>
                  {DOC_TYPES.map(d=><option key={d.value} value={d.value}>{d.label}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Document Title</label>
                <input className="form-input" placeholder="e.g. CBSE 10th 2019"
                  value={form.docTitle} onChange={e=>setForm({...form,docTitle:e.target.value})}/>
              </div>
              <div className="form-group">
                <label className="form-label">Issuing Authority</label>
                <input className="form-input" placeholder="e.g. CBSE Board"
                  value={form.issuer} onChange={e=>setForm({...form,issuer:e.target.value})}/>
              </div>
              <div className="form-group">
                <label className="form-label">Issue Date</label>
                <input className="form-input" type="date"
                  value={form.issueDate} onChange={e=>setForm({...form,issueDate:e.target.value})}/>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Upload File (PDF/Image)</label>
              <input type="file" ref={fileRef} accept=".pdf,.jpg,.jpeg,.png"
                style={{border:'1px solid var(--border)',borderRadius:'8px',padding:'8px',width:'100%'}}/>
            </div>
            <button className="btn btn-primary" onClick={handleUpload}>Upload Document</button>
          </div>
        </div>
      )}

      {/* Blockchain credentials */}
      <div className="section-heading">Blockchain Verified Records</div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:'12px', marginBottom:'20px'}}>
        {creds.map((c,i) => {
          const rt = RECORD_TYPES[c.recordType]||RECORD_TYPES.academic;
          return (
            <div key={i} className="card" style={{marginBottom:0}}>
              <div className="card-body">
                <div style={{display:'flex',gap:'10px',alignItems:'flex-start'}}>
                  <div style={{width:'36px',height:'36px',borderRadius:'8px',background:rt.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'18px',flexShrink:0}}>{rt.icon}</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:'13px',fontWeight:700}}>{c.degree||c.recordTitle||c.jobTitle||'Record'}</div>
                    <div style={{fontSize:'11px',color:'var(--muted)'}}>{c.institution||c.issuedBy}</div>
                    <div style={{marginTop:'6px'}}><span className="chain-chip">⛓ On Blockchain</span></div>
                  </div>
                  <span className={`badge ${c.isValid?'badge-green':'badge-red'}`}>{c.isValid?'Valid':'Revoked'}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Uploaded documents */}
      <div className="section-heading">Uploaded Documents</div>
      <div className="card">
        <div className="card-body" style={{padding:'0'}}>
          {docs.length === 0
            ? <div className="empty-state"><div className="empty-icon">📄</div><h3>No documents uploaded</h3><p>Upload your academic documents for verification</p></div>
            : <table className="data-table">
                <thead><tr><th>Document</th><th>Type</th><th>Issuer</th><th>Date</th><th>Status</th><th>Blockchain</th></tr></thead>
                <tbody>
                  {docs.map((d,i) => (
                    <tr key={i}>
                      <td><strong>{d.docTitle}</strong><div style={{fontSize:'11px',color:'var(--muted)'}}>{d.fileName}</div></td>
                      <td>{DOC_TYPES.find(t=>t.value===d.docType)?.label||d.docType}</td>
                      <td>{d.issuer||'—'}</td>
                      <td>{d.issueDate||'—'}</td>
                      <td><span className={`badge badge-${statusColor[d.status]}`}>{d.status}</span></td>
                      <td>{d.onChain?<span className="chain-chip">⛓ Verified</span>:<span className="badge badge-gray">Pending</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
          }
        </div>
      </div>
    </div>
  );
}
