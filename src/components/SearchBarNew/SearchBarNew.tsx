"use client";

import React, { useEffect, useState } from "react";
import SearchBarAllOptions, { type SearchOption } from "./SearchBarAllOptions/SearchBarAllOptions";
import styles from "./SearchBarNew.module.scss";

const BANNER_IMAGES = [
  "/images/HomePage_Non-Logged-in-User.png",
  "/images/HomePage_Non-Logged-in-User2.png",
  "/images/HomePage_Non-Logged-in-User3.png",
  "/images/HomePage_Non-Logged-in-User4.png",
  "/images/HomePage_Non-Logged-in-User5.png",
  "/images/HomePage_Non-Logged-in-User6.png",
  "/images/HomePage_Non-Logged-in-User7.png",
  "/images/HomePage_Non-Logged-in-User8.png",
  "/images/HomePage_Non-Logged-in-User9.png",
];

export interface AirportContext {
  airportName?: string;
  airportAddress?: string;
  airportShortName?: string;
}

interface SearchBarNewProps {
  searchMode?: string;
  onSearch?: (
    option: string,
    values: unknown,
    airportContext: AirportContext,
  ) => void;
}

export interface AirportDetails {
  city: string;
  airportName: string;
  airportShortName: string;
  airportAddress: string;
}

/** Airport identity and postal address for airports offered by the Food dropdown. */
export const AIRPORT_DETAILS: Record<string, AirportDetails> = {
  Delhi: {
    city: "Delhi",
    airportName: "Indira Gandhi International Airport",
    airportShortName: "Delhi Airport",
    airportAddress: "Palam, New Delhi, Delhi 110037, India",
  },
  Bengaluru: {
    city: "Bengaluru",
    airportName: "Kempegowda International Airport",
    airportShortName: "Bengaluru Airport",
    airportAddress: "Devanahalli, Bengaluru, Karnataka 560300, India",
  },
  Chennai: {
    city: "Chennai",
    airportName: "Chennai International Airport",
    airportShortName: "Chennai Airport",
    airportAddress: "Meenambakkam, Chennai, Tamil Nadu 600027, India",
  },
  Pune: {
    city: "Pune",
    airportName: "Pune Airport",
    airportShortName: "Pune Airport",
    airportAddress: "Lohegaon, Pune, Maharashtra 411032, India",
  },
  Mumbai: {
    city: "Mumbai",
    airportName: "Chhatrapati Shivaji Maharaj International Airport",
    airportShortName: "Mumbai Airport",
    airportAddress: "Santacruz East, Mumbai, Maharashtra 400099, India",
  },
  Ahmedabad: {
    city: "Ahmedabad",
    airportName: "Sardar Vallabhbhai Patel International Airport",
    airportShortName: "Ahmedabad Airport",
    airportAddress: "Hansol, Ahmedabad, Gujarat 382475, India",
  },
  Guwahati: {
    city: "Guwahati",
    airportName: "Lokpriya Gopinath Bordoloi International Airport",
    airportShortName: "Guwahati Airport",
    airportAddress: "Borjhar, Guwahati, Assam 781015, India",
  },
  "Navi Mumbai": {
    city: "Navi Mumbai",
    airportName: "Navi Mumbai International Airport",
    airportShortName: "Navi Mumbai Airport",
    airportAddress: "Ulwe, Navi Mumbai, Maharashtra 410206, India",
  },
  Jaipur: {
    city: "Jaipur",
    airportName: "Jaipur International Airport",
    airportShortName: "Jaipur Airport",
    airportAddress: "Sanganer, Jaipur, Rajasthan, India",
  },
  Thiruvananthapuram: {
    city: "Thiruvananthapuram",
    airportName: "Thiruvananthapuram International Airport",
    airportShortName: "Thiruvananthapuram Airport",
    airportAddress: "Chacka, Thiruvananthapuram, Kerala 695008, India",
  },
  Mangaluru: {
    city: "Mangaluru",
    airportName: "Mangaluru International Airport",
    airportShortName: "Mangaluru Airport",
    airportAddress: "Kenjar, Bajpe, Mangaluru, Karnataka 574142, India",
  },
  Lucknow: {
    city: "Lucknow",
    airportName: "Chaudhary Charan Singh International Airport",
    airportShortName: "Lucknow Airport",
    airportAddress: "Amausi, Lucknow, Uttar Pradesh 226009, India",
  },
  Amritsar: {
    city: "Amritsar",
    airportName: "Sri Guru Ram Dass Jee International Airport",
    airportShortName: "Amritsar Airport",
    airportAddress: "Raja Sansi, Amritsar, Punjab 143101, India",
  },
  Hyderabad: {
    city: "Hyderabad",
    airportName: "Rajiv Gandhi International Airport",
    airportShortName: "Hyderabad Airport",
    airportAddress: "Shamshabad, Hyderabad, Telangana 501218, India",
  },
  Kochi: {
    city: "Kochi",
    airportName: "Cochin International Airport",
    airportShortName: "Kochi Airport",
    airportAddress: "Nedumbassery, Kochi, Kerala 683111, India",
  },
};

export const getAirportDetails = (
  value?: string | null,
): AirportDetails | undefined => {
  if (!value?.trim()) return undefined;

  const trimmedValue = value.trim();
  const normalized = trimmedValue.replace(/\s+Airport$/i, "").toLowerCase();

  return Object.values(AIRPORT_DETAILS).find(
    (airport) =>
      airport.city.toLowerCase() === normalized ||
      airport.airportShortName.toLowerCase() === trimmedValue.toLowerCase() ||
      airport.airportName.toLowerCase() === trimmedValue.toLowerCase(),
  );
};

const normalizeKey = (value: string) =>
  value.toLowerCase().replace(/[^a-z]/g, "");

const extractAirportContext = (values: unknown): AirportContext => {
  const result: AirportContext = {};
  const nameKeys = new Set([
    "airportname",
    "selectedairportname",
    "airportlabel",
    "selectedairport",
    "foodairport",
  ]);
  const shortNameKeys = new Set(["airportshortname", "shortairportname"]);
  const addressKeys = new Set([
    "airportaddress",
    "selectedairportaddress",
    "airportlocation",
  ]);

  const visit = (value: unknown, depth = 0) => {
    if (!value || typeof value !== "object" || depth > 4) return;

    if (Array.isArray(value)) {
      value.forEach((item) => visit(item, depth + 1));
      return;
    }

    Object.entries(value as Record<string, unknown>).forEach(([key, child]) => {
      const normalized = normalizeKey(key);

      if (typeof child === "string" && child.trim()) {
        if (!result.airportName && nameKeys.has(normalized)) {
          result.airportName = child.trim();
        }
        if (!result.airportShortName && shortNameKeys.has(normalized)) {
          result.airportShortName = child.trim();
        }
        if (!result.airportAddress && addressKeys.has(normalized)) {
          result.airportAddress = child.trim();
        }
      }

      if (child && typeof child === "object") visit(child, depth + 1);
    });
  };

  visit(values);

  const details = getAirportDetails(result.airportName);
  if (details) {
    result.airportName = details.airportName;
    result.airportShortName =
      result.airportShortName || details.airportShortName;
    result.airportAddress = result.airportAddress || details.airportAddress;
  } else if (
    result.airportName &&
    result.airportName.toLowerCase() !== "other"
  ) {
    if (!result.airportShortName) {
      result.airportShortName = /airport$/i.test(result.airportName)
        ? result.airportName
        : `${result.airportName} Airport`;
    }
    if (!result.airportAddress) {
      result.airportAddress = `${result.airportName}, India`;
    }
  }

  return result;
};

const SearchBarNew: React.FC<SearchBarNewProps> = ({ searchMode, onSearch }) => {
  const [activeBanner, setActiveBanner] = useState(0);
  const [isBannerPaused, setIsBannerPaused] = useState(false);

  useEffect(() => {
    if (isBannerPaused || BANNER_IMAGES.length < 2) return;

    const bannerTimer = window.setInterval(() => {
      setActiveBanner((current) => (current + 1) % BANNER_IMAGES.length);
    }, 3000);

    return () => window.clearInterval(bannerTimer);
  }, [isBannerPaused]);

  const defaultOption: SearchOption =
    // searchMode === "Food" ||
    // searchMode === "FoodBeverage" ||
    // searchMode === "Food & Beverage"
    //   ? "Food"
      searchMode === "Flights"
        ? "flight-booking"
        : searchMode === "Hotels"
          ? "hotels"
          // : searchMode === "DutyFree"
          //   ? "duty-free"
          //   : searchMode === "Pranaam"
          //     ? "pranaam"
              : "flight-status";

  return (
    <div
      className={styles.containerMultiple}
      onMouseEnter={() => setIsBannerPaused(true)}
      onMouseLeave={() => setIsBannerPaused(false)}
    >
      <div className={styles.bannerSlides} aria-hidden="true">
        {BANNER_IMAGES.map((image, index) => (
          <div
            key={image}
            className={`${styles.bannerSlide} ${
              index === activeBanner ? styles.bannerSlideActive : ""
            }`}
            style={{ backgroundImage: `url("${image}")` }}
          />
        ))}
        <div className={styles.bannerOverlay} />
      </div>

      <div className={styles.containerSearchBar}>
        <div
          className={styles.bannerDots}
          role="group"
          aria-label="Homepage banner slides"
        >
          {BANNER_IMAGES.map((image, index) => (
            <button
              key={image}
              type="button"
              className={`${styles.bannerDot} ${
                index === activeBanner ? styles.bannerDotActive : ""
              }`}
              aria-label={`Show banner ${index + 1}`}
              aria-pressed={index === activeBanner}
              onClick={() => setActiveBanner(index)}
            />
          ))}
        </div>

        <SearchBarAllOptions
          defaultOption={defaultOption}
          onSearch={(option, values) => {
            const airportContext = extractAirportContext(values);
            onSearch?.(option, values, airportContext);
            console.log("Selected service:", option);
            console.log("Search values:", values);
          }}
        />
      </div>
    </div>
  );
};

export default SearchBarNew;
