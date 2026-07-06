import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../store/cartSlice';

export default function Cart() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0).toFixed(2);

  if (cartItems.length === 0) {
    return <div style={{ padding: '3rem', textAlign: 'center' }}><h2>Your cart is empty.</h2></div>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Your Shopping Cart</h2>
      <div style={{ marginTop: '2rem' }}>
        {cartItems.map((item) => (
          <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #ddd', padding: '1rem 0' }}>
            <img src={item.image} alt={item.title} style={{ width: '60px', height: '60px', objectFit: 'contain' }} />
            <div style={{ flex: '1', marginLeft: '1rem' }}>
              <h4>{item.title}</h4>
              <p>₹{Math.round(item.price * 95).toLocaleString('en-IN')}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))} style={{ padding: '0.25rem 0.5rem' }}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))} style={{ padding: '0.25rem 0.5rem' }}>+</button>
            </div>
            <button onClick={() => dispatch(removeFromCart(item.id))} style={{ marginLeft: '2rem', padding: '0.5rem', background: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Remove
            </button>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '2rem', textAlign: 'right', borderTop: '2px solid #333', paddingTop: '1rem' }}>
        <h3>Total Price: ₹{Math.round(totalPrice * 95).toLocaleString('en-IN')}</h3>
        <button style={{ padding: '1rem 2rem', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '1rem', marginTop: '1rem', cursor: 'pointer' }}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}