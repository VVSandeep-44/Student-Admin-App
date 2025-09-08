import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../services/auth";

const AuthPage = ({ setUser }) => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState("student"); 
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const defaultAdmin = { username: "admin", password: "admin123" };

  const handleRoleClick = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === "admin") {
      setUsername(defaultAdmin.username);
      setPassword(defaultAdmin.password);
    } else {
      setUsername("");
      setPassword("");
    }
    setMessage("");
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setUsername("");
    setPassword("");
    setMessage("");
  };

  const handleSubmit = () => {
    if (!username || !password) {
      setMessage("Please fill in all fields");
      setMessageType("error");
      return;
    }

    if (isLogin) {
      const loggedInUser = loginUser(username, password, role);
      if (loggedInUser) {
        setUser(loggedInUser);
        setMessage("");
        if (role === "admin") navigate("/admin-dashboard");
        else navigate("/student-dashboard");
      } else {
        setMessage("Invalid credentials");
        setMessageType("error");
      }
    } else {
      const success = registerUser(username, password, role);
      if (success) {
        setMessage("Registration successful! You can now login.");
        setMessageType("success");
        setIsLogin(true);
      } else {
        setMessage("Username already exists");
        setMessageType("error");
      }
    }
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? "Login" : "Register"}</h2>

      <div className="role-buttons">
        <button
          className={role === "admin" ? "active-role" : ""}
          onClick={() => handleRoleClick("admin")}
        >
          Admin
        </button>
        <button
          className={role === "student" ? "active-role" : ""}
          onClick={() => handleRoleClick("student")}
        >
          Student
        </button>
      </div>

      {message && <div className={`message ${messageType}`}>{message}</div>}

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="submit-btn" onClick={handleSubmit}>
        {isLogin ? "Login" : "Register"}
      </button>

      <span className="switch-link" onClick={toggleForm}>
        {isLogin
          ? "Don't have an account? Register"
          : "Already have an account? Login"}
      </span>
    </div>
  );
};

export default AuthPage;
