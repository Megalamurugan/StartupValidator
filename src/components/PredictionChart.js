import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

function PredictionChart({ data }) {
  if (!data) return null;

  return (
    <div className="bg-gray-800 shadow-xl rounded-2xl p-6">
      <h3 className="text-xl font-bold text-indigo-400 mb-4">Trend Prediction</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid stroke="#374151" strokeDasharray="3 3" />
          <XAxis dataKey="month" stroke="#E5E7EB" />
          <YAxis stroke="#E5E7EB" />
          <Tooltip contentStyle={{ backgroundColor: '#1f2937', color: '#E5E7EB' }} />
          <Line type="monotone" dataKey="successRate" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4, fill: "#14b8a6" }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PredictionChart;
