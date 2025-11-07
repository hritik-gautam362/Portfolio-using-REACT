import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <div className="home-text">
          <h1 className="home-title">
            Hi, I'm <span className="highlight">HRITIK GAUTAM</span>
          </h1>
          <p className="home-subtitle">Developer</p>
          <p className="home-description">
            I create beautiful, responsive web applications with modern technologies
            and a focus on user experience.
          </p>
          <div className="home-buttons">
            <button className="btn-primary" onClick={() => document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' })}>View My Work</button>
            <button className="btn-secondary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>Get In Touch</button>
          </div>
        </div>
        <div className="home-image">
          <div className="profile-card">
            <img src="/pic.jpg" alt="HRITIK GAUTAM" className="profile-image" />
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Home;
