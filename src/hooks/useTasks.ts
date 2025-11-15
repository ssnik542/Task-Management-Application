import { useState, useEffect } from 'react';
import type { Task, TaskStatus } from '../types/Task';

const LOCAL_STORAGE_KEY = 'task-management-app-tasks';

/**
 * @returns [tasks, addTask, updateTask, deleteTask]
 */
export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    // 1. Initialize state from local storage on mount
    try {
      const storedTasks = localStorage.getItem(LOCAL_STORAGE_KEY);
      return storedTasks ? JSON.parse(storedTasks) : [];
    } catch (error) {
      console.error('Error reading tasks from local storage:', error);
      return [];
    }
  });

  // 2. Persist tasks to local storage whenever the 'tasks' state changes
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error writing tasks to local storage:', error);
    }
  }, [tasks]);

  /**
   * Adds a new task.
   * @param title The task title.
   * @param description The task description.
   */
  const addTask = (title: string, description: string) => {
    const now = Date.now();
    const newTask: Task = {
      id: now.toString(), // Simple unique ID
      title,
      description,
      status: 'Pending', // New tasks start as 'Pending'
      createdAt: now,
      updatedAt: now,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  /**
   * Updates an existing task by ID.
   * @param id The task ID.
   * @param updatedFields The fields to update.
   */
  const updateTask = (id: string, updatedFields: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              ...updatedFields,
              updatedAt: Date.now(),
            }
          : task
      )
    );
  };

  /**
   * Deletes a task by ID.
   * @param id The task ID.
   */
  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  /**
   * Toggles the status of a task to 'Completed' or back to 'Pending'.
   * @param id The task ID.
   */
  const toggleComplete = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          const newStatus: TaskStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
          return {
            ...task,
            status: newStatus,
            updatedAt: Date.now(),
          };
        }
        return task;
      })
    );
  };

  return { tasks, addTask, updateTask, deleteTask, toggleComplete };
};