import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./features/home/Home";
import UserLayout from "./layout/UserLayout";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
