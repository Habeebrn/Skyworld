
"use client"; // <--- ADD THIS LINE HERE

import React from 'react';
import {FaFacebookF, FaLinkedinIn, FaYoutube, FaInstagram, FaWhatsapp  } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { MdEmail, MdPhone, MdLanguage } from 'react-icons/md';
import Link from 'next/link';

import { FiArrowUp } from 'react-icons/fi';
import './Footer.scss';

const Footer = () => {


  return (
    <footer className="main-footer">
      <div className="footer-container">
        
        {/* Top Header Row: Logo & Socials */}
        <div className="footer-top-row">
          <div className="footer-logo-zone">
            {/* Replace the src path with your actual logo asset */}
            <img src="/logoWhite.png" alt="Company Logo" className="company-logo" />
          </div>
          
          <div className="footer-social-zone">
            <a href="#" aria-label="Facebook" className="social-box"><FaFacebookF /></a>
            <a href="#" aria-label="LinkedIn" className="social-box"><FaLinkedinIn /></a>
            <a href="#" aria-label="YouTube" className="social-box"><FaYoutube /></a>
            <a href="https://www.instagram.com/skyworld_star?igsh=enhsM29laXpnanln" aria-label="Instagram" className="social-box"><FaInstagram /></a>
            <a href="#" aria-label="X" className="social-box"><FaXTwitter /></a>
          </div>
        </div>

        {/* Middle Navigation Content Grid */}
        <div className="footer-navigation-grid">
          
          {/* Column 1: Quick Links */}
          <div className="nav-column">
            <h3 className="column-title">QUICK LINKS</h3>
            <ul className="links-list">
<li><Link href="/">Home</Link></li>
<li><Link href="/#about">About Us</Link></li>
<li><Link href="/#services">Services</Link></li>
<li><Link href="/#packages">Tour Packages</Link></li>
<li><Link href="/#contact">Contact</Link></li>
            </ul>
          </div>

          {/* Column 2: Services */}
          <div className="nav-column">
            <h3 className="column-title">SERVICES</h3>
            <ul className="links-list">
              <li><a href="#">Flight Bookings</a></li>
              <li><a href="#">Hotel Reservations</a></li>
              <li><a href="#">Tour Packages</a></li>
              <li><a href="#">Visa Assistance</a></li>
              <li><a href="#">24/7 Customer Support</a></li>
            </ul>
          </div>



              {/* Column 4: Contact Info */}
          <div className="nav-column contact-column">
            <h3 className="column-title">CONTACT US</h3>
            <ul className="links-list contact-list">
              <li>
                <MdPhone className="contact-icon" />
                
                <a href="tel:+971564485111">+971 56 448 5111</a>
                
              </li>
              <li>
                <MdEmail className="contact-icon" />
                <a href="mailto:info@skyworldstar.ae"> skyworldstartourism@gmail.com</a>
              </li>
              <li>
                <MdLanguage className="contact-icon" />
                <a href="https://www.skyworldstar.com" target="_blank" rel="noreferrer">
                   www.skyworldstar.com
                </a>
              </li>
              <li>
                <FaWhatsapp className="contact-icon" />
                <a href="https://wa.me/+971564485111" target="_blank" rel="noreferrer">
                   WhatsApp Us
                </a>
              </li>
            </ul>
          </div>


          {/* Right Floating Background Graphic Area */}
          <div className="footer-graphic-box">
           {/* Styled Background Graphic Logo Asset */}
            <img 
              src="/icon.png" 
              alt="Watermark Logo Accent" 
              className="giant-accent-logo" 
            />
      
          </div>


       




        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="footer-bottom-bar">
          <div className="bottom-divider-glow" />
          <div className="bottom-flex-wrapper">
            <p className="copyright-text">
              &copy; {new Date().getFullYear()} skyworldstar. All Rights Reserved.
            </p>
            <div className="legal-policy-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
              <a href="#">Sitemap</a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

