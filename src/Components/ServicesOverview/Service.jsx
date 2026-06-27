

"use client";

import React, { useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import styles from './Service.module.scss';

import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(Draggable);



const servicesData = [
  {
    id: 1,
    title: 'Flight Bookings',
    imgSrc: '/images/service/flightService.jpg',
    description: 'Get access to global routes and exclusive airfares. Seamless bookings with major international and domestic airlines.',
  },
  {
    id: 2,
    title: 'Hotel Reservations',
    imgSrc: '/images/service/hotelBooking.jpg',
    description: 'From luxury beach resorts to budget-friendly stays, explore handpicked accommodations worldwide at guaranteed best rates.',
  },
  {
    id: 3,
    title: 'Tour Packages',
    imgSrc: '/images/service/tourPackage.jpg',
    description: 'Immersive and curated holiday itineraries tailored to your style. Explore popular destinations hassle-free.',
  },
  {
    id: 4,
    title: 'Visa Assistance',
    imgSrc: '/images/service/visaService.jpg',
    description: 'Stress-free visa processing with expert guidance, documentation support, and high success rates for all major countries.',
  },
  {
id: 5,
title: 'Hajj & Umrah Services',
imgSrc: '/images/service/hajj.jpg',
description: 'Comprehensive Hajj and Umrah travel solutions including visa assistance, flight bookings, accommodation, transportation, and dedicated guidance for a peaceful spiritual journey.',
}
,
  {
    id: 6,
    title: '24/7 Customer Support',
    imgSrc: '/images/service/customerSUpport.jpg',
    description: 'Travel with absolute peace of mind. Our dedicated team is available around the clock to help you anywhere, anytime.',
  },
];

const CARD_W = 320;
const CARD_GAP = 48;

export default function Service() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const loopRef = useRef(null);
  const rafRef = useRef(null);

  const applyLens = useCallback(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const sRect = section.getBoundingClientRect();
    const centerX = sRect.left + sRect.width / 2;

    track.querySelectorAll('[data-card]').forEach((card) => {
      const cRect = card.getBoundingClientRect();
      const cardCX = cRect.left + cRect.width / 2;

      const rawDx = (cardCX - centerX) / (sRect.width * 0.55);
      const dist = Math.min(Math.abs(rawDx), 1);
      const sign = rawDx < 0 ? -1 : 1;

      const scale = 1 + (1 - dist) * 0.16;
      const rotateY = sign * dist * 16;
      const translateZ = (1 - dist) * 55;
      const translateY = dist * dist * 6;
      const opacity = 0.7 + (1 - dist) * 0.3;

      card.style.transform = `perspective(1200px) translateZ(${translateZ}px) translateY(${translateY}px) rotateY(${rotateY}deg) scale(${scale})`;
      card.style.opacity = opacity;
      card.style.zIndex = Math.round((1 - dist) * 20);
    });

    rafRef.current = requestAnimationFrame(applyLens);
  }, []);


useEffect(() => {
  const track = trackRef.current;
  if (!track) return;

  const totalWidth = track.scrollWidth / 2;

  // Auto Scroll
  loopRef.current = gsap.to(track, {
    x: `-=${totalWidth}`,
    duration: 35,
    ease: "none",
    repeat: -1,
    modifiers: {
      x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth),
    },
  });

  // Drag Support
  const draggable = Draggable.create(track, {
    type: "x",

    onPress() {
      loopRef.current?.pause();
    },

    onRelease() {
      // Resume after 1.5s
      gsap.delayedCall(1.5, () => {
        loopRef.current?.play();
      });
    },

    cursor: "grab",
    activeCursor: "grabbing",
  });

  rafRef.current = requestAnimationFrame(applyLens);

  return () => {
    loopRef.current?.kill();
    draggable[0]?.kill();
    cancelAnimationFrame(rafRef.current);
  };
}, [applyLens]);
  
  

//   useEffect(() => {
//     const track = trackRef.current;
//     if (!track) return;

//     requestAnimationFrame(() => {
//       const totalWidth = track.scrollWidth / 2;

//       loopRef.current = gsap.to(track, {
//         x: `-=${totalWidth}`,
//         duration: 35,
//         ease: 'none',
//         repeat: -1,
//         modifiers: {
//           x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth),
//         },
//       });

//       rafRef.current = requestAnimationFrame(applyLens);
//     });


//     Draggable.create(trackRef.current, {
//   type: "x",

//   onPress() {
//     loopRef.current?.pause();
//   },

//   onRelease() {
//     loopRef.current?.play();
//   },

//   inertia: true,

//   cursor: "grab",

//   activeCursor: "grabbing",
// });


//     return () => {
//       loopRef.current?.kill();
//       cancelAnimationFrame(rafRef.current);
//     };
//   }, [applyLens]);

  const handleCardMouseEnter = () => loopRef.current?.pause();
  const handleCardMouseLeave = () => loopRef.current?.play();

  // const nudge = (dir) => {
  //   const totalWidth = (trackRef.current?.scrollWidth ?? 0) / 2;
  //   const current = gsap.getProperty(trackRef.current, 'x');
  //   gsap.to(trackRef.current, {
  //     x: current + dir * -(CARD_W + CARD_GAP),
  //     duration: 0.7,
  //     ease: 'power2.inOut',
  //     modifiers: {
  //       x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth),
  //     },
  //   });
  // };

  const nudge = (dir) => {
  loopRef.current?.pause();

  const moveAmount = CARD_W + CARD_GAP;

  gsap.to(trackRef.current, {
    x: `+=${dir * moveAmount}`,
    duration: 0.8,
    ease: "power3.out",
    onComplete: () => {
      loopRef.current?.play();
    }
  });
};





  const doubledServices = [...servicesData, ...servicesData];

  return (
    <section className={styles.section} ref={sectionRef}>
      <div className={styles.header}>
        <h2> Explore Our Services</h2>
        <p>From seamless flight bookings and luxury stays to customized global tour packages, we arrange everything you need for the perfect journey.</p>
      </div>

      <div className={styles.stage}>
        {/* <button className={`${styles.navBtn} ${styles.prevBtn}`} onClick={() => nudge(-1)} aria-label="Previous">‹</button>
        <button className={`${styles.navBtn} ${styles.nextBtn}`} onClick={() => nudge(1)} aria-label="Next">›</button> */}

        <div className={styles.track} ref={trackRef} style={{ gap: `${CARD_GAP}px` }}>
          {doubledServices.map((service, index) => (
            <div
              key={`card-${service.id}-${index}`}
              className={styles.card}
              data-card="true"
              onMouseEnter={handleCardMouseEnter}
              onMouseLeave={handleCardMouseLeave}
            >
              <div className={styles.cardInner}>
                <img
                  className={styles.cardImg}
                  src={service.imgSrc}
                  alt={service.title}
                  loading="lazy"
                />
                <div className={styles.cardOverlay} />

                {/* Default visible header content wrapper */}
                <div className={styles.cardInfoWrapper}>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  
                  {/* Sliding container with description and call to actions */}
                  <div className={styles.cardHoverContent}>
                    <p className={styles.cardDescription}>{service.description}</p>
                    <div className={styles.actions}>
                      <a href="https://wa.me/+971564485111" target="_blank" rel="noopener noreferrer" className={styles.whatsappBtn}>
                        WhatsApp
                      </a>
                      <a href="tel:+971564485111" className={styles.callBtn}>
                        Call Now
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}