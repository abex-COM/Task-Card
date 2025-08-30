// src/components/TaskCard.jsx
import React from "react";

const TaskCard = ({ title, dueDate }) => {
  return (
    <div className="border border-gray-300 rounded-xl shadow-md p-4 mb-4 bg-white hover:shadow-lg transition">
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      <p className="text-sm text-gray-600">Due: {dueDate}</p>
    </div>
  );
};

export default TaskCard;
