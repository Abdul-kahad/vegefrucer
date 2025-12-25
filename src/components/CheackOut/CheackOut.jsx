import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createOrder } from "../../services/orderService";
import classes from './CheckOut.module.css';

const CheckOut = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const items = location.state?.items || [];
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Mobile Money');
  const [loading, setLoading] = useState(false);

  const cartItems = items.filter(item => item.quantity > 0);
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = async () => {
    if (!name || !phone) {
      alert('Please fill in name and phone number');
      return;
    }
    
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    setLoading(true);

    const orderData = {
      name,
      phone,
      email,
      paymentMethod,
      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total
    };

    try {
      const savedOrder = await createOrder(orderData);
      alert(`Order placed successfully!\nOrder ID: ${savedOrder.id.substring(0, 8)}\nTotal: GH₵${total}\n\nYou can track your order using your phone number on the Orders page.`);
      navigate('/orders');
    } catch (error) {
      alert('Failed to place order. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={classes.checkout}>
      <h2>Check out</h2>
      
      {cartItems.length > 0 ? (
        <>
          <div className={classes.summary}>
            <h3>Order Summary</h3>
            {cartItems.map(item => (
              <div key={item.id}>
                {item.name} x{item.quantity} - GH₵{item.price * item.quantity}
              </div>
            ))}
            <h3>Total: GH₵{total}</h3>
          </div>

          <div className={classes.form}>
            <input 
              type="text" 
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
            />
            <input 
              type="text" 
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={loading}
            />
            <input 
              type="text" 
              placeholder="Email (optional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
            <select 
              value={paymentMethod} 
              onChange={(e) => setPaymentMethod(e.target.value)}
              disabled={loading}
            >
              <option value="Mobile Money">Mobile Money</option>
              <option value="Credit Card">Credit Card</option>
              <option value="O pay">O pay</option>
            </select>
            <button onClick={handleCheckout} disabled={loading}>
              {loading ? 'Processing...' : 'Check out'}
            </button>
          </div>
        </>
      ) : (
        <div className={classes.emptyCart}>
          <div className={classes.emptyCartIcon}>🛒</div>
          <h3>Your Cart is Empty</h3>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <button onClick={() => navigate('/')}>Start Shopping</button>
        </div>
      )}
    </section>
  );
};

export default CheckOut;