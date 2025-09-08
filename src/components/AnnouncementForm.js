import React, { useState } from "react";

const AnnouncementForm = ({ user }) => {
  const [announcement, setAnnouncement] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user.role !== "admin") return alert("Only admins can post announcements.");
    alert(`Announcement posted: ${announcement}`);
    setAnnouncement("");
  };

  return (
    <form onSubmit={handleSubmit} className="announcement-form">
      <textarea value={announcement} onChange={e => setAnnouncement(e.target.value)} placeholder="Write announcement" required />
      <button type="submit">Post</button>
    </form>
  );
};

export default AnnouncementForm;
