'use client';

import { useState, useEffect } from 'react';
import { FiArrowUpRight } from 'react-icons/fi'; // Arrow icon matches the design token
import './Header.scss';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Automatic Scroll Monitor Mechanism 
  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        // Always show navbar if near the top
        if (window.scrollY < 50) {
          setIsVisible(true);
        } else if (window.scrollY > lastScrollY) {
          // Scrolling Down -> Hide Header
          setIsVisible(false);
          setIsMenuOpen(false); // Close mobile drawer seamlessly if open
        } else {
          // Scrolling Up -> Show Header
          setIsVisible(true);
        }
        setLastScrollY(window.scrollY);
      }
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  return (
    <header className={`headerContainer ${!isVisible ? 'isScrollHidden' : ''}`}>
      {/* 1. Brand Asset */}
  <div className="logo">
    <Link href="/">
    <img
      src="/logoWhite.png"
      alt="Sky World Logo"
      className="logoImage"
    />
  </Link>
</div>

      {/* 2. Glassmorphism Capsule Track */}
      <nav className="navLinksCapsule">
        <a href="/about">About Us</a>
        <a href="#services">Services </a>
        <a href="#packages">Packages </a>
        <a href="#contact">Contact </a>
        
      </nav>

      {/* 3. Accent CTA Trigger */}
      <div className="headerActions">
        <a href="#contact" className="btnMeeting">
          <span>Book Now</span>
          <span className="arrow-circle"><FiArrowUpRight /></span>
        </a>
      </div>

      {/* 4. Responsive Control Key */}
      <button 
        className={`hamburger ${isMenuOpen ? 'isActive' : ''}`}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle navigation menu"
      >
        <span />
        <span />
        <span />
      </button>

      {/* 5. Asymmetric Right-Side Drawer Panel */}
      <div className={`mobileDrawerOverlay ${isMenuOpen ? 'isOpen' : ''}`} onClick={() => setIsMenuOpen(false)}>
        <div className="drawerPanel" onClick={(e) => e.stopPropagation()}>
          <nav className="mobileLinks">

<nav className="mobileLinks">
  <a href="/about" onClick={() => setIsMenuOpen(false)}>
    About Us
  </a>

  <a href="/#services" onClick={() => setIsMenuOpen(false)}>
    Services
  </a>

  <a href="/#packages" onClick={() => setIsMenuOpen(false)}>
    Packages
  </a>

  <a href="/#contact" onClick={() => setIsMenuOpen(false)}>
    Contact
  </a>

  <div className="mobileAction">
    <a
      href="/#contact"
      className="btnMeeting"
      onClick={() => setIsMenuOpen(false)}
    >
      <span>Book Now</span>
      <span className="arrow-circle">
        <FiArrowUpRight />
      </span>
    </a>
  </div>
</nav>
            
       
          </nav>
        </div>
      </div>
    </header>
  );
}