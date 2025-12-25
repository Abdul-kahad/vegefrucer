import React, { useState } from 'react';
import { getOrdersByPhone } from '../../services/orderService';
import classes from './Orders.module.css';

const Orders = () => {
  const [phone, setPhone] = useState('');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!phone.trim()) {
      alert('Please enter your phone number');
      return;
    }

    setLoading(true);
    setSearched(true);
    
    try {
      const userOrders = await getOrdersByPhone(phone);
      setOrders(userOrders);
    } catch (error) {
      alert('Failed to fetch orders');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return '#FFA500';
      case 'processing': return '#2196F3';
      case 'completed': return '#4CAF50';
      case 'cancelled': return '#f44336';
      default: return '#666';
    }
  };

  return (
    <section className={classes.ordersContainer}>
      <h2>Track Your Orders</h2>
      
      <div className={classes.searchBox}>
        <input
          type="text"
          placeholder="Enter your phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          disabled={loading}
        />
        <button onClick={handleSearch} disabled={loading}>
          {loading ? 'Searching...' : 'Search Orders'}
        </button>
      </div>

      {searched && (
        <div className={classes.ordersResults}>
          {orders.length === 0 ? (
            <p className={classes.noOrders}>No orders found for this phone number.</p>
          ) : (
            <div className={classes.ordersList}>
              {orders.map((order) => (
                <div key={order.id} className={classes.orderCard}>
                  <div className={classes.orderHeader}>
                    <h3>Order #{order.id.substring(0, 8)}</h3>
                    <span 
                      className={classes.status}
                      style={{ backgroundColor: getStatusColor(order.status) }}
                    >
                      {order.status.toUpperCase()}
                    </span>
                  </div>

                  <div className={classes.orderInfo}>
                    <p><strong>Name:</strong> {order.name}</p>
                    <p><strong>Phone:</strong> {order.phone}</p>
                    <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
                    <p><strong>Date:</strong> {formatDate(order.createdAt)}</p>
                  </div>

                  <div className={classes.orderItems}>
                    <h4>Items:</h4>
                    {order.items.map((item, index) => (
                      <div key={index} className={classes.item}>
                        <span>{item.name} x{item.quantity}</span>
                        <span>GH₵{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className={classes.orderTotal}>
                    <strong>Total: GH₵{order.total}</strong>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Orders;