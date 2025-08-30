// src/components/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Copyright */}
          <div className="footer-column">
            <h3 className="widget-title">Vishvena</h3>
            <p className="copyright-text">© 2024 Vishvena. All rights reserved.</p>
          </div>
          
          {/* Column 2: Get in Touch */}
          <div className="footer-column">
            <h3 className="widget-title">Get in Touch</h3>
            <address>
              No. 4-28/36/1, Kandi, Saraswati Temple Kandi,<br />
              Sangareddy Medak 502285 Telangana
            </address>
            <a href="mailto:info@vishvena.com">info@vishvena.com</a><br />
            <a href="tel:+918296348166">+91 8296348166</a>
          </div>

          {/* Column 3: Quick Links */}
          <div className="footer-column">
            <h3 className="widget-title">Quick Links</h3>
            <ul className="quick-links">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Expertise Area</a></li>
              <li><a href="#">Services</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="footer-column">
            <h3 className="widget-title">Our Newsletter</h3>
            <p>Subscribe to our newsletter to get our news & deals delivered to your inbox!</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Email Address" required />
              <button type="submit">Join</button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;