import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask } from '../redux/taskSlice';
import './TaskApp.css';

const TaskApp = () => {
  const [task, setTask] = useState('');
  const dispatch = useDispatch();

  const tasks = useSelector((state) => state.tasks.taskList);

  const handleAddTask = () => {
    if (task.trim() === '') {
      alert('Task cannot be empty!');
      return;
    }

    dispatch(addTask(task));
    setTask('');
  };

return (
    <div className="container">
        <h1 className="title">🌸 Aurora Task App</h1>

        <input
        className="input"
        type="text"
        value={task}
        placeholder="Enter task..."
        onChange={(e) => setTask(e.target.value)}
        />

        <button className="button" onClick={handleAddTask}>
        Add Task
        </button>

        <h2 className="list">Task List</h2>

        <ul className="list">
            {tasks.map((t, index) => (
                <li key={index} className="task-item">
                    <input type="checkbox" />
                    <span className="task-text">{t}</span>
                </li>
            ))}
        </ul>
    </div>
);
};

export default TaskApp;