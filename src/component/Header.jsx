// src/components/Header.jsx
import React, { useState } from "react";
import usersData from "../Data/dummyData.json";
import "./Header.css";

const Header = ({ currentUser, onDemoLogin, onLogout, onRequestWeapon, onSeeRequests }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="app-header">
      <div className="logo">Sui Share</div>

      <div className="header-actions">
        <button className="wallet-btn">Connect Wallet</button>

        <button className="nav-btn" onClick={onSeeRequests}>
          See Request
        </button>

        <button className="nav-btn" onClick={onRequestWeapon}>
          Request Weapon
        </button>

        {/* Profile Icon */}
        <div className="profile-wrapper">
          <button
            className="profile-btn"
            onClick={() => setDropdownOpen((prev) => !prev)}
          >
            <span role="img" aria-label="profile">
              👤
            </span>
          </button>

          {dropdownOpen && (
            <div className="profile-dropdown">
              {!currentUser ? (
                <>
                  <div className="dropdown-title">Demo Login</div>
                  {usersData.map((u) => (
                    <button
                      key={u.id}
                      className="dropdown-item"
                      onClick={() => {
                        onDemoLogin(u.id);
                        setDropdownOpen(false); // close dropdown after login
                      }}
                    >
                      {u.name}
                    </button>
                  ))}
                </>
              ) : (
                <>
                  <div className="dropdown-title">Logged in as</div>
                  <div className="dropdown-user">{currentUser.name}</div>
                  <button
                    className="dropdown-item logout"
                    onClick={() => {
                      onLogout();
                      setDropdownOpen(false);
                    }}
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
