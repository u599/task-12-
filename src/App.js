// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserDetails from "./components/UserDetails";
import UserList from "./components/UserList";

const App = () => {
  return (
    <Router>
      <div style={{ margin: "20px" }}>
        <h1 style={{ textAlign: "center", color: "darkred" }}>Users App</h1>
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/user/:id" element={<UserDetails />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;