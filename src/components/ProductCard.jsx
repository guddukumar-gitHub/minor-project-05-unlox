import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px', textAlign: 'center', backgroundColor: '#fff' }}>
      <img src={product.image} alt={product.title} style={{ height: '150px', objectFit: 'contain', width: '100%' }} />
      <h3 style={{ fontSize: '1rem', margin: '1rem 0', height: '40px', overflow: 'hidden' }}>{product.title}</h3>
      <p style={{ color: '#888', textTransform: 'capitalize' }}>{product.category}</p>
      <p style={{ fontWeight: 'bold', color: '#111' }}>₹{Math.round(product.price * 95).toLocaleString('en-IN')}</p>
      <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '1rem' }}>
        <Link to={`/product/${product.id}`} style={{ padding: '0.5rem', background: '#007bff', color: '#white', textDecoration: 'none', borderRadius: '4px' }}>Details</Link>
        <button onClick={() => dispatch(addToCart(product))} style={{ padding: '0.5rem', background: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}