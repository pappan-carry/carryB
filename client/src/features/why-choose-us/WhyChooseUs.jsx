import React from "react";
import Hero from "./components/Hero";
import ManufacturingFacility from "./components/ManufacturingFacility";
import WhyChooseAccordion from "./components/WhyChooseAccordion";
import Gallery from "./components/Gallery";

const DEFAULT_CORPORATE_FILM = {
  videoSrc:
    "https://res.cloudinary.com/wegs4bkr/video/upload/f_auto,q_auto/v1798028455/Carryb_Corperate_Film_for_website.mp4",
  posterSrc:
    "https://res.cloudinary.com/wegs4bkr/video/upload/so_0,f_auto,q_auto/v1798028455/Carryb_Corperate_Film_for_website.jpg",
  title: "CarryB Corporate Film",
  subtitle:
    "Inside our Udumalpet & Madathikulam automated manufacturing facility",
};

const WhyChooseUsSection = ({
  videoSrc = DEFAULT_CORPORATE_FILM.videoSrc,
  posterSrc = DEFAULT_CORPORATE_FILM.posterSrc,
  filmTitle = DEFAULT_CORPORATE_FILM.title,
  filmSubtitle = DEFAULT_CORPORATE_FILM.subtitle,
  facilityImageSrc,
  galleryItems,
  galleryContent = null,
}) => {
  const handleSmoothScroll = (event, targetId) => {
    try {
      const target = document.getElementById(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch {
      // Fallback to native browser anchor behavior
    }
  };

  return (
    <section
      id="why-choose-us"
      aria-label="Why Choose Us and Manufacturing Facility"
      className="relative w-full overflow-x-clip text-[#0B2239]"
    >
      <Hero
        videoSrc={videoSrc}
        posterSrc={posterSrc}
        filmTitle={filmTitle}
        filmSubtitle={filmSubtitle}
        onExploreClick={(e) =>
          handleSmoothScroll(e, "manufacturing-facility-overview")
        }
      />
      <ManufacturingFacility facilityImageSrc={facilityImageSrc} />
      <Gallery galleryItems={galleryItems} galleryContent={galleryContent} />
      <WhyChooseAccordion />
    </section>
  );
};

export default WhyChooseUsSection;
