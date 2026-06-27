"use client";

import React from 'react';
import { FiArrowUpRight, FiPlay } from 'react-icons/fi';
import './AboutTeam.scss';





const statsData = [
  
  {
    id: 1,
    type: 'image',
    url: '/images/about/travelexpertaiseYou.jpg'
  },
{
id: 2,
type: 'counter',
value: '01',
label: 'Personalized Service',
desc: 'Every itinerary is thoughtfully planned to match your travel goals, preferences, and budget.'
},

{
id: 3,
type: 'video-card',
label: 'Our Promise',
value: '24/7',
desc: 'Dedicated assistance and support whenever you need us during your journey.'
},

{
id: 4,
type: 'counter',
value: '02',
label: 'Trusted Partnerships',
desc: 'Working with reliable airlines, hotels, and travel partners to deliver seamless experiences.'
},
  {
    id: 5,
    type: 'cta-card',
    avatars: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80'
    ],
    title: 'Get Start With Us',
    desc: 'Creating memorable travel experiences with care, professionalism, and attention to detail.'
  }
];




const teamData = [
  {
    id: 1,
    name: 'BASHEER MELMURI',
    role: 'Founder & Chief Executive Officer',
    image: '/images/about/team/manager.jpeg'
  },
  {
    id: 2,
    name: 'SHIBILI SINAN',
    role: 'Senior Operations Manager',
    image: '/images/about/team/seniorManager.jpeg'
  },
  {
    id: 3,
    name: 'JAISY',
    role: 'Travel Consultant & Reservation Specialist',
    image: '/images/about/team/admin.jpeg'
  },
  {
    id: 4,
    name: 'SAHANAD AMAN',
    role: 'Travel Operations Executive',
    image: '/images/about/team/secondManager.jpeg'
  }
];

const AboutTeam = () => {
  return (
    <section className="about-team-section">
      <div className="section-container">
        
        {/* ================= STATS SECTION ================= */}
        <div className="stats-header-row">
          <div className="header-left">
            <h2 className="section-title"> Travel Expertise <br />
  You Can Trust</h2>
          </div>
          <div className="header-right">
           <p className="header-description">
  With years of industry experience and a passion for exploration, we create personalized travel experiences that combine comfort, convenience, and unforgettable memories. From planning to departure, we're with you every step of the way.
</p>
            <div className="action-buttons-group">
              <button className="btn-dark-link">  Learn More</button>
              <button className="btn-video-play" aria-label="Play Overview Video">
              </button>
            </div>
          </div>
        </div>

        {/* Height Variant-Driven 5-Column Grid */}
        <div className="stats-display-grid">
          {statsData.map((item) => {
            if (item.type === 'image') {
              return (
                <div key={item.id} className="stat-grid-item variant-tall type-image">
                  <img src={item.url} alt="Travel Destination" />
                </div>
              );
            }
            if (item.type === 'counter') {
              return (
                <div key={item.id} className="stat-grid-item variant-medium type-counter">
                  <h3 className="counter-number">{item.value}</h3>
                  <h4 className="counter-label">{item.label}</h4>
                  <p className="counter-desc">{item.desc}</p>
                </div>
              );
            }
            if (item.type === 'video-card') {
              return (
                <div key={item.id} className="stat-grid-item variant-short type-video-card">
                  <div className="video-card-top">
                    {/* <FiArrowUpRight className="arrow-diagonal" /> */}
                  </div>
                  <span className="video-label">{item.label}</span>
                  <h3 className="video-count">{item.value}</h3>
                  <p className="video-desc">{item.desc}</p>
                </div>
              );
            }
            if (item.type === 'cta-card') {
              return (
                <div key={item.id} className="stat-grid-item variant-tall type-cta-card">
                  <div className="avatar-pile">
                    {item.avatars.map((img, i) => (
                      <img key={i} src={img} alt="User Avatar" className="stacked-avatar" />
                    ))}
                  </div>
                  <h4 className="cta-title">{item.title}</h4>
                  <p className="cta-desc">{item.desc}</p>
                </div>
              );
            }
            return null;
          })}
        </div>

        {/* Line Divider */}
        <div className="section-divider-line" />

        {/* ================= TEAM SECTION ================= */}
        <div className="team-header-block">
          <h2 className="team-main-title"> The People Behind Your Journey</h2>
        </div>

        {/* 4-Column Team Grid */}
        <div className="team-members-grid">
          {teamData.map((member) => (
            <div key={member.id} className="team-card-wrapper">
              <div className="team-image-frame">
                <img src={member.image} alt={member.name} />
              </div>
              <div className="team-card-meta">
                <h4 className="member-name">{member.name}</h4>
                <p className="member-role">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutTeam;