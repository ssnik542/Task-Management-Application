import React from 'react';
import type { Task } from '../types/Task';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit, onDelete, onToggleComplete }) => {
  const isCompleted = task.status === 'Completed';

  // Helper to format date based on task.createdAt
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    }).replace(/,/g, '');
  };

  return (
    <div className={`task-item task-status-${task.status.toLowerCase().replace(' ', '-')}`}>
      <div className="task-info">
        <h4 className={isCompleted ? 'strikethrough' : ''}>
          {task.title}
        </h4>
        <p className="task-description">{task.description}</p>
        <span className="task-date">
          {formatDate(task.createdAt)}
        </span>
        <span className="task-status-indicator">
          {task.status}
        </span>
      </div>
      
      <div className="task-actions">
        <button 
          onClick={() => onToggleComplete(task.id)}
          aria-label={isCompleted ? "Mark as Pending" : "Mark as Complete"}
          className="btn-toggle-status"
        >
          {isCompleted ? '✅' : '✔️'} 
        </button>

        <button onClick={() => onEdit(task)} className="btn-edit">
          ✏️
        </button>

        <button onClick={() => onDelete(task.id)} className="btn-delete">
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TaskItem;