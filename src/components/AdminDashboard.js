import React, { useEffect, useState } from "react";
import { getAnnouncements, addAnnouncement, getForms, addForm, getStudents } from "../services/auth";

const AdminDashboard = ({ user, onLogout }) => {
  const [announcements, setAnnouncements] = useState([]);
  const [forms, setForms] = useState([]);
  const [students, setStudents] = useState([]);
  const [newAnnouncement, setNewAnnouncement] = useState("");
  const [formTitle, setFormTitle] = useState("");
  const [questions, setQuestions] = useState([""]);
  const [showStudents, setShowStudents] = useState(false);

  useEffect(() => {
    setAnnouncements(getAnnouncements());
    setForms(getForms());
    setStudents(getStudents());
  }, []);

  const handleAddAnnouncement = () => {
    if (!newAnnouncement.trim()) return;
    addAnnouncement(newAnnouncement);
    setAnnouncements(getAnnouncements());
    setNewAnnouncement("");
  };

  const handleAddQuestion = () => {
    setQuestions([...questions, ""]);
  };

  const handleQuestionChange = (index, value) => {
    const updated = [...questions];
    updated[index] = value;
    setQuestions(updated);
  };

  const handleCreateForm = () => {
    if (!formTitle.trim() || questions.some((q) => !q.trim())) return;
    addForm({ title: formTitle, questions });
    setForms(getForms());
    setFormTitle("");
    setQuestions([""]);
  };

  return (
    <div className="dashboard">
      {/* Navbar */}
      <div className="navbar">
        <h1>Admin Dashboard</h1>
        <div className="nav-links">
          <button>Announcements</button>
          <button>Forms</button>
          <button onClick={() => setShowStudents(!showStudents)}>Students</button>
        </div>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>

      {/* Announcements */}
      <div className="announcement-section">
        <h2>Announcements</h2>
        <div className="announcement-form">
          <input
            type="text"
            placeholder="Write an announcement..."
            value={newAnnouncement}
            onChange={(e) => setNewAnnouncement(e.target.value)}
          />
          <button onClick={handleAddAnnouncement}>Post</button>
        </div>
        <ul>
          {announcements.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      </div>

      {/* Forms */}
      <div className="form-section">
        <h2>Create Form</h2>
        <input
          type="text"
          placeholder="Form Title"
          value={formTitle}
          onChange={(e) => setFormTitle(e.target.value)}
        />
        {questions.map((q, i) => (
          <input
            key={i}
            type="text"
            placeholder={`Question ${i + 1}`}
            value={q}
            onChange={(e) => handleQuestionChange(i, e.target.value)}
          />
        ))}
        <button onClick={handleAddQuestion}>+ Add Question</button>
        <button onClick={handleCreateForm}>Create Form</button>

        <h3>Existing Forms</h3>
        <ul>
          {forms.map((f, i) => (
            <li key={i}>{f.title}</li>
          ))}
        </ul>
      </div>

      {/* Students */}
      {showStudents && (
        <div className="students-section">
          <h2>Registered Students ({students.length})</h2>
          <ul>
            {students.map((s, i) => (
              <li key={i}>{s.username}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
