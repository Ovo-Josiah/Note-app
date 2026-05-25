import NoteForm from "./components/NotForm";
import NoteList from "./components/NoteList";

import { useState, useEffect } from "react";

const App = () => {
  const [notes, setNotes] = useState(
    // To persist data on local storage and get them
    () => {
      const notes = JSON.parse(localStorage.getItem("notes"));
      return notes || [];
    },
  );

  // Save data to local Storage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const deleteNote = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this",
    );

    if (confirmDelete) {
      setNotes(notes.filter((note) => note.id !== id));
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">📝 Note App</h2>
      <NoteForm notes={notes} setNotes={setNotes} />
      <NoteList notes={notes} deleteNote={deleteNote} />
    </div>
  );
};

export default App;
