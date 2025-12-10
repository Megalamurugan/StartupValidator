// frontend/src/components/PredictionResult.js
import React from "react";

function PredictionResult({ result }) {
  if (!result) return null;

  return (
    <div className="bg-gray-900 p-6 rounded-lg shadow-lg text-white max-w-lg mx-auto mt-6">
      <h2 className="text-2xl font-bold mb-4 text-indigo-400">
        Prediction Result
      </h2>
      <p className="mb-2"><span className="font-semibold text-indigo-300">Idea:</span> {result.idea}</p>
      <p className="mb-2"><span className="font-semibold text-indigo-300">Score:</span> {result.score}%</p>
      <p className="mb-2"><span className="font-semibold text-indigo-300">Feedback:</span> {result.feedback}</p>
      <p><span className="font-semibold text-indigo-300">Explanation:</span> {result.explanation}</p>
    </div>
  );
}

export default PredictionResult;
