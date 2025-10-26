import { useState } from "react";

const Form = () => {
  const [input, setInput] = useState({
    name: "",
    age: "",
    gender: "",
    email:"",
    phone:"",
    address:"",
    city:"",
    state:"",
    zip:"",
    country:"",
    message:"",
  });

  const handleChange = (e) => {
    setInput((prevInput) => {
      return {
        ...prevInput,
        [e.target.name]: e.target.value,
      };
    });
  };

  return (
    <>
      <input
        type="text"
        name="name"
        placeholder="name"
        value={input.name}
        onChange={handleChange}
      />

      <input
        type=""
        name="age"
        placeholder="age"
        value={input.age}
        onChange={handleChange}
      />

      <select value={input.gender} placeholder="gender" name="gender" onChange={handleChange}>
        <option value="" disabled>
          Select
        </option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <input
        type="text"
        name="email"
        placeholder="email"
        value={input.email}
        onChange={handleChange}
      />

      <input
        type=""
        name="phone"
        placeholder="phone"
        value={input.phone}
        onChange={handleChange}
      />

      <input
        type="text"
        name="address"
        placeholder="address"
        value={input.address}
        onChange={handleChange}
      />

      <input
        type="text"
        name="city"
        value={input.city}
        placeholder="city"
        onChange={handleChange}
      />

      <input
        type="text"
        name="state"
        placeholder="state"
        value={input.state}
        onChange={handleChange}
      />

      <input
        type=""
        name="zip"
        placeholder="zip number"
        value={input.zip}
        onChange={handleChange}
      />

      <input
        type="text"
        name="country"
        placeholder="country"
        value={input.country}
        onChange={handleChange}
      />

      {/* <input
        type="text"
        name="message"
        placeholder="message"
        value={input.message}
        onChange={handleChange}
      /> */}
      <textarea 
        name="message" 
        placeholder="Message" 
        onChange={handleChange}>
      </textarea>
      <p>
        name:{input.name}<br/>age:{input.age}<br/>gender:{input.gender}<br/>email:{input.email}<br/>
        phone:{input.phone}<br/>address:{input.address}<br/>city:{input.city}<br/>state:{input.state}
        <br/>zip:{input.zip}<br/>country:{input.country}<br/>message:{input.message}
      </p>
    </>
  );
};

export default Form;