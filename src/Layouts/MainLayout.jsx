import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import NavBar from "../Components/NavBar.jsx";
import Footer from "../Components/Footer.jsx";

function MainLayout() {
  return (
    <>
      <header>
        <NavBar />
      </header>
      <Outlet context={null} />
      <Footer />
    </>
  );
}

export default MainLayout;
