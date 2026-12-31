"use client";

import AddOns from "@/components/Home/AddOnsDesigns/AddOns/AddOns";
import AddOns2 from "@/components/Home/AddOnsDesigns/AddOns2/AddOns2";
import AddOnsImageSlide from "@/components/Home/AddOnsDesigns/AddOnsImageSlide/AddOnsImageSlide";
import FooterStates from "@/components/FooterUzo/FooterStates/FooterStates";
import FooterUzo from "@/components/FooterUzo/FooterUzo";
import HeroGallery from "@/components/HeroGallery/HeroGallery";
import InternationalDestination from "@/components/Home/InternationalDestination/InternationalDestination";
import PopularDestination from "@/components/Home/PopularDestination/PopularDestination";
import VideoCard from "@/components/VideoCard/VideoCard";
import DetailsHotels from "@/components/DetailsHotels/DetailsHotels";
import { HotelSearchProvider } from "@/app/Context/HotelSearchContext";
import ImagePaginationTwo from "@/components/ImagePaginationTwo/ImagePaginationTwo";
import ImagePaginationThree from "@/components/ImagePaginationThree/ImagePaginationThree";
import HeroVideo from "@/components/Home/HeroVideo/HeroVideo";
import HeaderTrans from "@/components/Headers/HeaderTrans/HeaderTrans";
import HeaderTopTrans from "@/components/Headers/HeaderTopTrans/HeaderTopTrans";
import WelcomeVideoZymbola from "@/components/VideoPlayers/WelcomeVideoZymbola/WelcomeVideoZymbola";
import DiscoverWorld from "@/components/Home/DiscoverWorld/DiscoverWorld";
import TravelTheWorld from "@/components/Home/TravelTheWorld/TravelTheWorld";
import { useLayoutEffect } from "react";
import ImagePaginationNew from "@/components/Home/ImagePaginationNew/ImagePaginationNew";

// Keep your existing imports...

const HomePage = () => {
  useLayoutEffect(() => {
    const STORAGE_KEY = "home-page-scroll-position";

    // Let our code control scroll restoration.
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    let restoreFrame = 0;
    let saveFrame = 0;
    let cancelled = false;

    // Save scroll position continuously.
    const saveScrollPosition = () => {
      if (saveFrame) return;

      saveFrame = requestAnimationFrame(() => {
        sessionStorage.setItem(
          STORAGE_KEY,
          String(window.scrollY)
        );

        saveFrame = 0;
      });
    };

    window.addEventListener("scroll", saveScrollPosition, {
      passive: true,
    });

    const savedPosition = sessionStorage.getItem(STORAGE_KEY);
    const targetY = savedPosition ? Number(savedPosition) : 0;

    // Restore after the document has enough height.
    const restoreScroll = () => {
      if (cancelled) return;

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      // Wait if the page has not finished rendering enough content.
      if (maxScroll < targetY) {
        restoreFrame = requestAnimationFrame(restoreScroll);
        return;
      }

      window.scrollTo({
        top: targetY,
        left: 0,
        behavior: "instant",
      });

      sessionStorage.removeItem(STORAGE_KEY);
    };

    const startRestoration = () => {
      cancelAnimationFrame(restoreFrame);

      restoreFrame = requestAnimationFrame(() => {
        restoreFrame = requestAnimationFrame(restoreScroll);
      });
    };

    if (document.readyState === "complete") {
      startRestoration();
    } else {
      window.addEventListener("load", startRestoration, {
        once: true,
      });
    }

    return () => {
      cancelled = true;

      window.removeEventListener("scroll", saveScrollPosition);
      window.removeEventListener("load", startRestoration);

      cancelAnimationFrame(restoreFrame);
      cancelAnimationFrame(saveFrame);

      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  return (
    <div>
      <HotelSearchProvider>
        <DetailsHotels />
        <HeaderTrans />
        <HeaderTopTrans />

        <HeroVideo videoSrc="/videos/ZYMBOLA.mp4" />

        <AddOnsImageSlide />
        <HeroGallery />
        {/* <ImagePagination /> */}
        <ImagePaginationNew />

        <WelcomeVideoZymbola
          title=""
          titleHighlight=""
          subtitle=""
          videoSrc="/videos/zymbola_home_video.mp4"
          logoSrc="/icons/logo_video.png"
          appStoreLink="/"
          playStoreLink="/"
          className="custom-hero"
          muted={true}
          showLogo={false}
          showAppStore={false}
          showPlayStore={false}
        />

        <ImagePaginationThree />
        <AddOns2 />
        <ImagePaginationTwo />
        <PopularDestination />
        <InternationalDestination />
        <DiscoverWorld />

        <TravelTheWorld
          title="Travel"
          highlightText="the world. Spend less."
          onCountryChange={(countryId) => {
            console.log("Selected country:", countryId);
          }}
          onDestinationClick={(destination) => {
            console.log("Selected destination:", destination.name);
          }}
        />

        <AddOns />
        <VideoCard />
        <FooterStates />
        <FooterUzo />
      </HotelSearchProvider>
    </div>
  );
};

export default HomePage;