import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { products } from '../mockData';
import { addItem } from '../features/cartSlice';
import './ProductsPage.css';

const ProductsPage = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
  };

  // Group products by category
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="products-container">
      {categories.map(category => (
        <section key={category} className="category-section">
          <h2>{category}</h2>
          <div className="products-grid">
            {products.filter(p => p.category === category).map(product => {
              const isAdded = cartItems[product.id];
              return (
                <div key={product.id} className="product-card">
                  <img src={product.image} alt={product.name} className="product-image" />
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">${product.price.toFixed(2)}</p>
                  <button 
                    onClick={() => handleAddToCart(product)} 
                    disabled={isAdded}
                    className="add-to-cart-btn"
                  >
                    {isAdded ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

export default ProductsPage;