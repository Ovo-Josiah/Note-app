const Note = ({ note, deleteNote }) => {
  const style = {
    color: {
      red: "red",
      yellow: "yellow",
      green: "green",
    },
  };

  return (
    <div
      className="p-4 bg-white rounded-lg shadow-md border-l-4 "
      style={{
        borderLeftColor:
          note.priority === "High"
            ? style.color.red
            : note.priority === "Medium"
              ? style.color.yellow
              : style.color.green,
      }}
    >
      <h3 className="text-lg font-bold">{note.title}</h3>
      <p className="text-sm text-gray-600">
        <strong>Category: </strong>
        {note.category}
      </p>
      <p className="text-sm text-gray-600">
        <strong>Priority: </strong>
        {note.priority}
      </p>
      <p className="mt-2">{note.description}</p>

      <button
        onClick={() => deleteNote(note.id)}
        className="mt-3 text-red-500 border border-gray-300 rounded-md px-4 py-2 cursor-pointer transition hover:text-red-700 hover:bg-purple-400 hover:text-white"
      >
        Delete
      </button>
    </div>
  );
};

export default Note;
