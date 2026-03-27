import { useState } from "react";
import axios from "axios";
import "./calculator.css";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState(null);

  const handleCalculate = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/calc", {
        num1: Number(num1),
        num2: Number(num2),
        operation,
      });
      setResult(res.data.result);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Calculator</h2>

        <input
          type="number"
          placeholder="Enter first number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          className="input"
        />

        <input
          type="number"
          placeholder="Enter second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          className="input"
        />

        {/* Operation Select */}
        <select
          className="input"
          onChange={(e) => setOperation(e.target.value)}
        >
          <option value="add">Addition (+)</option>
          <option value="sub">Subtraction (-)</option>
          <option value="mul">Multiplication (×)</option>
          <option value="div">Division (÷)</option>
        </select>

        {/* ✅ Calculate Button */}
        <button className="btn calculateBtn" onClick={handleCalculate}>
          Calculate
        </button>

        <div className="resultBox">
          Result: <b>{result}</b>
        </div>
      </div>
    </div>
  );
}

export default Calculator;