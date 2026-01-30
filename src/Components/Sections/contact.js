import React from "react";
import "./contact.css";
import { FiMapPin } from "react-icons/fi";

const contact = () => {
  return (
    <section className="contact">
      <h2 className="contact-title">Get In Touch</h2>
      <p className="contact-subtitle">
        Ready to start your investment journey?
        Contact us today to learn more
        about ProVest.
      </p>

      <form className="contact-form">
        <div className="form-row">
          <div className="form-group">
            <label>Name *</label>
            <input type="text" placeholder="Your full name"  />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input type="email" placeholder="your@email.com"/>
          </div>
        </div>

        <div className="form-group">
          <label>I am a *</label>
          <select>
            <option>Select your role</option>
            <option>Startup Founder</option>
            <option>Investor</option>
            <option>Partner</option>
          </select>
        </div>

        <div className="form-group">
          <label>Message *</label>
          <textarea placeholder="Tell us about your project or investment interests..." />
        </div>

        <button className="contact-btn">
          Send Message <span>➜</span>
        </button>
      </form>

      <footer className="contact-footer">
        <div className="footer-col">
          <h4>ProVest</h4>
          <p>
            Connecting visionaries with capital to build the future of
            innovation.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li> About</li>
            <li> How It Works</li>
            <li> Features</li>
            <li> Team</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Info</h4>
          <ul>
            <li>✉ support@provest.com</li>
            <li>☎ +2 01080344275</li>
            <li className="contact-item">
             <FiMapPin className="icon" />
              Maghagha, Minya
           </li>

          </ul>
        </div>
      </footer>

      <div className="copyright">
        © 2026 ProVest. All rights reserved.
      </div>
    </section>
  );
};

export default contact;
