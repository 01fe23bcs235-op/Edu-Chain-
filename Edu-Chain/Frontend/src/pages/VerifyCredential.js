import React, { useState } from 'react';
import axios from 'axios';
import { API_URL, RECORD_TYPES } from '../utils/constants';
import { Link } from 'react-router-dom';

export default function VerifyCredential() {
  const [wallet, setWallet] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!wallet.trim()) return;
    setLoading(true); setResult(null);
    try {
      const res = await axios.get(`${API_URL}/credentials/verify/${wallet.trim()}`);
      setResult(res.data);
    } catch { setResult({ verified:false, total:0, credentials:[], summary:{} }); }
    setLoading(false);
  };

  return (
    <div style={{minHeight:'100vh', background:'#F5F7FA', fontFamily:'Segoe UI,system-ui,sans-serif'}}>

      {/* Navbar */}
      <nav style={{background:'white', borderBottom:'1px solid #DDE3EC', padding:'0 40px', height:'56px', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <Link to="/" style={{display:'flex', alignItems:'center', gap:'8px', textDecoration:'none'}}>
          <div style={{width:'30px', height:'30px', background:'#0B3D91', borderRadius:'7px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'3px', padding:'6px'}}>
            <div style={{background:'white', borderRadius:'1px'}}/><div style={{background:'white', borderRadius:'1px'}}/>
            <div style={{background:'white', borderRadius:'1px'}}/><div style={{background:'white', borderRadius:'1px'}}/>
          </div>
          <span style={{fontWeight:800, fontSize:'15px', color:'#0B3D91'}}>EduChain</span>
        </Link>
        <div style={{display:'flex', gap:'8px'}}>
          <Link to="/login"    style={{padding:'7px 16px', color:'#0B3D91', fontSize:'13px', fontWeight:600, textDecoration:'none', border:'1px solid #0B3D91', borderRadius:'7px'}}>Login</Link>
          <Link to="/register" style={{padding:'7px 16px', background:'#0B3D91', color:'white', fontSize:'13px', fontWeight:600, textDecoration:'none', borderRadius:'7px'}}>Register</Link>
        </div>
      </nav>

      <div style={{maxWidth:'800px', margin:'0 auto', padding:'48px 24px'}}>

        {/* Search box */}
        <div style={{background:'#0B3D91', borderRadius:'14px', padding:'40px', textAlign:'center', marginBottom:'32px', color:'white'}}>
          <h1 style={{fontSize:'26px', fontWeight:800, marginBottom:'8px'}}>🔍 Verify Academic Credentials</h1>
          <p style={{color:'rgba(255,255,255,0.7)', fontSize:'14px', marginBottom:'28px'}}>
            Enter a student's wallet address to instantly verify their blockchain records
          </p>
          <div style={{display:'flex', gap:'10px', justifyContent:'center', flexWrap:'wrap'}}>
            <input
              style={{width:'380px', maxWidth:'100%', padding:'12px 16px', borderRadius:'8px', border:'none', fontSize:'14px', outline:'none', boxSizing:'border-box'}}
              placeholder="Enter wallet address (0x...)"
              value={wallet} onChange={e=>setWallet(e.target.value)}
              onKeyDown={e=>e.key==='Enter'&&handleVerify()}/>
            <button
              style={{padding:'12px 28px', background:'white', color:'#0B3D91', border:'none', borderRadius:'8px', fontSize:'14px', fontWeight:700, cursor:'pointer'}}
              onClick={handleVerify} disabled={loading}>
              {loading ? 'Verifying...' : 'Verify Now'}
            </button>
          </div>
        </div>

        {/* Results */}
        {result && (
          <div>
            <div style={{background: result.verified?'#ECFDF5':'#FEF2F2', border:`1px solid ${result.verified?'#BBF7D0':'#FECACA'}`, color:result.verified?'#166534':'#991B1B', padding:'16px', borderRadius:'10px', textAlign:'center', fontWeight:700, fontSize:'15px', marginBottom:'24px'}}>
              {result.verified
                ? `✅ ${result.total} Verified Record${result.total>1?'s':''} Found on Blockchain`
                : '❌ No Valid Records Found for This Address'}
            </div>

            {result.verified && (
              <>
                {/* Summary */}
                <div style={{display:'flex', gap:'12px', flexWrap:'wrap', marginBottom:'24px'}}>
                  {Object.entries(RECORD_TYPES).map(([key,val]) =>
                    result.summary[key] > 0 ? (
                      <div key={key} style={{background:'white', border:'1px solid #DDE3EC', borderRadius:'10px', padding:'12px 20px', textAlign:'center', borderTop:`3px solid ${val.color}`}}>
                        <div style={{fontSize:'20px', marginBottom:'4px'}}>{val.icon}</div>
                        <div style={{fontWeight:800, fontSize:'18px', color:val.color}}>{result.summary[key]}</div>
                        <div style={{fontSize:'11px', color:'#94A3B8'}}>{val.label}</div>
                      </div>
                    ) : null
                  )}
                </div>

                {/* Records */}
                <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:'14px'}}>
                  {result.credentials.map((rec,i) => {
                    const rt = RECORD_TYPES[rec.recordType]||RECORD_TYPES.academic;
                    return (
                      <div key={i} style={{background:'white', border:'1px solid #DDE3EC', borderRadius:'10px', padding:'18px', borderTop:`3px solid ${rt.color}`}}>
                        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'12px'}}>
                          <div style={{display:'flex', alignItems:'center', gap:'8px'}}>
                            <span style={{fontSize:'18px'}}>{rt.icon}</span>
                            <span style={{fontSize:'12px', fontWeight:700, color:rt.color}}>{rt.label}</span>
                          </div>
                          <span style={{background:'#ECFDF5', color:'#166534', padding:'3px 10px', borderRadius:'20px', fontSize:'11px', fontWeight:700}}>⛓ Verified</span>
                        </div>
                        <h3 style={{fontSize:'14px', fontWeight:700, color:'#0F172A', marginBottom:'10px'}}>
                          {rec.degree||rec.recordTitle||rec.jobTitle||rec.licenseType||rec.documentType||'Record'}
                        </h3>
                        <div style={{fontSize:'12px', color:'#64748B', display:'flex', flexDirection:'column', gap:'4px'}}>
                          <div><span style={{color:'#94A3B8'}}>Name: </span>{rec.holderName}</div>
                          <div><span style={{color:'#94A3B8'}}>Issued by: </span>{rec.institution||rec.hospital||rec.company||rec.issuingBody||rec.issuedBy}</div>
                          {rec.graduationYear && <div><span style={{color:'#94A3B8'}}>Year: </span>{rec.graduationYear}</div>}
                          <div><span style={{color:'#94A3B8'}}>Date: </span>{new Date(rec.createdAt).toLocaleDateString()}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
