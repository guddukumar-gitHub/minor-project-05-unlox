import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Navbar() {
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 2rem', background: '#333', color: '#fff', alignItems: 'center' }}>
      <h2><Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Galibaba.com</Link></h2>
      
      <div>
        <Link to="/" style={{ color: '#fff', marginRight: '1rem', textDecoration: 'none' }}>Products</Link>
        <Link to="/cart" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>
          Cart ({totalItems})
        </Link>
      </div>
    </nav>
  );
}