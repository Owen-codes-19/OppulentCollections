import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Kitchen.css';

const kitchenProducts = [
  {
    id: 1,
    name: 'Dinner Table',
    category: 'Dining',
    price: '$89.99',
    image: 'https://example.com/showerhead.jpg',
  },
  {
    id: 2,
    name: 'Cookware',
    category: 'Utensils',
    price: '$799.00',
    image: 'https://example.com/bathtub.jpg',
  },
  {
    id: 3,
    name: 'Serviette Holder',
    category: 'Utilities',
    price: '$129.50',
    image: 'https://example.com/mirror.jpg',
  },
  {
    id: 4,
    name: 'Hotel & Bar',
    category: 'Hotel & Bar',
    price: '$249.99',
    image: 'https://example.com/showerpanel.jpg',
  },

    {
    id: 5,
    name: 'Kitchen Accesories',
    category: 'Accessories',
    price: '$249.99',
    image: 'https://example.com/showerpanel.jpg',
  },
];

const categories = ['All', 'Dinner table', 'Cookware', 'Serviette Holder', 'Hotel & Bar', 'Kitchen Accesories'];

const Kitchen = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? kitchenProducts
      : kitchenProducts.filter(product => product.category === selectedCategory);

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

export default Kitchen;
