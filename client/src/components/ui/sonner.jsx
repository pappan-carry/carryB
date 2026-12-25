import React, { useEffect, useState } from "react";
import { Toaster as Sonner } from "sonner";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  Loader2,
} from "lucide-react";

const Toaster = ({ style, ...props }) => {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 640px)").matches
      : true,
  );
  const [viewportTop, setViewportTop] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 640px)");
    setIsDesktop(mediaQuery.matches);

    const handleChange = (e) => setIsDesktop(e.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
    } else {
      mediaQuery.addListener(handleChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleChange);
      } else {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, []);

  useEffect(() => {
    if (isDesktop || typeof window === "undefined" || !window.visualViewport) {
      setViewportTop(0);
      return;
    }

    const vv = window.visualViewport;
    const syncViewportTop = () => {
      setViewportTop(Math.max(0, Math.round(vv.offsetTop)));
    };

    syncViewportTop();
    vv.addEventListener("resize", syncViewportTop);
    vv.addEventListener("scroll", syncViewportTop);

    return () => {
      vv.removeEventListener("resize", syncViewportTop);
      vv.removeEventListener("scroll", syncViewportTop);
    };
  }, [isDesktop]);

  const mobileTopOffset = `calc(${16 + viewportTop}px + env(safe-area-inset-top, 0px))`;

  const responsiveStyle = isDesktop
    ? {
        "--width": "360px",
        zIndex: 99999,
      }
    : {
        top: mobileTopOffset,
        left: "50%",
        right: "auto",
        transform: "translateX(-50%)",
        width: "min(calc(100vw - 32px), 336px)",
        "--width": "min(calc(100vw - 32px), 336px)",
        zIndex: 99999,
      };

  return (
    <Sonner
      position={isDesktop ? "bottom-right" : "top-center"}
      visibleToasts={1}
      closeButton
      offset={
        isDesktop ? { bottom: "20px", right: "20px" } : { top: mobileTopOffset }
      }
      mobileOffset={{ top: mobileTopOffset, left: "0px", right: "0px" }}
      style={{ ...responsiveStyle, ...style }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "group flex w-full items-start gap-2.5 rounded-2xl border border-[#DCEBFA] bg-white/95 py-2.5 pl-3 pr-9 text-[#0B2239] shadow-xl shadow-[#0A2540]/10 backdrop-blur-md data-[type=loading]:items-center sm:gap-3 sm:py-3.5 sm:pl-4 sm:pr-10",
          content: "min-w-0 flex-1 break-words",
          title:
            "text-[13px] font-bold leading-tight text-[#0B2239] sm:text-sm sm:leading-snug",
          description:
            "mt-0.5 text-[11.5px] leading-snug text-[#475569] sm:text-xs sm:leading-relaxed",
          icon: "relative mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DCEBFA]/70 text-[#1883D8] group-data-[type=error]:bg-rose-100 group-data-[type=loading]:mt-0 group-data-[type=loading]:bg-[#1883D8]/12 group-data-[type=warning]:bg-amber-100 sm:h-8 sm:w-8 sm:rounded-xl [&_.sonner-loader]:!static [&_.sonner-loader]:!transform-none [&_.sonner-loading-wrapper]:!static [&_.sonner-loading-wrapper]:!inset-auto [&_.sonner-loading-wrapper]:!transform-none",
          closeButton:
            "absolute right-2 top-2 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#DCEBFA] bg-white/90 text-[#475569] shadow-xs transition-colors hover:border-[#1883D8] hover:text-[#1883D8] group-data-[type=loading]:top-1/2 group-data-[type=loading]:-translate-y-1/2 sm:right-3 sm:top-3",
          actionButton:
            "mt-2 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#0A2540] px-3 py-1 text-[11.5px] font-semibold text-white transition-colors hover:bg-[#1883D8] sm:px-3.5 sm:py-1.5 sm:text-xs",
          cancelButton:
            "mt-2 inline-flex cursor-pointer items-center justify-center rounded-full border border-[#DCEBFA] bg-[#F4F8FC] px-3 py-1 text-[11.5px] font-semibold text-[#0B2239] transition-colors hover:border-[#1883D8] hover:text-[#1883D8] sm:px-3.5 sm:py-1.5 sm:text-xs",
          success: "!border-[#1883D8]/35 !bg-[#F4F8FC]/95",
          error: "!border-rose-200 !bg-rose-50/95",
          warning: "!border-[#FACC15]/60 !bg-amber-50/95",
          info: "!border-[#DCEBFA] !bg-white/95",
          loading: "!border-[#1883D8]/30 !bg-[#F4F8FC]/95",
        },
      }}
      icons={{
        success: (
          <CheckCircle2 className="h-3.5 w-3.5 text-[#1883D8] sm:h-4 sm:w-4" />
        ),
        error: (
          <AlertCircle className="h-3.5 w-3.5 text-rose-600 sm:h-4 sm:w-4" />
        ),
        warning: (
          <AlertTriangle className="h-3.5 w-3.5 text-amber-600 sm:h-4 sm:w-4" />
        ),
        info: <Info className="h-3.5 w-3.5 text-[#1883D8] sm:h-4 sm:w-4" />,
        loading: (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#1883D8] sm:h-4 sm:w-4" />
        ),
      }}
      {...props}
    />
  );
};

export { Toaster };
