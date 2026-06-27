"use client";

import React, { useEffect, useRef, useState } from "react";
import "./ContactUs.scss";
import bgBuilding from "../../../public/images/corevalues/contactUs.png";

const ContactUs = () => {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const start = windowHeight;
      const end = -rect.height * 0.4;

      let p = (start - rect.top) / (start - end);

      p = Math.max(0, Math.min(1, p));

      setProgress(p);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="contact-us-wrapper"
      style={{
        backgroundImage: `url(${bgBuilding.src})`,
        backgroundPosition: `center ${progress * 40}px`,
      }}
    >
      <div className="dark-overlay" />

      <div className="contact-container-bottom">
        <div
          className="contact-main-content"
          style={{
            opacity: progress,
            transform: `translateY(${120 - progress * 120}px)`,
          }}
        >
          <div className="contact-info-grid">
            <div className="left-hero">
              <h2 className="main-title">
                Journeys <br />
                That Work <br />
                Around You
              </h2>

              <p className="sub-description">
                Our luxury travel planners manage every detail so
                you can focus completely on the destination.
              </p>
            </div>

            <div className="right-services">
              <ul className="service-list">
                <li>BESPOKE HOLIDAYS</li>
                <li>CORPORATE RETREATS</li>
                <li>DESTINATION MANAGEMENT</li>
                <li>PRIVATE CHARTERS</li>
              </ul>
            </div>
          </div>

          <div className="cta-banner-bar">
            <div className="cta-text">
              HAVE A DESTINATION IN MIND FOR A REFRESH?
            </div>

            <button className="cta-button">

    <a href="tel:+971564485111">  Schedule a Call </a>

            
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;