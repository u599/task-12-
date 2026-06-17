// src/components/UserList.js
import React from "react";
import { Link } from "react-router-dom";
import users from "../data/Users";

const UserList= () => {
  return (
    <div>
      <h2 style={{ color: "blue" }}>User List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <Link to={`/user/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;