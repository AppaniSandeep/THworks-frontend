import React, { useState, useEffect } from 'react'
import TaskItem from '../TaskItem/TaskItem';

import "./TaskList.css"


export default function TaskList() {
    const [taskData, setTaskData] = useState([]);

    const fetchedTasks = async () => {
        try {
            const response = await fetch('https://thworks-backend-z7b3.onrender.com/tasks');
            const data = await response.json();
            if (response.ok) {
                const updatedData = data.data.map((task) => ({
                    id : task.id,
                    title : task.title,
                    description : task.description,
                    priority : task.priority,
                    dueDate : task.due_date,
                    status: task.status
                }))
                setTaskData(updatedData);
                console.log(updatedData)
            }
        } catch (error) {
            console.log(`Error: ${error.message}`);
        }
    }

    useEffect(() => {
        fetchedTasks();
    }, [])

    const deleteTask = taskId => {
        const taskToDelete = taskData.find(task => task.id === taskId);
        if (!taskToDelete) {
            alert("Task not found");
            return;
        }
        const confirmDelete = window.confirm(`Are you sure you want to delete the task: ${taskToDelete.title}?`);
        if (!confirmDelete) {
            return;
        }
        const updatedTaskList = taskData.filter(task => task.id !== taskId);
        setTaskData(updatedTaskList);
        // Delete on server
        fetch(`http://localhost:3001/tasks/${taskId}`, {
            method: 'DELETE'
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            console.log('Task deleted successfully:', data);
        })
        .catch(error => {
            console.error('Error deleting task:', error);
        });
    }

  return (
    <div>
        <nav>
            <ul>
                <li><a href="/">Add Task</a></li>
            </ul>
        </nav>
        <h2>Task List</h2>
        <ul>
            {taskData.map((task) => (
                <TaskItem key={task.id} task={task} deleteTask={deleteTask} />
            ))}
        </ul>
    </div>
  )
}
