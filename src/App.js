import React, { useState } from 'react';

const productsData = [
  { id: 1, name: 'High-End Laptop', price: 1200, category: 'Electronics' },
  { id: 2, name: 'Wireless Headphones', price: 200, category: 'Electronics' },
  { id: 3, name: 'Mechanical Keyboard', price: 150, category: 'Accessories' },
  { id: 4, name: 'Ergonomic Chair', price: 450, category: 'Furniture' },
  { id: 5, name: 'Smart Watch', price: 300, category: 'Electronics' },
  { id: 6, name: 'Desk Lamp', price: 50, category: 'Furniture' },
];

function App() {
  const [filter, setFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('none');

  const filteredProducts = productsData
    .filter(item => filter === 'All' || item.category === filter)
    .sort((a, b) => {
      if (sortOrder === 'low-to-high') return a.price - b.price;
      if (sortOrder === 'high-to-low') return b.price - a.price;
      return 0;
    });

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial', backgroundColor: '#f4f4f4', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center' }}>Dynamic Product Filter</h1>
      
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '30px' }}>
        <select onChange={(e) => setFilter(e.target.value)} style={{ padding: '10px' }}>
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Furniture">Furniture</option>
          <option value="Accessories">Accessories</option>
        </select>

        <select onChange={(e) => setSortOrder(e.target.value)} style={{ padding: '10px' }}>
          <option value="none">Sort By Price</option>
          <option value="low-to-high">Low to High</option>
          <option value="high-to-low">High to Low</option>
        </select>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
        gap: '20px' 
      }}>
        {filteredProducts.map(product => (
          <div key={product.id} style={{ 
            backgroundColor: 'white', 
            padding: '20px', 
            borderRadius: '8px', 
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)' 
          }}>
            <small style={{ color: 'blue', fontWeight: 'bold' }}>{product.category}</small>
            <h3 style={{ margin: '10px 0' }}>{product.name}</h3>
            <p style={{ fontSize: '18px', fontWeight: 'bold' }}>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;