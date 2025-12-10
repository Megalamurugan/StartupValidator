import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

function CompetitorComparison({ data }) {
  if (!data) return null;

  return (
    <div className="bg-gray-800 shadow-xl rounded-2xl p-6">
      <h3 className="text-xl font-bold text-indigo-400 mb-4">Competitor Comparison</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid stroke="#374151" strokeDasharray="3 3" />
          <XAxis dataKey="name" stroke="#E5E7EB" />
          <YAxis stroke="#E5E7EB" />
          <Tooltip contentStyle={{ backgroundColor: '#1f2937', color: '#E5E7EB' }} />
          <Bar dataKey="score" fill="#14b8a6" radius={[8,8,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CompetitorComparison;
