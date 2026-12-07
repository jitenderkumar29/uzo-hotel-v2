"use client";

import styles from "./HomePage.module.scss";

import AddOns from "@/components/AddOns/AddOns";
import AddOns2 from "@/components/AddOns2/AddOns2";
import AddOnsImageSlide from "@/components/AddOnsImageSlide/AddOnsImageSlide";
import FooterStates from "@/components/FooterStates/FooterStates";
import FooterUzo from "@/components/FooterUzo/FooterUzo";
import HeroGallery from "@/components/HeroGallery/HeroGallery";
import ImageLayouts from "@/components/ImageLayouts/ImageLayouts";
import InternationalDestination from "@/components/InternationalDestination/InternationalDestination";
import PopularDestination from "@/components/PopularDestination/PopularDestination";
import SpritualDestination from "@/components/SpritualDestination/SpritualDestination";
import VideoCard from "@/components/VideoCard/VideoCard";
import DetailsHotels from "@/components/DetailsHotels/DetailsHotels";
import { HotelSearchProvider } from "@/app/Context/HotelSearchContext";
import ImagePagination from "@/components/ImagePagination/ImagePagination";
import ImagePaginationTwo from "@/components/ImagePaginationTwo/ImagePaginationTwo";
import ImagePaginationThree from "@/components/ImagePaginationThree/ImagePaginationThree";
import HeroVideo from "@/components/Home/HeroVideo/HeroVideo";
import HeaderTrans from "@/components/Headers/HeaderTrans/HeaderTrans";
import HeaderTopTrans from "@/components/Headers/HeaderTopTrans/HeaderTopTrans";

const HomePage = () => {
  return (
    <div>
      <HotelSearchProvider>
        <DetailsHotels />

        <HeaderTrans />

        <div className={styles.divider} />

        <HeaderTopTrans />

        <HeroVideo videoSrc="/videos/ZYMBOLA.mp4" />

        <AddOnsImageSlide />
        <HeroGallery />
        <ImagePagination />
        <ImagePaginationThree />
        <AddOns2 />
        <ImagePaginationTwo />
        <PopularDestination />
        <InternationalDestination />
        <SpritualDestination />
        <ImageLayouts />
        <AddOns />
        <VideoCard />
        <FooterStates />
        <FooterUzo />
      </HotelSearchProvider>
    </div>
  );
};

export default HomePage;