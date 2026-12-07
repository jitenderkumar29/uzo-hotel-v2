"use client";
import React from "react";

import { useSearchParams } from "next/navigation";
import Header from "@/components/Headers/Header/Header";
import SearchBarMultiple from "@/components/SearchBarMultiple/SearchBarMultiple";
import FooterUzo from "@/components/FooterUzo/FooterUzo";
import HeaderTop from "@/components/Headers/HeaderTop/HeaderTop";
import "./Book.module.css"
import { HotelSearchProvider } from "@/app/Context/HotelSearchContext";
import SearchBarNew from "@/components/SearchBarNew/SearchBarNew";

const Book: React.FC = () => {
  const searchParams = useSearchParams();
  const searchMode = searchParams?.get("searchMode") ?? undefined;
  // console.log("searchMode in book");
  // console.log(searchMode);

  return (
    <>
      <Header />
      <HeaderTop />
      <div className="searchBarBody">
        <HotelSearchProvider>
          {/* <SearchBarNew searchMode={searchMode} /> */}
          <SearchBarMultiple searchMode={searchMode} />
        </HotelSearchProvider>
      </div>

      <FooterUzo />
    </>
  );
};

export default Book;