import React from "react";
import { ArrowUpRight } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

const HamburgerMenu = ({ menuOpen, onClose, onNavigate, menuItems }) => {
  const handleLinkClick = (event, id, path) => {
    if (onNavigate) {
      onNavigate(event, id, path);
      return;
    }
    onClose();
  };

  return (
    <>
      {/* Backdrop overlay for the visible area below the drawer */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-[#0B2239]/20 backdrop-blur-[2px] transition-opacity duration-500 ease-in-out ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        id="hamburger-menu"
        aria-hidden={!menuOpen}
        className={`fixed left-0 right-0 top-0 z-40 overflow-hidden border-b border-[#DCEBFA] bg-gradient-to-b from-[#F5F5F5] via-[#F4F8FC] to-[#E8F3FD] pt-[56px] transition-[translate,opacity] duration-500 ease-in-out md:pt-[44px] lg:pt-[48px] xl:pt-[60px] ${
          menuOpen
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
        }`}
      >
        {/* Subtle Ambient Brand Glow matching CarryB's soft sky palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/2 h-[280px] w-[620px] -translate-x-1/2 rounded-full bg-[#1883D8]/[0.08] blur-3xl"
        />

        <div className="relative z-10 mx-auto flex min-h-[75vh] max-w-[1440px] flex-col justify-between px-4 md:px-6 lg:px-8">
          {/* Navigation */}
          <nav
            aria-label="Main Navigation"
            className="flex flex-1 items-center justify-center py-8 sm:py-10"
          >
            <div className="w-full max-w-3xl">
              {menuItems.map((item) => (
                <a
                  key={item.id || item.name}
                  href={item.path || `#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id, item.path)}
                  tabIndex={menuOpen ? 0 : -1}
                  className="group flex items-center justify-between border-b border-[#052A5C]/10 py-4 transition-colors duration-300 first:border-t sm:py-5 md:py-6"
                >
                  <span className="text-[32px] font-semibold leading-tight tracking-[-0.045em] text-[#052A5C] transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#207BC7] sm:text-[38px] md:text-[44px]">
                    {item.name}
                  </span>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#052A5C]/15 text-[#052A5C]/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-[#207BC7] group-hover:bg-[#207BC7] group-hover:text-white sm:h-11 sm:w-11">
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45 sm:h-5 sm:w-5"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              ))}
            </div>
          </nav>

          {/* Bottom Info Bar */}
          <footer className="border-t border-[#DCEBFA] pb-6 pt-5 text-sm text-[#475569]">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col gap-1">
                <a
                  href="mailto:info@carryb.in"
                  tabIndex={menuOpen ? 0 : -1}
                  className="group inline-flex items-center gap-1 font-semibold text-[#052A5C] transition-colors duration-200 hover:text-[#207BC7]"
                >
                  <span>info@carryb.in</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                <p className="text-xs text-[#64748B] sm:text-sm">
                  Kerala, India
                </p>
              </div>

              <div className="flex gap-6 text-xs font-medium text-[#475569] md:text-sm">
                <a
                  href="/privacy-policy"
                  onClick={(e) =>
                    handleLinkClick(e, "privacy-policy", "/privacy-policy")
                  }
                  tabIndex={menuOpen ? 0 : -1}
                  className="transition-colors duration-200 hover:text-[#207BC7]"
                >
                  Privacy Policy
                </a>

                <a
                  href="/terms-of-service"
                  onClick={(e) =>
                    handleLinkClick(e, "terms-of-service", "/terms-of-service")
                  }
                  tabIndex={menuOpen ? 0 : -1}
                  className="transition-colors duration-200 hover:text-[#207BC7]"
                >
                  Terms of Service
                </a>
              </div>

              <div className="text-xs font-medium text-[#64748B] md:text-sm">
                © {CURRENT_YEAR} CarryB
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
};

export default HamburgerMenu;
