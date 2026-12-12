import React from 'react';
import { useDispatch } from 'react-redux';
import { incrementQuantity, decrementQuantity, removeFromCart } from './cartSlice';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="item-info">
        <h4>{item.name}</h4>
        <p>Precio unitario: ${item.price.toLocaleString()}</p>
        <p>Subtotal: <strong>${(item.price * item.quantity).toLocaleString()}</strong></p>
      </div>
      <div className="quantity-controls">
        <button 
          onClick={() => dispatch(decrementQuantity(item.id))}
          disabled={item.quantity <= 1}
        >−</button>
        <span>{item.quantity}</span>
        <button onClick={() => dispatch(incrementQuantity(item.id))}>+</button>
      </div>
      <button 
        className="remove-btn"
        onClick={() => dispatch(removeFromCart(item.id))}
      >🗑️ Eliminar</button>
    </div>
  );
};

export default CartItem;