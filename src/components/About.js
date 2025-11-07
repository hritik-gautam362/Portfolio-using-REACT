import React from 'react';
import './About.css';

const About = () => {
  const skills = [
    { name: 'HTML, CSS, JavaScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'Java', level: 80 },
    { name: 'Python', level: 75 },
    { name: 'C', level: 88 },
    { name: 'MongoDB', level: 70 }
  ];

  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>BIO</h3>
            <p>
              I’m a Computer Science student at SRM University, KTR (Batch 2024–2028), passionate about coding, problem-solving, and exploring new technologies. I enjoy working with Java and other programming languages to build creative and efficient projects. I’m always eager to learn, collaborate, and grow both technically and personally.
            </p>
            {/* <p>
              My journey in web development started 3 years ago, and since then, I've worked 
              on numerous projects ranging from e-commerce platforms to real-time collaboration tools. 
              I believe in writing clean, maintainable code and staying updated with the latest 
              industry trends.
            </p> */}
          </div>
          <div className="about-skills">
            <h3>Technical Skills</h3>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
