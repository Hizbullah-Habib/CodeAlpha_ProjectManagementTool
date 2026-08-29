import React from 'react';
import CommentSection from './CommentSection';

const TaskCard = ({ task, onStatusChange }) => {
  return (
    <div className="bg-white p-4 rounded shadow border mb-3">
      <h4 className="font-bold text-gray-800">{task.title}</h4>
      <p className="text-gray-600 text-xs mt-1">{task.description}</p>
      
      <div className="mt-3 flex justify-between items-center">
        <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-700 font-semibold">{task.status}</span>
        <select 
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className="text-xs border rounded p-1 bg-white"
        >
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
      </div>

      {/* Embedded Comment Section for Task Communication */}
      <div className="mt-3 pt-3 border-t border-gray-100">
        <CommentSection taskId={task.id} />
      </div>
    </div>
  );
};

export default TaskCard;