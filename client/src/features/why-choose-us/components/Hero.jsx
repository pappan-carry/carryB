import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, Film, Pause, Play, Volume2, VolumeX } from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1];

const DEFAULT_VIDEO_SRC =
  "https://res.cloudinary.com/wegs4bkr/video/upload/f_auto,q_auto/v1798028455/Carryb_Corperate_Film_for_website.mp4";
const DEFAULT_POSTER_SRC =
  "https://res.cloudinary.com/wegs4bkr/video/upload/so_0,f_auto,q_auto/v1798028455/Carryb_Corperate_Film_for_website.jpg";

/**
 * Band 1: Full-Screen Corporate Film Video Hero
 */
const Hero = ({
  videoSrc,
  posterSrc,
  filmTitle = "CarryB Corporate Film",
  filmSubtitle = "Step inside our automated packaging facility to see how sustainable paper bags are crafted at scale.",
  onExploreClick,
}) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);

  const activeVideoSrc = videoSrc || DEFAULT_VIDEO_SRC;
  const activePosterSrc = posterSrc || DEFAULT_POSTER_SRC;
  const showVideo = Boolean(activeVideoSrc) && !hasVideoError;

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handlePlay = async () => {
    const video = videoRef.current;
    if (!video || hasVideoError) return;

    try {
      video.muted = isMuted;
      await video.play();
      setIsPlaying(true);
      setHasStarted(true);
    } catch {
      // Fallback if browser policy blocks unmuted playback
      try {
        video.muted = true;
        setIsMuted(true);
        await video.play();
        setIsPlaying(true);
        setHasStarted(true);
      } catch {
        setHasVideoError(true);
      }
    }
  };

  const handlePause = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    setIsPlaying(false);
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = next;
      }
      return next;
    });
  };

  return (
    <div className="m-2 mt-0">
      <div className="relative flex h-[calc(100svh-56px-8px)] w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#0A2540] text-white md:h-[calc(100svh-44px-8px)] lg:h-[calc(100vh-48px-8px)] xl:h-[calc(100vh-60px-8px)]">
        {/* Full-Screen Video Layer with Graceful Fallback */}
        {showVideo ? (
          <video
            ref={videoRef}
            src={activeVideoSrc}
            poster={activePosterSrc}
            muted={isMuted}
            playsInline
            preload="metadata"
            onPlay={() => {
              setIsPlaying(true);
              setHasStarted(true);
            }}
            onPause={() => setIsPlaying(false)}
            onEnded={() => {
              setIsPlaying(false);
              setHasStarted(false);
            }}
            onError={() => setHasVideoError(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden bg-[#081D33]"
          >
            {activePosterSrc && (
              <img
                src={activePosterSrc}
                alt=""
                className="h-full w-full object-cover opacity-55"
              />
            )}

            <div
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(220,235,250,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(220,235,250,0.06) 1px, transparent 1px)",
                backgroundSize: "64px 64px",
              }}
              className="absolute inset-0"
            />

            <span className="pointer-events-none absolute left-5 top-20 h-8 w-8 border-l-2 border-t-2 border-white/25 sm:left-10 sm:h-12 sm:w-12" />
            <span className="pointer-events-none absolute right-5 top-20 h-8 w-8 border-r-2 border-t-2 border-white/25 sm:right-10 sm:h-12 sm:w-12" />
            <span className="pointer-events-none absolute bottom-20 left-5 h-8 w-8 border-b-2 border-l-2 border-white/25 sm:left-10 sm:h-12 sm:w-12" />
            <span className="pointer-events-none absolute bottom-20 right-5 h-8 w-8 border-b-2 border-r-2 border-white/25 sm:right-10 sm:h-12 sm:w-12" />
          </div>
        )}

        {/* Flat Color Overlay (fades away while playing for an unobstructed view) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-[#0A2540]/55 transition-opacity duration-500 ${
            isPlaying ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Hero Overlay Content (hidden while video is playing) */}
        <AnimatePresence>
          {!isPlaying && (
            <motion.div
              key="hero-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: easeOutExpo }}
              className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-8 lg:p-10"
            >
              {/* Top Status Row (only shows fallback notice if video fails) */}
              <div className="flex w-full justify-end">
                {!showVideo && (
                  <div className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#DCEBFA]/45 bg-[#0A2540]/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DCEBFA] backdrop-blur-md">
                    <Film
                      className="h-3.5 w-3.5 text-[#1883D8]"
                      aria-hidden="true"
                    />
                    <span>Video unavailable · Check source</span>
                  </div>
                )}
              </div>

              {/* Center Corporate Film Title + Play Video Trigger */}
              <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, ease: easeOutExpo }}
                  className="text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl"
                >
                  {filmTitle}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: easeOutExpo }}
                  className="mt-4 max-w-xl text-sm leading-relaxed text-[#DCEBFA]/85 sm:text-base lg:text-lg"
                >
                  {filmSubtitle}
                </motion.p>

                {/* CarryB Play / Resume Video Button */}
                <motion.button
                  type="button"
                  onClick={handlePlay}
                  disabled={!showVideo}
                  initial={{ opacity: 0, scale: 0.94, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  whileHover={showVideo ? { scale: 1.04, y: -1 } : undefined}
                  whileTap={showVideo ? { scale: 0.96 } : undefined}
                  transition={{
                    duration: 0.55,
                    delay: 0.16,
                    ease: easeOutExpo,
                  }}
                  className="group mt-8 inline-flex cursor-pointer items-center gap-3.5 rounded-full bg-[#1883D8] py-2 pl-2 pr-7 text-sm font-semibold text-white shadow-xl shadow-[#1883D8]/30 transition-colors duration-300 hover:bg-[#136eb7] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#DCEBFA]/50 disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"
                >
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0A2540] shadow-md transition-transform duration-300 group-hover:scale-105 group-hover:text-[#1883D8]">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 animate-ping rounded-full bg-white/40 opacity-50"
                    />
                    <Play
                      className="relative ml-0.5 h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  </span>
                  <span>{hasStarted ? "Resume Video" : "Play Video"}</span>
                </motion.button>
              </div>

              {/* Bottom Anchor Action */}
              <div className="flex w-full justify-end">
                <motion.a
                  href="#manufacturing-facility-overview"
                  onClick={onExploreClick}
                  whileHover={{ y: 2 }}
                  className="group inline-flex items-center gap-2 rounded-full border border-[#DCEBFA]/25 bg-[#0A2540]/50 px-5 py-2.5 text-xs font-semibold text-[#DCEBFA] backdrop-blur-md transition-colors hover:border-[#DCEBFA]/60 hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40 sm:text-sm"
                >
                  <span>Explore Facility</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimal Floating Playback Controls (visible only while video is playing) */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              key="video-controls"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.3, ease: easeOutExpo }}
              className="absolute bottom-6 right-6 z-20 flex items-center gap-2.5 sm:bottom-8 sm:right-8"
            >
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#0A2540]/65 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-black/25 backdrop-blur-md transition-colors duration-200 hover:border-[#DCEBFA] hover:bg-[#1883D8] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40 sm:text-sm"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="h-4 w-4" aria-hidden="true" />
                    <span>Unmute</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                    <span>Mute</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handlePause}
                aria-label="Pause video"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#0A2540]/65 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-black/25 backdrop-blur-md transition-colors duration-200 hover:border-[#DCEBFA] hover:bg-[#1883D8] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1883D8]/40 sm:text-sm"
              >
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>Pause</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/10" />
      </div>
    </div>
  );
};

export default Hero;
