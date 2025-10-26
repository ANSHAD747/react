import React, { memo, useCallback, useMemo, useState } from "react";

const Child = memo(({ onClick }) => {
  console.log("Child Rendered");
  return (
    <div>
      <button onClick={onClick}>Click Child</button>
    </div>
  );
});

function OptimizationApp() {
  const [count, setCount] = useState(0);

  const doubleCount = useMemo(() => {
    console.log("Calculating double...");
    return count * 2;
  }, [count]);

  const handleClick = useCallback(() => {
    console.log("Child button clicked");
  }, []);

  console.log("OptimizationApp Rendered");

  return (
    <div>
      <h3>Combined Optimization Example</h3>
      <p>Count: {count}</p>
      <p>Double: {doubleCount}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      <Child onClick={handleClick} />
    </div>
  );
}

export default OptimizationApp;
