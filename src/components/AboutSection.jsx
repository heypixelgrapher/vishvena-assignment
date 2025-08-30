// src/components/AboutSection.jsx
import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import './AboutSection.css';
import aboutImage from '../assets/ais.webp';

const AboutSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="about-wrapper">
      <div className="container">
        {/* TOP ROW: TEXT AND IMAGE */}
        <div className="about-row">
          <div className="about-column text-column">
            <h2 className="about-title">About AI Solutions</h2>
            <h3 className="about-heading">We believe what sets us apart are these three factors</h3>
            <p className="about-description">
              At the core of our distinctiveness are three pivotal factors that unequivocally set us apart in the business landscape. Firstly, our commitment to Patent Driven Agreements underscores our dedication to innovation and safeguarding intellectual property, ensuring a foundation of trust and uniqueness in our collaborations. Secondly, we thrive on the forefront of progress with Cutting Edge Technologies, leveraging the latest advancements to drive efficiency, creativity, and unmatched quality in our offerings. Lastly, our seamless integration of Hardware and Software exemplifies a holistic approach, providing comprehensive solutions that not only meet but exceed the evolving needs of our clients. Together, these factors form the cornerstone of our identity, positioning us as a trailblazer in delivering unparalleled value and excellence.</p>
<br></br>
<p>we propel ourselves to the forefront of progress through Cutting Edge Technologies, actively leveraging the latest advancements to drive efficiency, kindle creativity, and maintain an unparalleled standard of quality in our products and services. This dynamic embrace of innovation positions us as pioneers in the industry, allowing us not only to meet but to anticipate and exceed the ever-evolving demands of the market. Together, these two pillars form the cornerstone of our identity, defining us as trailblazers committed to delivering unparalleled value and excellence in every aspect of our business endeavors.
            </p>
          </div>
          <div className="about-column image-column">
            <div className="image-container">
              <img src={aboutImage} alt="AI Solutions illustration" />
              <div className="counter-box" ref={ref}>
                <h3>
                  {inView && <CountUp end={450} duration={1.5} suffix="+" />}
                </h3>
                <p>Completed Projects</p>
              </div>
            </div>
          </div>
        </div>

        {/* SPACER AND BOTTOM ROW: THREE FEATURES */}
        <div className="spacer"></div>
        <div className="features-row">
          <div className="feature-item">
            <div className="feature-icon">1</div>
            <div>
              <h5>Patent Driven Agreements</h5>
              <p>Explore the future with our cutting-edge technologies, shaping innovation and transforming possibilities.</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">2</div>
            <div>
              <h5>Cutting Edge Technologies</h5>
              <p>Explore the future with our cutting-edge technologies, shaping innovation and transforming possibilities.</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">3</div>
            <div>
              <h5>Hardware and Software</h5>
              <p>Empower businesses with advanced tech for seamless efficiency and top-notch performance.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;