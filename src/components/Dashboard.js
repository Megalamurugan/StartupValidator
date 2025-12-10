// frontend/src/components/Dashboard.js
import React, { useState } from "react";
import StartupForm from "./StartupForm";
import PredictionResult from "./PredictionResult";

function Dashboard() {
  const [prediction, setPrediction] = useState(null);

  return (
    <div className="min-h-screen bg-gray-800 p-6">
      <StartupForm onPredict={setPrediction} />
      <PredictionResult result={prediction} />
    </div>
  );
}

export default Dashboard;
