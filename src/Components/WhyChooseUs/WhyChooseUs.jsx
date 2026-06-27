
'use client';

import { useEffect, useRef, useState } from 'react';
import './WhyChooseUs.scss';

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const pillarsData = [
    {
      id: 1,
      title: "Expert Local Guidance",
      desc: "Let originality be your motivator.",
      directionFactor: -1, // Slides out to the LEFT
      vectorGraphic: (
        <svg className="bottomGraphic" viewBox="0 0 200 150" fill="none" stroke="#0093AB" strokeWidth="12" strokeLinecap="round">
          <path d="M10 140 L60 40 L110 120 L150 20 L190 140" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Best Price Guarantee",
      desc: "Every problem has its solution.",
      directionFactor: 0, // Stays firmly in the CENTER as the baseline anchor
      vectorGraphic: (
        <svg className="bottomGraphic" viewBox="0 0 200 150" fill="none" stroke="#FFB000" strokeWidth="12">
          <path d="M20 150 A 80 80 0 0 1 180 150" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 3,
      title: "End-to-End Support",
      desc: "Exceed the clients' expectations.",
      directionFactor: 1, // Slides out to the RIGHT
      vectorGraphic: (
        <svg className="bottomGraphic" viewBox="0 0 200 150" fill="none" stroke="#20C997" strokeWidth="12" strokeLinejoin="round" strokeLinecap="round">
          <path d="M100 15 L125 70 L185 75 L140 115 L155 175 L100 140 L45 175 L60 115 L15 75 L75 70 Z" />
        </svg>
      )
    }
  ];

  useEffect(() => {
    const handleSplitScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Tracks continuously from when the top enters the screen until it centers
      const startTrigger = windowHeight;
      const endTrigger = windowHeight * 0.5 - rect.height * 0.5;

      const totalDistance = startTrigger - endTrigger;
      const currentDistance = rect.top - endTrigger;

      let progress = 1 - currentDistance / totalDistance;

      // Clamp securely between 0 (fully stacked) and 1 (fully split open in a row)
      if (progress < 0) progress = 0;
      if (progress > 1) progress = 1;

      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleSplitScroll, { passive: true });
    window.addEventListener('resize', handleSplitScroll);
    handleSplitScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleSplitScroll);
      window.removeEventListener('resize', handleSplitScroll);
    };
  }, []);

  return (
    <section 
      className="whyChooseUsSection" 
      ref={sectionRef}
      style={{ '--split-progress': scrollProgress }}
    >
      {/* Title block fades in as user approaches section */}
      <div 
        className="sectionHeader"
        style={{
          opacity: Math.min(1, scrollProgress * 1.5),
          transform: `translateY(${(1 - scrollProgress) * 20}px)`
        }}
      >
        <h2 className="mainTitle">We Don't Just Plan Trips — We Create Memories</h2>
      </div>

      <div className="pillarsContainer">
        <div className="pillarsGrid">
          {pillarsData.map((pillar) => {
            // Calculate dynamic pixel translation for the spread effect
            // 340px is the separation offset required to stack them directly behind Card 2
            const spreadDistance = pillar.directionFactor * 340;
            
            return (
              <div 
                key={pillar.id} 
                className="pillarPosterCard"
                style={{
                  // Moves from center stack outwards based strictly on user scroll progress
                  transform: `translateX(calc(${spreadDistance}px * (1 - var(--split-progress))))`,
                  // Gradually fades in cards 1 and 3 from underneath card 2 as they split out
                  opacity: pillar.directionFactor !== 0 ? Math.min(1, scrollProgress * 2) : 1,
                  // Manages layer layout stack: center anchor card sits safely on top
                  zIndex: pillar.directionFactor === 0 ? 10 : 5
                }}
              >
                <div className="cardTopRow">
                  <span className="brandTag">SKY WORLD STAR</span>
                  <div className="miniLogo">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#0093AB">
                      <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5.5l8 2.5z"/>
                    </svg>
                  </div>
                </div>

                <div className="cardBody">
                  <h3 className="pillarTitle">{pillar.title}</h3>
                  <p className="pillarDescription">{pillar.desc}</p>
                </div>

                <div className="graphicWrapper">
                  {pillar.vectorGraphic}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}