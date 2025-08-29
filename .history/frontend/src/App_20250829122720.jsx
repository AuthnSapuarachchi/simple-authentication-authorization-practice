import React, { useState } from 'react';
import Register from './components/Register';
import Login from './components/Login';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  const handleSetToken = (token) => {
    localStorage.setItem('token', token);
    setToken(token);
  };

  return (
    <div>
      {!token ? (
        <>
          <Register />
          <Login setToken={handleSetToken} />
        </>
      ) : (
        <div>Welcome, you are logged in!</div>
      )}
    </div>
  );
}

export default App;
