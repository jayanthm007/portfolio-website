import React from 'react';
import './Skills.scss';

export default function Skills() {
  return (
    <div className="skillsContainer" id="Skills">
      <div className="featurette d-flex flex-column">
        <div><h1 className="skillsText">Skills and Expertise</h1></div>
        <div className="d-flex flex-row flex-wrap skills">
          <div className="d-flex flex-column col-lg-4">
            <div className="featurette-icon"><i className="fas fa-code fa-2x"></i></div>
            <h3>Languages and Web</h3>
            <p>JavaScript, TypeScript, HTML5, CSS3, Sass</p>
          </div>
          <div className="d-flex flex-column col-lg-4">
            <div className="featurette-icon"><i className="fab fa-react fa-2x"></i></div>
            <h3>Frontend Engineering</h3>
            <p>React, Redux, React Native, reusable component systems, responsive UI, Jest, Enzyme, Playwright</p>
          </div>
          <div className="d-flex flex-column col-lg-4">
            <div className="featurette-icon"><i className="fas fa-sitemap fa-2x"></i></div>
            <h3>Architecture and Quality</h3>
            <p>Micro Frontends, application modernization, performance optimization, web security, feature-flagged rollouts</p>
          </div>
          <div className="d-flex flex-column col-lg-4">
            <div className="featurette-icon"><i className="fab fa-java fa-2x"></i></div>
            <h3>Backend Technologies</h3>
            <p>Java, Dropwizard, Node.js and REST API fundamentals</p>
          </div>
          <div className="d-flex flex-column col-lg-4">
            <div className="featurette-icon"><i className="fas fa-database fa-2x"></i></div>
            <h3>Databases and Cloud</h3>
            <p>MySQL, MongoDB, DynamoDB, AWS EC2, ECS, OpsWorks, Application Load Balancers</p>
          </div>
          <div className="d-flex flex-column col-lg-4">
            <div className="featurette-icon"><i className="fas fa-infinity fa-2x"></i></div>
            <h3>DevOps and AI Learning</h3>
            <p>Docker, Terraform; postgraduate study in Data Science and Artificial Intelligence</p>
          </div>
        </div>
      </div>
    </div>
  );
}
