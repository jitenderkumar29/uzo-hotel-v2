
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import styles from "./HeaderTopTrans.module.scss";

import logoImage from "@/assets/icons/logo.png";
import headerTop1 from "@/assets/images/headerTop1.jpg";
import headerTop2 from "@/assets/images/headerTop2.jpg";

import {
  faBus,
  faCalendar,
  faCreditCard,
  faFilm,
  faHotel,
  faPassport,
  faPlaneDeparture,
  faShip,
  faTasks,
  faTaxi,
  faTimes,
  faTrain,
  faUmbrellaBeach,
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import LanguageSelector from "../../LanguageSelector/LanguageSelector";

const HeaderTopTrans = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const [showBooking, setShowBooking] = useState(false);
  const [showLogInDropDown, setShowLogInDropDown] = useState(false);
  const [showUserDropDown, setShowUserDropDown] = useState(false);
  const [showLanguage, setShowLanguage] = useState(false);

  const [username, setUsername] = useState("");

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Get logged-in username
  useEffect(() => {
    const savedUsername = localStorage.getItem("username");

    if (savedUsername) {
      setUsername(savedUsername);
    }
  }, []);

  // Header scroll effect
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

  // Booking dropdown hover handlers
  const handleBookingMouseEnter = () => {
    setShowBooking(true);
  };

  const handleBookingMouseLeave = () => {
    setShowBooking(false);
  };

  return (
    <div
      className={`${styles.headerWrapper} ${isScrolled ? styles.scrolled : styles.transparent
        }`}
    >
      <div className={styles.headerContainer}>
        <header className={styles.header}>
          {/* Logo */}
          <Link
            href="/"
            className={styles.logo}
            onClick={closeMobileMenu}
          >
            <Image
              src={logoImage}
              alt="Logo"
              className={styles.logoImage}
              priority
            />
          </Link>

          {/* Mobile Menu Toggle */}
          <div
            className={`${styles.menuToggle} ${isMobileMenuOpen ? styles.open : ""
              }`}
            onClick={() =>
              setIsMobileMenuOpen(!isMobileMenuOpen)
            }
            aria-label="Toggle menu"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }
            }}
          >
            <span />
            <span />
            <span />
          </div>

          {/* Desktop Navigation */}
          <nav className={styles.nav}>
            <ul className={styles.navLinks}>
              {/* BOOK NAVIGATION */}
              <li
                className={styles.bookNavItem}
                onMouseEnter={handleBookingMouseEnter}
                onMouseLeave={handleBookingMouseLeave}
              >
                {/* Click navigates to Book page */}
                <Link
                  href="/book"
                  onClick={() => {
                    setShowBooking(false);
                    closeMobileMenu();
                  }}
                  aria-haspopup="true"
                  aria-expanded={showBooking}
                >
                  Book
                </Link>

                {/* Hover dropdown */}
                {/* {showBooking && (
                  <div
                    className={styles.bookingDropdown}
                    onMouseEnter={handleBookingMouseEnter}
                    onMouseLeave={handleBookingMouseLeave}
                  >
                    <div className={styles.containerBooklist}>
                      <aside className={styles.sidebarBooklist}>
                        <div className={styles.sideBarHeading}>
                          <h3 className={styles.heading}>
                            Book
                          </h3>

                          <button
                            type="button"
                            className={styles.closeModal}
                            onClick={() => setShowBooking(false)}
                            aria-label="Close booking menu"
                          >
                            <FontAwesomeIcon icon={faTimes} />
                          </button>
                        </div>

                        <div className={styles.navListParent}>
                          <ul className={styles.navListBooklist}>
                            <li>
                              <FontAwesomeIcon icon={faPlaneDeparture} />
                              <Link href="/book?searchMode=Flights">
                                Flights
                              </Link>
                            </li>

                            <li>
                              <FontAwesomeIcon icon={faHotel} />
                              <Link href="/book?searchMode=Hotels">
                                Hotels
                              </Link>
                            </li>

                            <li>
                              <FontAwesomeIcon icon={faBus} />
                              <Link href="/book?searchMode=Bus">
                                Bus
                              </Link>
                            </li>

                            <li>
                              <FontAwesomeIcon icon={faTrain} />
                              <Link href="/book?searchMode=Trains">
                                Trains
                              </Link>
                            </li>

                            <li>
                              <FontAwesomeIcon icon={faUmbrellaBeach} />
                              <Link href="/book?searchMode=Holidays">
                                Holidays
                              </Link>
                            </li>

                            <li>
                              <FontAwesomeIcon icon={faTaxi} />
                              <Link href="/book?searchMode=Cabs">
                                Cabs
                              </Link>
                            </li>
                          </ul>

                          <ul className={styles.navListBooklist}>
                            <li>
                              <FontAwesomeIcon icon={faTasks} />
                              <Link href="/book?searchMode=Activities">
                                Activities
                              </Link>
                            </li>

                            <li>
                              <FontAwesomeIcon icon={faCalendar} />
                              <Link href="/book?searchMode=Events">
                                Events
                              </Link>
                            </li>

                            <li>
                              <FontAwesomeIcon icon={faShip} />
                              <Link href="/book?searchMode=Events">
                                Cruise
                              </Link>
                            </li>

                            <li>
                              <FontAwesomeIcon icon={faFilm} />
                              <Link href="/book?searchMode=Events">
                                Movies
                              </Link>
                            </li>

                            <li>
                              <FontAwesomeIcon icon={faCreditCard} />
                              <Link href="/book?searchMode=Events">
                                Visa
                              </Link>
                            </li>

                            <li>
                              <FontAwesomeIcon icon={faPassport} />
                              <Link href="/book?searchMode=Events">
                                Insurance
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </aside>

                      <main className={styles.offersBooklist}>
                        <div className={styles.offerCardBooklist}>
                          <Image
                            src={headerTop1}
                            alt="Summer sale"
                            fill
                            style={{ objectFit: "contain" }}
                          />

                          <div className={styles.offerTextBooklist}>
                            <p>
                              Book domestic flights with fares starting
                              price at ₹1,499
                            </p>
                          </div>
                        </div>

                        <div className={styles.offerCardBooklist}>
                          <Image
                            src={headerTop2}
                            alt="Summer hotel offer"
                            fill
                            style={{ objectFit: "contain" }}
                          />

                          <div className={styles.offerTextBooklist}>
                            <p>
                              Book your stay on uzohotels.com and get
                              up to 25%* off.
                            </p>
                          </div>
                        </div>
                      </main>
                    </div>
                  </div>
                )} */}
              </li>

              <li>
                <Link
                  href="/becomeAMember"
                  onClick={closeMobileMenu}
                >
                  Become a Member
                </Link>
              </li>

              <li>
                <Link
                  href="/corporateMember"
                  onClick={closeMobileMenu}
                >
                  Corporate Member
                </Link>
              </li>

              <li>
                <Link href="/offersUzo" onClick={closeMobileMenu}>
                  Offers
                </Link>
              </li>

              <li>
                <Link href="/uzoCards" onClick={closeMobileMenu}>
                  UZO Cards
                </Link>
              </li>
              <li>
                <Link
                  href="/aboutUzoHotels"
                  onClick={closeMobileMenu}
                >
                  Company
                </Link>
              </li>

              <li>
                <Link
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowLanguage((prev) => !prev);
                  }}
                  className={styles.languageButton}
                >
                  Language
                </Link>
              </li>
            </ul>

            {/* Language Dropdown */}
            {showLanguage && (
              <div
                className={styles.loginDropDown}
                onMouseEnter={() => setShowLanguage(true)}
                onMouseLeave={() => setShowLanguage(false)}
              >
                <LanguageSelector />
              </div>
            )}

            {/* Login / User */}
            {username ? (
              <button
                type="button"
                className={`${styles.loginBtn} ${styles.userButton}`}
                onMouseEnter={() => setShowUserDropDown(true)}
                onMouseLeave={() => setShowUserDropDown(false)}
              >
                Welcome, {username}!
              </button>
            ) : (
              <button
                type="button"
                className={styles.loginBtn}
                onMouseEnter={() => setShowLogInDropDown(true)}
                onMouseLeave={() => setShowLogInDropDown(false)}
              >
                Log In
              </button>
            )}

            {/* User Profile Dropdown */}
            {showUserDropDown && (
              <div
                className={styles.loginDropDown}
                onMouseEnter={() => setShowUserDropDown(true)}
                onMouseLeave={() => setShowUserDropDown(false)}
              >
                <UserProfileDropDown />
              </div>
            )}

            {/* Login Dropdown */}
            {showLogInDropDown && (
              <div
                className={styles.loginDropDown}
                onMouseEnter={() => setShowLogInDropDown(true)}
                onMouseLeave={() => setShowLogInDropDown(false)}
              >
                <LogInSignUp />
              </div>
            )}
          </nav>
        </header>

        {/* Mobile Menu */}
        <div
          className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.active : ""
            }`}
        >
          <div className={styles.mobileMenuHeader}>
            <Link
              href="/"
              className={styles.logo}
              onClick={closeMobileMenu}
            >
              <Image
                src={logoImage}
                alt="Logo"
                className={styles.logoImage}
              />
            </Link>

            <button
              type="button"
              className={styles.closeBtn}
              onClick={closeMobileMenu}
              aria-label="Close menu"
            >
              &times;
            </button>
          </div>

          <nav>
            <ul className={styles.mobileNavLinks}>
              <li>
                <Link href="/book" onClick={closeMobileMenu}>
                  Book
                </Link>
              </li>

              <li>
                <Link
                  href="/becomeAMember"
                  onClick={closeMobileMenu}
                >
                  Become a Member
                </Link>
              </li>

              <li>
                <Link
                  href="/corporateMember"
                  onClick={closeMobileMenu}
                >
                  Corporate Member
                </Link>
              </li>

              <li>
                <Link href="/offersUzo" onClick={closeMobileMenu}>
                  Offers
                </Link>
              </li>

              <li>
                <Link href="/UzoCards" onClick={closeMobileMenu}>
                  UZO Cards
                </Link>
              </li>

              <li>
                <Link href="/" onClick={closeMobileMenu}>
                  English
                </Link>
              </li>
            </ul>
          </nav>

          <button type="button" className={styles.mobileLoginBtn}>
            Log In/SignUp
          </button>
        </div>

        {/* Mobile Overlay */}
        <div
          className={`${styles.overlay} ${isMobileMenuOpen ? styles.active : ""
            }`}
          onClick={closeMobileMenu}
        />
      </div>
    </div>
  );
};

// Login Dropdown Component
const LogInSignUp = () => {
  return (
    <div className={styles.sideMenuDropdown}>
      <div className={styles.sideMenuDropdown__linksListWrapper}>
        <div className={styles.sideMenuDropdown__linkItem}>
          <Link href="/login">
            <Image
              src="/icons/loginLogo.png"
              alt="User Login"
              width={1024}
              height={1024}
              className={styles.sideMenuDropdownImg}
            />
            UZO Login
          </Link>
        </div>

        <div className={styles.sideMenuDropdown__linkItem}>
          <Link href="/loginOne">
            <Image
              src="/icons/loginOneLogo.png"
              alt="UZO One Login"
              width={180}
              height={171}
              className={styles.sideMenuDropdownImg}
            />
            UZO ONE Login
          </Link>
        </div>

        <div className={styles.sideMenuDropdown__linkItem}>
          <Link href="/loginPass">
            <Image
              src="/icons/loginPassLogo.png"
              alt="UZO Pass Login"
              width={120}
              height={157}
              className={styles.sideMenuDropdownImg}
            />
            UZO PASS Login
          </Link>
        </div>
      </div>
    </div>
  );
};

// User Profile Dropdown Component
const UserProfileDropDown = () => {
  const router = useRouter();

  const logOut = () => {
    localStorage.removeItem("username");
    localStorage.removeItem("authToken");

    router.push("/login");
  };

  return (
    <div className={styles.sideMenuDropdown}>
      <div className={styles.sideMenuDropdown__linksListWrapper}>
        <div className={styles.sideMenuDropdown__linkItem}>
          <Link href="/userProfile">
            <Image
              src="/icons/userProfile.png"
              alt="User Profile"
              width={24}
              height={24}
              className={styles.sideMenuDropdownImg}
            />
            My Profile
          </Link>
        </div>

        <div className={styles.sideMenuDropdown__linkItem}>
          <Link href="/userProfile?userMode=bookings">
            <Image
              src="/icons/bookingLogo.png"
              alt="My Booking"
              width={24}
              height={24}
              className={styles.sideMenuDropdownImg}
            />
            My Booking
          </Link>
        </div>

        <div className={styles.sideMenuDropdown__linkItem}>
          <Link href="/userProfile?userMode=wallet">
            <Image
              src="/icons/walletLogo.png"
              alt="My Wallet"
              width={24}
              height={24}
              className={styles.sideMenuDropdownImg}
            />
            My Wallet
          </Link>
        </div>

        <div className={styles.sideMenuDropdown__linkItem}>
          <Link href="/userProfile?userMode=reward">
            <Image
              src="/icons/rewardsLogo.png"
              alt="Rewards Balance"
              width={24}
              height={24}
              className={styles.sideMenuDropdownImg}
            />
            Rewards Balance
          </Link>
        </div>

        <div className={styles.sideMenuDropdown__linkItem}>
          <Link href="/userProfile?userMode=settings">
            <Image
              src="/icons/settings.png"
              alt="Settings"
              width={24}
              height={24}
              className={styles.sideMenuDropdownImg}
            />
            Settings
          </Link>
        </div>

        <div
          className={styles.sideMenuDropdown__linkItem}
          onClick={logOut}
        >
          <Link href="/">
            <Image
              src="/icons/logoutLogo.png"
              alt="Logout"
              width={24}
              height={24}
              className={styles.sideMenuDropdownImg}
            />
            LogOut
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeaderTopTrans;
