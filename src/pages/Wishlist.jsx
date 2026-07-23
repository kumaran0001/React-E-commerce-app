import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  removeFromWishlist,
  moveToCartFromWishlist,
} from '../features/cart/cartSlice';

const Wishlist = () => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.cart.wishlist);

  if (wishlistItems.length === 0) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">♡</div>
            <h3>Your wishlist is empty</h3>
            <p>Save items you love here for later.</p>
            <Link to="/" className="btn btn-primary">
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <h1 className="page-title">Your Wishlist</h1>
        <p className="page-subtitle">
          {wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''} saved
        </p>

        <div className="wishlist-grid">
          {wishlistItems.map((product) => (
            <div className="product-card" key={product.id}>
              <Link to={`/product/${product.id}`}>
                <div className="product-card-image">
                  <img src={product.image} alt={product.title} />
                </div>
                <div className="product-card-body">
                  <span className="product-card-category">
                    {product.category}
                  </span>
                  <h3 className="product-card-title">{product.title}</h3>
                  <div className="product-card-footer">
                    <span className="product-card-price">
                      ${product.price?.toFixed(2)}
                    </span>
                  </div>
                </div>
              </Link>
              <div className="product-card-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => dispatch(moveToCartFromWishlist(product.id))}
                >
                  Move to Cart
                </button>
                <button
                  className="wishlist-icon-btn active"
                  onClick={() => dispatch(removeFromWishlist(product.id))}
                  title="Remove from wishlist"
                >
                  ♥
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;