import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-column">
          <h3>Varanasi Computer Institute</h3>
          <p>
            Varanasi Computer Institute provides quality computer education
            and professional training. Our goal is to build strong technical
            skills in students through practical learning and experienced
            instructors.
          </p>

          <p>© Varanasi Computer Institute 2024 - 25, All Rights Reserved</p>
        </div>


        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/About">About</Link></li>
            <li><Link to="/Solution">Solution</Link></li>
            <li><Link to="/Product">Product</Link></li>
            <li><Link to="/Contact">Contact Us</Link></li>
            <li><Link to="/Services">Services</Link></li>
            <li><Link to="/Career">Career</Link></li>
            <li><Link to="/Capabilities">Capabilities</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Our Courses</h4>
          <ul>
            <li>DCA</li>
            <li>ADCA</li>
            <li>Tally with GST</li>
            <li>Web Development</li>
            <li>Graphic Design</li>
            <li>Basic Computer</li>
            <li>CCC Course</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Contact Us</h4>

          <p>📍 Varanasi, Uttar Pradesh</p>
          <p>📞 +91 9559618602</p>
          <p>✉ info@varanasici.com</p>

          <a
            href="https://wa.me/919559618602"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn">
            <div className="b">WhatsApp</div>
          </a>

        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <ul>
          <li>Sitemap</li>
          <li>Privacy Policy</li>
          <li>Terms & Condition</li>
          <li>Student Policy</li>
        </ul>
      </div>
    </footer>
  );
}