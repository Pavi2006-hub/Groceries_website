import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {

  // 🔥 Back To Top Function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="footer">

      {/* Back to Top */}
      <div className="back-to-top" onClick={scrollToTop}>
        Back to top ↑
      </div>

      {/* Main Footer Links */}
      <div className="footer-content">

        <div className="footer-column">
          <h3>Get to Know Us</h3>
          <Link to="/about" className="footer-link">
            About Us
          </Link>
          <p>Careers</p>
          <p>Press Releases</p>
        </div>

        <div className="footer-column">
          <h3>Connect with Us</h3>
          <p>Facebook</p>
          <p>Instagram</p>
          <p>Twitter</p>
        </div>

        <div className="footer-column">
          <h3>Make Money with Us</h3>
          <p>Sell Products</p>
          <p>Become Affiliate</p>
          <p>Advertise</p>
        </div>

        <div className="footer-column">
          <h3>Let Us Help You</h3>
          <p>Your Account</p>
          <p>Returns</p>
          <p>Help</p>
        </div>

      </div>

      {/* Bottom Owner Section */}
      <div className="footer-bottom">

        {/* Left - Owner Info */}
        <div className="owner-section">
          <div>
            <h4>SelvaKumar.A</h4>
            <p>Founder, Kumar Groceries</p>
          </div>
        </div>

        {/* Right - Contact Info */}
        <div className="contact-section">
          <p>📞 +91 6379187991</p>
          <p>📧 pavikumar086@gmail.com</p>
          <p>📍 Udumalai, Tiruppur, India</p>
        </div>

      </div>

    </footer>
  );
};

export default Footer;