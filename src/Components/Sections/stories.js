import React from "react";
import "./stories.css";

const stories = () => {
  return (
    <section className="success">
      <div className="success-container">
        <h2 className="success-title">What People Say</h2>
        <p className="success-subtitle">
          Real feedback from founders and investors using our platform
        </p>

        <div className="success-grid">
          <div className="success-card">
            <div className="success-header">
              <div className="success-avatar">O</div>
              <div>
                <h4>Omar Khaled</h4>
                <span>Startup Founder</span>
              </div>
            </div>

            <p className="success-text">
              "The platform helped me reach the right investors faster than I
              expected. Everything was clear and well-organized from day one."
            </p>

            <div className="success-stars">★★★★★</div>
          </div>

          <div className="success-card">
            <div className="success-header">
              <div className="success-avatar">L</div>
              <div>
                <h4>Lina Ahmed</h4>
                <span>Angel Investor</span>
              </div>
            </div>

            <p className="success-text">
              "I discovered high-quality startup opportunities with full
              transparency. The analytics and communication tools are excellent."
            </p>

            <div className="success-stars">★★★★★</div>
          </div>

          <div className="success-card">
            <div className="success-header">
              <div className="success-avatar">Y</div>
              <div>
                <h4>Youssef Samir</h4>
                <span>Product Manager</span>
              </div>
            </div>

            <p className="success-text">
              "The smart matching saved me a lot of time. I could focus on
              building the product instead of chasing investors."
            </p>

            <div className="success-stars">★★★★★</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default stories;
