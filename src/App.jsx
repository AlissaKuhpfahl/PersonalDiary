import "./App.css";
import { Route, Routes } from "react-router";
import Home from "./Components/Home";
import MainLayout from "./Layouts/MainLayout";
import { ModalDialog } from "./Components/ModalDialog";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        {/* <Route path="/add" element={<ModalDialog />} /> */}
        {/* <Route path="/destinations" element={<Destinations />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/destination/:slug" element={<ViewDestination />} /> */}
      </Route>
    </Routes>
  );
}

export default App;
