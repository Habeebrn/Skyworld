

"use client";

import React, { useState, useEffect } from 'react';
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaBookmark } from 'react-icons/fa';
import './Hero.scss';

const destinations = [
  {
    id: 1,
    title: "Dubai",
    subtitle: "UAE",
    description: "Experience a futuristic oasis blending ultra-modern architecture, luxury shopping, and golden desert safaris under year-round sunshine.",
    image: "/images/packages/dubai.jpg"
  },
  {
    id: 2,
    title: "Paris",
    subtitle: "France",
    description: "Indulge in romantic strolls along the Seine, timeless artistic masterpieces, world-class pastries, and the iconic glow of the Eiffel Tower.",
    image: "/images/packages/paris.jpg"
  },
  {
    id: 3,
    title: "Santorini",
    subtitle: "Greece",
    description: "Capture unforgettable cliffside sunsets against brilliant blue domes, whitewashed villages, and the deep azure waters of the Aegean Sea.",
    image: "/images/packages/greece.jpg"
  },
  {
    id: 4,
    title: "London",
    subtitle: "UK",
    description: "Immerse yourself in a royal tapestry of historic majesty, iconic red double-decker buses, legendary theaters, and vibrant modern culture.",
    image: "/images/packages/ukMaain.jpg"
  },
  {
    id: 5,
    title: "Maldives",
    subtitle: "Indian Ocean",
    description: "Escape to a secluded tropical paradise of overwater luxury villas, pristine white-sand beaches, and thriving coral reef ecosystems.",
    image: "/images/packages/maldivesmain.jpg"
  },
  {
    id: 6,
    title: "Istanbul",
    subtitle: "Turkey",
    description: "Wander through an enchanting crossroads of continents, where ancient architectural marvels meet bustling spice bazaars and timeless charm.",
    image: "/images/packages/istanbul2.jpg"
  },
  {
    id: 7,
    title: "Bali",
    subtitle: "Indonesia",
    description: "Discover a spiritual sanctuary rich with emerald volcanic terraces, sacred cliffside temples, and golden surf beaches.",
    image: "/images/packages/baliMain.jpg"
  },
  {
    id: 8,
    title: "Rome",
    subtitle: "Italy",
    description: "Step back into history through monumental coliseums, Renaissance fountains, and cobblestone alleys alive with culinary art.",
    image: "/images/packages/rome.jpg"
  },
  {
    id: 9,
    title: "Thailand",
    subtitle: "Southeast Asia",
    description: "Journey across a land of smiles, ornate golden shrines, energetic night street markets, and pristine secret island coastlines.",
    image: "/images/packages/thailand.jpg"
  }
];

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const slideTimer = setInterval(() => {
      handleNext();
    }, 6000); // Cleaned up timer to match your comment
    return () => clearInterval(slideTimer);
  }, [activeIndex]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % destinations.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + destinations.length) % destinations.length);
  };

  const currentData = destinations[activeIndex];

  const openWhatsApp = () => {
    const phoneNumber = "+971564485111";
    const textMessage = `Hello! I am planning my next vacation and looking for custom holiday packages for ${currentData.title} (${currentData.subtitle}). Please share available itineraries and rates.`;
    const encodedMessage = encodeURIComponent(textMessage);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  const getPreviewCards = () => {
    const cards = [];
    for (let i = 1; i <= 4; i++) {
      const targetIndex = (activeIndex + i) % destinations.length;
      cards.push({ ...destinations[targetIndex], globalIndex: targetIndex });
    }
    return cards;
  };

  return (
    <div className="hero-section">
      {/* Background Layer Track */}
      <div className="hero-background-wrapper">
        {destinations.map((dest, idx) => (
          <div
            key={`bg-${dest.id}`}
            className={`hero-bg-layer ${idx === activeIndex ? 'active' : ''}`}
            style={{ backgroundImage: `url(${dest.image})` }}
          />
        ))}
        <div className="hero-overlay-shading" />
      </div>

      {/* Main Structural Interface */}
      <div className="hero-content-container">
        
        {/* Left Interactive Content Area */}
        <div className="hero-left-panel">
          
          {/* CRITICAL CHANGE: Adding key={activeIndex} here forces this whole block 
            to re-mount and re-run its CSS animations whenever activeIndex changes!
          */}
          <div className="hero-text-animated-wrapper" key={activeIndex}>
            <div className="text-reveal-box">
              <h1 className="hero-title">
                <span className="title-reveal-line">{currentData.title}</span>
                <span className="hero-subtitle">{currentData.subtitle}</span>
              </h1>
            </div>
            <p className="hero-description">{currentData.description}</p>
          </div>
          
          <button className="whatsapp-explore-btn" onClick={openWhatsApp}>
            <span>Explore Now</span>
            <span className="arrow-icon-circle"><FiArrowRight /></span>
          </button>

          {/* Left Vertical Micro Timeline Stepper */}
          <div className="vertical-stepper">
            <div className="step-indicator">
              <span className="current-num">{(activeIndex + 1).toString().padStart(2, '0')}</span>
              <div className="timeline-line">
                <div 
                  className="timeline-progress" 
                  style={{ height: `${((activeIndex + 1) / destinations.length) * 100}%` }}
                />
              </div>
              <span className="total-num">{destinations.length.toString().padStart(2, '0')}</span>
            </div>
          </div>
        </div>

        {/* Right Preview Card Sliding Track */}
        <div className="hero-right-panel">
          <div className="preview-cards-track">
            {getPreviewCards().map((card, idx) => (
              <div
                key={`preview-${card.id}`}
                className="preview-destination-card"
                onClick={() => setActiveIndex(card.globalIndex)}
                style={{ '--card-idx': idx }}
              >
                <div className="card-image-bg" style={{ backgroundImage: `url(${card.image})` }} />
                {/* <div className="card-floating-badge">
                  <FaBookmark />
                </div> */}
                <div className="card-info-footer">
                  <h4 className="card-title">{card.title}</h4>
                  <p className="card-subtitle">{card.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;