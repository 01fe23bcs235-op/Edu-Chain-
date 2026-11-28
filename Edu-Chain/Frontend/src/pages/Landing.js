import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div style={{minHeight:'100vh', background:'#F5F7FA', fontFamily:'Segoe UI,system-ui,sans-serif'}}>

      {/* Navbar */}
      <nav style={{background:'white', borderBottom:'1px solid #DDE3EC', padding:'0 40px', height:'60px', display:'flex', alignItems:'center', justifyContent:'space-between', position:'sticky', top:0, zIndex:100}}>
        <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
          <div style={{width:'34px', height:'34px', background:'#0B3D91', borderRadius:'8px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'3px', padding:'7px'}}>
            <div style={{background:'white', borderRadius:'2px'}}/><div style={{background:'white', borderRadius:'2px'}}/>
            <div style={{background:'white', borderRadius:'2px'}}/><div style={{background:'white', borderRadius:'2px'}}/>
          </div>
          <div>
            <div style={{fontWeight:800, fontSize:'16px', color:'#0B3D91'}}>EduChain</div>
            <div style={{fontSize:'9px', color:'#94A3B8', letterSpacing:'1px', textTransform:'uppercase'}}>University Portal</div>
          </div>
        </div>
        <div style={{display:'flex', gap:'8px', alignItems:'center'}}>
          <Link to="/verify" style={{padding:'7px 16px', color:'#64748B', fontSize:'13px', fontWeight:600, textDecoration:'none'}}>Verify Certificate</Link>
          <Link to="/login" style={{padding:'7px 16px', color:'#0B3D91', fontSize:'13px', fontWeight:600, textDecoration:'none', border:'1px solid #0B3D91', borderRadius:'7px'}}>Login</Link>
          <Link to="/register" style={{padding:'7px 18px', background:'#0B3D91', color:'white', fontSize:'13px', fontWeight:600, textDecoration:'none', borderRadius:'7px'}}>Register</Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{maxWidth:'1100px', margin:'0 auto', padding:'80px 32px 60px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'60px', alignItems:'center'}}>
        <div>
          <div style={{display:'inline-block', background:'#EEF2FF', color:'#0B3D91', padding:'5px 14px', borderRadius:'20px', fontSize:'12px', fontWeight:700, marginBottom:'20px', letterSpacing:'0.5px'}}>
            🔗 Powered by Ethereum Blockchain
          </div>
          <h1 style={{fontSize:'clamp(32px,4vw,52px)', fontWeight:900, lineHeight:1.15, color:'#0F172A', marginBottom:'20px'}}>
            Academic Credential<br/>
            <span style={{color:'#0B3D91'}}>Verification Portal</span>
          </h1>
          <p style={{fontSize:'16px', color:'#64748B', lineHeight:1.7, marginBottom:'36px', maxWidth:'460px'}}>
            A secure, tamper-proof blockchain platform for issuing and verifying academic credentials, health records, and professional certifications — trusted by institutions and employers.
          </p>
          <div style={{display:'flex', gap:'12px', flexWrap:'wrap'}}>
            <Link to="/register" style={{padding:'13px 28px', background:'#0B3D91', color:'white', textDecoration:'none', borderRadius:'9px', fontWeight:700, fontSize:'14px'}}>
              Get Started Free →
            </Link>
            <Link to="/verify" style={{padding:'13px 28px', background:'white', color:'#0B3D91', textDecoration:'none', borderRadius:'9px', fontWeight:700, fontSize:'14px', border:'1px solid #DDE3EC'}}>
              Verify a Certificate
            </Link>
          </div>
        </div>

        {/* Right side visual */}
        <div style={{display:'flex', flexDirection:'column', gap:'12px'}}>
          {[
            { icon:'🎓', title:'Academic Records',    desc:'Degrees, transcripts, certifications', color:'#EEF2FF', accent:'#0B3D91' },
            { icon:'🏥', title:'Health Records',      desc:'Medical documents, doctor licenses',  color:'#ECFDF5', accent:'#059669' },
            { icon:'💼', title:'Employment History',  desc:'Experience letters, offer letters',   color:'#FEF3C7', accent:'#D97706' },
            { icon:'🪪', title:'Identity Documents',  desc:'Aadhaar, PAN, passport verification', color:'#F5F3FF', accent:'#7C3AED' },
            { icon:'📜', title:'Professional Licenses', desc:'Bar, medical, engineering licenses', color:'#FFF1F2', accent:'#E11D48' },
          ].map((item, i) => (
            <div key={i} style={{background:'white', border:'1px solid #DDE3EC', borderRadius:'10px', padding:'14px 16px', display:'flex', alignItems:'center', gap:'12px', borderLeft:`3px solid ${item.accent}`}}>
              <div style={{width:'38px', height:'38px', background:item.color, borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'18px', flexShrink:0}}>{item.icon}</div>
              <div>
                <div style={{fontWeight:700, fontSize:'13px', color:'#0F172A'}}>{item.title}</div>
                <div style={{fontSize:'11px', color:'#94A3B8'}}>{item.desc}</div>
              </div>
              <div style={{marginLeft:'auto', background:'#ECFDF5', color:'#059669', padding:'3px 10px', borderRadius:'20px', fontSize:'10px', fontWeight:700}}>⛓ On-Chain</div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats bar */}
      <section style={{background:'#0B3D91', padding:'28px 40px'}}>
        <div style={{maxWidth:'900px', margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'20px', textAlign:'center'}}>
          {[
            { val:'100%', label:'Tamper Proof' },
            { val:'3',    label:'User Roles' },
            { val:'5',    label:'Record Types' },
            { val:'∞',    label:'Scalable' },
          ].map((s,i) => (
            <div key={i}>
              <div style={{fontSize:'28px', fontWeight:900, color:'white'}}>{s.val}</div>
              <div style={{fontSize:'12px', color:'rgba(255,255,255,0.6)', marginTop:'2px', textTransform:'uppercase', letterSpacing:'0.5px'}}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section style={{maxWidth:'1000px', margin:'0 auto', padding:'60px 32px'}}>
        <h2 style={{textAlign:'center', fontSize:'28px', fontWeight:800, color:'#0F172A', marginBottom:'8px'}}>How It Works</h2>
        <p style={{textAlign:'center', color:'#64748B', marginBottom:'40px', fontSize:'14px'}}>Three simple steps to secure verification</p>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'20px'}}>
          {[
            { num:'01', icon:'🏛️', title:'Institution Issues Record', desc:'Admin logs in, fills credential details, uploads to IPFS, signs on blockchain. Tamper-proof forever.' },
            { num:'02', icon:'🎓', title:'Student Owns It',           desc:'Record linked to student wallet address. Student views credentials, uploads resume, manages placement profile.' },
            { num:'03', icon:'✅', title:'Instant Verification',      desc:'Employer or placement cell pastes wallet address. Blockchain verifies authenticity in seconds.' },
          ].map((step, i) => (
            <div key={i} style={{background:'white', border:'1px solid #DDE3EC', borderRadius:'12px', padding:'24px', textAlign:'center'}}>
              <div style={{fontSize:'11px', fontWeight:700, color:'#0B3D91', letterSpacing:'1px', marginBottom:'12px'}}>STEP {step.num}</div>
              <div style={{fontSize:'32px', marginBottom:'12px'}}>{step.icon}</div>
              <h3 style={{fontSize:'15px', fontWeight:700, color:'#0F172A', marginBottom:'8px'}}>{step.title}</h3>
              <p style={{fontSize:'13px', color:'#64748B', lineHeight:1.6}}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Three roles */}
      <section style={{background:'white', borderTop:'1px solid #DDE3EC', borderBottom:'1px solid #DDE3EC', padding:'60px 32px'}}>
        <div style={{maxWidth:'1000px', margin:'0 auto'}}>
          <h2 style={{textAlign:'center', fontSize:'28px', fontWeight:800, color:'#0F172A', marginBottom:'8px'}}>Built for Every Role</h2>
          <p style={{textAlign:'center', color:'#64748B', marginBottom:'40px', fontSize:'14px'}}>One platform, three powerful dashboards</p>
          <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'20px'}}>
            {[
              { icon:'🏛️', role:'Institution Admin', color:'#EEF2FF', accent:'#0B3D91',
                features:['Issue 5 types of records','Verify uploaded documents','Blockchain audit log','QR verification system','Manage all students'] },
              { icon:'🎓', role:'Student', color:'#ECFDF5', accent:'#059669',
                features:['View verified credentials','Upload resume & skills','Track semester CGPA','Receive placement alerts','Pre-university records'] },
              { icon:'💼', role:'Placement Cell', color:'#FEF3C7', accent:'#D97706',
                features:['Filter by CGPA & semester','Company drive management','Interview round tracking','Send placement notifications','Placement analytics'] },
            ].map((r,i) => (
              <div key={i} style={{border:'1px solid #DDE3EC', borderRadius:'12px', overflow:'hidden'}}>
                <div style={{background:r.color, padding:'20px', borderBottom:`3px solid ${r.accent}`, textAlign:'center'}}>
                  <div style={{fontSize:'32px', marginBottom:'8px'}}>{r.icon}</div>
                  <div style={{fontWeight:800, fontSize:'16px', color:r.accent}}>{r.role}</div>
                </div>
                <div style={{padding:'16px'}}>
                  {r.features.map((f,j) => (
                    <div key={j} style={{display:'flex', alignItems:'center', gap:'8px', padding:'6px 0', borderBottom: j<r.features.length-1?'1px solid #F1F5F9':'none', fontSize:'13px', color:'#374151'}}>
                      <span style={{color:r.accent, fontWeight:700}}>✓</span> {f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{maxWidth:'600px', margin:'0 auto', padding:'60px 32px', textAlign:'center'}}>
        <h2 style={{fontSize:'28px', fontWeight:800, color:'#0F172A', marginBottom:'12px'}}>Ready to Get Started?</h2>
        <p style={{color:'#64748B', fontSize:'14px', marginBottom:'28px', lineHeight:1.6}}>Join EduChain and experience the future of secure academic credential verification</p>
        <div style={{display:'flex', gap:'12px', justifyContent:'center'}}>
          <Link to="/register" style={{padding:'13px 28px', background:'#0B3D91', color:'white', textDecoration:'none', borderRadius:'9px', fontWeight:700, fontSize:'14px'}}>Create Account</Link>
          <Link to="/verify" style={{padding:'13px 28px', background:'white', color:'#0B3D91', textDecoration:'none', borderRadius:'9px', fontWeight:700, fontSize:'14px', border:'1px solid #DDE3EC'}}>Verify Certificate</Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{background:'#0F172A', padding:'24px 40px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'12px'}}>
        <div style={{display:'flex', alignItems:'center', gap:'8px'}}>
          <div style={{width:'28px', height:'28px', background:'#0B3D91', borderRadius:'6px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2px', padding:'5px'}}>
            <div style={{background:'white', borderRadius:'1px'}}/><div style={{background:'white', borderRadius:'1px'}}/>
            <div style={{background:'white', borderRadius:'1px'}}/><div style={{background:'white', borderRadius:'1px'}}/>
          </div>
          <span style={{color:'white', fontWeight:700, fontSize:'14px'}}>EduChain</span>
        </div>
        <span style={{color:'#475569', fontSize:'12px'}}>Blockchain-Based Academic Credential Verification System · 2024-25</span>
        <div style={{display:'flex', gap:'16px'}}>
          <Link to="/verify" style={{color:'#475569', fontSize:'12px', textDecoration:'none'}}>Verify</Link>
          <Link to="/login"  style={{color:'#475569', fontSize:'12px', textDecoration:'none'}}>Login</Link>
          <Link to="/register" style={{color:'#475569', fontSize:'12px', textDecoration:'none'}}>Register</Link>
        </div>
      </footer>
    </div>
  );
}
