import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://carryb.in";
const DEFAULT_IMAGE = `${SITE_URL}/share.jpg`;

const DEFAULT_SEO = {
  title: "CarryB Paper Bags | Eco-Friendly Custom Packaging Manufacturer",
  description:
    "CarryB by Adhav Packs Pvt. Ltd. manufactures 100% recyclable kraft paper carry bags and custom-printed eco-friendly packaging for retail, fashion, and hospitality brands across India.",
  image: DEFAULT_IMAGE,
};

const ROUTE_SEO = {
  "/": DEFAULT_SEO,
  "/our-products": {
    title: "CarryB Products | Custom Kraft Paper Carry Bags",
    description:
      "Explore CarryB's showcase of eco-friendly kraft paper carry bags. Custom sizes, GSM weights, handles, and vibrant brand printing available for bulk orders.",
  },
  "/about": {
    title: "About Us | CarryB by Adhav Packs Pvt. Ltd.",
    description:
      "Learn about CarryB and Adhav Packs Pvt. Ltd.—our story, leadership team, and commitment to plastic-free, sustainable paper packaging.",
  },
  "/why-choose-us": {
    title: "Why Choose Us | CarryB Manufacturing & Quality",
    description:
      "Discover CarryB's automated manufacturing facility, strict quality control, 100% recyclable materials, and reliable bulk supply across India.",
  },
  "/contact": {
    title: "Contact Us | CarryB Paper Bags",
    description:
      "Get in touch with CarryB for custom paper bag inquiries, bulk quotes, and packaging partnerships. Email info@carryb.in or call +91 73566 02952.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | CarryB Paper Bags",
    description:
      "Read how CarryB (Adhav Packs Pvt. Ltd.) collects, uses, and protects information submitted through our website and inquiry forms.",
  },
  "/terms-of-service": {
    title: "Terms of Service | CarryB Paper Bags",
    description:
      "Review the Terms of Service governing your use of the CarryB website, product showcase, and custom order inquiries.",
  },
};

const normalizePath = (pathname) => {
  const cleaned = pathname.replace(/\/+$/, "").toLowerCase();
  return cleaned === "" ? "/" : cleaned;
};

const setMetaTag = (attr, key, content) => {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
};

const setCanonicalUrl = (url) => {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!url) {
    link?.remove();
    return;
  }
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
};

const PageTitle = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = normalizePath(pathname);
    const routeSeo = ROUTE_SEO[normalizedPath];
    const isKnownRoute = Boolean(routeSeo);

    const {
      title,
      description,
      image = DEFAULT_IMAGE,
    } = routeSeo || DEFAULT_SEO;
    const pageTitle = isKnownRoute
      ? title
      : "Page Not Found | CarryB Paper Bags";
    const url = `${SITE_URL}${normalizedPath}`;

    document.title = pageTitle;
    setCanonicalUrl(isKnownRoute ? url : null);
    setMetaTag(
      "name",
      "robots",
      isKnownRoute ? "index, follow" : "noindex, follow",
    );

    setMetaTag("name", "title", pageTitle);
    setMetaTag("name", "description", description);

    setMetaTag("property", "og:title", pageTitle);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:url", url);
    setMetaTag("property", "og:image", image);
    setMetaTag("property", "og:image:secure_url", image);
    setMetaTag("property", "og:image:type", "image/jpeg");
    setMetaTag("property", "og:image:width", "1209");
    setMetaTag("property", "og:image:height", "1612");
    setMetaTag("property", "og:image:alt", "CarryB - Delivering Goodness");

    setMetaTag("name", "twitter:title", pageTitle);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:url", url);
    setMetaTag("name", "twitter:image", image);
    setMetaTag("name", "twitter:image:alt", "CarryB - Delivering Goodness");
  }, [pathname]);

  return null;
};

export default PageTitle;
