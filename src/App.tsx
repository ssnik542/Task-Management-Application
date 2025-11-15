import React, { useState } from 'react';
import { useTasks } from './hooks/useTasks';
import type { Task } from './types/Task';
import TaskList from './components/TaskList';
import TaskForm from './components/Taskform';

type AppView = 'LIST' | 'ADD' | 'EDIT';

const App: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask, toggleComplete } = useTasks();
  const [currentView, setCurrentView] = useState<AppView>('LIST');
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  const handleAddTask = (title: string, description: string) => {
    addTask(title, description);
    setCurrentView('LIST');
  };

  const handleUpdateTask = (title: string, description: string, status?: string) => {
    if (editingTask) {
      updateTask(editingTask.id, { 
        title, 
        description,
        status: status as Task['status'] 
      });
      setCurrentView('LIST');
      setEditingTask(undefined);
    }
  };

  const startEdit = (task: Task) => {
    setEditingTask(task);
    setCurrentView('EDIT');
  };

  const renderView = () => {
    switch (currentView) {
      case 'ADD':
        return (
          <TaskForm 
            isEdit={false}
            onSubmit={handleAddTask}
            onCancel={() => setCurrentView('LIST')}
          />
        );
      case 'EDIT':
        if (!editingTask) {
            setCurrentView('LIST'); 
            return null;
        }
        return (
          <TaskForm
            isEdit={true}
            initialTask={editingTask}
            onSubmit={handleUpdateTask}
            onCancel={() => {
              setCurrentView('LIST');
              setEditingTask(undefined);
            }}
          />
        );
      case 'LIST':
      default:
        return (
          <>
            <TaskList
              tasks={tasks}
              onEdit={startEdit}
              onDelete={deleteTask}
              onToggleComplete={toggleComplete}
            />
            <button className="fab-add-task" onClick={() => setCurrentView('ADD')}>
              +
            </button>
          </>
        );
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>{currentView === 'ADD' ? 'Add Task' : currentView === 'EDIT' ? 'Edit Task' : 'TODO APP'}</h1>
        {(currentView === 'ADD' || currentView === 'EDIT') && (
          <button className="back-button" onClick={() => setCurrentView('LIST')}>←</button>
        )}
      </header>
      <main className="app-main-content">
        {renderView()}
      </main>
    </div>
  );
};

export default App;