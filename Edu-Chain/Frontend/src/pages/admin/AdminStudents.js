import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../../utils/constants';

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [search, setSearch]     = useState('');
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get(`${API_URL}/students/all`,{ headers:{ Authorization:`Bearer ${token}` }})
      .then(r => setStudents(r.data)).catch(()=>{});
  }, []);

  const filtered = students.filter(s =>
    s.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.usn?.toLowerCase().includes(search.toLowerCase()) ||
    s.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="filter-bar">
        <input className="form-input" placeholder="Search by name, USN or email..." style={{maxWidth:'320px'}}
          value={search} onChange={e=>setSearch(e.target.value)}/>
        <span style={{fontSize:'13px',color:'var(--muted)'}}>{filtered.length} students</span>
      </div>
      <div className="card">
        <div className="card-body" style={{padding:'0'}}>
          <table className="data-table">
            <thead><tr><th>Student</th><th>USN</th><th>Branch</th><th>Sem</th><th>CGPA</th><th>Credentials</th><th>Placement</th></tr></thead>
            <tbody>
              {filtered.map((s,i) => (
                <tr key={i}>
                  <td>
                    <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
                      <div style={{width:'30px',height:'30px',borderRadius:'50%',background:'var(--primary)',color:'white',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'11px',fontWeight:700}}>
                        {s.name?.charAt(0)||'S'}
                      </div>
                      <div>
                        <div style={{fontWeight:600,fontSize:'13px'}}>{s.name}</div>
                        <div style={{fontSize:'11px',color:'var(--muted)'}}>{s.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><code style={{fontSize:'12px'}}>{s.usn||'Not set'}</code></td>
                  <td>{s.branch||'—'}</td>
                  <td>{s.semester||'—'}</td>
                  <td>
                    <span style={{fontWeight:700,color: s.cgpa>=8.5?'var(--success)':s.cgpa>=7?'var(--warning)':'var(--danger)'}}>
                      {s.cgpa||'—'}
                    </span>
                  </td>
                  <td><span className="badge badge-blue">{s.credentialCount||0}</span></td>
                  <td><span className={`badge badge-${s.placementStatus==='placed'?'green':s.placementStatus==='eligible'?'blue':'gray'}`}>{s.placementStatus||'—'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
