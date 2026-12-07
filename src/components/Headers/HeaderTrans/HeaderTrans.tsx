"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";
import styles from "./HeaderTrans.module.scss";
import { hotelsList } from "@/app/data";
import { HotelInterface } from "@/interfaces";

interface City {
  cityId: string;
  name: string;
}

const HeaderTrans: React.FC = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [currentHotels, setCurrentHotels] = useState<HotelInterface[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);

  const cityList: Record<string, City> = {
    agra: { cityId: "1", name: "Agra" },
    bareliy: { cityId: "2", name: "Bareliy" },
    chemark: { cityId: "3", name: "Chennai" },
    hyderabad: { cityId: "4", name: "Hyderabad" },
    mumbai: { cityId: "5", name: "Mumbai" },
    bangalore: { cityId: "6", name: "Bangalore" },
    delhi: { cityId: "7", name: "Delhi" },
    gurgaon: { cityId: "8", name: "Gurgaon" },
    goa: { cityId: "9", name: "Goa" },
    kolkata: { cityId: "10", name: "Kolkata" },
    noida: { cityId: "11", name: "Noida" },
    pune: { cityId: "12", name: "Pune" },
    ghaziabad: { cityId: "13", name: "Ghaziabad" },
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openCityDropdown = (cityId: string) => {
    const foundCity = hotelsList.find((city) => city.cityId === cityId);
    if (!foundCity) return;
    setCurrentHotels(foundCity.hotels);
    setActiveDropdown(cityId);
  };

  const toggleDropdown = (cityId: string) => {
    const foundCity = hotelsList.find((city) => city.cityId === cityId);
    if (!foundCity) return;
    setCurrentHotels(foundCity.hotels);
    setActiveDropdown((previous) => previous === cityId ? null : cityId);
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
            {Object.entries(cityList).map(([key, city]) => (
              <li key={key} className={styles.cityItem}>
                <div
                  className={styles.cityWrapper}
                  onMouseEnter={() => openCityDropdown(city.cityId)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href="/hotelBooking"
                    className={styles.cityLink}
                    aria-expanded={activeDropdown === city.cityId}
                    onClick={(event) => {
                      if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
                        event.preventDefault();
                        toggleDropdown(city.cityId);
                      }
                    }}
                  >
                    {city.name}
                    <FaChevronDown className={styles.chevron} />
                  </Link>

                  {activeDropdown === city.cityId && (
                    <div className={styles.popupCity}>
                      <h3 className={styles.headingCity}>Popular Cities</h3>
                      {currentHotels.slice(0, 10).map((hotel, index) => (
                        <Link
                          key={`${hotel.name}-${index}`}
                          href="/hotelBooking"
                          className={styles.localityItemCity}
                          onClick={() => setActiveDropdown(null)}
                        >
                          {hotel.name}
                        </Link>
                      ))}
                      <div className={styles.allBangaloreCity}>
                        <Link
                          href="/hotelBooking"
                          className={styles.allLinkCity}
                          onClick={() => setActiveDropdown(null)}
                        >
                          All of {city.name}
                          <FaChevronRight className={styles.chevronRight} />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </li>
            ))}
            <li className={styles.cityItem}>
              <Link href="/allCityList" className={styles.cityLink}>
                All Cities
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </header>
  );
};

export default HeaderTrans;
