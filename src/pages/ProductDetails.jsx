import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Loading details...</h2>;
  if (!product) return <h2>Product not found!</h2>;

  return (
    <div style={{ display: 'flex', padding: '2rem', gap: '3rem', flexWrap: 'wrap' }}>
      <button onClick={() => navigate(-1)} style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', marginBottom: '1rem' }}>&larr; Go Back</button>
      <div style={{ flex: '1', minWidth: '300px', textAlign: 'center' }}>
        <img src={product.image} alt={product.title} style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain' }} />
      </div>
      <div style={{ flex: '1.5', minWidth: '300px' }}>
        <h2>{product.title}</h2>
        <p style={{ display: 'inline-block', background: '#eee', padding: '0.25rem 0.5rem', borderRadius: '4px', textTransform: 'capitalize' }}>{product.category}</p>
        <p style={{ margin: '2rem 0', lineHeight: '1.6' }}>{product.description}</p>
        <h3 style={{ color: '#28a745', fontSize: '2rem' }}>₹{Math.round(product.price * 95).toLocaleString('en-IN')}</h3>
        <button onClick={() => dispatch(addToCart(product))} style={{ marginTop: '1.5rem', padding: '1rem 2rem', background: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '1rem', cursor: 'pointer' }}>
          Add to Shopping Cart
        </button>
      </div>
    </div>
  );
}