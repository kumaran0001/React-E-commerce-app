import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser } from '../features/auth/authSlice';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  // ...rest of the component stays exactly the same
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.cart.wishlist);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    closeMenu();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-logo" onClick={closeMenu}>
          Shop<span>Ease</span>
        </NavLink>

        <button
          className="navbar-hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" className="navbar-link" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink
            to="/wishlist"
            className="navbar-icon-link"
            onClick={closeMenu}
            title="Wishlist"
          >
            ♥ Wishlist
            {wishlistCount > 0 && (
              <span className="navbar-badge">{wishlistCount}</span>
            )}
          </NavLink>

          <NavLink
            to="/cart"
            className="navbar-icon-link"
            onClick={closeMenu}
            title="Cart"
          >
            🛒 Cart
            {cartCount > 0 && <span className="navbar-badge">{cartCount}</span>}
          </NavLink>

          {isAuthenticated && (
            <NavLink to="/orders" className="navbar-link" onClick={closeMenu}>
              Orders
            </NavLink>
          )}

          {isAuthenticated ? (
            <div className="navbar-user">
              <span className="navbar-username">
                Hi, {user?.displayName || user?.email?.split('@')[0]}
              </span>
              <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <NavLink to="/login" className="btn btn-primary btn-sm" onClick={closeMenu}>
              Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;