import React, { useState } from "react";

const QuestionWrapper = ({ form, onSubmit }) => {
  const [responses, setResponses] = useState(form.questions.map(() => ""));

  const handleChange = (idx, value) => {
    const newResponses = [...responses];
    newResponses[idx] = value;
    setResponses(newResponses);
  };

  const handleSubmit = () => {
    if (responses.some(r => !r)) {
      alert("Please answer all questions");
      return;
    }
    onSubmit(responses);
    setResponses(form.questions.map(() => ""));
  };

  return (
    <div className="form-card">
      <strong>{form.title}</strong>
      {form.questions.map((q, idx) => (
        <div key={idx} className="question-wrapper">
          <label>{q}</label>
          <input
            type="text"
            value={responses[idx]}
            onChange={e => handleChange(idx, e.target.value)}
          />
        </div>
      ))}
      <button onClick={handleSubmit}>Submit Form</button>
    </div>
  );
};

export default QuestionWrapper;
