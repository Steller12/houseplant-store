import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { increaseQuantity, decreaseQuantity, removeItem } from '../features/cartSlice';
import './CartPage.css';

const CartPage = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = useSelector((state) => state.cart.totalItems);

  // Convert items object to an array for mapping
  const itemsArray = Object.values(cartItems);

  // Calculate the total cost
  const totalCost = itemsArray.reduce((acc, item) => {
    return acc + item.details.price * item.quantity;
  }, 0);

  if (itemsArray.length === 0) {
    return (
      <div className="cart-container empty-cart">
        <h2>Your cart is empty.</h2>
        <Link to="/products">
          <button className="continue-shopping-btn">Continue Shopping</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Your Shopping Cart</h1>
      <div className="cart-content">
        <div className="cart-items-list">
          {itemsArray.map(({ details, quantity }) => (
            <div key={details.id} className="cart-item">
              <img src={details.image} alt={details.name} className="cart-item-image" />
              <div className="cart-item-details">
                <h3>{details.name}</h3>
                <p>Unit Price: ${details.price.toFixed(2)}</p>
              </div>
              <div className="cart-item-quantity">
                <button onClick={() => dispatch(decreaseQuantity({ id: details.id }))}>-</button>
                <span>{quantity}</span>
                <button onClick={() => dispatch(increaseQuantity({ id: details.id }))}>+</button>
              </div>
              <p className="cart-item-total">${(details.price * quantity).toFixed(2)}</p>
              <button className="cart-item-delete" onClick={() => dispatch(removeItem({ id: details.id }))}>
                &times;
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <p>Total Plants: <span>{totalItems}</span></p>
          <p>Total Cost: <span>${totalCost.toFixed(2)}</span></p>
          <button className="checkout-btn" onClick={() => alert('Checkout feature coming soon!')}>
            Checkout
          </button>
          <Link to="/products">
            <button className="continue-shopping-btn">Continue Shopping</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartPage;