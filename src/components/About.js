import React from 'react';
import './About.scss';
import { Row, Col } from 'react-bootstrap';
import usrImg from '../assets/userImg.jpg';

export default function About() {
  return (
    <div className="m-0 height-92" id="about">
      <Row className="routeDiv">
        <Col lg={4} className="col-lg-4 profile d-flex flex-column">
          <div>
            <img src={usrImg} width="100%" height="500px" className="userImg avatar avatar-circle" alt="Jayanth Mogadampalli" />
          </div>
          <div className="potrait-title">
            <h2>Jayanth Mogadampalli</h2>
            <h3>Senior Software Engineer</h3>
            <h3>MoEngage · Bengaluru, India</h3>
          </div>
          <div className="network-icons d-flex flex-row">
            <div><a href="mailto:jayu6766@gmail.com" aria-label="Email Jayanth"><i className="fas fa-envelope big-icon fa-2x"></i></a></div>
            <div><a href="https://github.com/JayanthMogadampalli" rel="noopener noreferrer" target="_blank" aria-label="GitHub"><i className="fab fa-github big-icon fa-2x"></i></a></div>
            <div><a href="https://www.instagram.com/jayanth_mogadampalli/" rel="noopener noreferrer" target="_blank" aria-label="Instagram"><i className="fab fa-instagram big-icon fa-2x"></i></a></div>
            <div><a href="https://www.linkedin.com/in/jayanth-mogadampalli-096735156/" rel="noopener noreferrer" target="_blank" aria-label="LinkedIn"><i className="fab fa-linkedin big-icon fa-2x"></i></a></div>
          </div>
        </Col>
        <Col lg={8} className="col-lg-8 userInfo">
          <h1 className="userTitle">Senior Software Engineer</h1>
          <p>
            I am a software engineer with 6+ years of experience building customer-facing products and scalable web applications. At MoEngage, I work on product experiences across analytics, campaign creation, AI-powered content workflows and high-volume push notifications.
          </p>
          <p>
            My work spans engineering reusable UI foundations, modernizing large product surfaces, migrating applications toward Micro Frontend architecture, improving performance and strengthening application security. I enjoy taking features from problem definition through architecture, implementation, testing and rollout, while partnering closely with product, design and engineering teams.
          </p>
          <p>
            I am also expanding my expertise across backend engineering, data science and AI through continued hands-on learning and postgraduate study. I care about building reliable products that solve meaningful customer problems.
          </p>
          <div className="d-flex flex-row flex-wrap">
            <div className="interests">
              <h3>Interests</h3>
              <div className="d-flex flex-column">
                <div>Product and Platform Engineering</div>
                <div>Full-Stack Development</div>
                <div>System Design and Distributed Systems</div>
                <div>AI, Data Science and Developer Productivity</div>
              </div>
            </div>
            <div className="interests d-flex flex-column">
              <h3>Education</h3>
              <div className="d-flex flex-row">
                <div><i className="fa-li fas fa-graduation-cap d-inline"></i></div>
                <div>
                  MSc in Data Science and Artificial Intelligence (Ongoing)<br />
                  BITS Pilani
                </div>
              </div>
              <div className="d-flex flex-row mt-2">
                <div><i className="fa-li fas fa-graduation-cap d-inline"></i></div>
                <div>
                  BTech, Computer Science and Engineering · 2020<br />
                  SASTRA Deemed University
                </div>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
}
