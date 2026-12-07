
"use client";

import React from "react";
import SearchBarAllOptions from "./SearchBarAllOptions/SearchBarAllOptions";

interface SearchBarNewProps {
  searchMode?: string;
}

const SearchBarNew: React.FC<SearchBarNewProps> = ({
  searchMode,
}) => {
  const defaultOption =
    searchMode === "Flights"
      ? "flight-booking"
      : searchMode === "Hotels"
      ? "hotels"
      : searchMode === "DutyFree"
      ? "duty-free"
      : searchMode === "Pranaam"
      ? "pranaam"
      : "flight-status";

  return (
    <div>
      <SearchBarAllOptions
        defaultOption={defaultOption}
        onSearch={(option, values) => {
          console.log("Selected service:", option);
          console.log("Search values:", values);
        }}
      />
    </div>
  );
};

export default SearchBarNew;
