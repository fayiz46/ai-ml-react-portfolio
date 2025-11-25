import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home.jsx";
import CartoonifyAI from "../pages/CartoonifyAI.jsx";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cartoonify" element={<CartoonifyAI />} />
      </Routes>
    </BrowserRouter>
  );
}


