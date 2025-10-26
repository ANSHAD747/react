import React, { useRef, useState } from "react";

export default function Bmi() {
  const Height = useRef();
  const Weight = useRef();
  const [bmi, setBmi] = useState(null);

  const handleSubmit = () => {
    const height = parseFloat(Height.current.value) / 100;
    const weight = parseFloat(Weight.current.value);
    const bmiValue = (weight / (height * height));
    setBmi(bmiValue);
  };

  return (
    <div >
      <h2>BMI Calculator</h2>
      <>
        <input 
        ref={Height} 
        placeholder="Height (cm)" 
        type="" /> 
        <br />

        <input 
        ref={Weight} 
        placeholder="Weight (kg)" 
        type="" /> 
        <br />
        <button type="submit" onClick={handleSubmit}>Calculate BMI</button>
      </>
      <h3>Your BMI: {bmi}</h3>
    </div>
  );
}
