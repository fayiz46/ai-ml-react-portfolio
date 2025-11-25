import { useState } from "react";
import axios from "axios";

export default function SentimentAnalyzer() {
  const [text, setText] = useState("");
  const [sentiment, setSentiment] = useState("");

  const analyze = async () => {
    const res = await axios.post("http://localhost:8000/sentiment/", null, {
      params: { text }
    });
    setSentiment(res.data.sentiment);
  };

  return (
    <div>
      <h1>Sentiment Analyzer</h1>
      <textarea 
        rows="5"
        placeholder="Enter text..."
        onChange={(e) => setText(e.target.value)} 
      />
      <br/>
      <button onClick={analyze}>Analyze</button>

      {sentiment && <h3>Sentiment: {sentiment}</h3>}
    </div>
  );
}
