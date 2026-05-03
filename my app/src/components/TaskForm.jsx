import { useState } from "react";

export default function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Math");

  const handleAdd = () => {
    if (!title) return;

    addTask(title, subject);
    setTitle("");
  };

  return (
    <div className="flex gap-3 mb-6">

      {/* TASK INPUT */}
      <input
        className="border p-2 flex-1 rounded"
        placeholder="Enter assignment..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* SUBJECT SELECT */}
      <select
        className="border p-2 rounded"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      >
        <option>Maths</option>
        <option>DSA</option>
        <option>Design Thinking</option>
        <option>Web dev-II</option>
      </select>

      {/* ADD BUTTON */}
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
      >
        Add
      </button>

    </div>
  );
}