
"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import styles from "./ImagePaginationNew.module.scss";
import Image, { StaticImageData } from "next/image";

import hero111 from "@/assets/images/hero111.jpg";
import hero222 from "@/assets/images/hero222.jpg";
import hero333 from "@/assets/images/hero333.jpg";
import hero444 from "@/assets/images/hero444.jpg";
import hero555 from "@/assets/images/hero555.jpg";
import hero666 from "@/assets/images/hero666.jpg";
import hero777 from "@/assets/images/hero777.jpg";
import hero888 from "@/assets/images/hero888.jpg";
import hero999 from "@/assets/images/hero999.jpg";
import hero10 from "@/assets/images/hero10.jpg";

interface SlideProps {
  title: string;
  title2: string;
  title3: string;
  title4: string;
  description: string;
  description2: string;
  image: string | StaticImageData;
  alt: string;
}

const slides: SlideProps[] = [
  {
    title: "ULTIMATE",
    title2: "RELAXATION",
    title3: "WITH UNLIMITED",
    title4: "REWARDS",
    description: "Rewarded with Infinity Rewards Program",
    description2: "",
    image: "/images/imagePagination1.jpg",
    alt: "Woman Travelling",
  },
  {
    title: "CHECK IN FOR",
    title2: "COMFORT",
    title3: "CHECK OUT WITH",
    title4: "REWARDS",
    description: "Unlock exclusive rates & room upgrades",
    description2: "",
    image: "/images/imagePagination2.jpg",
    alt: "Poolside family",
  },
  {
    title: "RESERVE FOR A",
    title2: "REWARDING STAY",
    title3: "GET EXCLUSIVE",
    title4: "DISCOUNTS ON MEALS",
    description: "With Infinity Rewards your points go",
    description2: "",
    image: "/images/imagePagination3.jpg",
    alt: "Beachfront dining",
  },
  {
    title: "Phoenix",
    title2: "",
    title3: "",
    title4: "",
    description: "Find sparkling pools, kid-friendly activities",
    description2: "",
    image: "/images/imagePagination7.jpg",
    alt: "Pool Resort in Scottsdale AZ",
  },
  {
    title: "Cancun",
    title2: "",
    title3: "",
    title4: "",
    description: "Explore all-inclusive resorts made for",
    description2: "",
    image: "/images/imagePagination8.jpg",
    alt: "Spa massage tables",
  },
  {
    title: "Book Hotels on",
    title2: "",
    title3: "zymbola.com",
    title4: "",
    description: "Get up to 40% off*",
    description2: "",
    image: "/images/imagePagination9.jpg",
    alt: "Hotel booking",
  },
  {
    title: "",
    title2: "",
    title3: "",
    title4: "",
    description: "",
    description2: "",
    image: hero111,
    alt: "",
  },
  {
    title: "",
    title2: "",
    title3: "",
    title4: "",
    description: "",
    description2: "",
    image: hero222,
    alt: "",
  },
  {
    title: "",
    title2: "",
    title3: "",
    title4: "",
    description: "",
    description2: "",
    image: hero333,
    alt: "",
  },
  {
    title: "",
    title2: "",
    title3: "",
    title4: "",
    description: "",
    description2: "",
    image: hero444,
    alt: "",
  },
  {
    title: "",
    title2: "",
    title3: "",
    title4: "",
    description: "",
    description2: "",
    image: hero555,
    alt: "",
  },
  {
    title: "",
    title2: "",
    title3: "",
    title4: "",
    description: "",
    description2: "",
    image: hero666,
    alt: "",
  },
  {
    title: "",
    title2: "",
    title3: "",
    title4: "",
    description: "",
    description2: "",
    image: hero777,
    alt: "",
  },
  {
    title: "",
    title2: "",
    title3: "",
    title4: "",
    description: "",
    description2: "",
    image: hero888,
    alt: "",
  },
  {
    title: "",
    title2: "",
    title3: "",
    title4: "",
    description: "",
    description2: "",
    image: hero999,
    alt: "",
  },
  {
    title: "",
    title2: "",
    title3: "",
    title4: "",
    description: "",
    description2: "",
    image: hero10,
    alt: "",
  },
];

const ImagePaginationNew: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(
    null
  );

  // Move to next image without animation.
  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  }, []);

  // Clear autoplay interval.
  const clearAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  }, []);

  // Start autoplay.
  useEffect(() => {
    clearAutoplay();

    if (isPlaying) {
      autoplayRef.current = setInterval(() => {
        nextSlide();
      }, 5000);
    }

    return () => {
      clearAutoplay();
    };
  }, [isPlaying, nextSlide, clearAutoplay]);

  // Change image manually without transition effect.
  const goToSlide = (index: number) => {
    setActiveSlide(index);
  };

  // Play / Pause.
  const togglePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  const currentSlide = slides[activeSlide];

  return (
    <div className={styles.carouselContainerBody}>
      <div className={styles.carouselContainerBodyPad}>
        <div className={styles.carouselContainer}>
          <div className={styles.carouselWrapper}>
            {/* Image changes instantly without animation */}
            <div className={styles.carouselSlide}>
              <Image
                src={currentSlide.image}
                alt={currentSlide.alt}
                className={styles.slideImage}
                width={1600}
                height={800}
                priority={activeSlide === 0}
                sizes="100vw"
              />

              {/* Slide Content */}
              <div className={styles.slideContent}>
                <h3 className={styles.slideTitle}>
                  <span>{currentSlide.title}</span>{" "}
                  <span className={styles.title2}>
                    {currentSlide.title2}
                  </span>
                </h3>

                <h3 className={styles.slideTitle2}>
                  <span>{currentSlide.title3}</span>{" "}
                  <span className={styles.title4}>
                    {currentSlide.title4}
                  </span>
                </h3>

                {currentSlide.description && (
                  <p className={styles.slideDescription}>
                    {currentSlide.description}
                  </p>
                )}

                {currentSlide.description2 && (
                  <p className={styles.slideDescription}>
                    {currentSlide.description2}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className={styles.carouselControls}>
            {/* Play / Pause Button */}
            <button
              onClick={togglePlayPause}
              className={styles.playPauseButton}
              aria-label={isPlaying ? "Pause" : "Play"}
              type="button"
            >
              {isPlaying ? (
                <div className={styles.pauseIcon}>
                  <span />
                  <span />
                </div>
              ) : (
                <div className={styles.playIcon} />
              )}
            </button>

            {/* Pagination Dots */}
            <div className={styles.carouselDots}>
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`${styles.carouselDot} ${
                    index === activeSlide ? styles.active : ""
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={
                    index === activeSlide ? "true" : undefined
                  }
                  type="button"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImagePaginationNew;
