import React from "react";
import ExpensiveCalculator from "./components/ExpensiveCalculator";
import Parent from "./components/Parent";
import UserApp from "./components/UserApp";
import OptimizationApp from "./components/OptimizationApp";

function App() {
  return (
    <div>
      <ExpensiveCalculator /> 
      <Parent />
      <UserApp />
      <OptimizationApp />
    </div>
  );
}

export default App;
