import React, { useEffect, useState } from "react";
import { getAnnouncements, getForms, submitFormResponse } from "../services/auth";

const StudentDashboard = ({ user, onLogout }) => {
  const [announcements, setAnnouncements] = useState([]);
  const [forms, setForms] = useState([]);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    setAnnouncements(getAnnouncements());
    setForms(getForms());
  }, []);

  const handleAnswerChange = (formId, qIndex, value) => {
    setAnswers({
      ...answers,
      [`${formId}_${qIndex}`]: value,
    });
  };

  const handleSubmitForm = (formId, questions) => {
    if (!user || !user.username) {
      alert("You must be logged in to submit forms.");
      return;
    }

    const formAnswers = questions.map((_, i) => answers[`${formId}_${i}`] || "");
    submitFormResponse(formId, user.username, formAnswers);
    alert("Form submitted!");
  };

  return (
    <div className="dashboard">
      {/* Navbar */}
      <div className="navbar">
        <h1>Student Dashboard</h1>
        <div className="nav-links">
          <button>Announcements</button>
          <button>Forms</button>
        </div>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>

      {/* Announcements */}
      <div className="announcement-section">
        <h2>Announcements</h2>
        <ul>
          {announcements.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      </div>

      {/* Forms */}
      <div className="form-section">
        <h2>Available Forms</h2>
        {forms.map((f, formIndex) => (
          <div key={formIndex} className="question-wrapper">
            <h3>{f.title}</h3>
            {f.questions.map((q, qIndex) => (
              <input
                key={qIndex}
                type="text"
                placeholder={q}
                value={answers[`${formIndex}_${qIndex}`] || ""}
                onChange={(e) =>
                  handleAnswerChange(formIndex, qIndex, e.target.value)
                }
              />
            ))}
            <button onClick={() => handleSubmitForm(formIndex, f.questions)}>
              Submit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentDashboard;
