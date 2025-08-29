import React, { useState } from 'react';
import UserList from './components/UserList';
import UserForm from './components/UserForm';

function App() {
  const [refresh, setRefresh] = useState(false);
  return (
    <div>
      <UserForm onSuccess={() => setRefresh(!refresh)} />
      <UserList key={refresh} />
    </div>
  );
}

export default App;
