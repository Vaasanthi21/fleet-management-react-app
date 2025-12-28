import React, { useContext } from 'react';
import { AuthContext } from '../App.jsx';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { setIsAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  const logout = () => {
    setIsAuthenticated(false);
    navigate('/login', { replace: true });
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: 12, borderBottom: '1px solid #ddd' }}>
      <strong>Admin Dashboard</strong>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
