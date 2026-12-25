"use client";

import { FC } from "react";
import { usePathname } from "next/navigation";

import HomePage from "@/pages/HomePage/HomePage";
import Book from "@/pages/Book/Book";
// import HotelBooking from "@/pages/HotelBooking/HotelBooking";

interface Page {
  Link: string;
  View: React.ComponentType;
}

const AppRoutes: FC = () => {
  const pathname = usePathname();

  const pages: Page[] = [
    { Link: "/", View: HomePage },
    { Link: "/book", View: Book },
    // { Link: "/hotelBooking", View: HotelBooking },
  ];

  const matchedPage = pages.find((page) => page.Link === pathname);

  const View = matchedPage?.View ?? (() => <div>404 - Page Not Found</div>);

  return <View />;
};

export default AppRoutes;