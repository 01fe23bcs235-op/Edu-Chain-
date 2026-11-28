import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL, RECORD_TYPES } from '../utils/constants';

const FORMS = {
  academic: [
    { key:'holderName', label:'Student Full Name', placeholder:'Jane Smith' },
    { key:'degree', label:'Degree / Certificate', placeholder:'B.Tech Computer Science' },
    { key:'institution', label:'Institution', placeholder:'MIT University' },
    { key:'graduationYear', label:'Graduation Year', placeholder:'2024' },
    { key:'grade', label:'Grade / GPA', placeholder:'First Class / 3.9' },
    { key:'walletAddress', label:'Student Wallet Address', placeholder:'0x...' },
  ],
  health: [
    { key:'holderName', label:'Patient Full Name', placeholder:'John Doe' },
    { key:'recordTitle', label:'Record Title', placeholder:'Annual Health Checkup' },
    { key:'diagnosis', label:'Diagnosis', placeholder:'Type 2 Diabetes' },
    { key:'treatment', label:'Treatment', placeholder:'Metformin 500mg' },
    { key:'hospital', label:'Hospital / Clinic', placeholder:'Apollo Hospital' },
    { key:'doctorName', label:"Doctor's Name", placeholder:'Dr. Sarah Johnson' },
    { key:'walletAddress', label:'Patient Wallet Address', placeholder:'0x...' },
  ],
  identity: [
    { key:'holderName', label:'Full Name', placeholder:'Jane Smith' },
    { key:'documentType', label:'Document Type', placeholder:'Passport / Aadhaar / PAN' },
    { key:'documentNumber', label:'Document Number', placeholder:'A1234567' },
    { key:'nationality', label:'Nationality', placeholder:'Indian' },
    { key:'walletAddress', label:'Wallet Address', placeholder:'0x...' },
  ],
  employment: [
    { key:'holderName', label:'Employee Full Name', placeholder:'John Doe' },
    { key:'jobTitle', label:'Job Title', placeholder:'Senior Software Engineer' },
    { key:'company', label:'Company Name', placeholder:'Google LLC' },
    { key:'employmentType', label:'Employment Type', placeholder:'Full-time / Contract' },
    { key:'walletAddress', label:'Employee Wallet Address', placeholder:'0x...' },
  ],
  license: [
    { key:'holderName', label:'License Holder Name', placeholder:'Dr. Jane Smith' },
    { key:'licenseType', label:'License Type', placeholder:'Medical License' },
    { key:'licenseNumber', label:'License Number', placeholder:'MED-2024-001' },
    { key:'issuingBody', label:'Issuing Authority', placeholder:'Medical Council of India' },
    { key:'walletAddress', label:'Wallet Address', placeholder:'0x...' },
  ],
};

export default function AdminDashboard() {
  const [activeType, setActiveType] = useState('academic');
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [allRecords, setAllRecords] = useState([]);
  const [activeTab, setActiveTab] = useState('issue'); // 'issue' or 'records'
  const [filterType, setFilterType] = useState('all');
  const [searchWallet, setSearchWallet] = useState('');
  const token = localStorage.getItem('token');

  const fetchAllRecords = async () => {
    if (!searchWallet.trim()) return;
    try {
      const res = await axios.get(`${API_URL}/credentials/student/${searchWallet.trim()}`);
      setAllRecords(res.data);
    } catch { setAllRecords([]); }
  };

  const fetchRecentRecords = async () => {
    // Fetch records for the demo wallets to show admin overview
    try {
      const wallets = [
        '0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266',
        '0x70997970c51812dc3a010c7d01b50e0d17dc79c8',
        '0x3c44cdddb6a900fa2b585dd299e03d12fa4293bc',
      ];
      const results = await Promise.all(
        wallets.map(w => axios.get(`${API_URL}/credentials/student/${w}`).then(r => r.data).catch(() => []))
      );
      setAllRecords(results.flat());
    } catch { }
  };

  useEffect(() => {
    if (activeTab === 'records') fetchRecentRecords();
  }, [activeTab]);

  const handleSubmit = async () => {
    setLoading(true); setMsg('');
    try {
      await axios.post(`${API_URL}/credentials/issue`,
        { ...form, recordType: activeType, issuedBy: 'EduChain Admin',
          ipfsHash: 'QmDemo' + Date.now(),
          txHash: '0x' + Math.random().toString(16).slice(2) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMsg('success'); setForm({});
      if (activeTab === 'records') fetchRecentRecords();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error issuing record');
    }
    setLoading(false);
  };

  const handleRevoke = async (id) => {
    if (!window.confirm('Revoke this record?')) return;
    try {
      await axios.patch(`${API_URL}/credentials/revoke/${id}`,
        {}, { headers: { Authorization: `Bearer ${token}` } });
      fetchRecentRecords();
    } catch (err) { alert('Error revoking record'); }
  };

  const filtered = filterType === 'all' ? allRecords : allRecords.filter(r => r.recordType === filterType);
  const fields = FORMS[activeType] || [];

  const stats = Object.keys(RECORD_TYPES).reduce((acc, k) => ({
    ...acc, [k]: allRecords.filter(r => r.recordType === k).length
  }), {});

  return (
    <div style={s.page}>
      {/* Header */}
      <div style={s.header}>
        <div>
          <h1 style={s.title}>🏛️ Institution Dashboard</h1>
          <p style={s.sub}>Issue and manage blockchain-verified records</p>
        </div>
        <div style={s.tabSwitcher}>
          <button style={{...s.tabSwBtn, ...(activeTab==='issue' ? s.tabSwActive : {})}}
            onClick={() => setActiveTab('issue')}>➕ Issue Record</button>
          <button style={{...s.tabSwBtn, ...(activeTab==='records' ? s.tabSwActive : {})}}
            onClick={() => setActiveTab('records')}>📋 View All Records</button>
        </div>
      </div>

      {/* ISSUE TAB */}
      {activeTab === 'issue' && <>
        {/* Record type tabs */}
        <div style={s.tabs}>
          {Object.entries(RECORD_TYPES).map(([key, val]) => (
            <button key={key}
              style={{...s.tab, ...(activeType===key ? {...s.tabActive, borderColor:val.color, color:val.color, background:val.bg} : {})}}
              onClick={() => { setActiveType(key); setForm({}); setMsg(''); }}>
              {val.icon} {val.label}
            </button>
          ))}
        </div>

        <div className="glass" style={s.formCard}>
          <div style={s.formHeader}>
            <span style={{fontSize:'36px'}}>{RECORD_TYPES[activeType].icon}</span>
            <div>
              <h2 style={s.formTitle}>Issue {RECORD_TYPES[activeType].label} Record</h2>
              <p style={s.formSub}>Creates a tamper-proof record on the blockchain</p>
            </div>
          </div>

          {msg === 'success' && <div style={s.success}>✅ Record issued successfully on the blockchain!</div>}
          {msg && msg !== 'success' && <div style={s.error}>❌ {msg}</div>}

          <div style={s.fieldGrid}>
            {fields.map(f => (
              <div key={f.key} style={s.field}>
                <label style={s.label}>{f.label}</label>
                <input placeholder={f.placeholder} value={form[f.key]||''}
                  onChange={e => setForm({...form, [f.key]:e.target.value})} />
              </div>
            ))}
          </div>

          <button style={s.btn} onClick={handleSubmit} disabled={loading}>
            {loading ? '⏳ Issuing on Blockchain...' : `🔗 Issue ${RECORD_TYPES[activeType].label} Record`}
          </button>
        </div>
      </>}

      {/* RECORDS TAB */}
      {activeTab === 'records' && <>
        {/* Stats */}
        <div style={s.statsGrid}>
          <div className="glass" style={s.totalStat}>
            <span style={s.totalNum}>{allRecords.length}</span>
            <span style={s.totalLabel}>Total Records Issued</span>
          </div>
          {Object.entries(RECORD_TYPES).map(([key, val]) => (
            <div key={key} style={{...s.statCard, background:val.bg, borderColor:val.color+'40'}}>
              <span style={{fontSize:'22px'}}>{val.icon}</span>
              <span style={{fontSize:'22px', fontWeight:800, color:val.color}}>{stats[key]}</span>
              <span style={{fontSize:'11px', color:'#94a3b8'}}>{val.label}</span>
            </div>
          ))}
        </div>

        {/* Search by wallet */}
        <div className="glass" style={s.searchBox}>
          <h3 style={{color:'white', marginBottom:'12px', fontSize:'15px'}}>🔍 Search Records by Wallet</h3>
          <div style={s.searchRow}>
            <input placeholder="Enter wallet address to search..." value={searchWallet}
              onChange={e => setSearchWallet(e.target.value)} />
            <button style={s.searchBtn} onClick={fetchAllRecords}>Search</button>
            <button style={s.clearBtn} onClick={() => { setSearchWallet(''); fetchRecentRecords(); }}>Show All</button>
          </div>
        </div>

        {/* Filter */}
        <div style={s.filterBar}>
          {['all', ...Object.keys(RECORD_TYPES)].map(f => (
            <button key={f} style={{...s.filterBtn, ...(filterType===f ? s.filterActive : {})}}
              onClick={() => setFilterType(f)}>
              {f === 'all' ? '📋 All' : `${RECORD_TYPES[f].icon} ${RECORD_TYPES[f].label}`}
            </button>
          ))}
        </div>

        {/* Records list */}
        {filtered.length === 0
          ? <div style={s.empty}>No records found. Issue some records first or search by wallet address.</div>
          : <div style={s.grid}>
            {filtered.map((rec, i) => {
              const rt = RECORD_TYPES[rec.recordType] || RECORD_TYPES.academic;
              return (
                <div key={i} className="glass" style={s.card}>
                  <div style={s.cardTop}>
                    <div style={{...s.badge, background:rt.bg, color:rt.color, border:`1px solid ${rt.color}40`}}>
                      {rt.icon} {rt.label}
                    </div>
                    <div style={{...s.validBadge,
                      background: rec.isValid ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
                      color: rec.isValid ? '#34d399' : '#f87171'}}>
                      {rec.isValid ? '✓ Valid' : '✗ Revoked'}
                    </div>
                  </div>

                  <h3 style={s.cardTitle}>
                    {rec.degree||rec.recordTitle||rec.jobTitle||rec.licenseType||rec.documentType||'Record'}
                  </h3>

                  <div style={s.cardDetails}>
                    <div style={s.detail}><span style={s.dk}>Holder</span><span style={s.dv}>{rec.holderName}</span></div>
                    <div style={s.detail}><span style={s.dk}>Wallet</span>
                      <span style={{...s.dv, fontFamily:'monospace', fontSize:'11px'}}>
                        {rec.walletAddress?.slice(0,8)}...{rec.walletAddress?.slice(-4)}
                      </span>
                    </div>
                    <div style={s.detail}><span style={s.dk}>Institution</span>
                      <span style={s.dv}>{rec.institution||rec.hospital||rec.company||rec.issuingBody||'-'}</span>
                    </div>
                    {rec.graduationYear && <div style={s.detail}><span style={s.dk}>Year</span><span style={s.dv}>{rec.graduationYear}</span></div>}
                    {rec.grade && <div style={s.detail}><span style={s.dk}>Grade</span><span style={s.dv}>{rec.grade}</span></div>}
                    <div style={s.detail}><span style={s.dk}>Issued</span>
                      <span style={s.dv}>{new Date(rec.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {rec.isValid && (
                    <button style={s.revokeBtn} onClick={() => handleRevoke(rec._id)}>
                      Revoke Record
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        }
      </>}
    </div>
  );
}

const s = {
  page: { maxWidth:'1100px', margin:'0 auto', padding:'40px 24px' },
  header: { display:'flex', justifyContent:'space-between', alignItems:'flex-start', flexWrap:'wrap', gap:'16px', marginBottom:'32px' },
  title: { fontSize:'30px', fontWeight:800, color:'white', marginBottom:'6px' },
  sub: { color:'#64748b' },
  tabSwitcher: { display:'flex', gap:'8px' },
  tabSwBtn: { padding:'10px 20px', borderRadius:'10px', border:'1px solid rgba(255,255,255,0.1)', background:'rgba(255,255,255,0.04)', color:'#94a3b8', fontSize:'14px', fontWeight:600 },
  tabSwActive: { background:'rgba(59,79,216,0.2)', border:'1px solid #3b4fd8', color:'#818cf8' },
  tabs: { display:'flex', gap:'10px', flexWrap:'wrap', marginBottom:'24px' },
  tab: { padding:'10px 20px', borderRadius:'10px', border:'1px solid rgba(255,255,255,0.1)', background:'rgba(255,255,255,0.04)', color:'#94a3b8', fontSize:'14px', fontWeight:600, transition:'all 0.2s' },
  tabActive: { fontWeight:700 },
  formCard: { padding:'36px' },
  formHeader: { display:'flex', alignItems:'center', gap:'16px', marginBottom:'28px' },
  formTitle: { fontSize:'22px', fontWeight:700, color:'white', marginBottom:'4px' },
  formSub: { color:'#64748b', fontSize:'13px' },
  success: { background:'rgba(16,185,129,0.1)', border:'1px solid rgba(16,185,129,0.3)', color:'#34d399', padding:'14px', borderRadius:'10px', marginBottom:'20px' },
  error: { background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.3)', color:'#f87171', padding:'14px', borderRadius:'10px', marginBottom:'20px' },
  fieldGrid: { display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:'16px', marginBottom:'24px' },
  field: {},
  label: { display:'block', color:'#94a3b8', fontSize:'12px', fontWeight:700, marginBottom:'8px', textTransform:'uppercase', letterSpacing:'0.5px' },
  btn: { padding:'14px 32px', background:'linear-gradient(135deg,#3b4fd8,#6366f1)', color:'white', border:'none', borderRadius:'12px', fontSize:'15px', fontWeight:700 },
  statsGrid: { display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(130px,1fr))', gap:'14px', marginBottom:'24px' },
  totalStat: { padding:'20px', textAlign:'center', display:'flex', flexDirection:'column', gap:'4px' },
  totalNum: { fontSize:'32px', fontWeight:900, color:'white' },
  totalLabel: { color:'#64748b', fontSize:'12px', fontWeight:600 },
  statCard: { padding:'18px 12px', borderRadius:'14px', border:'1px solid', textAlign:'center', display:'flex', flexDirection:'column', alignItems:'center', gap:'4px' },
  searchBox: { padding:'20px', marginBottom:'20px' },
  searchRow: { display:'flex', gap:'10px', flexWrap:'wrap' },
  searchBtn: { padding:'12px 24px', background:'linear-gradient(135deg,#3b4fd8,#6366f1)', color:'white', border:'none', borderRadius:'10px', fontWeight:700, whiteSpace:'nowrap' },
  clearBtn: { padding:'12px 20px', background:'rgba(255,255,255,0.06)', color:'#94a3b8', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'10px', fontWeight:600, whiteSpace:'nowrap' },
  filterBar: { display:'flex', gap:'8px', flexWrap:'wrap', marginBottom:'20px' },
  filterBtn: { padding:'8px 16px', borderRadius:'8px', border:'1px solid rgba(255,255,255,0.1)', background:'rgba(255,255,255,0.04)', color:'#94a3b8', fontSize:'13px', fontWeight:600 },
  filterActive: { background:'rgba(59,79,216,0.2)', border:'1px solid #3b4fd8', color:'#818cf8' },
  empty: { textAlign:'center', color:'#64748b', padding:'60px', fontSize:'15px' },
  grid: { display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:'16px' },
  card: { padding:'24px' },
  cardTop: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'14px' },
  badge: { padding:'4px 12px', borderRadius:'20px', fontSize:'12px', fontWeight:700 },
  validBadge: { padding:'4px 12px', borderRadius:'20px', fontSize:'12px', fontWeight:700 },
  cardTitle: { fontSize:'16px', fontWeight:700, color:'white', marginBottom:'14px' },
  cardDetails: { display:'flex', flexDirection:'column', gap:'8px', marginBottom:'16px' },
  detail: { display:'flex', justifyContent:'space-between' },
  dk: { color:'#64748b', fontSize:'13px' },
  dv: { color:'#e2e8f0', fontSize:'13px', fontWeight:600, textAlign:'right', maxWidth:'180px' },
  revokeBtn: { width:'100%', padding:'8px', background:'rgba(239,68,68,0.1)', color:'#f87171', border:'1px solid rgba(239,68,68,0.3)', borderRadius:'8px', fontSize:'13px', fontWeight:600 },
};
