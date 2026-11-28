import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../../utils/constants';

export default function AdminVerify() {
  const [docs, setDocs]   = useState([]);
  const [msg, setMsg]     = useState('');
  const token = localStorage.getItem('token');

  const load = () => axios.get(`${API_URL}/students/documents/admin/pending`,
    { headers:{ Authorization:`Bearer ${token}` }}).then(r=>setDocs(r.data)).catch(()=>{});

  useEffect(() => { load(); }, []);

  const verify = async (id, status, reason='') => {
    try {
      const res = await axios.patch(`${API_URL}/students/documents/${id}/verify`,
        { status, rejectReason:reason },
        { headers:{ Authorization:`Bearer ${token}` }});
      setMsg(`✅ Document ${status}! TX: ${res.data.txHash?.slice(0,20)}...`);
      setDocs(d => d.filter(x => x._id !== id));
    } catch { setMsg('❌ Action failed'); }
  };

  return (
    <div>
      {msg && <div className="alert alert-success" style={{marginBottom:'16px'}}>{msg}</div>}
      <div className="card">
        <div className="card-header">
          <div className="card-title">📋 Documents Awaiting Verification</div>
          <span className="badge badge-amber">{docs.length} pending</span>
        </div>
        <div className="card-body" style={{padding:'0'}}>
          {docs.length === 0
            ? <div className="empty-state"><div className="empty-icon">✅</div><h3>All documents verified!</h3><p>No pending documents in the queue</p></div>
            : <table className="data-table">
                <thead><tr><th>Student</th><th>Document</th><th>Type</th><th>Issuer</th><th>Submitted</th><th>File</th><th>Actions</th></tr></thead>
                <tbody>
                  {docs.map((d,i) => (
                    <tr key={i}>
                      <td>
                        <div style={{fontWeight:600}}>{d.studentName||'Student'}</div>
                        <div style={{fontSize:'11px',color:'var(--muted)',fontFamily:'monospace'}}>{d.studentWallet?.slice(0,12)}...</div>
                      </td>
                      <td><strong>{d.docTitle}</strong></td>
                      <td><span className="badge badge-gray">{d.docType}</span></td>
                      <td>{d.issuer||'—'}</td>
                      <td>{new Date(d.createdAt).toLocaleDateString()}</td>
                      <td>
                        {d.fileUrl
                          ? <a href={`http://localhost:5000${d.fileUrl}`} target="_blank" rel="noreferrer"
                              style={{color:'var(--primary)',fontSize:'12px'}}>View File</a>
                          : <span style={{color:'var(--muted)',fontSize:'12px'}}>No file</span>}
                      </td>
                      <td>
                        <div style={{display:'flex',gap:'6px'}}>
                          <button className="btn btn-sm btn-success" onClick={()=>verify(d._id,'approved')}>✓ Approve</button>
                          <button className="btn btn-sm btn-danger" onClick={()=>{const r=prompt('Rejection reason:');if(r)verify(d._id,'rejected',r);}}>✕ Reject</button>
                        </div>
                      </td>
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
