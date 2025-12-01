import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import NavBar from "../Components/NavBar.jsx";
import Footer from "../Components/Footer.jsx";
import DiaryContextProvider from "../Contexts/DiaryContextProvider.jsx";

function MainLayout() {
  return (
    <>
      <DiaryContextProvider>
        <header>
          <NavBar />
        </header>
        <Outlet context={null} />
        <Footer />
      </DiaryContextProvider>
    </>
  );
}

export default MainLayout;
