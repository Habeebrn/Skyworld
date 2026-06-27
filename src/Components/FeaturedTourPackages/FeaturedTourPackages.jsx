"use client";

import React, { useState } from "react";
import { FiArrowUpRight, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6"; // Using standard FontAwesome WhatsApp icon
import styles from "./FeaturedTourPackages.module.scss";

const packagesData = [
  {
    id: 1,
    destination: "Dubai, UAE",
    packageName: "Dubai Delights",
    duration: "5 days",
    price: "1,499",
    image: "/images/packages/dubai.jpg", // Replace with your asset paths
  },
  {
    id: 2,
    destination: "Paris, France",
    packageName: "Paris Escape",
    duration: "7 days",
    price: "4,299",
    image: "/images/packages/paris.jpg",
  },
  {
    id: 3,
    destination: "Santorini, Greece",
    packageName: "Greece Island Hop",
    duration: "8 days",
    price: "5,199",
    image: "/images/packages/greece.jpg",
  },
  {
    id: 4,
    destination: "London, UK",
    packageName: "London Explorer",
    duration: "6 days",
    price: "3,899",
    image: "/images/packages/uk.jpg",
  },
  {
    id: 5,
    destination: "Maldives",
    packageName: "Maldives Overwater Retreat",
    duration: "5 days",
    price: "6,499",
    image: "/images/packages/maldives.jfif",
  },
  {
    id: 6,
    destination: "Istanbul, Turkey",
    packageName: "Istanbul Discovery",
    duration: "6 days",
    price: "2,799",
    image: "/images/packages/istanbul.jpg",
  },
  {
    id: 7,
    destination: "Bali, Indonesia",
    packageName: "Bali Serenity Escape",
    duration: "7 days",
    price: "3,199",
    image: "/images/packages/baliMain.jpg",
  },
  {
    id: 8,
    destination: "Rome, Italy",
    packageName: "Rome & Colosseum Trail",
    duration: "6 days",
    price: "3,699",
    image: "/images/packages/rome.jpg",
  },
];

export default function FeaturedTourPackages() {
  // Sets the first package item as active by default
  const [activeIndex, setActiveIndex] = useState(0);

  // Dynamic communication helper functions
const handleCall = (packageName) => {
    window.location.href = "tel:+971564485111"; // Replace with your real business number
  };

const handleWhatsApp = (packageName) => {
    const message = encodeURIComponent(`Hi, I am interested in booking the "${packageName}" package.`);
    window.location.href = `https://wa.me/+971564485111?text=${message}`; // Replace with your real WhatsApp number
  };

  return (
    <section className={styles.sectionContainer}>
      {/* <div className={styles.sectionHeader}>
        <div className={styles.titleBadge}>Featured Tour Packages</div>
      </div> */}


         <div className={styles.header}>
        <h2>Featured Tour Packages</h2>
        <p>From seamless flight bookings and luxury stays to customized global tour packages, we arrange everything you need for the perfect journey.</p>
      </div>

      

      <div className={styles.accordionWrapper}>

        {packagesData.map((pkg, index) => {

          const isActive = index === activeIndex;

          return (
            <div
              key={pkg.id}
              className={`${styles.cardItem} ${isActive ? styles.active : ""}`}
              onMouseEnter={() => setActiveIndex(index)}
            >
              {/* Background Image Container */}
              <div className={styles.imageContainer}>
                <img
                  src={pkg.image}
                  alt={`${pkg.packageName}, ${pkg.destination}`}
                  className={styles.bgImage}
                />
                <div className={styles.overlay} />
              </div>

              {/* Collapsed Vertical Title Layout */}
              <div className={styles.collapsedTitleView}>
                <h3 className={styles.verticalTitle}>{pkg.packageName}</h3>
              </div>

              {/* Expanded Rich Content View */}
              <div className={styles.expandedContentView}>
                <div className={styles.textPayload}>
                  <span className={styles.destinationTag}>{pkg.destination}</span>
                  <h3 className={styles.expandedTitle}>{pkg.packageName}</h3>
                  <p className={styles.packageMeta}>
                    <span className={styles.duration}>{pkg.duration}</span>
                    <span className={styles.divider}>•</span>
                    <span className={styles.price}>Starting Price: <strong>AED {pkg.price}</strong></span>
                  </p>

                  {/* Action Buttons Layer */}
                  <div className={styles.actionButtonGroup}>
                    <button
                      className={`${styles.actionBtn} ${styles.callBtn}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCall(pkg.packageName);
                      }}
                      aria-label={`Call regarding ${pkg.packageName}`}
                    >
                      <FiPhone />
                    </button>
                    <button
                      className={`${styles.actionBtn} ${styles.whatsappBtn}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleWhatsApp(pkg.packageName);
                      }}
                      aria-label={`WhatsApp regarding ${pkg.packageName}`}
                    >
                      <FaWhatsapp />
                    </button>
                  </div>
                </div>

                {/* Big Circular Navigation Anchor */}
                <div className={styles.arrowAnchor}>
                  <FiArrowUpRight className={styles.arrowIcon} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

