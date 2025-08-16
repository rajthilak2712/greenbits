import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import PrescriptionForm from './components/PrescriptionForm';
import PrescriptionList from './components/PrescriptionList';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav>
          <ul>
            <li>
              <Link to="/login">Login</Link>
            </li>
            <li>
              <Link to="/register">Register</Link>
            </li>
            <li>
              <Link to="/prescriptions/new">Create Prescription</Link>
            </li>
            <li>
              <Link to="/prescriptions">My Prescriptions</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/prescriptions/new" element={<PrescriptionForm />} />
          <Route path="/prescriptions" element={<PrescriptionList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
