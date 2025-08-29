import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:5000/api/users', { headers: { Authorization: `Bearer ${token}` }})
      .then(res => setUsers(res.data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2>Users</h2>
      <ul>
        {users.map(u => <li key={u._id}>{u.username} - {u.role}</li>)}
      </ul>
    </div>
  );
}
