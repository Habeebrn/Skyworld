"use client";

import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import './AboutHero.scss';

const cardData = [
  {
    id: 1,
    tag: "Tailored Travel Experiences",
    description: "Every itinerary is thoughtfully designed around your interests, preferences, and pace, creating journeys that feel truly personal and unforgettable.",
    image: "/images/about/TailoredTravelExperiences.jpg",
    variant: "light"
  },
  {
    id: 2,
    tag: "Trusted Travel Expertise",
    description: "With extensive destination knowledge and reliable global partnerships, we provide exceptional travel solutions that combine comfort, value, and peace of mind.",
    image: "/images/about/travelExpertise.jpg",
    variant: "dark" // Main featured center card
  },
  {
    id: 3,
    tag: "Seamless Journey Support",
    description: "From planning and bookings to on-trip assistance, our team is committed to ensuring a smooth and stress-free travel experience from start to finish",
    image: "/images/about/travelSupporter.jpg",
    variant: "light"
  }
];

const AboutHero = () => {
  return (
    <section className="about-hero-section">
      
      {/* Upper Introductory Header Block */}
      <div className="about-header-intro">
        {/* <span className="mini-badge">Our Passion</span> */}
        <h1 className="about-main-title">Travel Beyond Expectations</h1>
        <p className="about-lead-text">
          We specialize in delivering extraordinary travel experiences through expert planning, trusted partnerships, and dedicated customer care. From the moment you begin your journey until you return home, we ensure every detail is thoughtfully managed so you can focus on making lasting memories.
        </p>
      </div>

      {/* Main Curved Core Section Canvas */}
      <div className="about-curved-container">
        <div className="about-content-wrapper">
          
          {/* Split Content Header Row */}
          <div className="about-split-row">
            <div className="split-left">
              {/* <span className="sub-badge">Why Travel With Us</span> */}
              <h2 className="split-title">Your Next Horizon, <br />Our Lifelong Passion</h2>
            </div>
            <div className="split-right">
              <p className="split-description">
                Every single journey we design is built entirely from scratch around your personal pace and style. 
                By replacing traditional, rigid group tours with highly fluid logistics, native storytellers, 
                and premium stays, we promise to return the true spirit of discovery to your holidays.
              </p>
            </div>
          </div>

          {/* Three-Card Grid Block */}
          <div className="about-cards-grid">
            {cardData.map((card) => (
              <div 
                key={card.id} 
                className={`feature-card card-variant-${card.variant}`}
              >
                <div className="card-top-header">
                  <h4 className="card-tag-title">{card.tag}</h4>
                  <span className="card-arrow-icon">
                    <FiArrowUpRight />
                  </span>
                </div>
                
                <p className="card-desc-text">{card.description}</p>
                
                <div className="card-image-box">
                  <img src={card.image} alt={card.tag} />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
};

export default AboutHero;