import React from 'react';
import './Posts.scss';

const highlights = [
  {
    title: 'Merlin AI Prompt Builder and Campaign Designer',
    description: 'Built the prompt-builder experience from the ground up, helping marketers create content with 70% less effort, and extended it into an AI-powered campaign design workflow.'
  },
  {
    title: 'Micro Frontend Platform Migration',
    description: 'Led the migration of campaign creation, editing, analytics, workflows and alerting from a monolithic dashboard to a modular Micro Frontend architecture.'
  },
  {
    title: 'High-Volume Push Campaign Platform',
    description: 'Modernized a campaign creation flow for a platform processing 400M+ push messages per day, using reusable configuration-driven patterns and preserving backward compatibility.'
  },
  {
    title: 'Analytics and Performance Engineering',
    description: 'Created reusable Highcharts-based analytics components, upgraded rich-text editing across four products and improved p75 LCP from 4.86s toward a sub-4s target.'
  },
  {
    title: 'Quality, Security and Product Modernization',
    description: 'Added 100+ Playwright tests, addressed XSS risks with sanitization and input validation, and delivered improvements across Settings, Integrations, Push Templates, Device Insights and Integration Validation.'
  }
];

export default function Posts() {
  return (
    <div className="d-flex flex-row flex-wrap posts" id="Posts">
      <div className="col-lg-4"><h1 className="postsTitle">Selected Engineering Work</h1></div>
      <div className="d-flex flex-column flex-wrap col-lg-7">
        {highlights.map((item) => (
          <div className="post" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
