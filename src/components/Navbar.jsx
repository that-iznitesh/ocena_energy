import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
<div className="logo">BlueNetics</div>

      
      <nav className="nav-links">
        <a href="#">About</a>
        <a href="#">Features</a>
        <a href="#">Data Sources</a>
        <a href="#">Contact</a>
      </nav>

     
      <div className="search-box">
        <input type="text" placeholder="Search..." />
      </div>

      
      <div className="profile">
        <img
          src="https://via.placeholder.com/32"
          alt="Amanda"
          className="avatar"
        />
        <span className="profile-name">Amanda Smith</span>
      </div>
    </header>
  );
};

export default Navbar;

