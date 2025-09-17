import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Header.css';
import cartIcon from '../../assets/cart-icon.svg'; // We'll need a cart icon

const Header = () => {
  // Get the total number of items from the Redux store
  const totalItems = useSelector((state) => state.cart.totalItems);

  return (
    <header className="site-header">
      <div className="header-content">
        <Link to="/products" className="logo">Verde</Link>
        <nav className="navigation">
          <Link to="/products">Products</Link>
          <Link to="/cart" className="cart-link">
            <img src={cartIcon} alt="Shopping Cart" className="cart-icon" />
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;