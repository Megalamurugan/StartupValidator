// frontend/src/components/StartupForm.js
import React, { useState } from "react";

function StartupForm({ onPredict }) {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate input
    if (!idea.trim()) {
      setError("Please enter your startup idea.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // Correct API URL (must match Flask backend)
      const response = await fetch("http://127.0.0.1:5001/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea }),
      });

      // Check if response is ok
      if (!response.ok) {
        const text = await response.text();
        throw new Error(`Server returned ${response.status}: ${text}`);
      }

      const data = await response.json();

      if (data.success) {
        onPredict(data.prediction);
      } else {
        setError(data.error || "Prediction failed.");
      }
    } catch (err) {
      setError("Server error: " + err.message);
    }

    setLoading(false);
  };

  return (
    <div className="bg-gray-900 p-6 rounded-lg shadow-lg text-white max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-indigo-400">
        Enter Your Startup Idea
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <textarea
          className="p-3 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:border-indigo-400 text-white"
          placeholder="Describe your startup idea..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          rows={5}
        />

        {error && <p className="text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className={`bg-indigo-600 hover:bg-indigo-700 transition-colors py-2 px-4 rounded-md font-semibold ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Predicting..." : "Get Prediction"}
        </button>
      </form>
    </div>
  );
}

export default StartupForm;
