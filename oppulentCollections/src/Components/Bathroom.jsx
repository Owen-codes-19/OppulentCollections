import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Bathroom.css';

const bathroomProducts = [
  {
    id: 1,
    name: 'Rainfall Shower Head',
    category: 'Shower',
    price: '$89.99',
    image: 'https://example.com/showerhead.jpg',
  },
  {
    id: 2,
    name: 'Freestanding Bathtub',
    category: 'Bathtub',
    price: '$799.00',
    image: 'https://example.com/bathtub.jpg',
  },
  {
    id: 3,
    name: 'LED Vanity Mirror',
    category: 'Mirror',
    price: '$129.50',
    image: 'https://example.com/mirror.jpg',
  },
  {
    id: 4,
    name: 'Wall-Mounted Shower Panel',
    category: 'Shower',
    price: '$249.99',
    image: 'https://example.com/showerpanel.jpg',
  },
];

const categories = ['All', 'Shower', 'Bathtub', 'Mirror'];

const Bathroom = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? bathroomProducts
      : bathroomProducts.filter(product => product.category === selectedCategory);

  return (
    <div className="bathroomSection">
      {/* Filter Dropdown */}
      <div className="filterBar">
        <label htmlFor="category">Filter by Category:</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Product Grid */}
      <div className="productGrid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h2>{product.name}</h2>
            <span className="price">{product.price}</span>
            <Link to={`/product/${product.id}`}>
              <button className="details-button">View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bathroom;
