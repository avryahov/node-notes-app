const fs = require("node:fs");
const path = require("node:path");

const NOTES_FILE = path.join(__dirname, "notes.json");

const loadNotes = () => {
  try {
    const dataBuffer = fs.readFileSync(NOTES_FILE);
    const dataJSON = dataBuffer.toString();
    return JSON.parse(dataJSON);
  } catch (e) {
    return [];
  }
};

const saveNotes = (notes) => {
  const dataJSON = JSON.stringify(notes);
  fs.writeFileSync(NOTES_FILE, dataJSON);
};

const addNote = (text) => {
  const notes = loadNotes();
  const id = Date.now().toString();
  const note = { id, text };
  notes.push(note);
  saveNotes(notes);
  return note;
};

const removeNote = (id) => {
  const notes = loadNotes();
  const filteredNotes = notes.filter((note) => note.id !== id);
  if (notes.length === filteredNotes.length) {
    return false;
  }
  saveNotes(filteredNotes);
  return true;
};

const getNotes = () => {
  return loadNotes();
};

module.exports = {
  addNote,
  removeNote,
  getNotes,
};
