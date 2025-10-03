import React, { useState } from "react";

export default function Flames() {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const baseUrl =
    (import.meta.env && import.meta.env.VITE_API_URL) || "http://localhost:8080";

  const getRelation = async (e) => {
    e.preventDefault();
    if (!name1.trim() || !name2.trim()) {
      setResult("⚠️ Please enter both names");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${baseUrl}/relation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ person1: name1.trim(), person2: name2.trim() }),
      });

      if (!response.ok) throw new Error("Network error");

      const text = await response.text();
      setResult("💘 Your Relation: " + text);
    } catch (error) {
      console.error("Error:", error);
      setResult("❌ Error fetching relation!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flames-box-wrapper">
      <style>{`
        body {
          margin: 0;
          padding: 0;
          height: 100vh;
          font-family: 'Poppins', sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #ff9a9e, #fad0c4, #fad0c4);
          background-size: 400% 400%;
          animation: gradientBG 10s ease infinite;
        }
        @keyframes gradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .flames-box {
          background: rgba(255, 255, 255, 0.9);
          padding: 40px 30px;
          border-radius: 20px;
          box-shadow: 0px 8px 25px rgba(0, 0, 0, 0.2);
          text-align: center;
          max-width: 400px;
          width: 90%;
          transition: transform 0.3s ease-in-out;
        }
        .flames-box:hover {
          transform: translateY(-5px);
        }
        .flames-box h1 {
          font-size: 2rem;
          margin-bottom: 20px;
          color: #ff4e50;
        }
        input {
          width: 90%;
          padding: 12px;
          margin: 10px 0;
          border: none;
          border-radius: 10px;
          outline: none;
          font-size: 1rem;
          background: #f3f3f3;
          box-shadow: inset 2px 2px 5px #c9c9c9, inset -2px -2px 5px #ffffff;
          transition: all 0.3s ease;
        }
        input:focus {
          background: #fff;
          box-shadow: 0px 0px 8px #ff4e50;
        }
        button {
          margin-top: 15px;
          padding: 12px 25px;
          border: none;
          border-radius: 50px;
          background: linear-gradient(45deg, #ff4e50, #fc913a);
          color: #fff;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.2);
        }
        button:hover {
          transform: scale(1.05);
          box-shadow: 0px 6px 18px rgba(0, 0, 0, 0.25);
        }
        #result {
          margin-top: 20px;
          font-size: 1.2rem;
          font-weight: bold;
          color: #333;
          background: #ffe0e0;
          padding: 10px;
          border-radius: 10px;
          display: inline-block;
          animation: fadeIn 1s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="flames-box">
        <h1>💖 FLAMES Game 💖</h1>
        <input
          type="text"
          value={name1}
          onChange={(e) => setName1(e.target.value)}
          placeholder="Enter first name"
        />
        <input
          type="text"
          value={name2}
          onChange={(e) => setName2(e.target.value)}
          placeholder="Enter second name"
        />
        <button onClick={getRelation} disabled={loading}>
          {loading ? "Thinking..." : "Get Relation"}
        </button>
        <p id="result">{result}</p>
      </div>
    </div>
  );
}
