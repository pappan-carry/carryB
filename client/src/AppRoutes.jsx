import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./features/home/Home";
import UserLayout from "./layout/UserLayout";
import About from "./features/about/About";
import Contact from "./features/contact/Contact";
import WhyChooseUsSection from "./features/why-choose-us/WhyChooseUs";
import Products from "./features/products/Products";
import PrivacyPolicy from "./features/legal/PrivacyPolicy";
import TermsOfService from "./features/legal/TermsOfService";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="why-choose-us" element={<WhyChooseUsSection />} />
        <Route path="our-products" element={<Products />} />
        <Route path="privacy-policy" element={<PrivacyPolicy />} />
        <Route path="terms-of-service" element={<TermsOfService />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
