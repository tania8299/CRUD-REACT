import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import EditUser from './Pages/EditUser';

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Tania", email: "tania@example.com" },
    { id: 2, name: "John", email: "john@example.com" },
  ]);

  return (
    <div className="min-h-screen bg-gray-100">
    <Router>
      <Routes>
        <Route path="/" element={<Home users={users} setUsers={setUsers} />} />
        <Route path="/edit/:id" element={<EditUser users={users} setUsers={setUsers} />} />
      </Routes>
    </Router>
    </div>
  );
}

export default App;
