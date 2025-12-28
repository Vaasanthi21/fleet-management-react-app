import React, { useMemo, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Admin from './pages/Admin.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';

export const AuthContext = React.createContext(null);

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const authValue = useMemo(() => ({ isAuthenticated, setIsAuthenticated }), [isAuthenticated]);

  return (
    <AuthContext.Provider value={authValue}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthContext.Provider>
  );
}
