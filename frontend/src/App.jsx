import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/Home';
import Dashboard from '@pages/Dashboard';
import InterviewSetup from '@pages/InterviewSetup';
import InterviewSession from '@pages/InterviewSession';
import Results from '@pages/Results';
import Login from '@pages/Login';
import SignUp from '@pages/SignUp';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/interview/setup" element={<InterviewSetup />} />
      <Route path="/interview/session" element={<InterviewSession />} />
      <Route path="/interview/results" element={<Results />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
    </Routes>
  );
}

export default App;