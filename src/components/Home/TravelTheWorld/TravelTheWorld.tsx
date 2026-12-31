
"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import styles from "./TravelTheWorld.module.scss";

import {
  defaultTravelCountries,
  defaultTravelDestinations,
} from "./TravelTheWorldData";

/* ==========================================
   INTERFACES
========================================== */

export interface TravelCountry {
  id: string;
  name: string;
  image: string;
}

export interface TravelDestination {
  id: string;
  name: string;
  country: string;
  image: string;
  href: string;
  tags?: string[];
}

interface TravelTheWorldProps {
  title?: string;
  highlightText?: string;
  countries?: TravelCountry[];
  destinations?: TravelDestination[];
  className?: string;

  onDestinationClick?: (
    destination: TravelDestination
  ) => void;

  onCountryChange?: (countryId: string) => void;
}

/* ==========================================
   COMPONENT
========================================== */

const TravelTheWorld: React.FC<TravelTheWorldProps> = ({
  title = "Travel",
  highlightText = "the world. Spend less.",
  countries = defaultTravelCountries,
  destinations = defaultTravelDestinations,
  className = "",
  onDestinationClick,
  onCountryChange,
}) => {
  const STORAGE_KEY = "travel-world-active-country";
  const pageScrollPosition = useRef<number | null>(null);
  const [activeCountry, setActiveCountry] = useState(
    countries[0]?.id ?? "all"
  );

  // Restore selected country
  useEffect(() => {
    const savedCountry = localStorage.getItem(STORAGE_KEY);

    if (
      savedCountry &&
      countries.some((country) => country.id === savedCountry)
    ) {
      setActiveCountry(savedCountry);
    }
  }, [countries]);

  // Save selected country
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, activeCountry);
  }, [activeCountry]);

  // Save selected country whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, activeCountry);
  }, [activeCountry]);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const [canScrollCountriesLeft, setCanScrollCountriesLeft] = useState(false);
  const [canScrollCountriesRight, setCanScrollCountriesRight] = useState(false);

  const countryListRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  /* ==========================================
     FILTER DESTINATIONS
  ========================================== */

  const filteredDestinations = useMemo(() => {
    if (activeCountry === "all") {
      return destinations;
    }

    return destinations.filter(
      (destination) =>
        destination.country.toLowerCase() ===
        activeCountry.toLowerCase()
    );
  }, [activeCountry, destinations]);

  /* ==========================================
     UPDATE ARROW STATES
  ========================================== */

  const updateScrollButtons = useCallback(() => {
    const element = scrollRef.current;

    if (!element) return;

    const maxScroll =
      element.scrollWidth - element.clientWidth;

    setCanScrollLeft(element.scrollLeft > 3);

    setCanScrollRight(
      maxScroll > 3 &&
      element.scrollLeft < maxScroll - 3
    );
  }, []);

  /* ==========================================
     UPDATE COUNTRY NAVIGATION ARROWS
  ========================================== */

  const updateCountryScrollButtons = useCallback(() => {
    const element = countryListRef.current;

    if (!element) return;

    const maxScroll = element.scrollWidth - element.clientWidth;

    setCanScrollCountriesLeft(element.scrollLeft > 3);
    setCanScrollCountriesRight(
      maxScroll > 3 && element.scrollLeft < maxScroll - 3
    );
  }, []);

  /* ==========================================
     COUNTRY LIST NAVIGATION
  ========================================== */

  const handleCountryScroll = (direction: "left" | "right") => {
    const element = countryListRef.current;

    if (!element) return;

    const firstCountry = element.querySelector(
      `.${styles.countryButton}`
    );

    const countryWidth =
      firstCountry?.getBoundingClientRect().width ?? 80;

    const listStyles = window.getComputedStyle(element);
    const gap = parseFloat(listStyles.columnGap) || 28;
    const amount = (countryWidth + gap) * 3;

    element.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  /* ==========================================
     OBSERVE COUNTRY LIST SIZE
  ========================================== */

  useEffect(() => {
    const element = countryListRef.current;

    if (!element) return;

    const frame = requestAnimationFrame(updateCountryScrollButtons);
    const observer = new ResizeObserver(updateCountryScrollButtons);

    observer.observe(element);

    if (element.firstElementChild) {
      observer.observe(element.firstElementChild);
    }

    window.addEventListener("resize", updateCountryScrollButtons);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", updateCountryScrollButtons);
    };
  }, [countries, updateCountryScrollButtons]);

  /* ==========================================
     RESET CAROUSEL ON COUNTRY CHANGE
  ========================================== */

  useEffect(() => {
    const element = scrollRef.current;

    if (!element) return;

    element.scrollTo({
      left: 0,
      behavior: "instant",
    });

    const frame = requestAnimationFrame(() => {
      updateScrollButtons();
    });

    const observer = new ResizeObserver(() => {
      updateScrollButtons();
    });

    observer.observe(element);

    if (element.firstElementChild) {
      observer.observe(element.firstElementChild);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [
    activeCountry,
    filteredDestinations.length,
    updateScrollButtons,
  ]);

  /* ==========================================
     COUNTRY CHANGE
  ========================================== */

  const handleCountryChange = (countryId: string) => {
    if (activeCountry === countryId) return;

    setActiveCountry(countryId);

    // Save selected country
    localStorage.setItem(STORAGE_KEY, countryId);

    setCanScrollLeft(false);
    setCanScrollRight(false);

    onCountryChange?.(countryId);
  };

  /* ==========================================
     CAROUSEL NAVIGATION
  ========================================== */

  const handleScroll = (
    direction: "left" | "right"
  ) => {
    const element = scrollRef.current;

    if (!element) return;

    const firstCard = element.querySelector(
      `.${styles.destinationCard}`
    );

    const cardWidth =
      firstCard?.getBoundingClientRect().width ?? 300;

    const list = element.firstElementChild;

    const gap = list
      ? parseFloat(
        window.getComputedStyle(list).columnGap
      ) || 20
      : 20;

    const amount = (cardWidth + gap) * 2;

    element.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  /* ==========================================
     DESTINATION CLICK
  ========================================== */

  const handleDestinationClick = (
    destination: TravelDestination
  ) => {
    onDestinationClick?.(destination);
  };

  /* ==========================================
     EMPTY DATA
  ========================================== */

  if (!countries.length) return null;

  return (
    <section
      className={`${styles.travelWorld} ${className}`}
    >
      {/* =====================================
          HEADING
      ===================================== */}

      <div className={styles.container}>
        {/* HEADING WITH COUNTRY NAVIGATION BUTTONS */}
        <div className={styles.heading}>
          <h2 className={styles.title}>
            <span className={styles.highlight}>{title}</span>{" "}
            {highlightText}
          </h2>

          <div className={styles.countryArrows}>
            <button
              type="button"
              className={styles.countryArrow}
              onClick={() => handleCountryScroll("left")}
              aria-label="Previous countries"
              disabled={!canScrollCountriesLeft}
            >
              <ChevronLeft size={28} />
            </button>

            <button
              type="button"
              className={styles.countryArrow}
              onClick={() => handleCountryScroll("right")}
              aria-label="Next countries"
              disabled={!canScrollCountriesRight}
            >
              <ChevronRight size={28} />
            </button>
          </div>
        </div>

        {/* COUNTRY LIST */}
        <div className={styles.countryNavigation}>
          <div className={styles.countryNavigationInner}>
            <div
              ref={countryListRef}
              className={styles.countryList}
              role="tablist"
              aria-label="Select destination country"
              onScroll={updateCountryScrollButtons}
            >
              {countries.map((country) => {
                const isActive = activeCountry === country.id;

                return (
                  <button
                    key={country.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`
                ${styles.countryButton}
                ${isActive ? styles.active : ""}
              `}
                    onClick={() => handleCountryChange(country.id)}
                    aria-label={`Explore ${country.name}`}
                  >
                    <span className={styles.flagWrapper}>
                      <Image
                        src={country.image}
                        alt={`${country.name} flag`}
                        fill
                        sizes="64px"
                        className={styles.flagImage}
                      />
                    </span>

                    <span className={styles.countryName}>
                      {country.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================
          DESTINATION CAROUSEL
      ===================================== */}

      <div className={styles.carouselWrapper}>
        {filteredDestinations.length > 0 ? (
          <>
            {/* PREVIOUS BUTTON */}

            {canScrollLeft && (
              <button
                type="button"
                className={`
                  ${styles.carouselArrow}
                  ${styles.previous}
                `}
                onClick={() => handleScroll("left")}
                aria-label="Previous destinations"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            {/* CAROUSEL VIEWPORT */}

            <div
              ref={scrollRef}
              className={styles.carouselViewport}
              onScroll={updateScrollButtons}
              role="region"
              aria-label="Travel destinations"
              tabIndex={0}
            >
              <div className={styles.destinationList}>
                {filteredDestinations.map(
                  (destination, index) => (
                    <a
                      key={destination.id}
                      href={destination.href || "/"}
                      className={styles.destinationCard}
                      onClick={() =>
                        handleDestinationClick(destination)
                      }
                      aria-label={`Explore ${destination.name}`}
                    >
                      {/* DESTINATION IMAGE */}

                      <div className={styles.imageWrapper}>
                        <Image
                          src={destination.image}
                          alt={destination.name}
                          fill
                          priority={index < 3}
                          sizes="
                            (max-width: 480px) 76vw,
                            (max-width: 768px) 42vw,
                            (max-width: 1200px) 30vw,
                            338px
                          "
                          className={styles.destinationImage}
                        />
                      </div>

                      {/* IMAGE OVERLAY */}

                      <div className={styles.imageOverlay} />

                      {/* DESTINATION DETAILS */}

                      <div className={styles.destinationContent}>
                        <h3 className={styles.destinationName}>
                          {destination.name}
                        </h3>

                        {/* DESTINATION TAGS */}

                        {destination.tags &&
                          destination.tags.length > 0 && (
                            <div className={styles.destinationTags}>
                              {destination.tags.map(
                                (tag, tagIndex) => (
                                  <span
                                    key={`${destination.id}-${tagIndex}`}
                                    className={styles.tag}
                                  >
                                    {tag}
                                  </span>
                                )
                              )}
                            </div>
                          )}
                      </div>
                    </a>
                  )
                )}
              </div>
            </div>

            {/* NEXT BUTTON */}

            {canScrollRight && (
              <button
                type="button"
                className={`
                  ${styles.carouselArrow}
                  ${styles.next}
                `}
                onClick={() => handleScroll("right")}
                aria-label="Next destinations"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </>
        ) : (
          <div className={styles.emptyState}>
            No destinations available for this country.
          </div>
        )}
      </div>
    </section>
  );
};

export default TravelTheWorld;
