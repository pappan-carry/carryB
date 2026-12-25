import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./features/home/Home";
import UserLayout from "./layout/UserLayout";
import About from "./features/about/About";
import Contact from "./features/contact/Contact";
import WhyChooseUsSection from "./features/why-choose-us/WhyChooseUs";
import Products from "./features/products/Products";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="why-choose-us" element={<WhyChooseUsSection />} />
        <Route path="our-products" element={<Products />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
