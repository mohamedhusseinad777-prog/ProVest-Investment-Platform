import React from "react";
import './State.css';
import Image from "../../Assets/Landing2.PNG";

const State = () => {
  return (
    <section className="stats-section">
      <div className="stats-container">
        {/* Left Image */}
        <div className="stats-image">
         <img src={Image} alt="Dashboard" />
        </div>

        {/* Right Content */}
        <div className="stats-content">
          <h2 className="stats-title">
            Empowering <span>Investment</span> with Purpose
          </h2>
          <p className="stats-subtitle">
            At Provest, we go beyond connecting startups and investors. 
            We're building a culture driven by purpose, diversity, and impact — 
            fostering trust and growth across every deal.
          </p>

          {/* Features */}
          <div className="stats-features">
            <div className="feature-item">
              <h4>Create Community</h4>
              <p>We foster inclusion and collaboration across global startup ecosystems.</p>
            </div>
            <div className="feature-item">
              <h4>Embrace Diversity</h4>
              <p>We welcome different voices and ideas to fuel innovation and equity.</p>
            </div>
            <div className="feature-item">
              <h4>Drive Impact</h4>
              <p>We focus on results that move our mission forward for everyone.</p>
            </div>
            <div className="feature-item">
              <h4>Bring Others Along</h4>
              <p>We grow together by learning, sharing, and lifting others along the journey.</p>
            </div>
          </div>

          {/* Stats */}
          <div className="stats-numbers">
            <div className="stat">
              <h3>500+</h3>
              <p>Startups</p>
            </div>
            <div className="stat">
              <h3>200+</h3>
              <p>Investors</p>
            </div>
            <div className="stat">
              <h3>85%</h3>
              <p>Success Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default State;
