import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL } from '../../utils/constants';

export default function StudentNotifications() {
  const [notifs, setNotifs] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      axios.get(`${API_URL}/students/notifications/${payload.walletAddress}`,
        { headers:{ Authorization:`Bearer ${token}` }})
        .then(r => setNotifs(r.data));
    } catch(e) {}
  }, []);

  const markRead = async (id) => {
    await axios.patch(`${API_URL}/students/notifications/${id}/read`, {},
      { headers:{ Authorization:`Bearer ${token}` }});
    setNotifs(n => n.map(x => x._id===id ? {...x,isRead:true} : x));
  };

  const typeConfig = {
    shortlist:{ icon:'🎯', label:'Shortlisted',     color:'badge-blue' },
    interview:{ icon:'📅', label:'Interview Call',  color:'badge-amber' },
    offer:    { icon:'🎉', label:'Job Offer',        color:'badge-green' },
    general:  { icon:'📢', label:'General',         color:'badge-gray' },
  };

  const unread = notifs.filter(n => !n.isRead);
  const read   = notifs.filter(n =>  n.isRead);

  return (
    <div>
      <div className="stats-grid" style={{gridTemplateColumns:'repeat(3,1fr)'}}>
        <div className="stat-card blue"><div className="stat-val">{notifs.length}</div><div className="stat-label">Total</div></div>
        <div className="stat-card red"><div className="stat-val">{unread.length}</div><div className="stat-label">Unread</div></div>
        <div className="stat-card green"><div className="stat-val">{read.length}</div><div className="stat-label">Read</div></div>
      </div>

      {unread.length > 0 && <>
        <div className="section-heading">Unread Notifications</div>
        {unread.map((n,i) => {
          const tc = typeConfig[n.type]||typeConfig.general;
          return (
            <div key={i} className="card" style={{borderLeft:'3px solid var(--primary)'}}>
              <div className="card-body">
                <div style={{display:'flex',alignItems:'flex-start',gap:'12px'}}>
                  <span style={{fontSize:'24px'}}>{tc.icon}</span>
                  <div style={{flex:1}}>
                    <div style={{display:'flex',alignItems:'center',gap:'8px',marginBottom:'6px'}}>
                      <span className={`badge ${tc.color}`}>{tc.label}</span>
                      <span style={{fontSize:'11px',color:'var(--muted)'}}>{new Date(n.createdAt).toLocaleString()}</span>
                    </div>
                    <p style={{fontSize:'14px',lineHeight:1.6,marginBottom:'8px'}}>{n.message}</p>
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                      <span style={{fontSize:'12px',color:'var(--muted)'}}>From: {n.sentBy}</span>
                      <button className="btn btn-sm btn-outline" onClick={()=>markRead(n._id)}>Mark as Read</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </>}

      {read.length > 0 && <>
        <div className="section-heading">Read Notifications</div>
        {read.map((n,i) => {
          const tc = typeConfig[n.type]||typeConfig.general;
          return (
            <div key={i} className="card" style={{opacity:0.7}}>
              <div className="card-body">
                <div style={{display:'flex',gap:'12px'}}>
                  <span style={{fontSize:'20px'}}>{tc.icon}</span>
                  <div>
                    <div style={{display:'flex',gap:'8px',marginBottom:'4px'}}>
                      <span className={`badge ${tc.color}`}>{tc.label}</span>
                      <span style={{fontSize:'11px',color:'var(--muted)'}}>{new Date(n.createdAt).toLocaleString()}</span>
                    </div>
                    <p style={{fontSize:'13px',color:'var(--muted)'}}>{n.message}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </>}

      {notifs.length === 0 && (
        <div className="empty-state"><div className="empty-icon">🔔</div><h3>No notifications yet</h3><p>Placement cell will notify you here when shortlisted</p></div>
      )}
    </div>
  );
}
