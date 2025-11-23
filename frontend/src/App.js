import React from 'react';
import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import RegisterOrg from './pages/RegisterOrg';
import Login from './pages/Login';
import Employees from './pages/Employees';
import Teams from './pages/Teams';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav style={{ padding: '10px', borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
      <Link to="/employees" style={{ marginRight: '10px' }}>Employees</Link>
      <Link to="/teams" style={{ marginRight: '10px' }}>Teams</Link>
      {!token && (
        <>
          <Link to="/register" style={{ marginRight: '10px' }}>Register Org</Link>
          <Link to="/login">Login</Link>
        </>
      )}
      {token && <button style={{ marginLeft: '20px' }} onClick={handleLogout}>Logout</button>}
    </nav>
  );
}

export default function App() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <Navbar />
      <Routes>
        <Route path="/register" element={<RegisterOrg />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/employees"
          element={
            <ProtectedRoute>
              <Employees />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teams"
          element={
            <ProtectedRoute>
              <Teams />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}
