import React, { memo } from "react";

function UserCard({ name, age }) {
  console.log("UserCard Rendered");
  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </div>
  );
}

export default memo(UserCard);
