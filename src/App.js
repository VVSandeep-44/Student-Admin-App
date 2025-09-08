import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./components/AuthPage";
import StudentDashboard from "./components/StudentDashboard";
import AdminDashboard from "./components/AdminDashboard";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthPage setUser={setUser} />} />
        <Route
  path="/student-dashboard"
  element={
    user ? (
      <StudentDashboard user={user} setUser={setUser} />
    ) : (
      <Navigate to="/" />
    )
  }
/>
<Route
  path="/admin-dashboard"
  element={
    user ? (
      <AdminDashboard user={user} setUser={setUser} />
    ) : (
      <Navigate to="/" />
    )
  }
/>

      </Routes>
    </Router>
  );
}

export default App;
