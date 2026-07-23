import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children }) => {
  // ...rest of the component stays exactly the same
  const { isAuthenticated, authChecked } = useSelector((state) => state.auth);
  const location = useLocation();

  // Wait until Firebase's onAuthStateChanged has fired at least once before
  // deciding whether to redirect, so a page refresh doesn't briefly bounce
  // a logged-in user to /login.
  if (!authChecked) {
    return (
      <div className="spinner-wrapper">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;