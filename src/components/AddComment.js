import React, { useState } from "react";

function AddComment({ onAdd }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text) return;
    onAdd({ user: "Anonymous", text });
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a comment..."
        className="flex-grow p-3 border border-gray-600 rounded-xl bg-gray-900 text-gray-200 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
      />
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl"
      >
        Post
      </button>
    </form>
  );
}

export default AddComment;
