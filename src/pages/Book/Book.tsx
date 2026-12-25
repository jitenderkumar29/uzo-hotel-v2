"use client";

import React from "react";
import { useSearchParams } from "next/navigation";

import FooterUzo from "@/components/FooterUzo/FooterUzo";
import "./Book.module.css";
import { HotelSearchProvider } from "@/app/Context/HotelSearchContext";
import SearchBarNew from "@/components/SearchBarNew/SearchBarNew";
import HeaderTrans from "@/components/Headers/HeaderTrans/HeaderTrans";
import HeaderTopTrans from "@/components/Headers/HeaderTopTrans/HeaderTopTrans";
import styles from "./Book.module.css";

const Book: React.FC = () => {
  const searchParams = useSearchParams();
  const searchMode = searchParams?.get("searchMode") ?? undefined;

return (
  <>
    <HeaderTrans />
    <HeaderTopTrans />

    <main className={styles.searchBarBody}>
      <HotelSearchProvider>
        <SearchBarNew searchMode={searchMode} />
      </HotelSearchProvider>
    </main>
<div className={styles.footerCont}></div>
    <FooterUzo />
  </>
);
};

export default Book;