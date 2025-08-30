// src/components/FocusAreas.jsx
import React, { useState } from 'react';
import './FocusAreas.css';

// Import the images for the tabs from your assets folder.
// Make sure you have downloaded these from the original site.
import analyticsImage from '../assets/fiot5@2x.webp';
import personalizedImage from '../assets/fais2@2x.webp';
import nlpImage from '../assets/reg-ai3@2x.webp';
import visionImage from '../assets/fai3@2x.webp';
import automationImage from '../assets/fais5@2x.webp';

const FocusAreas = () => {
  // 'useState' hook to keep track of the active tab. 'analytics' is the default.
  const [activeTab, setActiveTab] = useState('analytics');

  // A data object to hold the content for each tab. This keeps the code clean.
  const tabData = {
    analytics: {
      title: 'Predictive Analytics',
      description: 'Focus on developing algorithms and models that can forecast future trends, behaviors, or outcomes based on historical data...',
      image: analyticsImage,
    },
    personalized: {
      title: 'Personalized Recommendations',
      description: 'Concentrate on developing AI-driven recommendation systems that provide personalized recommendations and content to users...',
      image: personalizedImage,
    },
    nlp: {
      title: 'Natural Language Processing (NLP)',
      description: 'Emphasize research and development efforts in the field of natural language processing (NLP), which focuses on enabling computers to understand...',
      image: nlpImage,
    },
    vision: {
      title: 'Computer Vision',
      description: 'Focus on developing AI solutions for computer vision, which involves enabling computers to interpret and understand visual information...',
      image: visionImage,
    },
    automation: {
      title: 'Automation and Optimization',
      description: 'Concentrate on developing AI-driven automation and optimization solutions that streamline processes, improve efficiency...',
      image: automationImage,
    },
  };

  const currentTabData = tabData[activeTab];

  return (
    <section className="focus-wrapper">
      <div className="container">
        <h2 className="section-title">Focus Areas on AI Solutions</h2>
        <p className="section-subtitle">
          We thrive on tailoring cutting-edge strategies to provide clients with the best solutions in the industry.
        </p>
        
        <div className="tabs-container">
          <button onClick={() => setActiveTab('analytics')} className={activeTab === 'analytics' ? 'active' : ''}>
            <i className="icofont-micro-chip"></i> Analytics
          </button>
          <button onClick={() => setActiveTab('personalized')} className={activeTab === 'personalized' ? 'active' : ''}>
            <i className="icofont-brainstorming"></i> Personalized
          </button>
          <button onClick={() => setActiveTab('nlp')} className={activeTab === 'nlp' ? 'active' : ''}>
            <i className="icofont-cubes"></i> NLP
          </button>
          <button onClick={() => setActiveTab('vision')} className={activeTab === 'vision' ? 'active' : ''}>
            <i className="icofont-light-bulb"></i> Computer Vision
          </button>
          <button onClick={() => setActiveTab('automation')} className={activeTab === 'automation' ? 'active' : ''}>
            <i className="icofont-search-job"></i> Automation
          </button>
        </div>

        <div className="tab-content-box">
          <div className="content-image-column">
            <img src={currentTabData.image} alt={currentTabData.title} />
          </div>
          <div className="content-text-column">
            <h3>{currentTabData.title}</h3>
            <p>{currentTabData.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FocusAreas;