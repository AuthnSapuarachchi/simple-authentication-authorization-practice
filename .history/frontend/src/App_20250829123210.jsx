import React, { useState } from 'react';
import Register from './components/Register';
import Login from './components/Login';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [showLogin, setShowLogin] = useState(true);

  const handleSetToken = (token) => {
    localStorage.setItem('token', token);
    setToken(token);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken('');
    setShowLogin(true);
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', padding: 20, border: '1px solid #ccc', borderRadius: 8 }}>
      {!token ? (
        <>
          {showLogin ? (
            <>
              <Login setToken={handleSetToken} />
              <p style={{ textAlign: 'center' }}>
                Don't have an account?{' '}
                <button type="button" onClick={() => setShowLogin(false)} style={{ background: 'none', border: 'none', color: 'blue', cursor: 'pointer' }}>Register</button>
              </p>
            </>
          ) : (
            <>
              <Register />
              <p style={{ textAlign: 'center' }}>
                Already have an account?{' '}
                <button type="button" onClick={() => setShowLogin(true)} style={{ background: 'none', border: 'none', color: 'blue', cursor: 'pointer' }}>Login</button>
              </p>
            </>
          )}
        </>
      ) : (
        <div style={{ textAlign: 'center' }}>
          <div>Welcome, you are logged in!</div>
          <button onClick={handleLogout} style={{ marginTop: 20 }}>Logout</button>
        </div>
      )}
    </div>
  );
}

export default App;
