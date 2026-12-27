import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const DEFAULT_TITLE = "CarryB Paper Bags";

const ROUTE_TITLES = {
  "/": "CarryB Paper Bags",
  "/our-products": "CarryB Products",
  "/about": "About Us",
  "/contact": "Contact Us",
  "/why-choose-us": "Why Choose Us",
  "/privacy-policy": "Privacy Policy",
  "/terms-of-service": "Terms of Service",
};

const PageTitle = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] || DEFAULT_TITLE;
  }, [pathname]);

  return null;
};

export default PageTitle;
