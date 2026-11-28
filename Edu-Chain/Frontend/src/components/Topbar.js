import React from 'react';

export default function Topbar({ title, subtitle, name }) {
  const initials = name ? name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase() : 'U';

  return (
    <div className="topbar">
      <div className="topbar-left">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="topbar-right">
        <div className="search-box">
          <span style={{fontSize:'14px'}}>🔍</span>
          <span>Search...</span>
        </div>
        <div className="icon-btn">
          🔔<div className="notif-dot"/>
        </div>
        <div className="avatar-btn">{initials}</div>
      </div>
    </div>
  );
}
