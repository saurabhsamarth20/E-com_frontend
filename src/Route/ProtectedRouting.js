import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ element: Component }) => {
  const token = sessionStorage.getItem("token");
  const isAuthenticated = !!token; // Or however you manage your auth state
  
  return isAuthenticated ? <Component /> : <Navigate to="/login" />;
  
};

export default ProtectedRoute;
