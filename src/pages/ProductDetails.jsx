import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProductById,
  clearSelectedProduct,
} from '../features/products/productSlice';
import {
  addToCart,
  addToWishlist,
  removeFromWishlist,
} from '../features/cart/cartSlice';

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  const { selectedProduct: product, detailsLoading, detailsError } =
    useSelector((state) => state.products);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const wishlistItems = useSelector((state) => state.cart.wishlist);

  const isInWishlist = product
    ? wishlistItems.some((item) => item.id === product.id)
    : false;

  useEffect(() => {
    dispatch(fetchProductById(id));
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [dispatch, id]);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart(product));
    }
  };

  const handleToggleWishlist = () => {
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

  if (detailsLoading) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="spinner-wrapper">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  if (detailsError) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="error-box">
            <p>{detailsError}</p>
            <button
              className="btn btn-primary btn-sm"
              style={{ marginTop: '12px' }}
              onClick={() => dispatch(fetchProductById(id))}
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="product-details">
          <div className="product-details-image">
            <img src={product.image} alt={product.title} />
          </div>
          <div>
            <span className="product-details-category">
              {product.category}
            </span>
            <h1 className="product-details-title">{product.title}</h1>
            <div className="product-details-rating">
              ★ {product.rating?.rate ?? 'N/A'}
              <span className="count">({product.rating?.count ?? 0} reviews)</span>
            </div>
            <div className="product-details-price">
              ${product.price?.toFixed(2)}
            </div>
            <p className="product-details-description">
              {product.description}
            </p>

            <div className="quantity-selector">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <div className="product-details-actions">
              <button className="btn btn-primary" onClick={handleAddToCart}>
                Add to Cart
              </button>
              <button
                className="btn btn-secondary"
                onClick={handleToggleWishlist}
              >
                {isInWishlist ? '♥ Remove from Wishlist' : '♡ Add to Wishlist'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;