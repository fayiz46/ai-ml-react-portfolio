import { useState } from "react";
import axios from "axios";

export default function CartoonifyAI() {
  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await axios.post("http://localhost:8000/cartoonify/", formData);
    setImageUrl(res.data.image_url);
  };

  return (
    <div>
      <h1>Cartoonify AI</h1>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Convert</button>

      {imageUrl && (
        <div>
          <h3>Result:</h3>
          <img src={imageUrl} alt="cartoon" style={{ width: "400px" }} />
        </div>
      )}
    </div>
  );
}
