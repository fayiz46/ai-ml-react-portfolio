import { useState } from "react";
import axios from "axios";

export default function NewsCategorization() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");

  const classify = async () => {
    const res = await axios.post("http://localhost:8000/news/", null, {
      params: { text }
    });
    setCategory(res.data.category);
  };

  return (
    <div>
      <h1>News Categorization</h1>
      <textarea 
        rows="5" 
        placeholder="Paste news article..."
        onChange={(e) => setText(e.target.value)} 
      />
      <br/>
      <button onClick={classify}>Classify</button>

      {category && <h3>Category: {category}</h3>}
    </div>
  );
}
