// src/App.jsx
import React from 'react';
import './index.css';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import FocusAreas from './components/FocusAreas';
import ServicesSection from './components/ServicesSection';
import NewsSection from './components/NewsSection';
import Footer from './components/Footer'; // 1. Import

function App() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <FocusAreas />
        <ServicesSection />
        <NewsSection />
      </main>
      <Footer /> {/* 2. Add it here, after main */}
    </div>
  );
}

export default App;