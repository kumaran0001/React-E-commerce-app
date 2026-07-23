import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const formatDate = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const OrderHistory = () => {
  const orders = useSelector((state) => state.cart.orders);

  if (orders.length === 0) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <h3>No orders yet</h3>
            <p>Your past orders will show up here once you check out.</p>
            <Link to="/" className="btn btn-primary">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <h1 className="page-title">Order History</h1>
        <p className="page-subtitle">
          {orders.length} order{orders.length !== 1 ? 's' : ''} placed
        </p>

        {orders.map((order) => (
          <div className="order-card" key={order.id}>
            <div className="order-card-header">
              <div>
                <div className="order-card-id">{order.id}</div>
                <div className="order-card-date">{formatDate(order.date)}</div>
              </div>
              <span className="order-status-badge">{order.status}</span>
            </div>

            <div className="order-card-products">
              {order.items.map((item) => (
                <div className="order-product-row" key={item.id}>
                  <img src={item.image} alt={item.title} />
                  <div style={{ flex: 1 }}>
                    <div>{item.title}</div>
                    <div style={{ color: '#6b6b7b', fontSize: '0.8rem' }}>
                      Qty: {item.quantity} × ${item.price.toFixed(2)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="order-card-footer">
              <div style={{ color: '#6b6b7b', fontSize: '0.85rem' }}>
                Shipped to: {order.shippingInfo?.address},{' '}
                {order.shippingInfo?.city}, {order.shippingInfo?.country}
              </div>
              <div className="order-card-total">
                Total: ${order.total.toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistory;