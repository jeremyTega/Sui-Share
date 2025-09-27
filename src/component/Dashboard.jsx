// src/components/Dashboard.jsx
import React, { useState } from 'react';
import Header from './Header';
import usersData from '../Data/dummyData.json';
import RequestWeaponModal from './RequestWeaponModal';
import './Dashboard.css';

const Dashboard = () => {
  // app state
  const [currentUser, setCurrentUser] = useState(null);         
  const [requestedWeapons, setRequestedWeapons] = useState([]); 
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedRequestsOpen, setSelectedRequestsOpen] = useState(false);

  // --- LOGIN ---
  const handleLogin = (userId) => {
    const user = usersData.find((u) => String(u.id) === String(userId));
    if (user) {
      setCurrentUser(user);
      setRequestedWeapons([]); // reset borrowed weapons when switching users
    } else {
      alert('User not found in dummy data');
    }
  };

  // --- REQUEST HANDLING ---
  const handleRequestWeapon = (weapon, fromUser) => {
    setRequestedWeapons((prev) => [
      ...prev,
      { ...weapon, borrowedFrom: fromUser.name, borrowedAt: Date.now() }
    ]);
  };

  const handleAcceptRequest = (weapon, owner) => {
    if (!currentUser) return alert('Please login to accept requests (demo).');
    handleRequestWeapon(weapon, owner);
  };

  const otherUsers = currentUser
    ? usersData.filter((u) => String(u.id) !== String(currentUser.id))
    : usersData;

  return (
    <>
      {/* Header gets login + modal handlers */}
      <Header
        currentUser={currentUser}
        onDemoLogin={handleLogin}
        onRequestWeapon={() => setShowRequestModal(true)}
        onSeeRequests={() => setSelectedRequestsOpen((s) => !s)}
        onLogout={() => {
          setCurrentUser(null);
          setRequestedWeapons([]);
        }}
      />

      <main className="main-sections">
        {/* Section 1: Fire button */}
        <section className="section section1">
          <button className="shoot-btn">fire</button>
        </section>

        <div className="divider" />

        {/* Section 2: Reserved space */}
        <section className="section section2">
          {/* Future UI here */}
        </section>

        <div className="divider" />

        {/* Section 3: Weapons & Requests */}
        <section className="section section3">
          {/* Weapons owned by current user */}
          <div style={{ marginBottom: 16 }}>
            <h3>Your Weapons</h3>
            {!currentUser ? (
              <p className="muted">Login to see your weapons</p>
            ) : (
              <div className="weapon-grid">
                {currentUser.weapons.map((wp) => (
                  <div className="weapon-card" key={wp.id}>
                    <img
                      src={wp.img}
                      alt={wp.name}
                      style={{ width: 96, height: 96, objectFit: 'cover', borderRadius: 8 }}
                    />
                    <div style={{ marginTop: 6 }}>{wp.name}</div>
                    <div style={{ fontSize: 12, color: '#999' }}>Power: {wp.power}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Weapons borrowed by current user */}
          <div style={{ marginTop: 20 }}>
            <h3>Borrowed / Requested Weapons (temporary)</h3>
            {requestedWeapons.length === 0 ? (
              <p className="muted">No borrowed weapons yet</p>
            ) : (
              <div className="weapon-grid">
                {requestedWeapons.map((wp) => (
                  <div key={wp.id} className="weapon-card requested">
                    <img
                      src={wp.img}
                      alt={wp.name}
                      style={{ width: 96, height: 96, objectFit: 'cover', borderRadius: 8 }}
                    />
                    <div style={{ marginTop: 6 }}>{wp.name}</div>
                    <div style={{ fontSize: 12, color: '#9a9' }}>From: {wp.borrowedFrom}</div>
                    <div style={{ fontSize: 11, color: '#777' }}>
                      Requested: {new Date(wp.borrowedAt).toLocaleTimeString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Demo requests panel */}
          {selectedRequestsOpen && (
            <div style={{ marginTop: 20 }}>
              <h3>Requests (demo owner view)</h3>
              {otherUsers.map((owner) => (
                <div
                  key={owner.id}
                  style={{
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                    paddingTop: 8,
                    marginTop: 8,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <strong>{owner.name}</strong>
                    <small style={{ color: '#999' }}>owner</small>
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                    {owner.weapons.slice(0, 3).map((wp) => (
                      <div key={wp.id} style={{ textAlign: 'center' }}>
                        <img
                          src={wp.img}
                          alt={wp.name}
                          style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 6 }}
                        />
                        <div style={{ fontSize: 12 }}>{wp.name}</div>
                        <button
                          style={{ marginTop: 6, padding: '4px 8px' }}
                          onClick={() => handleAcceptRequest(wp, owner)}
                        >
                          Accept (lend to me)
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Request modal */}
      {showRequestModal && (
        <RequestWeaponModal
          onClose={() => setShowRequestModal(false)}
          onRequest={(weapon, owner) => {
            if (!currentUser) return alert('Please login first (demo).');
            handleRequestWeapon(weapon, owner);
            setShowRequestModal(false);
          }}
        />
      )}
    </>
  );
};

export default Dashboard;
