import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLenis } from "lenis/react";
import Logo from "../assets/logo/CarryB-Logo.svg";
import HamburgerMenu from "./HamburgerMenu";

const MENU_ITEMS = [
  { name: "Home", id: "home", path: "/" },
  { name: "Products", id: "Products", path: "/our-products" },
  { name: "About", id: "About", path: "/about" },
  { name: "Why Choose Us", id: "why-choose-us", path: "/why-choose-us" },
  { name: "Contact", id: "Contact", path: "/contact" },
];

const HEADER_HEIGHT = "h-[56px] md:h-[44px] lg:h-[48px] xl:h-[60px]";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef(null);
  const lenis = useLenis();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const headerEl = headerRef.current;

    if (menuOpen) {
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;

      lenis?.stop();
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";

      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
        if (headerEl) headerEl.style.paddingRight = `${scrollbarWidth}px`;
      }
    } else {
      lenis?.start();
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.body.style.paddingRight = "";
      if (headerEl) headerEl.style.paddingRight = "";
    }

    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.body.style.paddingRight = "";
      if (headerEl) headerEl.style.paddingRight = "";
    };
  }, [menuOpen, lenis]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const handleScrollToSection = (event, id, path) => {
    if (menuOpen) setMenuOpen(false);

    try {
      if (path) {
        event.preventDefault();
        if (pathname !== path) {
          navigate(path);
          return;
        }
        if (window.scrollY <= 0) return;

        requestAnimationFrame(() => {
          lenis?.start();
          if (lenis) {
            lenis.scrollTo(0);
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
        return;
      }

      if (pathname !== "/") {
        event.preventDefault();
        navigate(`/#${id}`);
        return;
      }

      const target = document.getElementById(id);
      if (target) {
        event.preventDefault();
        const headerOffset = -(headerRef.current?.offsetHeight || 60);

        requestAnimationFrame(() => {
          lenis?.start();
          if (lenis) {
            lenis.scrollTo(target, { offset: headerOffset });
          } else {
            const top =
              target.getBoundingClientRect().top + window.scrollY + headerOffset;
            window.scrollTo({ top, behavior: "smooth" });
          }
        });
      }
    } catch {
      // Fallback to default anchor navigation
    }
  };

  return (
    <>
      <div
        ref={headerRef}
        className={`fixed top-0 left-0 w-full ${HEADER_HEIGHT} z-50 transition-colors duration-300 ${
          isScrolled && !menuOpen
            ? "bg-[#F5F5F5]/70 backdrop-blur-md"
            : "bg-[#F5F5F5]"
        }`}
      >
        <header className="h-full w-full px-4 md:px-6 lg:px-8 flex items-center justify-between">
          <a
            href="/"
            draggable={false}
            onClick={(e) => handleScrollToSection(e, "home", "/")}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            onCopy={(e) => e.preventDefault()}
            aria-label="CarryB Home"
            className="relative inline-flex items-center cursor-pointer select-none rounded-lg [-webkit-touch-callout:none] [-webkit-user-drag:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1883D8]"
          >
            <img
              src={Logo}
              alt="CarryB Logo"
              draggable={false}
              className="pointer-events-none h-9 w-auto select-none object-contain [-webkit-touch-callout:none] [-webkit-user-drag:none] md:h-8 lg:h-10 xl:h-10"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 z-10 select-none"
            />
          </a>

          {MENU_ITEMS.map((item) => (
            <a
              key={item.name}
              href={item.path || `#${item.id}`}
              onClick={(e) => handleScrollToSection(e, item.id, item.path)}
              tabIndex={menuOpen ? -1 : 0}
              className={`hidden md:block whitespace-nowrap md:text-[12px] lg:text-[13px] xl:text-[16px] cursor-pointer font-semibold text-[#090909] tracking-[-0.03em]
              transition-opacity duration-300 ease-in-out
              ${
                menuOpen
                  ? "opacity-0 pointer-events-none"
                  : "opacity-100 delay-150"
              }`}
            >
              {item.name}
            </a>
          ))}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="hamburger-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="ml-auto flex flex-col gap-1.5 p-1 md:ml-0 cursor-pointer"
          >
            <span
              className={`block h-0.5 w-8 md:w-7 lg:w-8 bg-black transition-all duration-300 ${
                menuOpen ? "translate-y-1 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-8 md:w-7 lg:w-8 bg-black transition-all duration-300 ${
                menuOpen ? "-translate-y-1 -rotate-45" : ""
              }`}
            />
          </button>
        </header>
      </div>

      <div className={HEADER_HEIGHT} />

      <HamburgerMenu
        menuOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleScrollToSection}
        menuItems={MENU_ITEMS}
      />
    </>
  );
};

export default Header;
