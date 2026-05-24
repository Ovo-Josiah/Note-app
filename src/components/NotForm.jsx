import { useState } from "react";
import TextInput from "./input/TextInput";
import SeletecInput from "./input/SelectInput";
import TextArea from "./input/TextArea";

const NoteForm = ({ notes, setNotes }) => {
  const [formData, setFormData] = useState({
    title: "",
    category: "Work",
    priority: "Medium",
    description: "",
  });

  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.title || !formData.description) return;

    // Create Note object
    const noteData = { id: Date.now(), ...formData };

    setNotes([noteData, ...notes]);

    // Reset form field
    setFormData({
      title: "",
      category: "Work",
      priority: "Medium",
      description: "",
    });
  };

  const changeFormVisible = () => {
    setIsFormVisible((prev) => !prev);
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={changeFormVisible}
        className="w-full bg-gray-100 border border-gary-300 text-purple-800 py-2 rounded-lg cursor-pointer hover:bg-purple-200 hover: border-purple-300 transition mb-4"
      >
        {isFormVisible ? "Hide Form" : "Add New Note"}
      </button>
      {isFormVisible && (
        <form onSubmit={handleSubmit} className="mb-6">
          <TextInput
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
          <SeletecInput
            label="Priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            options={[
              {
                value: "High",
                label: "🔴 High",
              },
              {
                value: "Medium",
                label: "🟠 Medium",
              },
              { value: "Low", label: "🟢 Low" },
            ]}
          />
          <SeletecInput
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            options={[
              {
                value: "Work",
                label: "Work",
              },
              {
                value: "Personal",
                label: "Personal",
              },
              { value: "Ideas", label: "Ideas" },
            ]}
          />
          <TextArea
            label="Description"
            value={formData.description}
            name="description"
            onChange={handleChange}
            required
          />

          <button className="w-full text-white cursor-pointer bg-purple-500 rounded-lg py-2 hover:bg-purple-600 ">
            Add Note
          </button>
        </form>
      )}
    </>
  );
};

export default NoteForm;
