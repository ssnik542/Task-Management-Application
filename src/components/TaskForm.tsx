import React, { useState } from 'react';
import type { Task, TaskStatus } from '../types/Task';

interface TaskFormProps {
  initialTask?: Task;
  onSubmit: (title: string, description: string, status?: TaskStatus) => void;
  onCancel: () => void;
  isEdit: boolean;
}

const TaskForm: React.FC<TaskFormProps> = ({ initialTask, onSubmit, onCancel, isEdit }) => {
  const [title, setTitle] = useState(initialTask?.title || '');
  const [description, setDescription] = useState(initialTask?.description || '');
  const [status, setStatus] = useState<TaskStatus>(initialTask?.status || 'Pending');
  
  const isTitleValid = title.trim().length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isTitleValid) {
      // Only pass status if it's an edit form
      const statusToSubmit = isEdit ? status : undefined; 
      onSubmit(title, description, statusToSubmit);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h3>{isEdit ? 'Edit Task' : 'Add Task'}</h3>
      
      {/* Title Input */}
      <input
        type="text"
        placeholder="Enter the title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      
      {/* Description Input */}
      <textarea
        placeholder="Enter the description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* Status Dropdown - Only shown in Edit Task mode */}
      {isEdit && (
        <select value={status} onChange={(e) => setStatus(e.target.value as TaskStatus)}>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      )}

      {/* Action Buttons */}
      <div className="form-actions">
        <button type="button" onClick={onCancel} className="btn-cancel">
          Cancel
        </button>
        <button type="submit" disabled={!isTitleValid} className={`btn-${isEdit ? 'update' : 'add'}`}>
          {isEdit ? 'Update' : 'Add'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;