import React, { useState, useRef, useEffect } from "react";
import HeroVideo from "../../../assets/videos/Hero.mp4";
import HeroMobileVideo from "../../../assets/videos/bg-hero-mobile.mp4";
import HeroBgImg from "../../../assets/images/hero-fallback.jpg";

const Hero = () => {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 1024px)").matches
      : true,
  );
  const [videoError, setVideoError] = useState(false);
  const [mediaLoaded, setMediaLoaded] = useState(false);
  const videoRef = useRef(null);

  const currentVideo = isDesktop ? HeroVideo : HeroMobileVideo;

  // Sync video source with desktop/mobile viewport
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const handleBreakpointChange = (e) => {
      setIsDesktop(e.matches);
      setVideoError(false);
      setMediaLoaded(false);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleBreakpointChange);
    } else {
      mediaQuery.addListener(handleBreakpointChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleBreakpointChange);
      } else {
        mediaQuery.removeListener(handleBreakpointChange);
      }
    };
  }, []);

  // Enforce muted autoplay, handle cached readiness, and resume on tab focus
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;

    if (video.readyState >= 3) {
      setMediaLoaded(true);
    }

    video.play().catch(() => {});

    const handleVisibilityChange = () => {
      if (!document.hidden && video.paused) {
        video.play().catch(() => {});
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [currentVideo]);

  // Restart video if the native loop event stalls
  const handleEnded = () => {
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  };

  return (
    <div id="home" className="m-2 mt-0">
      <section className="relative h-[calc(100svh-56px-8px)] md:h-[calc(100svh-44px-8px)] lg:h-[calc(100vh-48px-8px)] xl:h-[calc(100vh-60px-8px)] overflow-hidden rounded-2xl bg-[#070707]">
        {/* Fallback image */}
        <img
          src={HeroBgImg}
          alt="Hero Background"
          loading="eager"
          decoding="async"
          className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        />

        {!videoError && (
          <video
            key={currentVideo}
            ref={videoRef}
            src={currentVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            poster={HeroBgImg}
            onLoadedData={() => setMediaLoaded(true)}
            onCanPlay={() => setMediaLoaded(true)}
            onError={() => setVideoError(true)}
            onEnded={handleEnded}
            className={`absolute inset-0 z-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out will-change-[opacity] ${
              mediaLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/10" />
      </section>
    </div>
  );
};

export default Hero;
