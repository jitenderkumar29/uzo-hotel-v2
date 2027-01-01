"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plane,
  Clock3,
  Hotel,
  ChevronDown,
  CalendarDays,
  MapPin,
  Check,
  Search,
  Minus,
  Plus,
  ArrowLeftRight,
  Bus,
  Train,
  Car,
  Palmtree,
  Compass,
  ShieldCheck,
  WalletCards,
  Umbrella,
} from "lucide-react";
import styles from "./SearchBarAllOptions.module.scss";

export type SearchOption =
  | "flight-status"
  | "flight-booking"
  // | "duty-free"
  // | "pranaam"
  | "hotels"
  | "bus"
  | "holidays"
  | "train"
  | "cabs"
  | "tours-attractions"
  | "visa"
  | "forex"
  | "travel-insurance"
  // | "Food"
// | "Services";

export type SearchValues = Record<string, string | number | boolean>;

export interface SearchBarAllOptionsProps {
  /** Accepts URL searchMode values such as Flights, Hotels, DutyFree or Swagatam (legacy Pranaam is also supported). */
  searchMode?: string;
  /** Can also be set directly to one of the internal tab keys. */
  defaultOption?: SearchOption;
  onSearch?: (option: SearchOption, values: SearchValues) => void;
  className?: string;
  /** Hide tabs when the component is used as a single-service search. */
  hideTabs?: boolean;
  /** Override the visible service tabs. */
  options?: SearchOption[];
  /** Optional airport/city suggestions. */
  locations?: string[];
}

const TAB_CONFIG: Record<
  SearchOption,
  { label: string; icon: React.ReactNode }
> = {
  "flight-status": { label: "Flight Status", icon: <Clock3 size={22} /> },
  "flight-booking": { label: "Book Flight", icon: <Plane size={22} /> },
  // "duty-free": { label: "Duty Free", icon: <ShoppingBag size={22} /> },
  // pranaam: { label: "Swagatam", icon: <Handshake size={22} /> },
  hotels: { label: "Hotels", icon: <Hotel size={22} /> },
  bus: { label: "Bus", icon: <Bus size={22} /> },
  holidays: { label: "Holidays", icon: <Palmtree size={22} /> },
  train: { label: "Train", icon: <Train size={22} /> },
  cabs: { label: "Cabs", icon: <Car size={22} /> },
  "tours-attractions": { label: "Attractions", icon: <Compass size={22} /> },
  visa: { label: "Visa", icon: <ShieldCheck size={22} /> },
  forex: { label: "Currency", icon: <WalletCards size={22} /> },
  "travel-insurance": { label: "Insurance", icon: <Umbrella size={22} /> },
  // Food: { label: "Food & Beverage", icon: <Utensils size={22} /> },
  // Services: { label: "Services", icon: <Wrench size={22} /> },
};

const ALL_OPTIONS: SearchOption[] = [
  "flight-status",
  "flight-booking",
  // "duty-free",
  // "pranaam",
  "hotels",
  "bus",
  "holidays",
  "train",
  "cabs",
  "tours-attractions",
  "visa",
  "forex",
  "travel-insurance",
  // "Food",
  // "Services"
];

function normalizeSearchMode(mode?: string): SearchOption | undefined {
  if (!mode) return undefined;
  const value = mode.toLowerCase().replace(/[\s_-]/g, "");
  if (value.includes("flightstatus") || value === "status") return "flight-status";
  if (value.includes("flight") || value === "air") return "flight-booking";
  // if (value.includes("dutyfree")) return "duty-free";
  // if (value.includes("swagatam") || value.includes("pranaam")) return "pranaam";
  if (value.includes("hotel")) return "hotels";
  if (value.includes("bus")) return "bus";
  if (value.includes("holiday") || value.includes("package")) return "holidays";
  if (value.includes("train")) return "train";
  if (value.includes("cab") || value.includes("taxi")) return "cabs";
  if (value.includes("tour") || value.includes("attraction")) return "tours-attractions";
  if (value.includes("visa")) return "visa";
  if (value.includes("forex") || value.includes("currency")) return "forex";
  if (value.includes("insurance")) return "travel-insurance";
  // if (value.includes("food") || value.includes("beverage") || value.includes("restaurant")) return "Food";
  return undefined;
}

const todayISO = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
};

const tomorrowISO = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
};

const getDateISO = (offset: number): string => {
  const date = new Date();
  // Noon avoids date changes caused by daylight-saving or UTC conversion.
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offset);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatDate = (dateString: string): string => {
  const date = new Date(`${dateString}T12:00:00`);

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatRouteStatusDate = (dateString: string): string => {
  const date = new Date(`${dateString}T12:00:00`);
  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "2-digit",
  });
};

const getAirportCity = (value: string): string =>
  value.replace(/\s*\([A-Z]{3}\)\s*$/, "").trim();

const getAirportCode = (value: string): string => {
  const match = value.match(/\(([A-Z]{3})\)/);
  return match?.[1] ?? "";
};

const FOOD_AIRPORTS = [
  {
    name: "Delhi",
    city: "Delhi",
    airportName: "Indira Gandhi International Airport",
    airportShortName: "Delhi Airport",
    airportAddress: "Palam, New Delhi, Delhi 110037, India",
    image: "/images/delhi.webp",
    background: "linear-gradient(145deg, #f4b5a8 0%, #f8e2bd 48%, #d58b78 100%)",
    accent: "#6c9b79",
  },
  {
    name: "Bengaluru",
    city: "Bengaluru",
    airportName: "Kempegowda International Airport",
    airportShortName: "Bengaluru Airport",
    airportAddress: "Devanahalli, Bengaluru, Karnataka 560300, India",
    image: "/images/bengaluru.webp",
    background: "linear-gradient(145deg, #a7c8ed 0%, #f4c6a0 55%, #bd7968 100%)",
    accent: "#a96f5d",
  },
  {
    name: "Chennai",
    city: "Chennai",
    airportName: "Chennai International Airport",
    airportShortName: "Chennai Airport",
    airportAddress: "Meenambakkam, Chennai, Tamil Nadu 600027, India",
    image: "/images/chennai.webp",
    background: "linear-gradient(145deg, #a9c5e7 0%, #f5dfbd 55%, #dca28b 100%)",
    accent: "#b17b61",
  },
  {
    name: "Pune",
    city: "Pune",
    airportName: "Pune Airport",
    airportShortName: "Pune Airport",
    airportAddress: "Lohegaon, Pune, Maharashtra 411032, India",
    image: "/images/pune.webp",
    background: "linear-gradient(145deg, #c7b4e8 0%, #f5c4c0 55%, #65a78b 100%)",
    accent: "#3e9a75",
  },
  {
    name: "Hyderabad",
    city: "Hyderabad",
    airportName: "Rajiv Gandhi International Airport",
    airportShortName: "Hyderabad Airport",
    airportAddress: "Shamshabad, Hyderabad, Telangana 500108, India",
    image: "/images/hyderabad.webp",
    background: "linear-gradient(145deg, #a7c8ed 0%, #f4c6a0 55%, #bd7968 100%)",
    accent: "#a96f5d",
  },
  {
    name: "Kochi",
    city: "Kochi",
    airportName: "Cochin International Airport",
    airportShortName: "Kochi Airport",
    airportAddress: "Nedumbassery, Kochi, Kerala 683111, India",
    image: "/images/kochi.webp",
    background: "linear-gradient(145deg, #a9c5e7 0%, #f5dfbd 55%, #dca28b 100%)",
    accent: "#b17b61",
  },
  { name: "Mumbai", image: "/images/mumbai.webp", background: "linear-gradient(145deg, #f4b5a8 0%, #f8e2bd 48%, #d58b78 100%)", accent: "#6c9b79" },
  { name: "Ahmedabad", image: "/images/ahmedabad.webp", background: "linear-gradient(145deg, #a7c8ed 0%, #f4c6a0 55%, #bd7968 100%)", accent: "#a96f5d" },
  { name: "Guwahati", image: "/images/guwahati.webp", background: "linear-gradient(145deg, #a9c5e7 0%, #f5dfbd 55%, #dca28b 100%)", accent: "#b17b61" },
  { name: "Navi Mumbai", image: "/images/navi-mumbai.webp", background: "linear-gradient(145deg, #c7b4e8 0%, #f5c4c0 55%, #65a78b 100%)", accent: "#3e9a75" },
  { name: "Jaipur", image: "/images/jaipur.webp", background: "linear-gradient(145deg, #a7c7e8 0%, #f4e1bd 55%, #b4c9a0 100%)", accent: "#719b68" },
  { name: "Thiruvananthapuram", image: "/images/thiruvananthapuram.webp", background: "linear-gradient(145deg, #a5c5ed 0%, #e7c7e4 55%, #80b57a 100%)", accent: "#4d956c" },
  { name: "Mangaluru", image: "/images/mangaluru.webp", background: "linear-gradient(145deg, #e7a8ca 0%, #f6d9af 55%, #a6bb9c 100%)", accent: "#7da477" },
  { name: "Lucknow", image: "/images/lucknow.webp", background: "linear-gradient(145deg, #a7c9eb 0%, #f3d5ad 55%, #d79b91 100%)", accent: "#a77a69" },
];

const OTHER_FOOD_CITIES = [
  { name: "Amritsar", image: "/images/amritsar.webp", background: "linear-gradient(145deg, #e5b3a0 0%, #f5d5a9 55%, #c98d79 100%)", accent: "#b77d62" },
  { name: "Other", image: "/images/other.webp", background: "linear-gradient(145deg, #a9c5e7 0%, #f3d7b9 55%, #d9a18d 100%)", accent: "#a77a69" },
];

const initialValues: SearchValues = {
  searchBy: "Airport",
  airline: "Air India",
  flightNumber: "AI",
  airport: "Mumbai (BOM)",
  routeFrom: "Mumbai (BOM)",
  routeTo: "",
  statusDirection: "Arrivals",
  statusDate: todayISO(),
  tripType: "Round Trip",
  from: "Delhi (DEL)",
  to: "Mumbai (BOM)",
  departureDate: todayISO(),
  returnDate: tomorrowISO(),
  passengers: 1,
  cabinClass: "Economy",
  fareType: "Regular",
  serviceType: "Departure",
  serviceAirport: "Delhi (DEL)",
  pranaamTravelSector: "Domestic",
  pranaamOrigin: "Delhi (DEL)",
  pranaamDestination: "Mumbai (BOM)",
  serviceDate: todayISO(),
  hotelDestination: "",
  checkIn: todayISO(),
  checkOut: tomorrowISO(),
  rooms: 1,
  adults: 2,
  children: 0,
  infants: 0,
  flightAdults: 1,
  flightChildren: 0,
  flightInfants: 0,
  busFrom: "Delhi",
  busTo: "Mumbai",
  busDate: todayISO(),
  holidayDepartureFrom: "Delhi",
  holidayGoingTo: "",
  holidayDepartureDate: getDateISO(7),
  holidayRooms: 1,
  holidayAdults: 2,
  holidayChildren: 0,
  holidayDurationMin: 2,
  holidayDurationMax: 9,
  holidayBudgetMin: 2000,
  holidayBudgetMax: 92000,
  holidayCategory: "5",
  trainFrom: "New Delhi",
  trainTo: "Mumbai Central",
  trainDate: todayISO(),
  trainClass: "All Class",
  cabFrom: "Delhi",
  cabTo: "Mumbai",
  cabPickupDate: todayISO(),
  cabPickupTime: "09:00",
  foodAirport: "Delhi",
  foodRestaurant: "",
  tourRegion: "International",
  tourDestination: "Dubai",
  activityDate: getDateISO(7),
  visaService: "On-Time Visa with Secure Processing",
  forexDeliverAt: "Home Delivery",
  forexCurrency: "USD",
  forexBuy: "Forex Card",
  forexAmount: "100",
  insuranceDestination: "United Arab Emirates",
  insuranceStartDate: getDateISO(7),
  insuranceEndDate: getDateISO(14),
  insuranceTravellers: "1 Traveller",
};

type DropdownName =
  | "searchBy"
  | "airline"
  | "statusDirection"
  | "statusDate"
  | "tripType"
  | "passengers"
  | "travellersClass"
  | "cabinClass"
  | "fareType"
  | "serviceType"
  | "hotelDestination"
  | "hotelGuests"
  | "airport"
  | "routeFrom"
  | "routeTo"
  | "serviceAirport"
  | "pranaamOrigin"
  | "pranaamTravelSector"
  | "pranaamDestination"
  | "pranaamFlights"
  | "pranaamGuests"
  | "busFrom"
  | "busTo"
  | "holidayDepartureFrom"
  | "holidayGoingTo"
  | "holidayGuests"
  | "holidayFilters"
  | "trainFrom"
  | "trainTo"
  | "trainClass"
  | "cabFrom"
  | "cabTo"
  | "foodAirport"
  | "tourRegion"
  | "tourDestination"
  | "forexDeliverAt"
  | "forexCurrency"
  | "forexBuy"
  | "insuranceDestination"
  | "insuranceTravellers"
  | null;

const AIRLINES = [
  { name: "Air India", code: "AI", color: "#c8102e" },
  { name: "Air India Express", code: "IX", color: "#e85b26" },
  { name: "Akasa Air", code: "QP", color: "#f07a22" },
  { name: "Emirates", code: "EK", color: "#c8102e" },
  { name: "IndiGo", code: "6E", color: "#082b83" },
  { name: "Qatar Airways", code: "QR", color: "#5c173d" },
  { name: "SpiceJet", code: "SG", color: "#c8102e" },
  { name: "Vistara", code: "UK", color: "#5b245f" },
  { name: "Singapore Airlines", code: "SQ", color: "#164b8e" },
  { name: "British Airways", code: "BA", color: "#172b5e" },
];

const TRAIN_STATIONS = [
  "New Delhi", "Old Delhi", "Hazrat Nizamuddin", "Anand Vihar Terminal",
  "Mumbai Central", "Chhatrapati Shivaji Maharaj Terminus", "Lokmanya Tilak Terminus",
  "Howrah Junction", "Sealdah", "Chennai Central", "Bengaluru City",
  "Secunderabad Junction", "Ahmedabad Junction", "Jaipur Junction",
  "Lucknow Charbagh", "Kanpur Central", "Agra Cantt", "Varanasi Junction",
  "Patna Junction", "Pune Junction", "Bhopal Junction", "Amritsar Junction",
];

const TRAIN_CLASSES = [
  "All Class", "Sleeper Class", "Third AC", "Second AC", "First AC",
  "Second Seating", "Vistadome AC", "AC Chair Car", "First Class", "Third AC Economy",
];




const TOUR_DESTINATIONS: Record<string, string[]> = {
  International: ["Dubai", "Singapore", "Bali", "Bangkok", "London", "Paris", "Maldives", "Switzerland", "Tokyo", "Istanbul"],
  India: ["Goa", "Jaipur", "Agra", "Manali", "Shimla", "Kerala", "Udaipur", "Rishikesh", "Varanasi", "Andaman"],
};

const FOREX_RATES_INR: Record<string, number> = {
  USD: 86, EUR: 94, GBP: 110, AED: 23.5, SGD: 64, CAD: 63, AUD: 56,
};

const INSURANCE_DESTINATIONS = [
  "United Arab Emirates", "United Kingdom", "United States", "Singapore",
  "Thailand", "France", "Switzerland", "Australia", "Canada", "Worldwide",
];

const SearchBarAllOptions: React.FC<SearchBarAllOptionsProps> = ({
  searchMode,
  defaultOption,
  onSearch,
  className,
  hideTabs = false,
  options = ALL_OPTIONS,
  locations = [
    "Delhi (DEL)",
    "Mumbai (BOM)",
    "Bengaluru (BLR)",
    "Hyderabad (HYD)",
    "Kochi (COK)",
    "Chennai (MAA)",
    "Kolkata (CCU)",
    "Goa (GOI)",
    "London (LHR)",
  ],
}) => {
  const router = useRouter();

  const requestedOption =
    defaultOption ?? normalizeSearchMode(searchMode) ?? "flight-status";

  const [activeTab, setActiveTab] = useState<SearchOption>(requestedOption);
  const [values, setValues] = useState<SearchValues>(initialValues);
  const [openDropdown, setOpenDropdown] = useState<DropdownName>(null);
  const [locationQuery, setLocationQuery] = useState("");
  useEffect(() => {
    setActiveTab(requestedOption);
    setOpenDropdown(null);
  }, [requestedOption]);

  // Position every dropdown type using the active trigger's live viewport space.
  // The active banner is raised as a whole so the menu can overlap the next page section.
  useEffect(() => {
    if (!openDropdown) return;

    let frame = 0;
    const rootSelector = `.${styles.containerMultiple}`;
    const menuSelector = [
      `.${styles.dropdownMenu}`,
      `.${styles.counterMenu}`,
      `.${styles.airlineDropdownMenu}`,
      `.${styles.travellersClassMenu}`,
      `.${styles.pranaamAirportMenu}`,
      `.${styles.pranaamFlightsMenu}`,
      `.${styles.pranaamGuestsMenu}`,
      `.${styles.holidayFiltersMenu}`,
      `.${styles.trainStationMenu}`,
      `.${styles.trainClassMenu}`,
      `.${styles.foodAirportDropdown}`,
      `.${styles.foodAddressDropdown}`,
      `.${styles.hotelDestinationDropdown}`,
    ].join(",");

    const positionOpenDropdown = () => {
      const root = document.querySelector<HTMLElement>(
        `${rootSelector}[data-dropdown-active="true"]`
      );
      if (!root) return;

      // Some custom selectors use an input (airport autocomplete) rather than a button.
      const expandedTrigger = root.querySelector<HTMLElement>(
        '[aria-expanded="true"]'
      );
      if (!expandedTrigger) return;

      const dropdownWrap =
        expandedTrigger.closest<HTMLElement>(`.${styles.dropdownWrap}`) ??
        expandedTrigger.parentElement;
      if (!dropdownWrap) return;

      // Prefer the menu inside the active wrapper; fallback to the closest visible
      // custom menu in the component for dropdowns with an extra wrapper element.
      let menu = dropdownWrap.querySelector<HTMLElement>(menuSelector);
      if (!menu) {
        const candidates = Array.from(root.querySelectorAll<HTMLElement>(menuSelector))
          .filter((candidate) => {
            const rect = candidate.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0;
          });
        menu = candidates[0] ?? null;
      }
      if (!menu) return;

      const triggerRect = expandedTrigger.getBoundingClientRect();
      const viewportHeight =
        document.documentElement.clientHeight || window.innerHeight;
      const gap = 8;
      const edgePadding = 12;
      const spaceAbove = Math.max(0, triggerRect.top - gap - edgePadding);
      const spaceBelow = Math.max(
        0,
        viewportHeight - triggerRect.bottom - gap - edgePadding
      );
      const desiredHeight = Math.min(Math.max(menu.scrollHeight, 120), 420);

      // Prefer below if it fits. Otherwise use above if it fits; when neither
      // side fits, use the side with more room and scroll within the menu.
      const placeAbove =
        spaceBelow < desiredHeight &&
        (spaceAbove >= desiredHeight || spaceAbove > spaceBelow);
      const availableSpace = placeAbove ? spaceAbove : spaceBelow;
      const maxHeight = Math.max(48, Math.min(desiredHeight, availableSpace));

      dropdownWrap.dataset.dropdownPlacement = placeAbove ? "top" : "bottom";
      dropdownWrap.style.setProperty("--dropdown-available-height", `${maxHeight}px`);
      menu.style.setProperty("max-height", `${maxHeight}px`, "important");
      menu.style.setProperty("overflow-y", "auto", "important");
      menu.style.setProperty("overscroll-behavior", "contain");
      menu.style.setProperty("top", placeAbove ? "auto" : `calc(100% + ${gap}px)`, "important");
      menu.style.setProperty("bottom", placeAbove ? `calc(100% + ${gap}px)` : "auto", "important");
    };

    const schedulePosition = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(positionOpenDropdown);
    };

    // Wait one frame so conditional custom menu markup has mounted and can be measured.
    schedulePosition();
    window.addEventListener("resize", schedulePosition);
    window.addEventListener("scroll", schedulePosition, true);

    const root = document.querySelector<HTMLElement>(
      `${rootSelector}[data-dropdown-active="true"]`
    );
    const resizeObserver =
      typeof ResizeObserver !== "undefined" && root
        ? new ResizeObserver(schedulePosition)
        : null;
    if (root && resizeObserver) resizeObserver.observe(root);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedulePosition);
      window.removeEventListener("scroll", schedulePosition, true);
      resizeObserver?.disconnect();

      document
        .querySelectorAll<HTMLElement>(
          `${rootSelector} .${styles.dropdownWrap}[data-dropdown-placement]`
        )
        .forEach((wrap) => {
          delete wrap.dataset.dropdownPlacement;
          wrap.style.removeProperty("--dropdown-available-height");
          const menu = wrap.querySelector<HTMLElement>(menuSelector);
          if (menu) {
            menu.style.removeProperty("max-height");
            menu.style.removeProperty("overflow-y");
            menu.style.removeProperty("overscroll-behavior");
            menu.style.removeProperty("top");
            menu.style.removeProperty("bottom");
          }
        });
    };
  }, [openDropdown]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenDropdown(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  // Close the currently open dropdown when the user clicks or taps outside it.
  useEffect(() => {
    const closeOnOutsidePointer = (event: PointerEvent) => {
      const target = event.target;
      const targetElement =
        target instanceof Element
          ? target
          : target instanceof Node
            ? target.parentElement
            : null;

      const activeDropdownWrap = document
        .querySelector<HTMLElement>(`.${styles.dropdownWrap} [aria-expanded="true"]`)
        ?.closest<HTMLElement>(`.${styles.dropdownWrap}`);

      if (
        activeDropdownWrap &&
        targetElement &&
        !activeDropdownWrap.contains(targetElement)
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
    };
  }, []);

  const filteredLocations = useMemo(
    () =>
      locations.filter((location) =>
        location.toLowerCase().includes(locationQuery.toLowerCase())
      ),
    [locations, locationQuery]
  );

  const setValue = (key: string, value: string | number | boolean) => {
    setValues((previous) => ({ ...previous, [key]: value }));
  };

  const toggleDropdown = (name: DropdownName) => {
    setOpenDropdown((current) => (current === name ? null : name));
    setLocationQuery("");
  };

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOpenDropdown(null);

    // Food & Beverage opens its dedicated airport dining page.
    // Preserve the selected airport and optional restaurant search in the URL.
    // if (activeTab === "Food") {
    //   onSearch?.(activeTab, values);

    //   const params = new URLSearchParams();
    //   const airport = String(values.foodAirport ?? "").trim();
    //   const restaurant = String(values.foodRestaurant ?? "").trim();

    //   if (airport) params.set("airport", airport);
    //   if (restaurant) params.set("restaurant", restaurant);

    //   const query = params.toString();
    //   router.push(query ? `/FoodBeverage?${query}` : "/FoodBeverage");
    //   return;
    // }

    // Shop Duty Free opens its dedicated landing page. Other search modes
    // continue to use the existing onSearch callback without changing behavior.
    // if (activeTab === "duty-free" && values.serviceType === "Shop Duty Free") {
    //   onSearch?.(activeTab, values);
    //   router.push("/duty-free-shop");
    //   return;
    // }

    onSearch?.(activeTab, values);
  };

  const renderDropdown = (
    name: DropdownName,
    items: string[],
    keyName: string,
    label?: string
  ) => (
    <div className={styles.dropdownWrap}>
      <button
        type="button"
        className={styles.fieldButton}
        aria-expanded={openDropdown === name}
        onClick={() => toggleDropdown(name)}
      >
        <span className={styles.fieldValue}>{String(values[keyName] ?? label ?? "")}</span>
        <ChevronDown size={17} />
      </button>
      {openDropdown === name && (
        <div className={styles.dropdownMenu} role="listbox">
          {items.map((item) => (
            <button
              type="button"
              key={item}
              role="option"
              aria-selected={values[keyName] === item}
              className={`${styles.dropdownItem} ${values[keyName] === item ? styles.selectedItem : ""
                }`}
              onClick={() => {
                setValue(keyName, item);
                if (keyName === "tourRegion") {
                  setValue("tourDestination", (TOUR_DESTINATIONS[item] ?? TOUR_DESTINATIONS.International)[0]);
                }
                setOpenDropdown(null);
              }}
            >
              {item}
              {values[keyName] === item && <Check size={17} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const renderLocation = (
    fieldKey: string,
    fieldLabel: string,
    dropdownName: DropdownName,
    icon = false
  ) => (
    <div className={`${styles.field} ${styles.locationField}`}>
      <span className={styles.fieldLabel}>{fieldLabel}</span>
      <div className={styles.dropdownWrap}>
        <button
          type="button"
          className={styles.fieldButton}
          aria-expanded={openDropdown === dropdownName}
          onClick={() => toggleDropdown(dropdownName)}
        >
          {icon && <MapPin size={16} className={styles.inlineIcon} />}
          <span className={styles.fieldValue}>{String(values[fieldKey] || "Select location")}</span>
          <ChevronDown size={17} />
        </button>
        {openDropdown === dropdownName && (
          <div className={styles.dropdownMenu}>
            <div className={styles.locationSearch}>
              <Search size={16} />
              <input
                aria-label="Search location"
                value={locationQuery}
                onChange={(event) => setLocationQuery(event.target.value)}
                placeholder="Search city or airport"
                autoFocus
              />
            </div>
            {filteredLocations.map((location) => (
              <button
                type="button"
                key={location}
                className={styles.dropdownItem}
                onClick={() => {
                  setValue(fieldKey, location);
                  setOpenDropdown(null);
                }}
              >
                <MapPin size={16} />
                {location}
              </button>
            ))}
            {filteredLocations.length === 0 && (
              <div className={styles.emptyResult}>No locations found</div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  const renderRouteEndpoint = (
    fieldKey: "routeFrom" | "routeTo",
    dropdownName: "routeFrom" | "routeTo",
    endpoint: "From" | "To"
  ) => {
    const selectedLocation = String(values[fieldKey] ?? "");
    const code = getAirportCode(selectedLocation);
    const fieldLabel = endpoint === "From" && code
      ? `From – ${code}`
      : endpoint === "To" && code
        ? `To – ${code}`
        : endpoint;

    return (
      <div className={styles.routeEndpoint}>
        <span className={styles.fieldLabel}>{fieldLabel}</span>
        <div className={styles.dropdownWrap}>
          <button
            type="button"
            className={styles.fieldButton}
            aria-expanded={openDropdown === dropdownName}
            aria-label={`Select ${endpoint.toLowerCase()} airport or city`}
            onClick={() => toggleDropdown(dropdownName)}
          >
            <span className={styles.fieldValue}>
              {selectedLocation ? getAirportCity(selectedLocation) : ""}
            </span>
            <ChevronDown size={17} />
          </button>
          {openDropdown === dropdownName && (
            <div className={styles.dropdownMenu}>
              <div className={styles.locationSearch}>
                <Search size={16} />
                <input
                  aria-label={`Search ${endpoint.toLowerCase()} airport or city`}
                  value={locationQuery}
                  onChange={(event) => setLocationQuery(event.target.value)}
                  placeholder="Search city or airport"
                  autoFocus
                />
              </div>
              {filteredLocations.map((location) => (
                <button
                  type="button"
                  key={location}
                  className={styles.dropdownItem}
                  onClick={() => {
                    setValue(fieldKey, location);
                    setOpenDropdown(null);
                  }}
                >
                  <MapPin size={16} />
                  {location}
                </button>
              ))}
              {filteredLocations.length === 0 && (
                <div className={styles.emptyResult}>No locations found</div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderRouteFields = () => (
    <div className={styles.routeField}>
      {renderRouteEndpoint("routeFrom", "routeFrom", "From")}
      <button
        type="button"
        className={styles.routeSwapButton}
        aria-label="Swap route origin and destination"
        onClick={() => {
          setValues((previous) => ({
            ...previous,
            routeFrom: previous.routeTo,
            routeTo: previous.routeFrom,
          }));
          setOpenDropdown(null);
        }}
      >
        <ArrowLeftRight size={20} />
      </button>
      {renderRouteEndpoint("routeTo", "routeTo", "To")}
    </div>
  );

  const renderDate = (key: string, label: string, min?: string) => (
    <label className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      <span className={styles.dateValue}>
        <CalendarDays size={17} className={styles.dateIcon} />
        <input
          aria-label={label}
          type="date"
          min={min ?? todayISO()}
          value={String(values[key] ?? todayISO())}
          onChange={(event) => setValue(key, event.target.value)}
        />
      </span>
    </label>
  );

  const renderAirlineField = () => {
    const selectedAirline = AIRLINES.find(
      (airline) => airline.name === String(values.airline)
    ) ?? AIRLINES[0];

    return (
      <div className={`${styles.field} ${styles.airlineField}`}>
        <span className={styles.fieldLabel}>Search airline</span>
        <div className={styles.dropdownWrap}>
          <button
            type="button"
            className={`${styles.fieldButton} ${styles.airlineSelectButton}`}
            aria-expanded={openDropdown === "airline"}
            aria-label="Select airline"
            onClick={() => toggleDropdown("airline")}
          >
            <span className={styles.airlineSelectedName}>{selectedAirline.name}</span>
            <span
              className={styles.airlineLogo}
              style={{ backgroundColor: selectedAirline.color }}
              aria-hidden="true"
            >
              {selectedAirline.code}
            </span>
          </button>

          {openDropdown === "airline" && (
            <div className={`${styles.dropdownMenu} ${styles.airlineDropdownMenu}`} role="listbox" aria-label="Popular Airlines">
              <div className={styles.airlineDropdownHeading}>Popular Airlines</div>
              {AIRLINES.map((airline) => (
                <button
                  type="button"
                  key={airline.code}
                  role="option"
                  aria-selected={selectedAirline.code === airline.code}
                  className={`${styles.airlineDropdownItem} ${selectedAirline.code === airline.code ? styles.selectedItem : ""}`}
                  onClick={() => {
                    const currentFlightNumber = String(values.flightNumber ?? "").trim();
                    const oldCode = selectedAirline.code;
                    const suffix = currentFlightNumber.startsWith(oldCode)
                      ? currentFlightNumber.slice(oldCode.length).trimStart()
                      : "";
                    setValues((previous) => ({
                      ...previous,
                      airline: airline.name,
                      flightNumber: suffix ? `${airline.code} ${suffix}` : airline.code,
                    }));
                    setOpenDropdown(null);
                  }}
                >
                  <span className={styles.airlineDropdownInfo}>
                    <span
                      className={styles.airlineLogo}
                      style={{ backgroundColor: airline.color }}
                      aria-hidden="true"
                    >
                      {airline.code}
                    </span>
                    <span>{airline.name}</span>
                  </span>
                  {selectedAirline.code === airline.code && <Check size={18} />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderFlightNumberField = () => (
    <label className={`${styles.field} ${styles.flightNumberField}`}>
      <span className={styles.fieldLabel}>Flight Number</span>
      <input
        className={styles.textInput}
        value={String(values.flightNumber ?? "")}
        onChange={(event) => setValue("flightNumber", event.target.value.toUpperCase())}
        placeholder="e.g. AI 101"
        aria-label="Flight number"
        autoComplete="off"
      />
    </label>
  );

  const renderStatusDate = (routeStyle = false) => {
    const dateOptions = [
      { label: "Yesterday", value: getDateISO(-1) },
      { label: "Today", value: getDateISO(0) },
      { label: "Tomorrow", value: getDateISO(1) },
      { label: "Day after tomorrow", value: getDateISO(2) },
    ];

    const selectedDate = String(values.statusDate ?? todayISO());
    const selectedOption = dateOptions.find(
      (option) => option.value === selectedDate
    );

    return (
      <div className={styles.field}>
        <span className={styles.fieldLabel}>Date</span>

        <div className={styles.dropdownWrap}>
          <button
            type="button"
            className={`${styles.fieldButton} ${routeStyle ? styles.routeDateButton : ""}`}
            aria-expanded={openDropdown === "statusDate"}
            aria-label="Select flight status date"
            onClick={() => toggleDropdown("statusDate")}
          >
            <span className={styles.fieldValue}>
              <CalendarDays size={17} className={styles.inlineIcon} />
              {routeStyle
                ? `${selectedOption ? `${selectedOption.label} ` : ""}${formatRouteStatusDate(selectedDate)}`
                : selectedOption
                  ? `${selectedOption.label} · ${formatDate(selectedDate)}`
                  : formatDate(selectedDate)}
            </span>
            <ChevronDown size={17} />
          </button>

          {openDropdown === "statusDate" && (
            <div
              className={styles.dropdownMenu}
              role="listbox"
              aria-label="Select flight status date"
            >
              {dateOptions.map((option) => (
                <button
                  type="button"
                  key={option.value}
                  role="option"
                  aria-selected={selectedDate === option.value}
                  className={`${styles.dropdownItem} ${selectedDate === option.value ? styles.selectedItem : ""
                    }`}
                  onClick={() => {
                    setValue("statusDate", option.value);
                    setOpenDropdown(null);
                  }}
                >
                  <span>
                    {option.label}
                    <span className={styles.dateOptionValue}>
                      {` (${formatDate(option.value)})`}
                    </span>
                  </span>
                  {selectedDate === option.value && <Check size={17} />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderCounter = (
    key: string,
    label: string,
    minimum: number,
    maximum = 9
  ) => (
    <div className={styles.counterRow}>
      <span>{label}</span>
      <div>
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          disabled={Number(values[key]) <= minimum}
          onClick={() => setValue(key, Math.max(minimum, Number(values[key]) - 1))}
        >
          <Minus size={15} />
        </button>
        <strong>{Number(values[key])}</strong>
        <button
          type="button"
          aria-label={`Increase ${label}`}
          disabled={Number(values[key]) >= maximum}
          onClick={() => setValue(key, Math.min(maximum, Number(values[key]) + 1))}
        >
          <Plus size={15} />
        </button>
      </div>
    </div>
  );

  const renderGuests = () => (
    <div className={styles.dropdownWrap}>
      <button
        type="button"
        className={styles.fieldButton}
        aria-expanded={openDropdown === "hotelGuests"}
        onClick={() => toggleDropdown("hotelGuests")}
      >
        <span className={styles.fieldValue}>
          {values.rooms} Room · {values.adults} Adults
          {Number(values.children) > 0 ? ` · ${values.children} Children` : ""}
        </span>
        <ChevronDown size={17} />
      </button>
      {openDropdown === "hotelGuests" && (
        <div className={`${styles.dropdownMenu} ${styles.counterMenu}`}>
          {renderCounter("rooms", "Rooms", 1, 8)}
          {renderCounter("adults", "Adults", 1, 16)}
          {renderCounter("children", "Children", 0, 8)}
          <button
            type="button"
            className={styles.doneButton}
            onClick={() => setOpenDropdown(null)}
          >
            Done
          </button>
        </div>
      )}
    </div>
  );

  const renderTravellersClass = () => {
    const passengerTotal =
      Number(values.flightAdults ?? 1) +
      Number(values.flightChildren ?? 0) +
      Number(values.flightInfants ?? 0);
    const cabinOptions = ["Economy", "Premium Economy", "Business", "First"];

    const updatePassengerCount = (
      key: "flightAdults" | "flightChildren" | "flightInfants",
      nextValue: number
    ) => {
      setValues((previous) => {
        const updated = { ...previous, [key]: nextValue };
        updated.passengers =
          Number(updated.flightAdults ?? 1) +
          Number(updated.flightChildren ?? 0) +
          Number(updated.flightInfants ?? 0);
        return updated;
      });
    };

    const passengerRow = (
      key: "flightAdults" | "flightChildren" | "flightInfants",
      title: string,
      subtitle: string,
      minimum: number,
      maximum: number
    ) => (
      <div className={styles.travellerRow} key={key}>
        <div className={styles.travellerDescription}>
          <strong>{title}</strong>
          <span>{subtitle}</span>
        </div>
        <div className={styles.travellerControls}>
          <button
            type="button"
            aria-label={`Decrease ${title}`}
            disabled={Number(values[key] ?? 0) <= minimum}
            onClick={() => updatePassengerCount(key, Math.max(minimum, Number(values[key] ?? 0) - 1))}
          >
            <Minus size={16} />
          </button>
          <span>{Number(values[key] ?? 0)}</span>
          <button
            type="button"
            aria-label={`Increase ${title}`}
            disabled={Number(values[key] ?? 0) >= maximum}
            onClick={() => updatePassengerCount(key, Math.min(maximum, Number(values[key] ?? 0) + 1))}
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    );

    return (
      <div className={styles.dropdownWrap}>
        <button
          type="button"
          className={styles.fieldButton}
          aria-expanded={openDropdown === "travellersClass"}
          onClick={() => toggleDropdown("travellersClass")}
        >
          <span className={styles.fieldValue}>
            {passengerTotal} · {String(values.cabinClass ?? "Economy")}
          </span>
          <ChevronDown size={17} />
        </button>
        {openDropdown === "travellersClass" && (
          <div className={`${styles.dropdownMenu} ${styles.travellersClassMenu}`}>
            {passengerRow("flightAdults", "Adult", "Above 12 years", 1, 9)}
            {passengerRow("flightChildren", "Children", "2–12 years", 0, 8)}
            {passengerRow("flightInfants", "Infants", "Below 2 years", 0, 8)}
            <div className={styles.travelClassHeading}>Select Travel Class</div>
            <div className={styles.travelClassOptions}>
              {cabinOptions.map((option) => (
                <button
                  type="button"
                  key={option}
                  className={`${styles.travelClassOption} ${String(values.cabinClass) === option ? styles.travelClassOptionSelected : ""}`}
                  aria-pressed={String(values.cabinClass) === option}
                  onClick={() => setValue("cabinClass", option)}
                >
                  {option}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={styles.travellersDoneButton}
              onClick={() => setOpenDropdown(null)}
            >
              Done
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderPassengers = () => (
    <div className={styles.dropdownWrap}>
      <button
        type="button"
        className={styles.fieldButton}
        aria-expanded={openDropdown === "passengers"}
        onClick={() => toggleDropdown("passengers")}
      >
        <span className={styles.fieldValue}>
          {values.passengers} Passenger{Number(values.passengers) > 1 ? "s" : ""}
        </span>
        <ChevronDown size={17} />
      </button>
      {openDropdown === "passengers" && (
        <div className={`${styles.dropdownMenu} ${styles.counterMenu}`}>
          {renderCounter("passengers", "Passengers", 1, 9)}
          <button
            type="button"
            className={styles.doneButton}
            onClick={() => setOpenDropdown(null)}
          >
            Done
          </button>
        </div>
      )}
    </div>
  );

  const PRANAAM_AIRPORT_NAMES: Record<string, string> = {
    "DEL": "Indira Gandhi International Airport",
    "BOM": "Chhatrapati Shivaji Maharaj International Airport",
    "BLR": "Kempegowda International Airport",
    "HYD": "Rajiv Gandhi International Airport",
    "COK": "Cochin International Airport",
    "MAA": "Chennai International Airport",
    "CCU": "Netaji Subhash Chandra Bose International Airport",
    "GOI": "Manohar International Airport",
    "LHR": "Heathrow Airport",
    "AMD": "Sardar Vallabhbhai Patel International Airport",
    "PNQ": "Pune Airport",
    "JAI": "Jaipur International Airport",
    "LKO": "Chaudhary Charan Singh International Airport",
    "IXE": "Mangaluru International Airport",
    "TRV": "Trivandrum International Airport",
    "HSS": "Maharaja Agrasen Airport Hisar",
    "GAU": "Lokpriya Gopinath Bordoloi International Airport",
  };

  
const renderPranaamAirport = (
  fieldKey: "pranaamOrigin" | "pranaamDestination",
  dropdownName: "pranaamOrigin" | "pranaamDestination",
  label: "Origin" | "Destination"
) => {
  const selected = String(values[fieldKey] ?? "");
  const query = locationQuery.toLowerCase();

  // Unique matching ID for Origin and Destination.
  const listboxId = `${dropdownName}-options`;

  const filteredAirports = locations.filter((location) =>
    location.toLowerCase().includes(query)
  );

  return (
    <div className={`${styles.field} ${styles.pranaamAirportField}`}>
      <span className={styles.fieldLabel}>{label}</span>

      <div className={styles.dropdownWrap}>
        <input
          role="combobox"
          id={`${dropdownName}-input`}
          aria-controls={listboxId}
          aria-expanded={openDropdown === dropdownName}
          aria-haspopup="listbox"
          aria-autocomplete="list"
          className={styles.pranaamAirportInput}
          value={selected ? getAirportCity(selected) : ""}
          placeholder={label}
          aria-label={label}
          autoComplete="off"
          onFocus={() => {
            setLocationQuery("");
            setOpenDropdown(dropdownName);
          }}
          onChange={(event) => {
            setValue(fieldKey, event.target.value);
            setLocationQuery(event.target.value);
            setOpenDropdown(dropdownName);
          }}
        />

        {openDropdown === dropdownName && (
          <div
            id={listboxId}
            className={`${styles.dropdownMenu} ${styles.pranaamAirportMenu}`}
            role="listbox"
            aria-label={`${label} airport suggestions`}
          >
            {!query && (
              <div className={styles.pranaamAirportHeading}>
                Popular Airports
              </div>
            )}

            {filteredAirports.map((location) => {
              const code = getAirportCode(location);
              const city = getAirportCity(location);

              return (
                <button
                  type="button"
                  role="option"
                  aria-selected={selected === location}
                  key={location}
                  className={styles.pranaamAirportItem}
                  onClick={() => {
                    setValue(fieldKey, location);
                    setLocationQuery("");
                    setOpenDropdown(null);
                  }}
                >
                  <span className={styles.pranaamAirportInfo}>
                    <strong>{city}, India</strong>
                    <small>
                      {PRANAAM_AIRPORT_NAMES[code] ?? "Airport"}
                    </small>
                  </span>

                  <strong className={styles.pranaamAirportCode}>
                    {code}
                  </strong>
                </button>
              );
            })}

            {filteredAirports.length === 0 && (
              <div className={styles.emptyResult}>
                No airports found
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};


  const pranaamGuestTotal =
    Number(values.flightAdults ?? 1) +
    Number(values.flightChildren ?? 0) +
    Number(values.flightInfants ?? 0);

  const updatePranaamGuest = (
    key: "flightAdults" | "flightChildren" | "flightInfants",
    delta: number,
    minimum: number,
    maximum: number
  ) => {
    setValues((previous) => ({
      ...previous,
      [key]: Math.min(maximum, Math.max(minimum, Number(previous[key] ?? 0) + delta)),
      passengers:
        key === "flightAdults"
          ? Math.min(maximum, Math.max(minimum, Number(previous[key] ?? 0) + delta)) +
          Number(previous.flightChildren ?? 0) + Number(previous.flightInfants ?? 0)
          : key === "flightChildren"
            ? Number(previous.flightAdults ?? 1) +
            Math.min(maximum, Math.max(minimum, Number(previous[key] ?? 0) + delta)) +
            Number(previous.flightInfants ?? 0)
            : Number(previous.flightAdults ?? 1) +
            Number(previous.flightChildren ?? 0) +
            Math.min(maximum, Math.max(minimum, Number(previous[key] ?? 0) + delta)),
    }));
  };

  const renderPranaamGuests = () => {
    const rows = [
      { key: "flightAdults" as const, label: "Adults", subtitle: "Above 11 years", min: 1, max: 9 },
      { key: "flightChildren" as const, label: "Children", subtitle: "3–11 years", min: 0, max: 8 },
      { key: "flightInfants" as const, label: "Infants", subtitle: "0–2 years", min: 0, max: 8 },
    ];

    return (
      <div className={styles.dropdownWrap}>
        <button
          type="button"
          className={styles.fieldButton}
          aria-expanded={openDropdown === "pranaamGuests"}
          onClick={() => toggleDropdown("pranaamGuests")}
        >
          <span className={styles.fieldValue}>
            {pranaamGuestTotal} Guest{pranaamGuestTotal === 1 ? "" : "s"}
          </span>
          <ChevronDown size={17} />
        </button>
        {openDropdown === "pranaamGuests" && (
          <div className={`${styles.dropdownMenu} ${styles.pranaamGuestsMenu}`}>
            {rows.map((row) => (
              <div className={styles.pranaamGuestRow} key={row.key}>
                <div className={styles.pranaamGuestDescription}>
                  <strong>{row.label}</strong>
                  <small>{row.subtitle}</small>
                </div>
                <div className={styles.pranaamGuestControls}>
                  <button
                    type="button"
                    aria-label={`Decrease ${row.label}`}
                    disabled={Number(values[row.key] ?? 0) <= row.min}
                    onClick={() => updatePranaamGuest(row.key, -1, row.min, row.max)}
                  >
                    <Minus size={16} />
                  </button>
                  <span>{Number(values[row.key] ?? 0)}</span>
                  <button
                    type="button"
                    aria-label={`Increase ${row.label}`}
                    disabled={Number(values[row.key] ?? 0) >= row.max}
                    onClick={() => updatePranaamGuest(row.key, 1, row.min, row.max)}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              className={styles.pranaamGuestsDone}
              onClick={() => setOpenDropdown(null)}
            >
              Done
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderPranaamFlights = () => (
    <div className={styles.dropdownWrap}>
      <button
        type="button"
        className={`${styles.fieldButton} ${styles.pranaamFlightsButton}`}
        aria-expanded={openDropdown === "pranaamFlights"}
        onClick={() => toggleDropdown("pranaamFlights")}
      >
        <span className={styles.fieldValue}>Select Flight</span>
        <ChevronDown size={17} />
      </button>

      {openDropdown === "pranaamFlights" && (
        <div className={`${styles.dropdownMenu} ${styles.pranaamFlightsMenu}`}>
          <span>No flights available</span>
        </div>
      )}
    </div>
  );

  const renderTrainLocation = (
    fieldKey: "trainFrom" | "trainTo",
    label: "Departure From" | "Going To",
    dropdownName: "trainFrom" | "trainTo"
  ) => {
    const selected = String(values[fieldKey] ?? "");
    const query = locationQuery.toLowerCase();
    const filteredStations = TRAIN_STATIONS.filter((station) => station.toLowerCase().includes(query));

    return (
      <div className={`${styles.field} ${styles.trainLocationField}`}>
        <span className={styles.fieldLabel}>{label}</span>
        <div className={styles.dropdownWrap}>
          <button
            type="button"
            className={styles.fieldButton}
            aria-expanded={openDropdown === dropdownName}
            aria-haspopup="listbox"
            onClick={() => toggleDropdown(dropdownName)}
          >
            <span className={styles.fieldValue}>{selected || "Select station"}</span>
            <ChevronDown size={17} />
          </button>
          {openDropdown === dropdownName && (
            <div className={`${styles.dropdownMenu} ${styles.trainStationMenu}`} role="listbox">
              <div className={styles.locationSearch}>
                <Search size={16} />
                <input
                  aria-label={`Search ${label.toLowerCase()} station`}
                  value={locationQuery}
                  onChange={(event) => setLocationQuery(event.target.value)}
                  placeholder="Search station or city"
                  autoFocus
                />
              </div>
              {filteredStations.map((station) => (
                <button
                  type="button"
                  key={station}
                  role="option"
                  aria-selected={selected === station}
                  className={`${styles.dropdownItem} ${selected === station ? styles.selectedItem : ""}`}
                  onClick={() => {
                    setValue(fieldKey, station);
                    setOpenDropdown(null);
                    setLocationQuery("");
                  }}
                >
                  <MapPin size={16} />
                  {station}
                  {selected === station && <Check size={17} />}
                </button>
              ))}
              {filteredStations.length === 0 && <div className={styles.emptyResult}>No stations found</div>}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderTrainClass = () => (
    <div className={`${styles.field} ${styles.trainClassField}`}>
      <span className={styles.fieldLabel}>Class</span>
      <div className={styles.dropdownWrap}>
        <button
          type="button"
          className={styles.fieldButton}
          aria-expanded={openDropdown === "trainClass"}
          aria-haspopup="dialog"
          onClick={() => toggleDropdown("trainClass")}
        >
          <span className={styles.fieldValue}>{String(values.trainClass ?? "All Class")}</span>
          <ChevronDown size={17} />
        </button>
        {openDropdown === "trainClass" && (
          <div className={styles.trainClassMenu} role="dialog" aria-label="Select train class">
            <div className={styles.trainClassGrid}>
              {TRAIN_CLASSES.map((trainClass) => (
                <button
                  type="button"
                  key={trainClass}
                  className={`${styles.trainClassOption} ${String(values.trainClass) === trainClass ? styles.trainClassOptionSelected : ""}`}
                  aria-pressed={String(values.trainClass) === trainClass}
                  onClick={() => setValue("trainClass", trainClass)}
                >
                  {trainClass}
                </button>
              ))}
            </div>
            <button
              type="button"
              className={styles.trainClassApplyButton}
              onClick={() => setOpenDropdown(null)}
            >
              Apply
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const renderHolidayGuests = () => {
    const totalGuests = Number(values.holidayAdults ?? 2) + Number(values.holidayChildren ?? 0);
    const counter = (key: string, label: string, min: number, max: number) => (
      <div className={styles.counterRow} key={key}>
        <span>{label}</span>
        <div>
          <button
            type="button"
            aria-label={`Decrease ${label}`}
            disabled={Number(values[key] ?? min) <= min}
            onClick={() => setValue(key, Math.max(min, Number(values[key] ?? min) - 1))}
          >
            <Minus size={15} />
          </button>
          <strong>{Number(values[key] ?? min)}</strong>
          <button
            type="button"
            aria-label={`Increase ${label}`}
            disabled={Number(values[key] ?? min) >= max}
            onClick={() => setValue(key, Math.min(max, Number(values[key] ?? min) + 1))}
          >
            <Plus size={15} />
          </button>
        </div>
      </div>
    );

    return (
      <div className={styles.dropdownWrap}>
        <button
          type="button"
          className={styles.fieldButton}
          aria-expanded={openDropdown === "holidayGuests"}
          onClick={() => toggleDropdown("holidayGuests")}
        >
          <span className={styles.fieldValue}>
            {values.holidayRooms} Room · {totalGuests} Guest{totalGuests === 1 ? "" : "s"}
          </span>
          <ChevronDown size={17} />
        </button>
        {openDropdown === "holidayGuests" && (
          <div className={`${styles.dropdownMenu} ${styles.counterMenu}`}>
            {counter("holidayRooms", "Rooms", 1, 8)}
            {counter("holidayAdults", "Adults", 1, 16)}
            {counter("holidayChildren", "Children", 0, 8)}
            <button type="button" className={styles.doneButton} onClick={() => setOpenDropdown(null)}>
              Done
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderHolidayFilters = () => {
    const durationMin = Number(values.holidayDurationMin ?? 2);
    const durationMax = Number(values.holidayDurationMax ?? 9);
    const budgetMin = Number(values.holidayBudgetMin ?? 2000);
    const budgetMax = Number(values.holidayBudgetMax ?? 92000);
    const categories = [
      { value: "<3", label: "<3★", count: 0 },
      { value: "3", label: "3★", count: 15 },
      { value: "4", label: "4★", count: 35 },
      { value: "5", label: "5★", count: 13 },
    ];

    return (
      <div className={`${styles.field} ${styles.holidayFilterField}`}>
        <span className={styles.fieldLabel}>Filters</span>
        <div className={styles.dropdownWrap}>
          <button
            type="button"
            className={styles.fieldButton}
            aria-expanded={openDropdown === "holidayFilters"}
            onClick={() => toggleDropdown("holidayFilters")}
          >
            <span className={styles.fieldValue}>
              {values.holidayCategory ? `${values.holidayCategory}★ selected` : "Add filters"}
            </span>
            <ChevronDown size={17} />
          </button>
          {openDropdown === "holidayFilters" && (
            <div className={`${styles.dropdownMenu} ${styles.holidayFiltersMenu}`}>
              <div className={styles.holidayFiltersHeader}>
                <strong>Filters</strong>
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setOpenDropdown(null)}
                >
                  ×
                </button>
              </div>

              <section className={styles.holidayFilterGroup}>
                <div className={styles.holidayFilterTitle}>
                  <strong>Duration (in Nights)</strong>
                  <span>({durationMin}N - {durationMax}N)</span>
                </div>
                <div className={styles.holidayRange}>
                  <input
                    aria-label="Minimum duration in nights"
                    type="range"
                    min="2"
                    max="9"
                    value={durationMin}
                    onChange={(event) =>
                      setValue("holidayDurationMin", Math.min(Number(event.target.value), durationMax - 1))
                    }
                  />
                  <input
                    aria-label="Maximum duration in nights"
                    type="range"
                    min="2"
                    max="9"
                    value={durationMax}
                    onChange={(event) =>
                      setValue("holidayDurationMax", Math.max(Number(event.target.value), durationMin + 1))
                    }
                  />
                </div>
                <div className={styles.holidayRangeLabels}>
                  <span>{durationMin}N</span>
                  <span>{durationMax}N</span>
                </div>
              </section>

              <section className={styles.holidayFilterGroup}>
                <div className={styles.holidayFilterTitle}>
                  <strong>Budget (per person)</strong>
                  <span>({budgetMin}N - {budgetMax}N)</span>
                </div>
                <div className={styles.holidayRange}>
                  <input
                    aria-label="Minimum budget per person"
                    type="range"
                    min="2000"
                    max="92000"
                    step="1000"
                    value={budgetMin}
                    onChange={(event) =>
                      setValue("holidayBudgetMin", Math.min(Number(event.target.value), budgetMax - 1000))
                    }
                  />
                  <input
                    aria-label="Maximum budget per person"
                    type="range"
                    min="2000"
                    max="92000"
                    step="1000"
                    value={budgetMax}
                    onChange={(event) =>
                      setValue("holidayBudgetMax", Math.max(Number(event.target.value), budgetMin + 1000))
                    }
                  />
                </div>
                <div className={styles.holidayRangeLabels}>
                  <span>{budgetMin}N</span>
                  <span>{budgetMax}N</span>
                </div>
              </section>

              <section className={styles.holidayFilterGroup}>
                <strong className={styles.holidayCategoryTitle}>Hotel Category</strong>
                <div className={styles.holidayCategoryOptions}>
                  {categories.map((category) => (
                    <button
                      type="button"
                      key={category.value}
                      className={`${styles.holidayCategoryOption} ${String(values.holidayCategory) === category.value ? styles.holidayCategorySelected : ""
                        }`}
                      aria-pressed={String(values.holidayCategory) === category.value}
                      onClick={() => setValue(
                        "holidayCategory",
                        String(values.holidayCategory) === category.value ? "" : category.value
                      )}
                    >
                      {category.label} ({category.count})
                    </button>
                  ))}
                </div>
              </section>
              <button
                type="button"
                className={styles.holidayApplyButton}
                onClick={() => setOpenDropdown(null)}
              >
                Apply
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const isRouteStatus =
    activeTab === "flight-status" && String(values.searchBy) === "Route";
  const isFlightNumberStatus =
    activeTab === "flight-status" && String(values.searchBy) === "Flight Number";

  const isOneWayFlight =
    activeTab === "flight-booking" && String(values.tripType) === "One Way";

  const formClass =
    activeTab === "flight-status"
      ? isRouteStatus
        ? styles.statusRouteForm
        : isFlightNumberStatus
          ? styles.statusFlightNumberForm
          : styles.statusForm
      : activeTab === "flight-booking"
        ? isOneWayFlight
          ? styles.flightOneWayForm
          : styles.flightForm
        : activeTab === "hotels"
          ? styles.hotelForm
          // : activeTab === "pranaam"
          //   ? styles.pranaamForm
            : activeTab === "bus"
              ? styles.busForm
              : activeTab === "holidays"
                ? styles.holidayForm
                : activeTab === "train"
                  ? styles.trainForm
                  : activeTab === "cabs"
                    ? styles.cabForm
                    : activeTab === "tours-attractions"
                      ? styles.toursForm
                      : activeTab === "visa"
                        ? styles.visaForm
                        : activeTab === "forex"
                          ? styles.forexForm
                          : activeTab === "travel-insurance"
                            ? styles.insuranceForm
                            : activeTab === "Food"
                              ? styles.foodForm
                              : styles.dutyFreeForm;


  return (
    <div
      className={styles.containerMultiple}
      data-dropdown-active={openDropdown !== null ? "true" : "false"}
    >


      <section
        className={`${styles.searchSection} ${className ?? ""}`}
        data-dropdown-active={openDropdown !== null ? "true" : "false"}
      >
        <div className={styles.inner}>
          {!hideTabs && (
            <nav className={styles.tabs} aria-label="Booking services">
              {options.map((option) => (
                <button
                  type="button"
                  key={option}
                  className={`${styles.tab} ${activeTab === option ? styles.activeTab : ""
                    }`}
                  aria-pressed={activeTab === option}
                  onClick={() => {
                    setActiveTab(option);
                    setOpenDropdown(null);
                  }}
                >
                  {TAB_CONFIG[option].icon}
                  <span>{TAB_CONFIG[option].label}</span>
                </button>
              ))}
            </nav>
          )}



          <div className={styles.searchPanel}>
            <form className={`${styles.searchForm} ${formClass}`} onSubmit={submitSearch}>
              {activeTab === "flight-status" && (
                <>
                  <div className={`${styles.field} ${isRouteStatus ? styles.routeSearchByField : ""}`}>
                    <span className={styles.fieldLabel}>Search By</span>
                    {renderDropdown("searchBy", ["Airport", "Route", "Flight Number"], "searchBy")}
                  </div>
                  {isRouteStatus ? (
                    <>
                      {renderRouteFields()}
                      {renderStatusDate(true)}
                    </>
                  ) : isFlightNumberStatus ? (
                    <>
                      {renderAirlineField()}
                      {renderFlightNumberField()}
                      {renderStatusDate(true)}
                    </>
                  ) : (
                    <>
                      {renderLocation("airport", "From-Airport / City", "airport")}
                      <div className={styles.field}>
                        <span className={styles.fieldLabel}>Departure or Arrival</span>
                        {renderDropdown("statusDirection", ["Arrivals", "Departures"], "statusDirection")}
                      </div>
                      {renderStatusDate()}
                    </>
                  )}
                </>
              )}

              {activeTab === "flight-booking" && (
                <>
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Trip Type</span>
                    {renderDropdown("tripType", ["Round Trip", "One Way", "Multi City"], "tripType")}
                  </div>
                  <div className={styles.locationPair}>
                    {renderLocation("from", "From", "airport")}
                    <button
                      type="button"
                      className={styles.swapButton}
                      aria-label="Swap origin and destination"
                      onClick={() => {
                        setValues((previous) => ({
                          ...previous,
                          from: previous.to,
                          to: previous.from,
                        }));
                      }}
                    >
                      <ArrowLeftRight size={16} />
                    </button>
                  </div>
                  {renderLocation("to", "To", "serviceAirport")}
                  {renderDate("departureDate", "Departure")}
                  {String(values.tripType) !== "One Way" &&
                    renderDate("returnDate", "Return", String(values.departureDate))}
                  <div className={`${styles.field} ${styles.travellersClassField}`}>
                    <span className={styles.fieldLabel}>Travellers &amp; Class</span>
                    {renderTravellersClass()}
                  </div>
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Fare Type</span>
                    {renderDropdown("fareType", ["Regular", "Student", "Senior Citizen", "Armed Forces"], "fareType")}
                  </div>
                </>
              )}

              {/* {activeTab === "duty-free" && (
                <>
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Service</span>
                    {renderDropdown(
                      "serviceType",
                      ["Shop Duty Free", "Pre-order", "Arrivals", "Departures"],
                      "serviceType"
                    )}
                  </div>
                  {renderLocation("serviceAirport", "Airport", "serviceAirport")}
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Travel Type</span>
                    {renderDropdown("statusDirection", ["Domestic", "International"], "statusDirection")}
                  </div>
                  {renderDate("serviceDate", "Travel Date")}
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Guests</span>
                    {renderPassengers()}
                  </div>
                </>
              )} */}

              {/* {activeTab === "pranaam" && (
                <>
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Service</span>
                    {renderDropdown(
                      "serviceType",
                      ["Departure", "Arrival", "Round Trip", "Transit", "Other Services"],
                      "serviceType"
                    )}
                  </div>

                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Travel Sector</span>
                    {renderDropdown(
                      "pranaamTravelSector",
                      ["Domestic", "International"],
                      "pranaamTravelSector"
                    )}
                  </div>

                  {renderDate("serviceDate", "Date")}

                  <div className={styles.pranaamRouteField}>
                    {renderPranaamAirport("pranaamOrigin", "pranaamOrigin", "Origin")}
                    <span className={styles.pranaamRouteArrow} aria-hidden="true">→</span>
                    {renderPranaamAirport("pranaamDestination", "pranaamDestination", "Destination")}
                  </div>

                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Flights</span>
                    {renderPranaamFlights()}
                  </div>

                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Guests</span>
                    {renderPranaamGuests()}
                  </div>
                </>
              )} */}

              {activeTab === "hotels" && (
                <>
                  <div className={`${styles.field} ${styles.hotelDestination}`}>
                    <span className={styles.fieldLabel}>Enter City or Hotel</span>
                    <input
                      className={styles.textInput}
                      value={String(values.hotelDestination ?? "")}
                      onChange={(event) => setValue("hotelDestination", event.target.value)}
                      placeholder="Where are you going?"
                      aria-label="Enter city or hotel"
                    />
                    {String(values.hotelDestination).length > 0 && (
                      <div className={styles.dropdownMenu}>
                        {locations
                          .filter((location) =>
                            location.toLowerCase().includes(String(values.hotelDestination).toLowerCase())
                          )
                          .slice(0, 5)
                          .map((location) => (
                            <button
                              type="button"
                              key={location}
                              className={styles.dropdownItem}
                              onClick={() => setValue("hotelDestination", location)}
                            >
                              <MapPin size={16} />
                              {location}
                            </button>
                          ))}
                      </div>
                    )}
                  </div>
                  {renderDate("checkIn", "Check-in")}
                  {renderDate("checkOut", "Check-out", String(values.checkIn))}
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Rooms & Guests</span>
                    {renderGuests()}
                  </div>
                </>
              )}

              {activeTab === "holidays" && (
                <>
                  {renderLocation("holidayDepartureFrom", "Departure From", "holidayDepartureFrom")}
                  {renderLocation("holidayGoingTo", "Going To", "holidayGoingTo")}
                  {renderDate("holidayDepartureDate", "Departure Date")}
                  <div className={`${styles.field} ${styles.holidayGuestsField}`}>
                    <span className={styles.fieldLabel}>Rooms &amp; Guests</span>
                    {renderHolidayGuests()}
                  </div>
                  {renderHolidayFilters()}
                </>
              )}

              {activeTab === "bus" && (
                <>
                  <div className={styles.locationPair}>
                    {renderLocation("busFrom", "From", "busFrom")}

                    <button
                      type="button"
                      className={styles.swapButton}
                      aria-label="Swap bus origin and destination"
                      onClick={() => {
                        setValues((previous) => ({
                          ...previous,
                          busFrom: previous.busTo,
                          busTo: previous.busFrom,
                        }));

                        setOpenDropdown(null);
                      }}
                    >
                      <ArrowLeftRight size={16} />
                    </button>
                  </div>

                  {renderLocation("busTo", "To", "busTo")}

                  {renderDate("busDate", "Journey Date")}
                </>
              )}

              {activeTab === "train" && (
                <>
                  {renderTrainLocation("trainFrom", "Departure From", "trainFrom")}
                  {renderTrainLocation("trainTo", "Going To", "trainTo")}
                  {renderDate("trainDate", "Departure Date")}
                  {renderTrainClass()}
                </>
              )}

              {activeTab === "cabs" && (
                <>
                  {renderLocation("cabFrom", "Departure From", "cabFrom")}
                  {renderLocation("cabTo", "Going To", "cabTo")}
                  {renderDate("cabPickupDate", "Dep. Pickup Date")}
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Dep. Pickup Time</span>
                    <input
                      className={styles.textInput}
                      type="time"
                      value={String(values.cabPickupTime ?? "09:00")}
                      onChange={(event) => setValue("cabPickupTime", event.target.value)}
                      aria-label="Departure pickup time"
                    />
                  </label>
                </>
              )}

              {/* {activeTab === "Food" && (
                <>
                  <div
                    className={`${styles.field} ${styles.foodAirportField} ${styles.dropdownWrap}`}
                  >
                    <span className={styles.fieldLabel}>Airport</span>

                    <button
                      type="button"
                      className={styles.foodAirportButton}
                      aria-label="Select airport"
                      aria-expanded={openDropdown === "foodAirport"}
                      aria-controls="food-airport-dropdown"
                      onClick={() => toggleDropdown("foodAirport")}
                    >
                      <MapPin size={18} className={styles.foodInputIcon} />
                      <span className={styles.fieldValue}>
                        {String(values.foodAirport || "Select Airport")}
                      </span>
                      <ChevronDown size={18} />
                    </button>

                    {openDropdown === "foodAirport" && (
                      <div
                        id="food-airport-dropdown"
                        className={styles.foodAirportDropdown}
                        role="dialog"
                        aria-label="Choose an airport or city"
                      >
                        <div className={styles.foodAirportSection}>
                          <h3>Our Airports</h3>
                          <div className={styles.foodAirportGrid}>
                            {FOOD_AIRPORTS.map((airport) => {
                              const selected = values.foodAirport === airport.name;

                              return (
                                <button
                                  type="button"
                                  key={airport.name}
                                  className={`${styles.foodAirportOption} ${selected ? styles.foodAirportSelected : ""}`}
                                  aria-pressed={selected}
                                  aria-label={`${"city" in airport ? airport.city : airport.name} - ${"airportName" in airport ? airport.airportName : "Airport"}`}
                                  title={"airportAddress" in airport ? airport.airportAddress : airport.name}
                                  onClick={() => {
                                    setValue("foodAirport", airport.name);
                                    setOpenDropdown(null);
                                  }}
                                >
                                  <span
                                    className={styles.foodAirportImage}
                                  >
                                    <Image
                                      src={airport.image}
                                      alt={`${airport.name} airport illustration`}
                                      width={75}
                                      height={75}
                                      sizes="75px"
                                      unoptimized
                                    />
                                  </span>
                                  <span className={styles.foodAirportName}>
                                    {airport.name}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className={styles.foodAirportSection}>
                          <h3>Other Cities</h3>
                          <div className={styles.foodAirportGrid}>
                            {OTHER_FOOD_CITIES.map((city) => {
                              const selected = values.foodAirport === city.name;

                              return (
                                <button
                                  type="button"
                                  key={city.name}
                                  className={`${styles.foodAirportOption} ${selected ? styles.foodAirportSelected : ""}`}
                                  aria-pressed={selected}
                                  onClick={() => {
                                    setValue("foodAirport", city.name);
                                    setOpenDropdown(null);
                                  }}
                                >
                                  <span
                                    className={styles.foodAirportImage}
                                  >
                                    <Image
                                      src={city.image}
                                      alt={`${city.name} city illustration`}
                                      width={75}
                                      height={75}
                                      sizes="75px"
                                      unoptimized
                                    />
                                  </span>
                                  <span className={styles.foodAirportName}>
                                    {city.name}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <label className={`${styles.field} ${styles.foodRestaurantField}`}>
                    <span className={styles.fieldLabel}>Search Restaurant</span>
                    <span className={styles.foodInputWrap}>
                      <Search size={18} className={styles.foodInputIcon} />
                      <input
                        className={styles.textInput}
                        type="search"
                        value={String(values.foodRestaurant ?? "")}
                        onChange={(event) => setValue("foodRestaurant", event.target.value)}
                        placeholder="Search restaurant, cuisine or dish"
                        aria-label="Search for a restaurant"
                        autoComplete="off"
                      />
                    </span>
                  </label>
                </>
              )} */}

              {activeTab === "tours-attractions" && (
                <>
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Trending Destinations</span>
                    {renderDropdown("tourRegion", ["International", "India"], "tourRegion")}
                  </div>
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Search Destination</span>
                    {renderDropdown(
                      "tourDestination",
                      TOUR_DESTINATIONS[String(values.tourRegion)] ?? TOUR_DESTINATIONS.International,
                      "tourDestination"
                    )}
                  </div>
                  {renderDate("activityDate", "Date of Activity")}
                </>
              )}

              {activeTab === "visa" && (
                <div className={`${styles.field} ${styles.visaMessageField}`}>
                  {/* <span className={styles.visaEyebrow}>TRAVEL WITH CONFIDENCE</span> */}
                  <strong>On-Time Visa with Secure Processing</strong>
                  <span>Expert assistance for a smooth visa application journey.</span>
                </div>
              )}

              {activeTab === "forex" && (
                <>
                  {/* <div className={styles.field}>
                    <span className={styles.fieldLabel}>Deliver At</span>
                    {renderDropdown("forexDeliverAt", ["Home Delivery", "Airport Pickup", "Branch Pickup"], "forexDeliverAt")}
                  </div>
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Currency</span>
                    {renderDropdown("forexCurrency", ["USD", "EUR", "GBP", "AED", "SGD", "CAD", "AUD"], "forexCurrency")}
                  </div>
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>Buy</span>
                    {renderDropdown("forexBuy", ["Forex Card", "Currency Notes", "Both"], "forexBuy")}
                  </div>
                  <label className={styles.field}>
                    <span className={styles.fieldLabel}>Forex Amount ({String(values.forexCurrency)})</span>
                    <input
                      className={styles.textInput}
                      type="number"
                      min="1"
                      inputMode="decimal"
                      placeholder="Enter amount in USD"
                      value={String(values.forexAmount ?? "")}
                      onChange={(event) => setValue("forexAmount", event.target.value)}
                    />
                  </label>
                  <div className={`${styles.field} ${styles.conversionField}`}>
                    <span className={styles.fieldLabel}>INR Amount (approx.)</span>
                    <strong>
                      ₹{(
                        Math.max(0, Number(values.forexAmount) || 0) *
                        (FOREX_RATES_INR[String(values.forexCurrency)] ?? 86)
                      ).toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                    </strong>
                    <small>Indicative rate: ₹{FOREX_RATES_INR[String(values.forexCurrency)] ?? 86} per {String(values.forexCurrency)}</small>
                  </div> */}
                </>
              )}

              {activeTab === "travel-insurance" && (
                <>
                  {/* <div className={styles.field}>
                    <span className={styles.fieldLabel}>Travelling To</span>
                    {renderDropdown("insuranceDestination", INSURANCE_DESTINATIONS, "insuranceDestination")}
                  </div>
                  {renderDate("insuranceStartDate", "Start Date")}
                  {renderDate("insuranceEndDate", "End Date", String(values.insuranceStartDate))}
                  <div className={styles.field}>
                    <span className={styles.fieldLabel}>No. of Travellers</span>
                    {renderDropdown("insuranceTravellers", ["1 Traveller", "2 Travellers", "3 Travellers", "4 Travellers", "5 Travellers", "6 Travellers"], "insuranceTravellers")}
                  </div> */}
                </>
              )}

              <button type="submit" className={styles.searchButton}>
                {/* <Search size={18} /> */}
                <span>
                  {activeTab === "flight-status"
                    ? "Search"
                    : activeTab === "flight-booking"
                      ? "Search"
                      : activeTab === "hotels"
                        ? "Search"
                        // : activeTab === "duty-free"
                        //   ? "Search"
                          // : activeTab === "pranaam"
                          //   ? "Search"
                            : "Search"
                  }
                </span>
                {/* <ArrowRight size={18} /> */}
              </button>
              {/* <button type="submit" className={styles.searchButton}>
              <Search size={18} />
              <span>
                {activeTab === "flight-status"
                  ? "Search"
                  : activeTab === "flight-booking"
                    ? "Search Flights"
                    : activeTab === "hotels"
                      ? "Search Hotels"
                      : activeTab === "duty-free"
                        ? "Explore Duty Free"
                        : activeTab === "pranaam"
                          ? "Book Now"
                          : "Search"
                }
              </span>
              <ArrowRight size={18} />
            </button> */}
            </form>
          </div>
        </div>
      </section>

    </div>
  );
};

export default SearchBarAllOptions;
