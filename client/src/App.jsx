import React from "react";
import { Toaster } from "./components/ui/sonner";
import AppRoutes from "./AppRoutes";
import PageTitle from "./components/PageTitle";
import ScrollToTop from "./components/ScrollToTop";

const App = () => {
  return (
    <>
      <Toaster />
      <PageTitle />
      <ScrollToTop />
      <AppRoutes />
    </>
  );
};

export default App;
