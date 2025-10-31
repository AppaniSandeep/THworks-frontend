import React from 'react';
import {useNavigate} from 'react-router-dom';

import "./TaskItem.css";

export default function TaskItem({task, deleteTask}) {

  const navigate = useNavigate();

  const handleUpdate = () => {
    navigate(`/edit/${task.id}`)
  }

  const handleDelete = () => {
    deleteTask(task.id)
  }

  return (
    <li className='task-item'>
        <h2>{task.title}</h2>
        <p>{task.description}</p>
        <p>Priority: {task.priority}</p>
        <p>Date: {task.dueDate}</p>
        <p>Status: {task.status}</p>
        <div>
          <button type='button' onClick={handleUpdate}>Update</button>
          <button type="button" onClick={handleDelete}>Delete</button>
        </div>
    </li>       
  )
}
