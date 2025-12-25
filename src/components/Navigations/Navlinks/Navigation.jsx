import React from 'react';
import { Link } from 'react-router-dom';
import classes from './Navigation.module.css';

const Navigation = ({ isOpen, closeMenu }) => {
  return (
    <nav>
      <ul className={`${classes.navLinks} ${isOpen ? classes.open : ''}`}>
        <li><Link to="/" onClick={closeMenu}>Home</Link></li>
        <li><Link to="/orders" onClick={closeMenu}>My Orders</Link></li>
        <li><Link to="/checkout" onClick={closeMenu}>Checkout</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;