import React, { useMemo, useState } from "react";



function ExpensiveCalculator() {
  const [number, setNumber] = useState(1);
  const [dark, setDark] = useState(false);

function slowFunction(num) {
  console.log("Calculating...");
  let result = 1;
  for (let i = 1; i <= num * 100000000; i++) {
      if (i % num === 0) result = num;

  }
  return result;
}

  const factorial = useMemo(() => slowFunction(number), [number]);

  const themeStyle = {
    backgroundColor: dark ? "#333" : "#fff",
    color: dark ? "#fff" : "#000",
    padding: "20px",
    borderRadius: "10px",
    transition: "0.3s",
  };

  return (
    <div style={themeStyle}>
      <h3>useMemo Example</h3>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(parseInt(e.target.value) || 0)}
      />
      <p>Result: {factorial}</p>
      <button onClick={() => setDark((prev) => !prev)}>Toggle Theme</button>
    </div>
  );
}

export default ExpensiveCalculator;
