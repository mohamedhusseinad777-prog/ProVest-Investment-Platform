import React from "react";
import "./investment.css";
import HeroImage from "../../Assets/state.png";

const Investment = () => {
  return (
    <section className="investment">
      <div className="investment-container">

        {/* LEFT CONTENT */}
        <div className="investment-text">
          <h1>
            Ready to Transform Your 
            <span>Investment  Journey? </span>
          </h1>

          <p>
            Join thousands of entrepreneurs and investors who are already
            using InvestGo to build the future. Start your journey today
            with our comprehensive platform.
          </p>

          <button className="investment-btn">
            Get Started Free
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="investment-image">
          <img src={HeroImage} alt="Investment Growth" />
        </div>

      </div>
    </section>
  );
};

export default Investment;
