import React from 'react';
import { X } from 'lucide-react';

export default function Sidebar({ clients, client, itemCount, onReset, onClient, onSection, mobileOpen, onClose }) {
  return (
    <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-heading">
        <div className="brand">Workspace</div>
        <button className="sidebar-close" aria-label="Close sidebar" onClick={onClose}><X size={17} /></button>
      </div>
      <nav>
        <p className="nav-label">Production</p>
        <button className="nav-link active" onClick={onReset}>All work <span>{itemCount}</span></button>
        <button className="nav-link" onClick={() => onSection('shoot')}>Shoots</button>
        <button className="nav-link" onClick={() => onSection('post')}>Post</button>
        <button className="nav-link" onClick={() => onSection('delivery')}>Deliveries</button>
        <p className="nav-label">Clients</p>
        <div className="client-nav">{clients.map(name => (
          <button key={name} className={`nav-link ${client === name ? 'active' : ''}`} onClick={() => onClient(name)}>{name}</button>
        ))}</div>
        <p className="nav-label">Internal</p>
        <button className="nav-link" onClick={() => onSection('admin')}>Admin</button>
        <button className="nav-link" onClick={() => onSection('hiring')}>Hiring</button>
      </nav>
      <div className="sidebar-foot"><span className="team-mark">ST</span><div><strong>Studio team</strong><small>Production workspace</small></div></div>
    </aside>
  );
}
