import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom';

import "./Taskform.css";

export default function TaskForm() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("low");
    const [date, setDate] = useState("");
    const [status, setStatus] = useState('todo');
    const {taskId} = useParams();
    const navigate = useNavigate();

    useEffect(() => {
      if (taskId) {
        const fetchTaskDetails = async () => {
          try {
            const response = await fetch(`https://thworks-backend-z7b3.onrender.com/tasks/${taskId}`);
            const data = await response.json();
            if (response.ok) {
              setTitle(data.title);
              setDescription(data.description);
              setPriority(data.priority);
              setDate(data.due_date);
              setStatus(data.status);
            } else {
              alert("Failed to fetch task details");
            }
          } catch (error) {
            console.log(`Error: ${error.message}`);
          }
        }
        fetchTaskDetails();
      }
    }, [taskId])

    const handleSubmit = async (event) => {
      event.preventDefault();
      
      if (!title || !description || !priority || !date || !status){
        alert("Please fill all the fields")
        return;
      }

      const taskData = {title, description,priority,due_date:date,status}
      try {
        if (taskId) {
          // Update (PATCH)
          const response = await fetch(`https://thworks-backend-z7b3.onrender.com/tasks/${taskId}`, {
            method: 'PATCH',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(taskData)
          });
          if (!response) {
            alert('Failed to update task')
          }
          alert("Task updated successfully");
        } else {
          // Create (POST)
          const response = await fetch('https://thworks-backend-z7b3.onrender.com/tasks', {
          method: 'POST',
          headers: {
            'Content-Type' : 'application/json',
          },
          body: JSON.stringify(taskData)
          })

          if (response.ok) {
            setTitle("");
            setDescription("");
            setPriority("low");
            setDate("");
            setStatus("todo");
            alert("Task Added Successfully");
            navigate("/tasks")
          }
        }
      } catch (error) {
          console.log(`Error: ${error.message}`);
        }
      }
    



  return (
    <div className='bg-container'>
      <nav>
        <ul>
          <li><a href="/">Add Task</a></li>
          <li><a href="/tasks">View Tasks</a></li>
        </ul>
      </nav>
      <h1>{taskId ? "Edit Task": "Add Your Tasks"}</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title:</label>
        <input type="text" id="title" placeholder='Enter the title' value={title} onChange={(event) => setTitle(event.target.value)} />
        <label htmlFor="description">Description:</label>
        <input type="text" id="description" placeholder='Enter the description' value={description} onChange={(event) => setDescription(event.target.value)} />
        <label htmlFor='priority'>Priority:</label>
        <select id="priority" name="priority" value={priority} onChange={(event) => setPriority(event.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
        </select>
        <label htmlFor='date'>Date:</label>
        <input type="date" id="date" value={date} onChange={(event) => setDate(event.target.value)} />
        <label htmlFor='status'>Status:</label>
        <select id="status" value={status} onChange={(event) => setStatus(event.target.value)} >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button type='submit'>{taskId ? "Update Task" : "Add Task"}</button>
      </form>
    </div>
  )
}
