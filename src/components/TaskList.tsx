import React, { useMemo, useState } from 'react';
import type { Task, TaskStatus } from '../types/Task';
import TaskItem from './TaskItem'; // Assumed to be imported and functional

interface TaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onEdit, onDelete, onToggleComplete }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const [collapsedGroups, setCollapsedGroups] = useState<Record<TaskStatus, boolean>>({
    'In Progress': false, // Start expanded
    'Pending': false,     // Start expanded
    'Completed': false,   // Start expanded
  });

  // Handler to toggle the collapse state for a specific group
  const handleToggleGroup = (status: TaskStatus) => {
    setCollapsedGroups(prev => ({
      ...prev,
      [status]: !prev[status], // Flip the current boolean value
    }));
  };
  
  // UseMemo to group and filter tasks efficiently
  const groupedAndFilteredTasks = useMemo(() => {
    // 1. Filter by search term
    const filtered = tasks.filter(task => 
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // 2. Initialize and populate groups
    const grouped: Record<TaskStatus, Task[]> = {
      'In Progress': [],
      'Pending': [],
      'Completed': [],
    };
    
    filtered.forEach(task => {
      // Ensure only valid statuses are grouped
      if (task.status === 'In Progress' || task.status === 'Pending' || task.status === 'Completed') {
        grouped[task.status].push(task);
      }
    });

    return grouped;
  }, [tasks, searchTerm]);
  
  const displayOrder: TaskStatus[] = ['In Progress', 'Pending', 'Completed'];

  return (
    <div className="task-list-container">
      {/* Search/Filter Bar */}
      <input
        type="text"
        placeholder="Search To-Do"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      
      {/* Task Grouping and Display */}
      {displayOrder.map((status) => {
        const list = groupedAndFilteredTasks[status];
        const isCollapsed = collapsedGroups[status];

        return (
          <div key={status} className="task-group">
            {/* Header with Click Handler for Toggling */}
            <h3 
              className="group-header" 
              onClick={() => handleToggleGroup(status)}
            >
              <span>{status} ({list.length})</span>
              <span className="toggle-icon">
                {isCollapsed ? '▼' : '▲'} 
              </span>
            </h3>
            
            {/* Conditional Rendering of the Task List */}
            {!isCollapsed && (
              <div className="task-items-wrapper">
                {list.length > 0 ? (
                  list.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onToggleComplete={onToggleComplete}
                    />
                  ))
                ) : (
                  <p className="empty-group-message">No tasks found in this category.</p>
                )}
              </div>
            )}
            {isCollapsed && <div className="collapsed-spacer" />}
          </div>
        );
      })}
    </div>
  );
};

export default TaskList;