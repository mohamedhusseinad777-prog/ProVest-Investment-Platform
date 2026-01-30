import React from "react";
import "./questions.css";

const questions = () => {
  return (
    <section className="faq">
      <h2 className="faq-title">
        Frequently Asked <span>Questions</span>
      </h2>
      <p className="faq-subtitle">
        Everything you need to know about ProVest
      </p>

      <div className="faq-list">

        <div className="faq-item">
          <input type="checkbox" id="q1" />
          <label htmlFor="q1" className="faq-question">
            How does the matching algorithm work?
          </label>
          <div className="faq-answer">
            ProVest uses a smart matching system that carefully analyzes startup
            profiles alongside investor preferences. Factors such as industry,
            funding stage, investment goals, and risk tolerance are taken into
            account to connect startups with investors who are most likely to
            add value and drive long-term growth.
          </div>
        </div>

        <div className="faq-item">
          <input type="checkbox" id="q2" />
          <label htmlFor="q2" className="faq-question">
            What are the fees for using ProVest?
          </label>
          <div className="faq-answer">
            Creating an account on ProVest is completely free. Startups and
            investors can explore opportunities without upfront costs. A
            success-based fee is applied only when a deal is successfully closed
            through the platform, ensuring fairness and transparency.
          </div>
        </div>

        <div className="faq-item">
          <input type="checkbox" id="q3" />
          <label htmlFor="q3" className="faq-question">
            How are profiles verified?
          </label>
          <div className="faq-answer">
            All profiles on ProVest go through a verification process that
            combines automated checks with manual review. This helps ensure that
            startups and investors are legitimate, credible, and ready for
            meaningful collaboration.
          </div>
        </div>

        <div className="faq-item">
          <input type="checkbox" id="q4" />
          <label htmlFor="q4" className="faq-question">
            Is my information secure?
          </label>
          <div className="faq-answer">
            Yes. ProVest prioritizes data security and privacy. We use
            industry-standard encryption, secure servers, and strict access
            controls to protect all personal and business information shared on
            the platform.
          </div>
        </div>

        <div className="faq-item">
          <input type="checkbox" id="q5" />
          <label htmlFor="q5" className="faq-question">
            What types of startups can join ProVest?
          </label>
          <div className="faq-answer">
            ProVest welcomes startups from all industries and at various stages,
            from early-stage concepts to fast-growing companies. As long as the
            startup has a clear vision, a committed team, and strong growth
            potential, it can benefit from joining the platform.
          </div>
        </div>

      </div>
    </section>
  );
};

export default questions;
