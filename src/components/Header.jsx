// src/components/Header.jsx
import React from 'react';
import './Header.css';
import logo from '../assets/vishvena-logo.png'; // Make sure this logo is in your assets folder

const Header = () => {
  return (
    <header className="site-header">
      {/* Top Bar Section */}
      <div className="topbar">
        <div className="container">
          <div className="contact-info">
            <a href="mailto:info@vishvena.com">
              <i className="icofont-envelope"></i> info@vishvena.com
            </a>
            <a href="tel:+918296348166">
              <i class="icofont-telephone"></i> +91 8296348166
            </a>
          </div>
          <div className="social-icons">
            <a href="https://twitter.com/vishvenatech" target="_blank" rel="noopener noreferrer"><i className="icofont-twitter"></i></a>
            <a href="https://www.facebook.com/vishvena/" target="_blank" rel="noopener noreferrer"><i className="icofont-facebook"></i></a>
            <a href="https://www.instagram.com/vishvena_official/" target="_blank" rel="noopener noreferrer"><i className="icofont-instagram"></i></a>
            <a href="https://www.youtube.com/@vishvena" target="_blank" rel="noopener noreferrer"><i className="icofont-youtube-play"></i></a>
            <a href="https://www.pinterest.com/vishvenatech/" target="_blank" rel="noopener noreferrer"><i className="icofont-pinterest"></i></a>
          </div>
        </div>
      </div>
      
      {/* Main Navigation Bar Section */}
      <nav className="navbar">
        <div className="container">
          <img src={logo} alt="Vishvena Logo" className="navbar-logo" />
          <ul className="navbar-menu">
            <li><a href="#">Home</a></li>
            <li><a href="#">Our Divisions</a></li>
            <li><a href="#">Expertise Areas</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
          <div className="navbar-icons">
            <a href="#"><i className="icofont-search-1"></i></a>
            <a href="#"><i className="icofont-info-circle"></i></a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;