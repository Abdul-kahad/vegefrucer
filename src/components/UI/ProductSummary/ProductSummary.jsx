import React from 'react'
import classes from './ProductSummary.module.css'
import { useNavigate } from 'react-router-dom';

const ProductSummary = ({ items, onClose, show }) => {
  const navigate = useNavigate();

  const handleCheckout = () => {
  navigate('/checkout', { state: { items: items } });
  onClose();
};
  
  if (!show) return null;
  // Filter items with quantity > 0
  const selectedItems = items.filter(item => item.quantity > 0);
  
  // Calculate total price
  const totalPrice = selectedItems.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);

  // Calculate total items
  const totalItems = selectedItems.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  return (
    <div className={classes.ProductSummary}>
      <div className={classes.Summary}>
        <button className={classes.closeBtn} onClick={onClose}>×</button>
        <h3>Products Picked</h3>
        
        {selectedItems.length === 0 ? (
          <p className={classes.emptyMessage}>No products selected yet</p>
        ) : (
          <>
            <div className={classes.itemsList}>
              {selectedItems.map(item => (
                <div key={item.id} className={classes.summaryItem}>
                  <div className={classes.itemInfo}>
                    <span className={classes.itemName}>
                      {item.name.charAt(0).toUpperCase() + item.name.slice(1)}
                    </span>
                    <span className={classes.itemQuantity}>
                      Qty: {item.quantity}
                    </span>
                  </div>
                  <span className={classes.itemTotal}>
                    ${item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>
            
            <div className={classes.totalSection}>
              <div className={classes.totalItems}>
                Total Items: {totalItems}
              </div>
              <div className={classes.totalPrice}>
                Total: ${totalPrice}
              </div>
            </div>
            <button onClick={handleCheckout} className={classes.checkOutBtn}>Proceed to Checkout</button>
          </>
        )}
      </div>
    </div>
  )
}

export default ProductSummary