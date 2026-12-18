import React from "react";
import NavBar from "./component/navbar";
import { Routes, Route } from "react-router-dom";
import Menu from "./pages/menu";
import About from "./pages/about"
import Login from "./pages/login"

const App = () => {
  return (
    <>
      <div style={{ position: "relative", marginBottom: "50px", zIndex: 1 }}>
        <NavBar />
      </div >
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/login" element={<Login />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
      </Routes>

    </>
  );
};

export default App;
