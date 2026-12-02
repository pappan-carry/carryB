import React, { useState, useEffect } from "react";
import { useLenis } from "lenis/react";
import Logo from "../assets/logo/CarryB-Logo.svg";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useLenis();

  const menuItems = [
    { name: "Home", id: "home" },
    { name: "Products", id: "Products" },
    { name: "About", id: "About" },
    { name: "Why Choose Us", id: "why-choose-us" },
    { name: "Contact", id: "Contact" },
  ];

  const HEADER_HEIGHT = "h-[56px] md:h-[44px] lg:h-[48px] xl:h-[60px]";

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full ${HEADER_HEIGHT} px-4 md:px-6 lg:px-8 flex items-center justify-between bg-[#F5F5F5] z-50`}
      >
        <a
          href="#home"
          draggable={false}
          onClick={(e) => {
            e.preventDefault();
            if (menuOpen) setMenuOpen(false);
            if (window.scrollY <= 0) return;

            if (lenis) {
              lenis.scrollTo(0);
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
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

        {menuItems.map((item) => (
          <a
            key={item.name}
            href={`#${item.id}`}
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
          onClick={() => setMenuOpen((prev) => !prev)}
          className="ml-auto flex flex-col gap-1.5 p-1 md:ml-0"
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

      <div className={HEADER_HEIGHT} />

      <div
        className={`fixed left-0 right-0 top-[56px] md:top-[44px] lg:top-[48px] xl:top-[60px] z-40 bg-[#F5F5F5] transition-all duration-500 ease-in-out ${
          menuOpen
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex min-h-[75vh] flex-col justify-between">
          <div className="flex flex-1 flex-col items-center justify-center gap-2">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="relative overflow-hidden cursor-pointer group px-2 block"
              >
                <p className="text-[40px] sm:text-[50px] md:text-[38px] lg:text-[44px] xl:text-[50px] font-bold leading-[1.1] tracking-[-0.03em] text-[#090909] transition-transform duration-200 group-hover:-translate-y-full">
                  {item.name}
                </p>

                <p className="absolute left-0 top-0 text-[40px] sm:text-[50px] md:text-[38px] lg:text-[44px] xl:text-[50px] font-bold leading-[1.1] tracking-[-0.03em] text-[#090909] translate-y-full transition-transform duration-200 group-hover:translate-y-0 px-2">
                  {item.name}
                </p>
              </a>
            ))}
          </div>

          <div className="px-4 md:px-8 pb-6 text-sm text-[#090909]">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col gap-1">
                <p>(312) 555-2468</p>
                <p className="font-semibold underline underline-offset-4 cursor-pointer">
                  hello@thecyntax.com
                </p>
              </div>

              <div className="flex gap-6 text-xs md:text-sm">
                <p className="cursor-pointer">Privacy Policy</p>
                <p className="cursor-pointer">Terms of Service</p>
              </div>

              <div className="text-xs md:text-sm">
                © {new Date().getFullYear()} The Cyntax
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
