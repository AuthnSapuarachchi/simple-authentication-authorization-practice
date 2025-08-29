import React, { useState } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import UserList from './components/UserList';
import UserForm from './components/UserForm';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [refreshUsers, setRefreshUsers] = useState(false);

  if (!token) {
    return (
      <div>
        <h1>Garage Management System - Login/Register</h1>
        <Register />
        <Login setToken={setToken} />
      </div>
    );
  }

  return (
    <div>
      <h1>User Management</h1>
      <UserForm onUserAdded={() => setRefreshUsers(!refreshUsers)} />
      <UserList key={refreshUsers} />
    </div>
  );
}

export default App;
