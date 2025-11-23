// src/pages/Employees.js
import React, { useEffect, useState } from 'react';
import api from '../services/api';
import EmployeeForm from '../components/EmployeeForm';

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleCreate = async (data) => {
    try {
      await api.post('/employees', data);
      setEditingEmployee(null);
      fetchEmployees();
    } catch (err) {
      console.error(err);
      alert('Failed to create employee');
    }
  };

  const handleUpdate = async (data) => {
    try {
      await api.put(`/employees/${editingEmployee.id}`, data);
      setEditingEmployee(null);
      fetchEmployees();
    } catch (err) {
      console.error(err);
      alert('Failed to update employee');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    try {
      await api.delete(`/employees/${id}`);
      fetchEmployees();
    } catch (err) {
      console.error(err);
      alert('Failed to delete employee');
    }
  };

  return (
    <div>
      <h2>Employees</h2>

      <h3>{editingEmployee ? 'Edit Employee' : 'Add Employee'}</h3>
      <EmployeeForm
        initialData={editingEmployee}
        onSave={editingEmployee ? handleUpdate : handleCreate}
        onCancel={() => setEditingEmployee(null)}
      />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <table border="1" cellPadding="5" cellSpacing="0" style={{ marginTop: '20px' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Teams (count)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((e) => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.first_name} {e.last_name}</td>
              <td>{e.email}</td>
              <td>{e.Teams ? e.Teams.length : 0}</td>
              <td>
                <button onClick={() => setEditingEmployee(e)}>Edit</button>
                <button onClick={() => handleDelete(e.id)} style={{ marginLeft: '5px' }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {employees.length === 0 && !loading && (
            <tr>
              <td colSpan="5">No employees yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Employees;
