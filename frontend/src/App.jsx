import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import axios from "axios";

function Navbar() {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "20px", background: "#0f172a", color: "white" }}>
      <h2>FAYIZ AI LAB</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ color: "white" }}>Home</Link>
        <Link to="/projects" style={{ color: "white" }}>Projects</Link>
      </div>
    </div>
  );
}

function Home() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: "40px" }}>
        AI / ML Interactive Portfolio
      </motion.h1>
      <p style={{ color: "#555" }}>Explore advanced AI projects with live demos</p>
    </div>
  );
}

function ProjectCard({ title, desc, link }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} style={{ border: "1px solid #eee", padding: "20px", borderRadius: "15px", boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}>
      <h3>{title}</h3>
      <p>{desc}</p>
      <Link to={link}>
        <button style={{ marginTop: "10px" }}>Open</button>
      </Link>
    </motion.div>
  );
}

function Projects() {
  const projects = [
    { title: "Cartoonify AI", desc: "Photo to cartoon AI", link: "/cartoonify" },
    { title: "OCR Parser", desc: "Extract text from images", link: "/ocr" },
    { title: "Pneumonia Detection", desc: "X-Ray AI Analyzer", link: "/pneumonia" },
    { title: "Sentiment Analyzer", desc: "Emotion Detection", link: "/sentiment" },
    { title: "News Categorization", desc: "AI News Classifier", link: "/news" },
    { title: "Anomaly Detection", desc: "E-commerce Outlier Detection", link: "/anomaly" }
  ];

  return (
    <div style={{ padding: "40px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "20px" }}>
      {projects.map((p, i) => <ProjectCard key={i} {...p} />)}
    </div>
  );
}

function CartoonifyAI() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");

  const convert = async () => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await axios.post("http://localhost:8000/cartoonify/", formData);
    setResult(res.data.image_url);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Cartoonify AI</h2>
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={convert}>Convert</button>
      {result && <img src={result} width="300" />}
    </div>
  );
}

function OCRParser() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");

  const extract = async () => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await axios.post("http://localhost:8000/ocr/", formData);
    setText(res.data.text);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>OCR Parser</h2>
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={extract}>Extract</button>
      <pre>{text}</pre>
    </div>
  );
}

function PneumoniaDetection() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const predict = async () => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await axios.post("http://localhost:8000/pneumonia/", formData);
    setResult(res.data.pneumonia_probability);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Pneumonia Detection</h2>
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={predict}>Analyze</button>
      {result && <h3>Probability: {result.toFixed(2)}</h3>}
    </div>
  );
}

function SentimentAnalyzer() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const analyze = async () => {
    const res = await axios.post("http://localhost:8000/sentiment/", null, { params: { text } });
    setResult(res.data.sentiment);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Sentiment Analyzer</h2>
      <textarea onChange={e => setText(e.target.value)} />
      <button onClick={analyze}>Analyze</button>
      <h3>{result}</h3>
    </div>
  );
}

function NewsCategorization() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const classify = async () => {
    const res = await axios.post("http://localhost:8000/news/", null, { params: { text } });
    setResult(res.data.category);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>News Categorization</h2>
      <textarea onChange={e => setText(e.target.value)} />
      <button onClick={classify}>Classify</button>
      <h3>{result}</h3>
    </div>
  );
}

function EcommerceAnomaly() {
  const [data, setData] = useState("");
  const [result, setResult] = useState(null);

  const detect = async () => {
    const payload = data.split(',').map(Number);
    const res = await axios.post("http://localhost:8000/anomaly/", payload);
    setResult(res.data.anomaly_score);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>E-commerce Anomaly Detection</h2>
      <input placeholder="10,20,30" onChange={e => setData(e.target.value)} />
      <button onClick={detect}>Detect</button>
      {result && <h3>Score: {result}</h3>}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/cartoonify" element={<CartoonifyAI />} />
        <Route path="/ocr" element={<OCRParser />} />
        <Route path="/pneumonia" element={<PneumoniaDetection />} />
        <Route path="/sentiment" element={<SentimentAnalyzer />} />
        <Route path="/news" element={<NewsCategorization />} />
        <Route path="/anomaly" element={<EcommerceAnomaly />} />
      </Routes>
    </Router>
  );
}