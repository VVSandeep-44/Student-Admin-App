import React, { useState } from "react";
import { registerUser } from "../services/auth";

const Register = ({ setUser }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const handleRegister = () => {
    if (!username.trim() || !password.trim()) {
      alert("Please enter all fields.");
      return;
    }
    const newUser = registerUser(username.trim(), password.trim(), role);
    setUser(newUser);
    if (role === "admin") {
      window.location.href = "/admin";
    } else {
      window.location.href = "/student";
    }
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>
      <div className="role-selection">
        <button
          className={role === "admin" ? "role-btn active" : "role-btn"}
          onClick={() => setRole("admin")}
        >
          Admin
        </button>
        <button
          className={role === "student" ? "role-btn active" : "role-btn"}
          onClick={() => setRole("student")}
        >
          Student
        </button>
      </div>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        className="auth-input"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        className="auth-input"
      />
      <button className="auth-btn" onClick={handleRegister}>Register</button>
    </div>
  );
};

export default Register;
