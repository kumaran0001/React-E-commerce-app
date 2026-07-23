import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, registerUser, clearError } from '../features/auth/authSlice';

const Login = () => {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [formError, setFormError] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  const redirectTo = location.state?.from?.pathname || '/';

  // Synchronizes with the router: once auth state confirms login, navigate away.
  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTo]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateForm = () => {
    if (!formData.email || !formData.password) {
      setFormError('Please fill in all required fields.');
      return false;
    }
    if (formData.password.length < 6) {
      setFormError('Password must be at least 6 characters.');
      return false;
    }
    if (isRegisterMode) {
      if (!formData.name.trim()) {
        setFormError('Please enter your name.');
        return false;
      }
      if (formData.password !== formData.confirmPassword) {
        setFormError('Passwords do not match.');
        return false;
      }
    }
    setFormError('');
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (isRegisterMode) {
      dispatch(
        registerUser({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        })
      );
    } else {
      dispatch(
        loginUser({ email: formData.email, password: formData.password })
      );
    }
  };

  // Called directly from the click handler (not an effect) — this is a
  // response to a user event, not a synchronization with an external system.
  const toggleMode = () => {
    setIsRegisterMode((prev) => !prev);
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    setFormError('');
    dispatch(clearError());
  };

  const displayError = formError || error;

  return (
    <div className="page-wrapper">
      <div className="auth-page">
        <div className="auth-card">
          <h1 className="auth-title">
            {isRegisterMode ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="auth-subtitle">
            {isRegisterMode
              ? 'Sign up to start shopping'
              : 'Log in to continue shopping'}
          </p>

          {displayError && <div className="auth-error">{displayError}</div>}

          <form onSubmit={handleSubmit}>
            {isRegisterMode && (
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                className="form-control"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            {isRegisterMode && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  className="form-control"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : isRegisterMode
                ? 'Sign Up'
                : 'Log In'}
            </button>
          </form>

          <div className="auth-toggle">
            {isRegisterMode ? (
              <>
                Already have an account?{' '}
                <button onClick={toggleMode}>Log In</button>
              </>
            ) : (
              <>
                Don't have an account?{' '}
                <button onClick={toggleMode}>Sign Up</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;