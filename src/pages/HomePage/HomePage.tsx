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
import ImagePagination from "@/components/ImagePagination/ImagePagination";
import ImagePaginationTwo from "@/components/ImagePaginationTwo/ImagePaginationTwo";
import ImagePaginationThree from "@/components/ImagePaginationThree/ImagePaginationThree";
import HeroVideo from "@/components/Home/HeroVideo/HeroVideo";
import HeaderTrans from "@/components/Headers/HeaderTrans/HeaderTrans";
import HeaderTopTrans from "@/components/Headers/HeaderTopTrans/HeaderTopTrans";
import WelcomeVideoZymbola from "@/components/VideoPlayers/WelcomeVideoZymbola/WelcomeVideoZymbola";
import DiscoverWorld from "@/components/Home/DiscoverWorld/DiscoverWorld";
import TravelTheWorld from "@/components/Home/TravelTheWorld/TravelTheWorld";

const HomePage = () => {
  return (
    <div>
      <HotelSearchProvider>
        <DetailsHotels />
        <HeaderTrans />
        <HeaderTopTrans />

        <HeroVideo videoSrc="/videos/ZYMBOLA.mp4" />

        <AddOnsImageSlide />
        <HeroGallery />
        <ImagePagination />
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
        {/* <SpritualDestination /> */}
        {/* <ImageLayouts /> */}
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