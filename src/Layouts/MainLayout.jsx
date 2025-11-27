import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import NavBar from "../Components/NavBar.jsx";

function MainLayout() {
  return (
    <>
      <header>
        <NavBar />
      </header>
      <Outlet context={null} />
      <footer></footer>
    </>
  );
}

export default MainLayout;
