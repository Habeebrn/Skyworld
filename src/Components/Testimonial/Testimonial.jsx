"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import './Testimonial.scss';

const testimonialData = [
  {
    id: 1,
    name: "Mehwish Khan",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    text: "Our family holiday to Paris was flawless. From luxury hotel bookings to seamless airport transfers, everything was arranged beautifully."
  },
  {
    id: 2,
    name: "Elizabeth Jeff",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    text: "The customized Bali serenity escape completely exceeded expectations. Exceptional customer care throughout our journey!"
  },
  {
    id: 3,
    name: "Emily Thomas",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    text: "Booking our global flight itineraries was fast and stress-free. Highly recommend their professional travel experts."
  },
  {
    id: 4,
    name: "Sarah Jenkins",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    text: "Incredible attention to detail during our entire tour package. Truly production-ready scaling for world-class hospitality."
  }
];

const CARD_H = 132;
const GAP    = 24;
const STEP   = CARD_H + GAP; // 156px per card slot

const Testimonial = () => {
  const total  = testimonialData.length;
  const OFFSET = total; 

  const extendedTestimonials = [
    ...testimonialData,
    ...testimonialData,
    ...testimonialData,
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef  = useRef(null);
  const pausedRef = useRef(false);

  const startTimer = useCallback(() => {
    if (timerRef.current) return;
    timerRef.current = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % total);
    }, 2000);
  }, [total]);

  const stopTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [startTimer, stopTimer]);

  const handleMouseEnter = () => { pausedRef.current = true;  stopTimer(); };
  const handleMouseLeave = () => { pausedRef.current = false; startTimer(); };

  const handleTouchStart = () => { pausedRef.current = true;  stopTimer(); };
  const handleTouchEnd   = () => {
    pausedRef.current = false;
    setTimeout(() => { if (!pausedRef.current) startTimer(); }, 1500);
  };

  const activeGlobal = OFFSET + currentIndex;
  const translateY   = (activeGlobal - 1) * STEP;

  return (
    <section className="testimonial-section">
      <div className="testimonial-container">

        {/* Left Side Content */}
        <div className="testimonial-content">
          <h2 className="testimonial-title">
            What Our <br /> Global Travelers Say
          </h2>
          <p className="testimonial-description">
            From seamless flight bookings and luxury stays to customized global tour packages, we arrange everything you need for the perfect journey. Here is how we make travel dreams reality.
          </p>
        </div>

        {/* Right Side Slider */}
        <div
          className="testimonial-slider-wrapper"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="testimonial-cards-list"
            style={{ transform: `translateY(-${translateY}px)` }}
          >
            {extendedTestimonials.map((card, idx) => {
              let positionClass = 'hidden-slot';
              if (idx === activeGlobal - 1) positionClass = 'top-slot';
              if (idx === activeGlobal)     positionClass = 'active-slot';
              if (idx === activeGlobal + 1) positionClass = 'bottom-slot';

              return (
                <div
                  key={`${card.id}-${idx}`}
                  className={`testimonial-card ${positionClass}`}
                >
                  <div className="card-avatar">
                    <img src={card.image} alt={card.name} />
                  </div>
                  <div className="card-body">
                    <div className="card-header">
                      <h4 className="customer-name">{card.name}</h4>
                      <span className="quote-icon"></span>
                    </div>
                    <p className="customer-text">{card.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonial;