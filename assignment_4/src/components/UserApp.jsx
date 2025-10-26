import React, { useState } from "react";
import UserCard from "./UserCard";

function UserApp() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: "John", age: 25 });

  console.log("UserApp Rendered");

  return (
    <div>
      <h3>memo Example</h3>
      <UserCard name={user.name} age={user.age} />
      <p>Counter: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment Counter</button>
      <button onClick={() => setUser({ ...user, age: user.age + 1 })}>
        Increase Age
      </button>
    </div>
  );
}

export default UserApp;
