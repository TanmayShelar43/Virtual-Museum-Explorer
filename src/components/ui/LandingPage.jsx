import React from 'react';
import './LandingPage.css';
import Chatbot from './Chatbot'; // Make sure Chatbot.jsx is in the same folder

const LandingPage = ({ onEnter }) => {
  return (
    <div className="premium-landing">
      {/* Navbar - Fully Transparent */}
      <nav className="p-nav">
        <div className="p-nav-content">
          <div className="p-logo">AURELIAN</div>
          <div className="p-nav-links">
            <a href="#about">Philosophy</a>
            <a href="#process">Process</a>
            <button className="p-btn-nav" onClick={onEnter}>Enter Gallery</button>
          </div>
        </div>
      </nav>

      {/* Hero Section - High Resolution Background */}
      <header className="p-hero">
        <div className="p-hero-content">
          <h1 className="p-hero-heading">Curated silence for the <br/> modern collector.</h1>
          <p className="p-hero-subtext">
            Experience a private 3D sanctuary designed to showcase <br/> 
            fine art in its most natural, spatial form.
          </p>
          <button className="p-btn-accent" onClick={onEnter}>Explore Gallery</button>
        </div>
      </header>

      {/* Philosophy Section */}
      <section className="p-section" id="about">
        <div className="p-container-narrow">
          <h2 className="p-section-label">Philosophy</h2>
          <h3 className="p-section-heading">Art deserves space to breathe.</h3>
          <p className="p-body-text">
            We bridge the gap between digital convenience and physical presence. 
            By utilizing high-fidelity spatial rendering, we allow the brushwork 
            and depth of each piece to remain the central focus.
          </p>
        </div>
      </section>

      {/* Process Section */}
      <section className="p-section p-bg-alt" id="process">
        <div className="p-container">
          <h2 className="p-section-label">The Process</h2>
          <div className="p-grid">
            <div className="p-grid-item">
              <span className="p-step-num">01</span>
              <h4 className="p-item-title">Enter the Void</h4>
              <p className="p-item-text">Acclimatize to a minimal architectural space designed for deep observation.</p>
            </div>
            <div className="p-grid-item">
              <span className="p-step-num">02</span>
              <h4 className="p-item-title">Spatial Study</h4>
              <p className="p-item-text">Navigate through the gallery and observe works from every perspective.</p>
            </div>
            <div className="p-grid-item">
              <span className="p-step-num">03</span>
              <h4 className="p-item-title">Private Acquisition</h4>
              <p className="p-item-text">A seamless transition from digital appreciation to physical ownership.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="p-footer">
        <div className="p-footer-content">
          <div className="p-footer-brand">AURELIAN</div>
          <div className="p-footer-legal">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Inquiries</span>
          </div>
        </div>
        <div className="p-copyright">© 2026 Aurelian. All rights reserved.</div>
      </footer>

      {/* AI Chatbot Component */}
      <Chatbot />
    </div>
  );
};

export default LandingPage;