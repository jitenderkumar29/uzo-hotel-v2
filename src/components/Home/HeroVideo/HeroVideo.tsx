
"use client";

import React from "react";
import styles from "./HeroVideo.module.scss";

import { HotelSearchProvider } from "@/app/Context/HotelSearchContext";
import HotelSearchBar from "@/components/SearchBarMultiple/HotelSearchBar/HotelSearchBar";

interface HeroVideoProps {
  videoSrc?: string;
  data?: {
    name?: string;
    banners?: string[];
  };
}

const HeroVideo: React.FC<HeroVideoProps> = ({
  videoSrc = "/videos/ZYMBOLA.mp4",
  data,
}) => {
  return (
    <section
      className={styles.hero}
      data-name={data?.name ?? "UzoHotels"}
    >
      {/* Background Video */}
      <div className={styles.background}>
        <video
          className={styles.video}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Luxury hotel background video"
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>

        <div className={styles.overlay} />
      </div>

      {/* Hero Content */}
      <div className={styles.content}>
        <h1 className={styles.heading}>
          <div className={styles.headingDiv}>
            Discover Premium Luxury Hotels in 20+ Countries
          </div>
        </h1>

        {/* Hotel Search Bar */}
        <div className={styles.searchContainer}>
          <HotelSearchProvider>
            <HotelSearchBar />
          </HotelSearchProvider>
        </div>
      </div>
    </section>
  );
};

export default HeroVideo;
