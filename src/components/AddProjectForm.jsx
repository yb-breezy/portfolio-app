import { useState } from "react";

const AddProjectForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = () => {
    if (!title.trim()) {
      onAdd(null, "A title is required.");
      return;
    }
    const today = new Date().toISOString().split("T")[0];
    onAdd(title.trim(), desc.trim() || "–");
    setTitle("");
    setDesc("");
  };

  return (
    <div className="form-section">
      <div className="sidebar-section-label">— Add Project</div>

      <div className="field-wrap">
        <label htmlFor="inp-title">Title</label>
        <input
          id="inp-title"
          type="text"
          placeholder="e.g. Neural Style Engine"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
      </div>

      <div className="field-wrap">
        <label htmlFor="inp-desc">Description</label>
        <textarea
          id="inp-desc"
          placeholder="A brief description of what this project does..."
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
      </div>

      <button className="btn-add" onClick={handleSubmit}>
        Add to Archive
      </button>
    </div>
  );
};

export default AddProjectForm;