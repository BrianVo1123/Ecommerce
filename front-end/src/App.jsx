import React from "react";
import NavBar from "./component/navbar";
import { Routes, Route } from "react-router-dom";
import Card from "./component/card";

const App = () => {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/login" element={<h1>Login Page</h1>} />
        <Route path="/menu" element={<Card />} />
      </Routes>
    </>
  );
};

export default App;
