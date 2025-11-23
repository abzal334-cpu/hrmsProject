// src/pages/Teams.js
import React, { useEffect, useState } from 'react';
import api from '../services/api';
import TeamForm from '../components/TeamForm';

function Teams() {
  const [teams, setTeams] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [editingTeam, setEditingTeam] = useState(null);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  const fetchTeams = async () => {
    try {
      setLoading(true);
      const res = await api.get('/teams');
      setTeams(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to load teams');
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const res = await api.get('/employees');
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTeams();
    fetchEmployees();
  }, []);

  const handleCreate = async (data) => {
    try {
      await api.post('/teams', data);
      setEditingTeam(null);
      fetchTeams();
    } catch (err) {
      console.error(err);
      alert('Failed to create team');
    }
  };

  const handleUpdate = async (data) => {
    try {
      await api.put(`/teams/${editingTeam.id}`, data);
      setEditingTeam(null);
      fetchTeams();
    } catch (err) {
      console.error(err);
      alert('Failed to update team');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this team?')) return;
    try {
      await api.delete(`/teams/${id}`);
      fetchTeams();
    } catch (err) {
      console.error(err);
      alert('Failed to delete team');
    }
  };

  const handleAssign = async (teamId) => {
    if (!selectedEmployeeId) {
      alert('Select an employee first');
      return;
    }
    try {
      await api.post(`/teams/${teamId}/assign`, { employeeId: Number(selectedEmployeeId) });
      fetchTeams();
    } catch (err) {
      console.error(err);
      alert('Failed to assign employee');
    }
  };

  return (
    <div>
      <h2>Teams</h2>

      <h3>{editingTeam ? 'Edit Team' : 'Add Team'}</h3>
      <TeamForm
        initialData={editingTeam}
        onSave={editingTeam ? handleUpdate : handleCreate}
        onCancel={() => setEditingTeam(null)}
      />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <h3>Assign Employee to Team</h3>
      <div style={{ marginBottom: '15px' }}>
        <select
          value={selectedEmployeeId}
          onChange={(e) => setSelectedEmployeeId(e.target.value)}
        >
          <option value="">-- Select Employee --</option>
          {employees.map((e) => (
            <option key={e.id} value={e.id}>
              {e.first_name} {e.last_name} (ID: {e.id})
            </option>
          ))}
        </select>
      </div>

      <table border="1" cellPadding="5" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Employees</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.name}</td>
              <td>
                {t.Employees && t.Employees.length > 0
                  ? t.Employees.map((e) => `${e.first_name} ${e.last_name}`).join(', ')
                  : 'No employees'}
              </td>
              <td>
                <button onClick={() => setEditingTeam(t)}>Edit</button>
                <button onClick={() => handleDelete(t.id)} style={{ marginLeft: '5px' }}>
                  Delete
                </button>
                <button
                  onClick={() => handleAssign(t.id)}
                  style={{ marginLeft: '5px' }}
                >
                  Assign Selected Employee
                </button>
              </td>
            </tr>
          ))}
          {teams.length === 0 && !loading && (
            <tr>
              <td colSpan="4">No teams yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Teams;
