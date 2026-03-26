// import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import NavBar from "../Components/NavBar.jsx";
import Footer from "../Components/Footer.jsx";
// import DiaryContextProvider from "../Contexts/DiaryContext.jsx";
import { DiaryContextProvider } from "../Contexts/DiaryContextProvider.tsx";

function MainLayout() {
  return (
    <>
      <DiaryContextProvider>
        <NavBar />
        <Outlet context={null} />
        <Footer />
      </DiaryContextProvider>
    </>
  );
}

export default MainLayout;
