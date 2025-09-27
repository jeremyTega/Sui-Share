// src/components/RequestWeaponModal.jsx
import React, { useState } from 'react';
import usersData from '../Data/dummyData.json';

export default function RequestWeaponModal({ onClose, onRequest }) {
  const [selectedUser, setSelectedUser] = useState(null);

  const onlineUsers = usersData.filter((u) => u.online);

  return (
    <div style={{
      position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(0,0,0,0.6)', zIndex: 9999
    }}>
      <div style={{ width: 780, maxWidth: '95%', background: '#0f1724', color: '#fff', padding: 20, borderRadius: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Request Weapon from Online Users</h3>
          <button onClick={onClose}>Close</button>
        </div>

        {!selectedUser ? (
          <div style={{ marginTop: 14 }}>
            <p>Select a user to view their weapons</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
              {onlineUsers.map(u => (
                <div key={u.id} onClick={() => setSelectedUser(u)} style={{ cursor: 'pointer', padding: 10, background: '#081122', borderRadius: 8 }}>
                  <strong>{u.name}</strong>
                  <div style={{ fontSize: 12, color: '#9aa' }}>{u.weapons.length} weapons</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ marginTop: 12 }}>
            <button onClick={() => setSelectedUser(null)} style={{ marginBottom: 8 }}>← Back to users</button>
            <h4>{selectedUser.name}'s weapons</h4>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 10 }}>
              {selectedUser.weapons.map(wp => (
                <div key={wp.id} style={{ width: 180, background: '#071025', padding: 8, borderRadius: 8 }}>
                  <img src={wp.img} alt={wp.name} style={{ width: '100%', height: 90, objectFit: 'cover', borderRadius: 6 }} />
                  <div style={{ marginTop: 8 }}>{wp.name}</div>
                  <div style={{ fontSize: 12, color: '#9aa' }}>Power: {wp.power}</div>
                  <button style={{ marginTop: 8 }} onClick={() => { onRequest(wp, selectedUser); }}>
                    Request
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
