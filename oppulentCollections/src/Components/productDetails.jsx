import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './productDetails.css';
import OrderConfirmation from './orderConfirmation';

const bathroomProducts = [
  {
    id: 1,
    name: 'Rainfall Shower Head',
    category: 'Shower',
    price: '$89.99',
    image: 'https://example.com/showerhead.jpg',
    description: 'Experience a luxurious rainfall shower with this high-pressure shower head.',
  },
  {
    id: 2,
    name: 'Freestanding Bathtub',
    category: 'Bathtub',
    price: '$799.00',
    image: 'https://example.com/bathtub.jpg',
    description: 'Elegant freestanding bathtub perfect for modern bathrooms.',
  },
  {
    id: 3,
    name: 'LED Vanity Mirror',
    category: 'Mirror',
    price: '$129.50',
    image: 'https://example.com/mirror.jpg',
    description: 'Bright LED mirror with touch controls and anti-fog technology.',
  },
  {
    id: 4,
    name: 'Wall-Mounted Shower Panel',
    category: 'Shower',
    price: '$249.99',
    image: 'https://example.com/showerpanel.jpg',
    description: 'Multi-function shower panel with massage jets and rainfall head.',
  },
];

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const product = bathroomProducts.find(p => p.id === parseInt(productId));

  const [quantity, setQuantity] = useState(1);
  const [showConfirmation, setShowConfirmation] = useState(false);

  if (!product) {
    return <div>Product not found.</div>;
  }

  const numericPrice = parseFloat(product.price.replace('$', ''));
  const totalPrice = (numericPrice * (isNaN(quantity) ? 0 : quantity)).toFixed(2);

  const handleAddToCart = () => {
    // Simulate adding to cart
    setShowConfirmation(true);
  };

  const handleCloseModal = () => {
    setShowConfirmation(false);
    navigate('/home');
  };

  return (
    <div className="productDetail">
      <img src={product.image} alt={product.name} className="detail-image" />
      <div className="detail-info">
        <h1>{product.name}</h1>
        <p className="category">Category: {product.category}</p>
        <p className="description">{product.description}</p>
        <p className="price">Price: {product.price}</p>

        <div className="quantity-selector">
          <label htmlFor="quantity">Quantity:</label>
          <input
            type="number"
            id="quantity"
            min="1"
            value={quantity}
            onChange={e => setQuantity(parseInt(e.target.value))}
          />
        </div>

        <p className="total">Total: ${totalPrice}</p>

        <button onClick={handleAddToCart} className="add-to-cart">
          Add to Cart
        </button>
      </div>

      {showConfirmation && <OrderConfirmation onClose={handleCloseModal} />}
    </div>
  );
};

export default ProductDetail;
