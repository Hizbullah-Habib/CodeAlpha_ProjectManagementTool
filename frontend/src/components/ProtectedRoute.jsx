import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { token, loading } = useContext(AuthContext);

  if (loading) return <div className="text-center mt-20">Loading...</div>;

  return token ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;