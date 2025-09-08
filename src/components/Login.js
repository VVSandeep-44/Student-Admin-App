import React, { useState } from "react";
import { loginUser } from "../services/auth";

const Login = ({ setUser }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student"); // default role

  const handleLogin = () => {
    const loggedInUser = loginUser(username, password, role);
    if (!loggedInUser) {
      alert("Invalid credentials or role.");
      return;
    }
    setUser(loggedInUser);
    if (role === "admin") {
      window.location.href = "/admin";
    } else {
      window.location.href = "/student";
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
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
      <button className="auth-btn" onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
