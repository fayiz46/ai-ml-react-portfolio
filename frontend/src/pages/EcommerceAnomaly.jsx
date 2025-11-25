import { useState } from "react";
import axios from "axios";

export default function EcommerceAnomaly() {
  const [data, setData] = useState("");
  const [score, setScore] = useState(null);

  const detect = async () => {
    const arrayData = data.split(",").map(Number);

    const res = await axios.post("http://localhost:8000/anomaly/", arrayData);
    setScore(res.data.anomaly_score);
  };

  return (
    <div>
      <h1>E-commerce Anomaly Detection</h1>
      <input 
        type="text" 
        placeholder="Enter values: 10,20,30"
        onChange={(e) => setData(e.target.value)} 
      />
      <button onClick={detect}>Detect</button>

      {score && <h3>Anomaly Score: {score}</h3>}
    </div>
  );
}
