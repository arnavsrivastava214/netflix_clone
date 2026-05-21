import React from "react";
import Navbar from "./components/Navbar";
import GetMovies from "./components/GetMovies";
import { Route, Routes } from "react-router-dom";
import LoginPage from "./components/pages/LoginPage";
import RegisterPage from "./components/pages/RegisterPage";

const App = () => {
  return (
    <div className="font-poppins h-full w-full bg-black text-white overflow-hidden">
      <Navbar  />
      <Routes>
        <Route path="/" element={<GetMovies />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </div>
  );
};

export default App;
