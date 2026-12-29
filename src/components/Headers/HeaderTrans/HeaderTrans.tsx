
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";
import styles from "./HeaderTrans.module.scss";

interface Country {
  countryId: string;
  name: string;
  states: string[];
}

const countriesList: Country[] = [
  {
    countryId: "1",
    name: "India",
    states: [
      "Uttar Pradesh",
      "Maharashtra",
      "Rajasthan",
      "Goa",
      "Kerala",
      "Himachal Pradesh",
      "Uttarakhand",
      "Gujarat",
      "Karnataka",
      "Tamil Nadu",
      "Delhi",
      "West Bengal",
    ],
  },
  {
    countryId: "2",
    name: "United States",
    states: [
      "California",
      "Florida",
      "New York",
      "Texas",
      "Nevada",
      "Hawaii",
      "Colorado",
      "Arizona",
      "Illinois",
      "Washington",
    ],
  },
  // {
  //   countryId: "3",
  //   name: "UK",
  //   states: [
  //     "England",
  //     "Scotland",
  //     "Wales",
  //     "Northern Ireland",
  //   ],
  // },
  {
    countryId: "4",
    name: "UAE",
    states: [
      "Dubai",
      "Abu Dhabi",
      "Sharjah",
      "Ajman",
      "Fujairah",
      "Ras Al Khaimah",
      "Umm Al Quwain",
    ],
  },
  {
    countryId: "5",
    name: "Australia",
    states: [
      "New South Wales",
      "Victoria",
      "Queensland",
      "Western Australia",
      "South Australia",
      "Tasmania",
      "Northern Territory",
      "Australian Capital Territory",
    ],
  },
  {
    countryId: "6",
    name: "Canada",
    states: [
      "Ontario",
      "British Columbia",
      "Quebec",
      "Alberta",
      "Manitoba",
      "Nova Scotia",
      "Saskatchewan",
      "New Brunswick",
      "Newfoundland and Labrador",
      "Prince Edward Island",
    ],
  },
  {
    countryId: "7",
    name: "Saudi Arabia",
    states: [
      "Riyadh",
      "Makkah",
      "Madinah",
      "Eastern Province",
      "Asir",
      "Tabuk",
      "Jazan",
      "Hail",
      "Al Qassim",
      "Najran",
    ],
  },
  {
    countryId: "8",
    name: "Thailand",
    states: [
      "Bangkok",
      "Phuket",
      "Krabi",
      "Chiang Mai",
      "Pattaya",
      "Surat Thani",
      "Chon Buri",
      "Phang Nga",
      "Ayutthaya",
      "Chiang Rai",
    ],
  },
  {
    countryId: "9",
    name: "Indonesia",
    states: [
      "Bali",
      "Jakarta",
      "West Java",
      "Central Java",
      "East Java",
      "Yogyakarta",
      "North Sumatra",
      "South Sulawesi",
      "West Nusa Tenggara",
      "East Nusa Tenggara",
    ],
  },
  {
    countryId: "10",
    name: "Singapore",
    states: [
      "Central Region",
      "East Region",
      "North Region",
      "North-East Region",
      "West Region",
    ],
  },
  {
    countryId: "11",
    name: "Malaysia",
    states: [
      "Selangor",
      "Kuala Lumpur",
      "Penang",
      "Johor",
      "Sabah",
      "Sarawak",
      "Perak",
      "Malacca",
      "Pahang",
      "Kedah",
    ],
  },
  {
    countryId: "12",
    name: "France",
    states: [
      "Île-de-France",
      "Provence-Alpes-Côte d'Azur",
      "Normandy",
      "Brittany",
      "Occitanie",
      "Nouvelle-Aquitaine",
      "Grand Est",
      "Auvergne-Rhône-Alpes",
      "Hauts-de-France",
      "Pays de la Loire",
    ],
  },
  {
    countryId: "13",
    name: "Germany",
    states: [
      "Bavaria",
      "Berlin",
      "Hamburg",
      "Hesse",
      "Saxony",
      "Brandenburg",
      "Baden-Württemberg",
      "North Rhine-Westphalia",
      "Lower Saxony",
      "Rhineland-Palatinate",
    ],
  },
];

const HeaderTrans: React.FC = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [currentStates, setCurrentStates] = useState<string[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const openCountryDropdown = (countryId: string) => {
    const foundCountry = countriesList.find(
      (country) => country.countryId === countryId
    );

    if (!foundCountry) return;

    setCurrentStates(foundCountry.states);
    setActiveDropdown(countryId);
  };

  const toggleDropdown = (countryId: string) => {
    const foundCountry = countriesList.find(
      (country) => country.countryId === countryId
    );

    if (!foundCountry) return;

    setCurrentStates(foundCountry.states);

    setActiveDropdown((previous) =>
      previous === countryId ? null : countryId
    );
  };

  return (
    <header
      className={`${styles.headerTrans} ${
        isScrolled ? styles.hidden : styles.visible
      }`}
    >
      <section className={styles.find}>
        <div className={styles.container}>
          <ul>
            {countriesList.map((country) => (
              <li
                key={country.countryId}
                className={styles.cityItem}
              >
                <div
                  className={styles.cityWrapper}
                  onMouseEnter={() =>
                    openCountryDropdown(country.countryId)
                  }
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href="/hotelBooking"
                    className={styles.cityLink}
                    aria-expanded={
                      activeDropdown === country.countryId
                    }
                    onClick={(event) => {
                      if (
                        typeof window !== "undefined" &&
                        window.matchMedia("(hover: none)").matches
                      ) {
                        event.preventDefault();
                        toggleDropdown(country.countryId);
                      }
                    }}
                  >
                    {country.name}
                    <FaChevronDown className={styles.chevron} />
                  </Link>

                  {activeDropdown === country.countryId && (
                    <div className={styles.popupCity}>
                      <h3 className={styles.headingCity}>
                        Popular States
                      </h3>

                      {currentStates.slice(0, 10).map((state, index) => (
                        <Link
                          key={`${state}-${index}`}
                          href="/hotelBooking"
                          className={styles.localityItemCity}
                          onClick={() => setActiveDropdown(null)}
                        >
                          {state}
                        </Link>
                      ))}

                      <div className={styles.allBangaloreCity}>
                        <Link
                          href="/hotelBooking"
                          className={styles.allLinkCity}
                          onClick={() => setActiveDropdown(null)}
                        >
                          All of {country.name}
                          <FaChevronRight
                            className={styles.chevronRight}
                          />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </li>
            ))}

            <li className={styles.cityItem}>
              <Link
                href="/allCityList"
                className={styles.cityLink}
              >
                All Countries
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </header>
  );
};

export default HeaderTrans;
