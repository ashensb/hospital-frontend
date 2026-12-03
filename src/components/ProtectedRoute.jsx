import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
    
  // get token from local storage
  const token = localStorage.getItem('token');

  // if token is not present, redirect user to login page
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // if token has value, then allow user to access the protected route
  return <Outlet />;
};

export default ProtectedRoute;