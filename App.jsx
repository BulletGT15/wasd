import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Reg from './pages/Reg';
import Profile from './pages/Profile';
import Create from './pages/Create';
import './App.css';

export default function App() {
  return (
    <div className="phone">
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/reg" element={<Reg />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/create" element={<Create />} />
        </Routes>
      </Router>
    </div>
  );
}