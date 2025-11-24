import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Projects from "../pages/Projects";
import CartoonifyAI from "../pages/CartoonifyAI";

export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/cartoonify" element={<CartoonifyAI />} />
      </Routes>
    </Router>
  );
}
