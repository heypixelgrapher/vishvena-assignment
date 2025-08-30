// src/components/ServicesSection.jsx
import React from 'react';
import './ServicesSection.css';

// Data for the six service items
const servicesData = [
  { icon: 'icofont-camera', title: 'Digital Transformation', description: 'Empower your business with Vishvena\'s cutting-edge Digital Transformation services...' },
  { icon: 'icofont-safety', title: 'AI Solutions', description: 'Unlock the potential of Artificial Intelligence with Vishvena\'s AI Solutions...' },
  { icon: 'icofont-refresh', title: 'Research & Development', description: 'Drive innovation forward with Vishvena\'s Research & Development services...' },
  { icon: 'icofont-chart-arrows-axis', title: 'Product Development', description: 'From concept to market, Vishvena\'s Product Development services ensure your vision becomes reality...' },
  { icon: 'icofont-gear', title: 'Patents/IP realization', description: 'Protect your innovations with Vishvena\'s Patents/IP realization services...' },
  { icon: 'icofont-earth', title: 'IoT Solutions', description: 'Harness the power of connectivity with Vishvena\'s IoT Solutions...' },
];

const ServicesSection = () => {
  return (
    <section className="services-wrapper">
      <div className="container">
        <h2 className="services-section-title">Our Services</h2>
        <h3 className="services-section-subtitle">The full service we are offering is specifically designed to meet your business needs.</h3>
        
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div className="service-item" key={index}>
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              <div className="service-text">
                <h5>{service.title}</h5>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;