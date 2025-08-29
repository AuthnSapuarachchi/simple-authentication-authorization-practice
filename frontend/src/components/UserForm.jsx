import React, { useState } from 'react';
import axios from 'axios';

export default function UserForm({ onUserAdded }) {
  const [formData, setFormData] = useState({ username:'', email:'', password:'', role:'customer' });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:5000/api/users', formData, { headers: { Authorization: `Bearer ${token}` }});
      onUserAdded();
    } catch (error) {
      alert('Failed to add user');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="username" onChange={handleChange} placeholder="Username" required />
      <input name="email" type="email" onChange={handleChange} placeholder="Email" required />
      <input name="password" type="password" onChange={handleChange} placeholder="Password" required />
      <select name="role" onChange={handleChange}>
        <option value="customer">Customer</option>
        <option value="mechanic">Mechanic</option>
        <option value="manager">Manager</option>
        <option value="admin">Admin</option>
      </select>
      <button type="submit">Add User</button>
    </form>
  );
}
