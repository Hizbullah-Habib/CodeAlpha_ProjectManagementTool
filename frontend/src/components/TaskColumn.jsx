import React from 'react';
import TaskCard from './TaskCard';

const TaskColumn = ({ title, tasks, onStatusChange }) => {
  return (
    <div className="bg-gray-50 p-4 rounded-lg shadow w-80 flex-shrink-0 border">
      <h3 className="font-bold text-gray-700 mb-4 flex justify-between items-center">
        {title} 
        <span className="bg-gray-200 text-xs px-2 py-0.5 rounded-full">{tasks.length}</span>
      </h3>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onStatusChange={onStatusChange} />
        ))}
        {tasks.length === 0 && <p className="text-xs text-gray-400 text-center py-4">No tasks here</p>}
      </div>
    </div>
  );
};

export default TaskColumn;