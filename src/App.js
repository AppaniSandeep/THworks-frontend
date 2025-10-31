import React from 'react';
import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import './App.css';
import TaskForm from './TaskForm/TaskForm';
import TaskList from './TaskList/TaskList';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TaskForm/>} />
        <Route path="/tasks" element={<TaskList/>} />
        <Route path="/edit/:taskId" element={<TaskForm/>} />
      </Routes>
    </Router>
  );
}

export default App;
