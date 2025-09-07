import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Bedroom.css';

const bedroomProducts = [
  {
    id: 1,
    name: 'Duvets',
    category: 'Blankets',
    price: '$89.99',
    image: 'https://example.com/showerhead.jpg',
  },
  {
    id: 2,
    name: 'Bedside tables',
    category: 'Bedside',
    price: '$799.00',
    image: 'https://example.com/bathtub.jpg',
  },
  {
    id: 3,
    name: 'Bedside lamp',
    category: 'Bedside',
    price: '$129.50',
    image: 'https://example.com/mirror.jpg',
  },
  {
    id: 4,
    name: 'Matress protector',
    category: 'Bed',
    price: '$249.99',
    image: 'https://example.com/showerpanel.jpg',
  },

  {
    id:5,
    name: 'Rugs',
    category: 'Bed side',
    price: '100.00',
    image: 'https://example/rugs.jpg',
  },

    {
    id:6,
    name: 'Bedsheets & Pillowcases',
    category: 'Bed',
    price: '100.00',
    image: 'https://example/rugs.jpg',
  },

    {
    id:7,
    name: 'Throw Blankets',
    category: 'Bed',
    price: '100.00',
    image: 'https://example/rugs.jpg',
  },
];

const categories = ['All', 'Duvets', 'Bedside tables', 'Bedside lamp', 'Matress Protector', 'Rugs', 'Bedsheets & Pillowcases', 'Throw Blankets'];

const Bedroom = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? bedroomProducts
      : bedroomProducts.filter(product => product.category === selectedCategory);

  return (
    <div className="bedroomSection">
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

export default Bedroom;
