import React from "react";
import { Toaster } from "./components/ui/sonner";
import AppRoutes from "./AppRoutes";
import ScrollToTop from "./components/ScrollToTop";

const App = () => {
  return (
    <>
      <Toaster />
      <ScrollToTop />
      <AppRoutes />
    </>
  );
};

export default App;
