
"use client";

import React, { useState } from "react";
import Image from "next/image";

import styles from "./AddOnsImageSlide.module.css";

import addOnsImageSlide1 from "@/assets/images/addOnsImageSlide1.jpg";
import addOnsImageSlide2 from "@/assets/images/addOnsImageSlide2.jpg";
import addOnsImageSlide3 from "@/assets/images/addOnsImageSlide3.jpg";
import addOnsImageSlide4 from "@/assets/images/addOnsImageSlide4.jpg";

const sections = [
  {
    id: 1,
    title: "TIMELESS",
    hoverText:
      "Embrace a timeless elegance that embodies sophistication and an unwavering commitment to refined excellence.",
    image: addOnsImageSlide1,
  },
  {
    id: 2,
    title: "ICONIC",
    hoverText:
      "Indulge in enduring distinction, extraordinary experiences and a legacy of unparalleled hospitality.",
    image: addOnsImageSlide2,
  },
  {
    id: 3,
    title: "AUTHENTIC",
    hoverText:
      "Dive into a legacy of impeccable service where true refinement unfolds in every moment of your stay.",
    image: addOnsImageSlide3,
  },
  {
    id: 4,
    title: "SOULFUL",
    hoverText:
      "Cultivate cherished memories and embrace a distinctive sense of belonging through personalised, immersive experiences.",
    image: addOnsImageSlide4,
  },
];

const AddOnsImageSlide = () => {
  const [sectionId, setSectionId] = useState<number>(1);

  return (
    <div className={styles.container}>
      {/* HEADER */}
      <div className={styles.header}>
        <h1 className={styles.title}>
          <span className={styles.titleText}>
            Global Icon of Luxury Hospitality
          </span>
        </h1>

        <p className={styles.description}>
          Enter a realm of storied halls, sophisticated delights and
          unrivalled indulgence. Immerse yourself in the grandeur of
          luxury at our exquisite palaces, hotels, resorts and safaris.
        </p>
      </div>

      {/* IMAGE SLIDER */}
      <div className={styles.imageContainer}>
        {/* All images stay mounted and load in advance */}
        {sections.map((section, index) => (
          <div
            key={section.id}
            className={`${styles.image} ${
              sectionId === section.id ? styles.activeImage : ""
            }`}
          >
            <Image
              src={section.image}
              alt={`${section.title} Indian hospitality`}
              fill
              sizes="(max-width: 768px) 100vw, 1300px"
              priority={index === 0}
              loading={index === 0 ? "eager" : "eager"}
              fetchPriority={index === 0 ? "high" : "low"}
              quality={80}
              style={{ objectFit: "cover" }}
            />
          </div>
        ))}

        {/* INTERACTIVE SECTIONS */}
        <div className={styles.imageSections}>
          {sections.map((section) => {
            const isActive = sectionId === section.id;

            return (
              <div
                key={section.id}
                className={styles.imageSection}
                onMouseEnter={() => setSectionId(section.id)}
                onFocus={() => setSectionId(section.id)}
                onClick={() => setSectionId(section.id)}
                role="button"
                tabIndex={0}
                aria-label={`Explore ${section.title}`}
                aria-pressed={isActive}
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" ||
                    event.key === " "
                  ) {
                    event.preventDefault();
                    setSectionId(section.id);
                  }
                }}
              >
                <div className={styles.sectionContent}>
                  <h3>{section.title}</h3>
                </div>

                <div className={styles.sectionHoverContent}>
                  <h3>{section.title}</h3>
                  <p>{section.hoverText}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AddOnsImageSlide;
