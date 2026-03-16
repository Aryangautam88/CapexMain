import React from "react";
import "./Footer.css";
import { FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* LEFT BRAND */}
        <div className="footer-col brand">
          <div className="logo">
            <span className="logo-icon">↗</span>
            <h3>web.name</h3>
          </div>

          <p>
            Empowering traders with precision data and expert analysis since
            2018. Join our global community of successful investors.
          </p>
        </div>

        {/* SERVICES */}
        <div className="footer-col">
          <h4>Our Services</h4>
          <ul>
            <li>Forex Services</li>
            <li>Comex Services</li>
            <li>Crypto Services</li>
            <li>Personal Consultation</li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div className="footer-col">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <div className="icon"><FaTwitter /></div>
            <div className="icon"><FaInstagram /></div>
            <div className="icon"><FaYoutube /></div>
          </div>
        </div>

        {/* NEWSLETTER */}
        <div className="footer-col">
          <h4>Newsletter</h4>

          <div className="newsletter">
            <input type="email" placeholder="Email" />
            <button>Subscribe →</button>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <p>© 2024 web.name. All rights reserved.</p>

        <div className="footer-links">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>

    </footer>
  );
};

export default Footer;