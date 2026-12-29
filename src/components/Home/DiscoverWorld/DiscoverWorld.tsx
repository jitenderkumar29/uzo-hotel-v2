
"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import styles from "./DiscoverWorld.module.scss";

import {
  defaultCategories,
  internationalCategories,
} from "./DiscoverWorldData";

// =========================================
// TYPES
// =========================================

export interface DiscoverDestination {
  id: string;
  name: string;
  image: string;
  href: string;
  description?: string;
}

export interface DiscoverCategory {
  id: string;
  label: string;
  icon: string;
  destinations: DiscoverDestination[];
}

interface DiscoverWorldProps {
  title?: string;
  subTitle?: string;
  highlightText?: string;
  categories?: DiscoverCategory[];
  className?: string;

  onDestinationClick?: (
    destination: DiscoverDestination
  ) => void;
}

// =========================================
// COMPONENT
// =========================================

const DiscoverWorld: React.FC<DiscoverWorldProps> = ({
  title = "Discover World with",
  subTitle =
    "We have selected some best locations around the world for you.",
  highlightText = "ZYMBOLA",
  categories = defaultCategories,
  className = "",
  onDestinationClick,
}) => {
  // =========================================
  // STATES
  // =========================================

  const [isInternational, setIsInternational] =
    useState(false);

  const [isRegionLoaded, setIsRegionLoaded] =
    useState(false);

  const [activeCategory, setActiveCategory] =
    useState(categories[0]?.id ?? "");

  const [canScrollLeft, setCanScrollLeft] =
    useState(false);

  const [canScrollRight, setCanScrollRight] =
    useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  // =========================================
  // RESTORE SAVED REGION
  // =========================================

  useEffect(() => {
    const savedRegion = localStorage.getItem(
      "discoverWorldRegion"
    );

    setIsInternational(
      savedRegion === "international"
    );

    setIsRegionLoaded(true);
  }, []);

  // =========================================
  // CURRENT CATEGORY DATA
  // =========================================

  const currentCategories = isInternational
    ? internationalCategories
    : categories;

  const selectedCategory =
    currentCategories.find(
      (category) => category.id === activeCategory
    ) ?? currentCategories[0];

  const destinations =
    selectedCategory?.destinations ?? [];

  // =========================================
  // RESET ACTIVE CATEGORY WHEN REGION CHANGES
  // =========================================

  useEffect(() => {
    if (!isRegionLoaded) return;

    setActiveCategory((current) => {
      const exists = currentCategories.some(
        (category) => category.id === current
      );

      return exists
        ? current
        : currentCategories[0]?.id ?? "";
    });
  }, [currentCategories, isRegionLoaded]);

  // =========================================
  // SPECIAL BEACH LAYOUT
  // =========================================

  const isBeachCategory =
    selectedCategory?.id === "beaches";

  // =========================================
  // UPDATE SCROLL BUTTON VISIBILITY
  // =========================================

  const updateScrollButtons = useCallback(() => {
    const element = scrollRef.current;

    if (!element) return;

    const maxScroll =
      element.scrollWidth - element.clientWidth;

    setCanScrollLeft(element.scrollLeft > 5);

    setCanScrollRight(
      maxScroll > 5 &&
        element.scrollLeft < maxScroll - 5
    );
  }, []);

  // =========================================
  // RESET SCROLL WHEN CATEGORY CHANGES
  // =========================================

  useEffect(() => {
    if (!isRegionLoaded) return;

    const element = scrollRef.current;

    if (!element) return;

    element.scrollTo({
      left: 0,
      behavior: "auto",
    });

    const frame = requestAnimationFrame(() => {
      updateScrollButtons();
    });

    const observer = new ResizeObserver(() => {
      updateScrollButtons();
    });

    observer.observe(element);

    const grid = element.firstElementChild;

    if (grid) {
      observer.observe(grid);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [
    activeCategory,
    destinations.length,
    isInternational,
    isRegionLoaded,
    updateScrollButtons,
  ]);

  // =========================================
  // HORIZONTAL NAVIGATION
  // =========================================

  const handleScroll = (
    direction: "left" | "right"
  ) => {
    const element = scrollRef.current;

    if (!element) return;

    const scrollAmount =
      element.clientWidth * 0.85;

    element.scrollBy({
      left:
        direction === "right"
          ? scrollAmount
          : -scrollAmount,
      behavior: "smooth",
    });
  };

  // =========================================
  // CATEGORY CHANGE
  // =========================================

  const handleCategoryChange = (
    categoryId: string
  ) => {
    if (categoryId === activeCategory) return;

    setActiveCategory(categoryId);

    setCanScrollLeft(false);
    setCanScrollRight(false);
  };

  // =========================================
  // DOMESTIC / INTERNATIONAL TOGGLE
  // =========================================

  const handleRegionChange = () => {
    const nextIsInternational = !isInternational;

    // Update region
    setIsInternational(nextIsInternational);

    // Save selected region
    localStorage.setItem(
      "discoverWorldRegion",
      nextIsInternational
        ? "international"
        : "domestic"
    );

    // Get categories for selected region
    const nextCategories = nextIsInternational
      ? internationalCategories
      : categories;

    // Select first category
    setActiveCategory(
      nextCategories[0]?.id ?? ""
    );

    // Reset navigation
    setCanScrollLeft(false);
    setCanScrollRight(false);
  };

  // =========================================
  // DESTINATION CLICK
  // =========================================

  const handleDestinationClick = (
    destination: DiscoverDestination
  ) => {
    onDestinationClick?.(destination);
  };

  // =========================================
  // INITIAL LOADING CHECK
  // =========================================

  if (!isRegionLoaded) {
    return null;
  }

  // =========================================
  // EMPTY DATA CHECK
  // =========================================

  if (
    !categories.length &&
    !internationalCategories.length
  ) {
    return null;
  }

  // =========================================
  // RENDER
  // =========================================

  return (
    <section
      className={`${styles.discoverWorld} ${className}`}
    >
      <div className={styles.container}>
        {/* =====================================
            HEADER
        ===================================== */}

        <div className={styles.header}>
          {/* TITLE + REGION TOGGLE */}

          <div className={styles.headerTop}>
            <div className={styles.headingContent}>
              <h2 className={styles.title}>
                {title}{" "}
                <span>{highlightText}</span>

                <span className={styles.subTitle}>
                  {subTitle}
                </span>
              </h2>
            </div>

            {/* DOMESTIC / INTERNATIONAL TOGGLE */}

            <div className={styles.regionToggleWrapper}>
              <button
                type="button"
                role="switch"
                aria-checked={isInternational}
                aria-label="Switch between Domestic and International destinations"
                className={`
                  ${styles.regionToggle}
                  ${
                    isInternational
                      ? styles.regionToggleOn
                      : ""
                  }
                `}
                onClick={handleRegionChange}
              >
                <span className={styles.toggleText}>
                  {isInternational
                    ? "International"
                    : "Domestic"}
                </span>

                <span
                  className={styles.toggleKnob}
                />
              </button>
            </div>
          </div>

          {/* =====================================
              CATEGORY NAVIGATION
          ===================================== */}

          <div
            className={styles.categoryNavigation}
            role="tablist"
            aria-label="Destination categories"
          >
            {currentCategories.map((category) => {
              const isActive =
                activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`
                    ${styles.categoryButton}
                    ${
                      isActive
                        ? styles.active
                        : ""
                    }
                  `}
                  onClick={() =>
                    handleCategoryChange(category.id)
                  }
                >
                  <span
                    className={styles.categoryIcon}
                  >
                    <Image
                      src={category.icon}
                      alt=""
                      fill
                      sizes="65px"
                      className={styles.iconImage}
                    />
                  </span>

                  <span
                    className={styles.categoryLabel}
                  >
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* =====================================
            DESTINATION GALLERY
        ===================================== */}

        <div className={styles.galleryWrapper}>
          {destinations.length > 0 ? (
            <>
              {/* GALLERY VIEWPORT */}

              <div
                ref={scrollRef}
                className={styles.galleryViewport}
                onScroll={updateScrollButtons}
                role="region"
                aria-label={`${
                  selectedCategory?.label
                } destinations`}
              >
                {/* EXISTING GRID LAYOUT */}

                <div
                  className={`
                    ${styles.destinationGrid}
                    ${
                      isBeachCategory
                        ? styles.beachDestinationGrid
                        : ""
                    }
                  `}
                >
                  {destinations.map(
                    (destination, index) => {
                      const cardClass =
                        isBeachCategory
                          ? styles[
                              `beachCard${index}`
                            ]
                          : styles[
                              `card${index % 10}`
                            ];

                      return (
                        <a
                          key={destination.id}
                          href={
                            destination.href || "/"
                          }
                          className={`
                            ${styles.destinationCard}
                            ${cardClass ?? ""}
                          `}
                          onClick={() =>
                            handleDestinationClick(
                              destination
                            )
                          }
                          aria-label={`Explore ${destination.name}`}
                        >
                          {/* IMAGE */}

                          <div
                            className={
                              styles.imageWrapper
                            }
                          >
                            <Image
                              src={destination.image}
                              alt={destination.name}
                              fill
                              priority={index < 4}
                              sizes="
                                (max-width: 600px) 322px,
                                (max-width: 1024px) 420px,
                                520px
                              "
                              className={
                                styles.destinationImage
                              }
                            />
                          </div>

                          {/* OVERLAY */}

                          <div
                            className={
                              styles.cardOverlay
                            }
                          />

                          {/* CONTENT */}

                          <div
                            className={
                              styles.cardContent
                            }
                          >
                            <h3>
                              {destination.name}
                            </h3>

                            {destination.description && (
                              <p>
                                {destination.description}
                              </p>
                            )}
                          </div>
                        </a>
                      );
                    }
                  )}
                </div>
              </div>

              {/* =================================
                  PREVIOUS BUTTON
              ================================= */}

              {canScrollLeft && (
                <button
                  type="button"
                  className={`
                    ${styles.arrowButton}
                    ${styles.previous}
                  `}
                  onClick={() =>
                    handleScroll("left")
                  }
                  aria-label="Previous destinations"
                >
                  <ChevronLeft size={25} />
                </button>
              )}

              {/* =================================
                  NEXT BUTTON
              ================================= */}

              {canScrollRight && (
                <button
                  type="button"
                  className={`
                    ${styles.arrowButton}
                    ${styles.next}
                  `}
                  onClick={() =>
                    handleScroll("right")
                  }
                  aria-label="Next destinations"
                >
                  <ChevronRight size={25} />
                </button>
              )}
            </>
          ) : (
            /* EMPTY STATE */

            <div className={styles.emptyState}>
              Destinations for{" "}
              {selectedCategory?.label ??
                (isInternational
                  ? "International"
                  : "Domestic")}{" "}
              will be available soon.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DiscoverWorld;
