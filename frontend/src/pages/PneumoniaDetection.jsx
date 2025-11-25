import { useState } from "react";
import axios from "axios";

export default function PneumoniaDetection() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handlePredict = async () => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await axios.post("http://localhost:8000/pneumonia/", formData);
    setResult(res.data.pneumonia_probability);
  };

  return (
    <div>
      <h1>Pneumonia Detection</h1>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handlePredict}>Predict</button>

      {result !== null && (
        <h3>Probability: {result.toFixed(2)}</h3>
      )}
    </div>
  );
}
