import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
     <header className="navbar">
      <div className="nav-container">
        <div className="nav-left">
          
        </div>

        <nav className="nav-links">
  <a href="#" className="home-link">Home</a>
  <a href="#">About us</a>
  <a href="#">Services</a>
  <a href="#">Doctors</a>
  <a href="#">Contact US</a>
</nav>


        <button className="book-btn">📅 BOOK APPOINTMENT</button>
      </div>
    </header>
  );
}

export default Navbar;

