import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  addToCart,
  addToWishlist,
  removeFromWishlist,
} from '../features/cart/cartSlice';

const ProductCard = ({ product }) => {
  // ...rest of the component stays exactly the same
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const wishlistItems = useSelector((state) => state.cart.wishlist);

  const isInWishlist = wishlistItems.some((item) => item.id === product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    dispatch(addToCart(product));
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (isInWishlist) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <div className="product-card-image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="product-card-body">
          <span className="product-card-category">{product.category}</span>
          <h3 className="product-card-title">{product.title}</h3>
          <div className="product-card-rating">
            ★ {product.rating?.rate ?? 'N/A'}{' '}
            <span style={{ color: '#6b6b7b' }}>
              ({product.rating?.count ?? 0})
            </span>
          </div>
          <div className="product-card-footer">
            <span className="product-card-price">
              ${product.price?.toFixed(2)}
            </span>
          </div>
        </div>
      </Link>
      <div className="product-card-actions">
        <button className="btn btn-primary" onClick={handleAddToCart}>
          Add to Cart
        </button>
        <button
          className={`wishlist-icon-btn ${isInWishlist ? 'active' : ''}`}
          onClick={handleToggleWishlist}
          title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {isInWishlist ? '♥' : '♡'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;