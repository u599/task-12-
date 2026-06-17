// src/components/UserDetails.js
import React from "react";
import { useParams, Link } from "react-router-dom";
import users from "../data/Users";

const UserDetails = () => {
  const { id } = useParams();
  const user = users.find((u) => u.id === parseInt(id, 10)); // ✅ radix added

  if (!user) {
    return (
      <div style={{ padding: "20px" }}>
        <h2 style={{ color: "red" }}>User not found!</h2>
        <Link to="/" style={{ color: "green", fontWeight: "bold" }}>
          🔙 Back to User List
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ color: "green" }}>User Details</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <Link to="/" style={{ color: "green", fontWeight: "bold" }}>
        🔙 Back to User List
      </Link>
    </div>
  );
};

export default UserDetails;