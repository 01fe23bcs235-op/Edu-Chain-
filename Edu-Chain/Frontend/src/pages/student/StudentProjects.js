import React, { useState } from 'react';

export default function StudentProjects() {
  const [projects, setProjects] = useState([
    { title:'EduChain DApp', domain:'Blockchain', team:3, guide:'Dr. Sharma', tech:'React, Solidity, Node.js', github:'github.com/ravi/educhain', demo:'', report:'' },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title:'', domain:'', team:'', guide:'', tech:'', github:'', demo:'' });

  const add = () => {
    if(!form.title) return;
    setProjects([...projects, form]);
    setForm({ title:'', domain:'', team:'', guide:'', tech:'', github:'', demo:'' });
    setShowForm(false);
  };

  return (
    <div>
      <div style={{display:'flex', justifyContent:'flex-end', marginBottom:'16px'}}>
        <button className="btn btn-primary" onClick={()=>setShowForm(!showForm)}>
          {showForm ? '✕ Cancel' : '+ Add Project'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{marginBottom:'16px'}}>
          <div className="card-header"><div className="card-title">💻 Add New Project</div></div>
          <div className="card-body">
            <div className="two-col">
              {[
                { label:'Project Title', key:'title', placeholder:'EduChain DApp' },
                { label:'Domain', key:'domain', placeholder:'Blockchain / ML / Web' },
                { label:'Team Size', key:'team', placeholder:'3' },
                { label:'Guide Name', key:'guide', placeholder:'Dr. Sharma' },
                { label:'Technologies Used', key:'tech', placeholder:'React, Node.js, MongoDB' },
                { label:'GitHub Link', key:'github', placeholder:'github.com/username/project' },
                { label:'Demo Link', key:'demo', placeholder:'project-demo.vercel.app' },
              ].map(f => (
                <div key={f.key} className="form-group">
                  <label className="form-label">{f.label}</label>
                  <input className="form-input" placeholder={f.placeholder}
                    value={form[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})}/>
                </div>
              ))}
            </div>
            <button className="btn btn-primary" onClick={add}>Save Project</button>
          </div>
        </div>
      )}

      {projects.length === 0
        ? <div className="empty-state"><div className="empty-icon">💻</div><h3>No projects added</h3><p>Add your academic and personal projects here</p></div>
        : <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:'16px'}}>
            {projects.map((p,i) => (
              <div key={i} className="card" style={{marginBottom:0}}>
                <div className="card-header">
                  <div className="card-title">💻 {p.title}</div>
                  <span className="badge badge-blue">{p.domain}</span>
                </div>
                <div className="card-body">
                  <div style={{display:'flex', flexDirection:'column', gap:'6px', fontSize:'13px'}}>
                    <div><span style={{color:'var(--muted)'}}>Team size: </span>{p.team}</div>
                    <div><span style={{color:'var(--muted)'}}>Guide: </span>{p.guide}</div>
                    <div><span style={{color:'var(--muted)'}}>Tech: </span>{p.tech}</div>
                    {p.github && <div><a href={`https://${p.github}`} target="_blank" rel="noreferrer" style={{color:'var(--primary)'}}>🔗 GitHub</a></div>}
                    {p.demo   && <div><a href={`https://${p.demo}`}   target="_blank" rel="noreferrer" style={{color:'var(--primary)'}}>🚀 Live Demo</a></div>}
                  </div>
                </div>
              </div>
            ))}
          </div>
      }
    </div>
  );
}
