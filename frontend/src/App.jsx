import { useState, useEffect } from "react";
import axios from "axios";
import { AuthProvider } from "./context/AuthContext";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Admin from  './pages/Admin';
import Tasks from "./pages/Tasks";
import DashboardLayout from "./components/DashboardLayout";
import './App.css';


function App() {
  const [message, setMessage] = useState("");

  /*useEffect(() => {
    axios.get("http://localhost:5000")
      .then(res => setMessage(res.data))
      .catch(err => console.error(err));
  }, []); */

  return (
    
  <AuthProvider>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>

      <Routes>
  <Route path="/" element={<h1 className="center-screen">Welcome to TaskFlow</h1>} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />

  {/* Protected pages */}
  <Route path="/dashboard" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
  <Route path="/tasks" element={<DashboardLayout><Tasks /></DashboardLayout>} />
  <Route path="/admin" element={<DashboardLayout><Admin /></DashboardLayout>} />
</Routes>

    </AuthProvider>
  );
}

export default App;
