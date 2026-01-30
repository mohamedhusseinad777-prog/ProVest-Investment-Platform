import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero">
      <div className="overlay"></div>

      <div className="hero-content">
        <h1>
          Connect with Investment <br />
          Opportunities That Matter
        </h1>

        <p>
          Join our platform to discover curated investment projects or
          showcase your business to potential investors worldwide.
        </p>

        <div className="hero-buttons">
          <button className="btn primary animated">
            Start Investing
            <span className="arrow">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
