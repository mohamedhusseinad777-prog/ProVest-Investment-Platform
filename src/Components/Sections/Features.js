import React from "react";
import {
  FaMagic,
  FaUserCheck,
  FaComments,
  FaChartBar,
} from "react-icons/fa";
import "./Features.css";

const Features = () => {
  return (
    <section className="features">
      <h2 className="features-title">Platform Features</h2>
      <p className="features-subtitle">
        Advanced tools designed to streamline the investment process
      </p>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">
            <FaMagic />
          </div>
          <h4>Smart Matching Algorithm</h4>
          <p>
            Our AI-powered matching system analyzes multiple factors to connect
            startups with the most suitable investors.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">
            <FaUserCheck />
          </div>
          <h4>Verified Profiles</h4>
          <p>
            All users go through identity verification and background checks to
            ensure trust and credibility.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">
            <FaComments />
          </div>
          <h4>Transparent Communication</h4>
          <p>
            Built-in messaging and document sharing keep all conversations clear
            and documented.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">
            <FaChartBar />
          </div>
          <h4>Investment Analytics</h4>
          <p>
            Track portfolio performance and funding progress with detailed
            analytics and reports.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
