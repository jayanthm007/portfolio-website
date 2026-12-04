import React from 'react';
import { Card } from 'react-bootstrap';
import './Experience.scss';

export default function Experience() {
  return (
    <div className="d-flex flex-row experience flex-wrap" id="Experience">
      <div className="col-lg-4"><h1 className="experienceTitle">Experience</h1></div>
      <div className="col-lg-8 timeline flex-wrap">
        <div className="container right">
          <div className="content">
            <Card>
              <Card.Body>
                <Card.Title className="exp-title">Software Engineer 2 – Frontend</Card.Title>
                <Card.Title>MoEngage · Bengaluru, India</Card.Title>
                <Card.Text>April 2022 – Present</Card.Text>
                <ul>
                  <li>Built reusable analytics components with Highcharts and integrated rich-text editing for notification content creation. Upgraded the editor across four products to modernize analytics experiences across engagement channels.</li>
                  <li>Led migration of campaign creation, editing, analytics, workflow and alerting modules from a monolithic dashboard to a Micro Frontend architecture, including routing, shared dependencies, state synchronization, React 19 upgrade and phased feature-flagged rollout.</li>
                  <li>Built the Merlin AI Prompt Builder from the ground up, reducing marketer content-creation effort by 70%, and extended the experience into an AI-powered campaign designer.</li>
                  <li>Contributed to a business-critical push platform processing 400M+ messages daily; rebuilt the multi-step campaign flow on a reusable, config-driven framework while maintaining backward compatibility.</li>
                  <li>Optimized performance through parallel data fetching and lazy loading, improving p75 LCP from 4.86s toward a sub-4s target. Built a Playwright suite with 100+ tests and addressed XSS risks through sanitization and input validation.</li>
                  <li>Delivered Integration Validation, Device Insights Dashboard and GIF Integration, and led UI modernization across Settings, Integrations and Push Templates.</li>
                </ul>
              </Card.Body>
            </Card>
          </div>
        </div>
        <div className="container right">
          <div className="content">
            <Card>
              <Card.Body>
                <Card.Title className="exp-title">Software Engineer</Card.Title>
                <Card.Title>Freshworks Technologies Pvt Ltd</Card.Title>
                <Card.Text>October 2020 – March 2022</Card.Text>
              </Card.Body>
            </Card>
          </div>
        </div>
        <div className="container right">
          <div className="content">
            <Card>
              <Card.Body>
                <Card.Title className="exp-title">Software Engineer Intern</Card.Title>
                <Card.Title>Freshworks</Card.Title>
                <Card.Text>December 2019 – September 2020</Card.Text>
              </Card.Body>
            </Card>
          </div>
        </div>
        <div className="container right">
          <div className="content">
            <Card>
              <Card.Body>
                <Card.Title className="exp-title">Software Engineer Intern</Card.Title>
                <Card.Title>UnoCareer Pvt Ltd</Card.Title>
                <Card.Text>May 2019 – June 2019</Card.Text>
              </Card.Body>
            </Card>
          </div>
        </div>
        <div className="container right">
          <div className="content">
            <Card>
              <Card.Body>
                <Card.Title className="exp-title">Intern</Card.Title>
                <Card.Title>Snithik Technologies</Card.Title>
                <Card.Text>May 2018 – June 2018</Card.Text>
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
