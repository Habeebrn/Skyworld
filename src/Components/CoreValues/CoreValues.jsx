

'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import './CoreValues.scss';

// Parse a metric string into its numeric value, prefix, and suffix
// e.g. "10,000+" → { value: 10000, prefix: '', suffix: '+', formatted: (n) => "10,000+" }
function parseMetric(metric) {
  // Handle "24/7" as a non-numeric special case
  if (metric === '24/7') {
    return { isStatic: true };
  }

  const suffix = metric.match(/[+%\/a-zA-Z]+$/)?.[0] ?? '';
  const prefix = metric.match(/^[^0-9]*/)?.[0] ?? '';
  const raw = metric.replace(/[^0-9]/g, '');
  const value = parseInt(raw, 10);

  // Reconstruct formatted number (with commas if original had them)
  const hasCommas = metric.includes(',');

  const format = (n) => {
    let str = hasCommas ? n.toLocaleString('en-US') : String(n);
    return `${prefix}${str}${suffix}`;
  };

  return { isStatic: false, value, format };
}

export default function CoreValues() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  // Store displayed metrics per card (keyed by id)
  const [displayMetrics, setDisplayMetrics] = useState({});
  const animatedRef = useRef(false); // Ensure animation fires only once

  const valuesData = [
    { id: 1, metric: "100+",    label: "Flights to destinations", iconSrc: "/images/corevalues/phlight.png",        isOffset: false },
    { id: 2, metric: "10,000+", label: "Hotels worldwide",        iconSrc: "/images/corevalues/hotel.png",          isOffset: true  },
    { id: 3, metric: "50+",     label: "Visa for countries",      iconSrc: "/images/corevalues/worldwide.png",      isOffset: false },
    { id: 4, metric: "5000+",   label: "Happy travelers",         iconSrc: "/images/corevalues/happytraveller.png", isOffset: true  },
    { id: 5, metric: "24/7",    label: "Customer support",        iconSrc: "/images/corevalues/twentyfour.png",     isOffset: false },
  ];

  // Seed displayMetrics with final values on mount (fallback before animation)
  useEffect(() => {
    const initial = {};
    valuesData.forEach((item) => {
      initial[item.id] = item.metric;
    });
    setDisplayMetrics(initial);
  }, []);

  // ---------- Parallax scroll tracking ----------
  useEffect(() => {
    const handleParallaxScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const startTrigger = windowHeight;
      const endTrigger   = windowHeight * 0.5 - rect.height * 0.5;
      const totalDistance   = startTrigger - endTrigger;
      const currentDistance = rect.top - endTrigger;

      let progress = 1 - currentDistance / totalDistance;
      if (progress < 0) progress = 0;
      if (progress > 1) progress = 1;

      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleParallaxScroll, { passive: true });
    window.addEventListener('resize', handleParallaxScroll);
    handleParallaxScroll();

    return () => {
      window.removeEventListener('scroll', handleParallaxScroll);
      window.removeEventListener('resize', handleParallaxScroll);
    };
  }, []);

  // ---------- GSAP count-up animation ----------
  useEffect(() => {
    if (animatedRef.current) return; // already played

    let gsap;
    let ScrollTrigger;

    const initGSAP = async () => {
      // Dynamically import GSAP so SSR doesn't break
      const gsapModule = await import('gsap');
      const stModule   = await import('gsap/ScrollTrigger');

      gsap         = gsapModule.gsap ?? gsapModule.default;
      ScrollTrigger = stModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%', // fire when section top crosses 80% of viewport height
        once: true,       // only trigger once
        onEnter: () => {
          if (animatedRef.current) return;
          animatedRef.current = true;

          valuesData.forEach((item) => {
            const parsed = parseMetric(item.metric);
            if (parsed.isStatic) return; // "24/7" stays as-is

            // Proxy object for GSAP to tween
            const proxy = { count: 0 };

            gsap.to(proxy, {
              count: parsed.value,
              duration: 2,
              ease: 'power2.out',
              onUpdate: () => {
                setDisplayMetrics((prev) => ({
                  ...prev,
                  [item.id]: parsed.format(Math.floor(proxy.count)),
                }));
              },
              onComplete: () => {
                // Ensure final value is pixel-perfect
                setDisplayMetrics((prev) => ({
                  ...prev,
                  [item.id]: item.metric,
                }));
              },
            });
          });
        },
      });
    };

    initGSAP();

    return () => {
      // ScrollTrigger cleanup is handled by GSAP internally when component unmounts
    };
  }, []);

  return (
    <section
      className="coreValuesSection"
      ref={sectionRef}
      style={{ '--scroll-offset': scrollProgress }}
    >
      <div
        className="sectionHeader"
        style={{
          opacity:   Math.min(1, scrollProgress * 1.5),
          transform: `translateY(${(1 - scrollProgress) * 20}px)`,
        }}
      >
        <h2 className="mainTitle">Defining Excellence Through Worldwide Infrastructure</h2>
        <p className="sectionDesc">
          From seamless flight bookings to stress-free visa assistance — we've helped
          thousands of families and professionals travel smarter across 100+ destinations.
        </p>
      </div>

      <div className="cardsGrid">
        {valuesData.map((item, index) => (
          <div
            key={item.id}
            ref={(el) => (cardRefs.current[index] = el)}
            className={`valueCard ${item.isOffset ? 'offsetCard' : ''}`}
            style={{
              opacity: Math.min(1, scrollProgress * 2),
            }}
          >
            <div className="iconWrapper">
              <Image
                className="vectorIcon"
                src={item.iconSrc}
                alt={item.label}
                width={44}
                height={44}
                priority
              />
            </div>

            {/* Animated number — reads from state */}
            <div className="metricNumber">
              {displayMetrics[item.id] ?? item.metric}
            </div>

            <p className="metricLabel">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
