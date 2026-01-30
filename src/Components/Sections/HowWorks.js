import React from "react";
import { FaUserPlus, FaSearch, FaHandshake } from "react-icons/fa";
import { FaSlidersH, FaEye, FaChartLine } from "react-icons/fa";
import "./HowWorks.css";

const HowWorks = () => {
  return (
    <section className="how-it-works">
      <h2 className="how-title">How It Works</h2>
      <p className="how-subtitle">
        Simple steps to connect entrepreneurs with the right investors
      </p>

      {/* ================= Startups ================= */}
      <h3 className="how-label">For Startups</h3>

      <div className="how-steps">
        <div className="how-step">
          <div className="how-icon">
            <FaUserPlus />
          </div>
          <h4>1. Create Profile</h4>
          <p>
            Build your startup profile with detailed information about your
            business, team, and vision.
          </p>
        </div>

        <div className="how-step">
          <div className="how-icon">
            <FaSearch />
          </div>
          <h4>2. Get Matched</h4>
          <p>
            Our AI algorithm connects you with investors who match your
            industry and funding needs.
          </p>
        </div>

        <div className="how-step">
          <div className="how-icon">
            <FaHandshake />
          </div>
          <h4>3. Connect & Pitch</h4>
          <p>
            Present your idea directly to interested investors through our
            secure platform.
          </p>
        </div>
      </div>

      {/* ================= Investors ================= */}
      <h3 className="how-label investors-label">For Investors</h3>

      <div className="how-steps">
        <div className="how-step">
          <div className="how-icon">
            <FaSlidersH />
          </div>
          <h4>1. Set Preferences</h4>
          <p>
            Define your investment criteria including industry focus,
            stage, and ticket size.
          </p>
        </div>

        <div className="how-step">
          <div className="how-icon">
            <FaEye />
          </div>
          <h4>2. Discover Startups</h4>
          <p>
            Browse curated startup profiles that match your investment
            thesis and interests.
          </p>
        </div>

        <div className="how-step">
          <div className="how-icon">
            <FaChartLine />
          </div>
          <h4>3. Invest & Track</h4>
          <p>
            Make informed investment decisions and track your portfolio
            performance.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowWorks;
