import { Navigate } from 'react-router-dom';

// Redirect to login - Dashboard is now the main page after login
const Index = () => {
  return <Navigate to="/login" replace />;
};

export default Index;
