 "use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Plane,
  Clock3,
  ShoppingBag,
  Handshake,
  Hotel,
  ChevronDown,
  ArrowLeftRight,
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  Plus,
  Minus,
  Check,
  Search,
} from "lucide-react";
import styles from "./SearchBarAllOptions.module.scss";

export type SearchOption =
  | "flight-status"
  | "flight-booking"
  | "duty-free"
  | "pranaam"
  | "hotels";

export type SearchValues = Record<string, string | number | boolean>;

export interface SearchBarAllOptionsProps {
  /** Accepts URL searchMode values such as Flights, Hotels, DutyFree or Pranaam. */
  searchMode?: string;
  /** Can also be set directly to one of the internal tab keys. */
  defaultOption?: SearchOption;
  onSearch?: (option: SearchOption, values: SearchValues) => void;
  className?: string;
  backgroundImage?: string;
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
  "duty-free": { label: "Duty Free", icon: <ShoppingBag size={22} /> },
  pranaam: { label: "Pranaam", icon: <Handshake size={22} /> },
  hotels: { label: "Hotels", icon: <Hotel size={22} /> },
};

const ALL_OPTIONS: SearchOption[] = [
  "flight-status",
  "flight-booking",
  "duty-free",
  "pranaam",
  "hotels",
];

function normalizeSearchMode(mode?: string): SearchOption | undefined {
  if (!mode) return undefined;
  const value = mode.toLowerCase().replace(/[\s_-]/g, "");
  if (value.includes("flightstatus") || value === "status") return "flight-status";
  if (value.includes("flight") || value === "air") return "flight-booking";
  if (value.includes("dutyfree")) return "duty-free";
  if (value.includes("pranaam")) return "pranaam";
  if (value.includes("hotel")) return "hotels";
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

const initialValues: SearchValues = {
  searchBy: "Airport",
  airport: "Mumbai (BOM)",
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
  serviceDate: todayISO(),
  hotelDestination: "",
  checkIn: todayISO(),
  checkOut: tomorrowISO(),
  rooms: 1,
  adults: 2,
  children: 0,
};

type DropdownName =
  | "searchBy"
  | "statusDirection"
  | "tripType"
  | "passengers"
  | "cabinClass"
  | "fareType"
  | "serviceType"
  | "hotelDestination"
  | "hotelGuests"
  | "airport"
  | "serviceAirport"
  | null;

const SearchBarAllOptions: React.FC<SearchBarAllOptionsProps> = ({
  searchMode,
  defaultOption,
  onSearch,
  className,
  backgroundImage,
  hideTabs = false,
  options = ALL_OPTIONS,
  locations = [
    "Delhi (DEL)",
    "Mumbai (BOM)",
    "Bengaluru (BLR)",
    "Hyderabad (HYD)",
    "Chennai (MAA)",
    "Kolkata (CCU)",
    "Goa (GOI)",
    "London (LHR)",
  ],
}) => {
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

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenDropdown(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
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

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    setOpenDropdown(null);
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
              className={`${styles.dropdownItem} ${
                values[keyName] === item ? styles.selectedItem : ""
              }`}
              onClick={() => {
                setValue(keyName, item);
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

  const formClass =
    activeTab === "flight-status"
      ? styles.statusForm
      : activeTab === "flight-booking"
      ? styles.flightForm
      : activeTab === "hotels"
      ? styles.hotelForm
      : styles.pranaamForm;

  return (
    <section
      className={`${styles.searchSection} ${className ?? ""}`}
      style={
        backgroundImage
          ? { backgroundImage: `linear-gradient(90deg, rgba(25,12,91,.84), rgba(25,12,91,.38)), url("${backgroundImage}")` }
          : undefined
      }
    >
      <div className={styles.inner}>
        {!hideTabs && (
          <nav className={styles.tabs} aria-label="Booking services">
            {options.map((option) => (
              <button
                type="button"
                key={option}
                className={`${styles.tab} ${
                  activeTab === option ? styles.activeTab : ""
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
                <div className={styles.field}>
                  <span className={styles.fieldLabel}>Search By</span>
                  {renderDropdown("searchBy", ["Airport", "Route", "Flight Number"], "searchBy")}
                </div>
                {renderLocation("airport", "Airport / City", "airport")}
                <div className={styles.field}>
                  <span className={styles.fieldLabel}>Departure or Arrival</span>
                  {renderDropdown("statusDirection", ["Arrivals", "Departures"], "statusDirection")}
                </div>
                {renderDate("statusDate", "Date")}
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
                <div className={styles.field}>
                  <span className={styles.fieldLabel}>Passengers</span>
                  {renderPassengers()}
                </div>
                <div className={styles.field}>
                  <span className={styles.fieldLabel}>Cabin Class</span>
                  {renderDropdown("cabinClass", ["Economy", "Premium Economy", "Business", "First"], "cabinClass")}
                </div>
                <div className={styles.field}>
                  <span className={styles.fieldLabel}>Fare Type</span>
                  {renderDropdown("fareType", ["Regular", "Student", "Senior Citizen", "Armed Forces"], "fareType")}
                </div>
              </>
            )}

            {(activeTab === "duty-free" || activeTab === "pranaam") && (
              <>
                <div className={styles.field}>
                  <span className={styles.fieldLabel}>Service</span>
                  {renderDropdown(
                    "serviceType",
                    activeTab === "duty-free"
                      ? ["Shop Duty Free", "Pre-order", "Arrivals", "Departures"]
                      : ["Departure Assistance", "Arrival Assistance", "Transit Assistance"],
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
            )}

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

            <button type="submit" className={styles.searchButton}>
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
                  : "Book Pranaam"}
              </span>
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>
      <div className={styles.belowContent} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </section>
  );
};

export default SearchBarAllOptions;
