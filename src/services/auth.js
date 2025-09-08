let users = [
  { username: "admin", password: "admin123", role: "admin" },
];

let announcements = [];
let forms = [];
let formResponses = [];

export function loginUser(username, password, role) {
  const user = users.find(
    (u) => u.username === username && u.password === password && u.role === role
  );
  return user || null;
}

export function registerUser(username, password, role) {
  if (users.find((u) => u.username === username)) return false;
  users.push({ username, password, role });
  return true;
}

export function getStudents() {
  return users.filter((u) => u.role === "student");
}

export function addAnnouncement(text) {
  announcements.push({ id: Date.now(), text });
}

export function getAnnouncements() {
  return announcements;
}

export function addForm(title, questions) {
  forms.push({ id: Date.now(), title, questions });
}

export function getForms() {
  return forms;
}

export function submitFormResponse(formId, username, responses) {
  formResponses.push({ formId, username, responses });
}

export function getFormResponses() {
  return formResponses;
}
