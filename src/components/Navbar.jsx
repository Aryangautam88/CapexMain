import React, { useState, useRef, useEffect } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServiceOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <Link to="/">CAPEX</Link>
      </div>

      {/* Hamburger */}
      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
      </div>

      {/* Menu */}
      <ul className={`nav-links ${menuOpen ? "show" : ""}`}>

        <li><Link to="/">Home</Link></li>

        <li><Link to="/about">About Us</Link></li>

        {/* Services Dropdown */}
        <li className="services-menu" ref={dropdownRef}>

          <span onClick={() => setServiceOpen(!serviceOpen)}>
            Services▾
          </span>

          {serviceOpen && (
            <ul className="dropdown">
              <li><Link to="/forex">Forex</Link></li>
              <li><Link to="/comex">Comex</Link></li>
              <li><Link to="/crypto">Crypto</Link></li>
              <li><Link to="/indices">Indices</Link></li>
              <li className="divider"></li>
              <li><Link to="/Services">Our Services</Link></li>
            </ul>
          )}

        </li>

        <li><Link to="/contact">Contact Us</Link></li>
        <li><Link to="/career">Career</Link></li>

      </ul>

      {/* Button */}
      <div className="cta">
        <button>Sign Up</button>
      </div>

    </nav>
  );
};

export default Navbar;