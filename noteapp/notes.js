const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, 'notes.json');

const loadNotes = () => {
  try {
    const dataBuffer = fs.readFileSync(dataFile);
    const json = dataBuffer.toString();
    return JSON.parse(json);
  } catch (e) {
    // if file doesn't exist or invalid JSON, return empty array
    return [];
  }
};

const saveNotes = (notes) => {
  fs.writeFileSync(dataFile, JSON.stringify(notes, null, 2));
};

const addNote = (title, body) => {
  const notes = loadNotes();
  const duplicate = notes.find(n => n.title === title);
  if (duplicate) return { success: false, message: 'Note title taken' };

  notes.push({ title, body, createdAt: new Date().toISOString() });
  saveNotes(notes);
  return { success: true, note: { title, body } };
};

const removeNote = (title) => {
  const notes = loadNotes();
  const filtered = notes.filter(n => n.title !== title);
  if (filtered.length === notes.length) return { success: false, message: 'Note not found' };

  saveNotes(filtered);
  return { success: true };
};

const listNotes = () => {
  return loadNotes();
};

const readNote = (title) => {
  const notes = loadNotes();
  const note = notes.find(n => n.title === title);
  if (!note) return { success: false, message: 'Note not found' };
  return { success: true, note };
};

module.exports = {
  addNote,
  removeNote,
  listNotes,
  readNote
};
