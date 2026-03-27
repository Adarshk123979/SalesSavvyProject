import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function ViewCart() {
  const [username] = useState(localStorage.getItem('username') || '');
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchCart();
  }, [username]);

  const fetchCart = () => {
    axios.get('http://localhost:8080/viewCart', {
      params: { username }
    })
    .then(res => {
      console.log("Cart data:", res.data); // 🔍 debug log
      setItems(res.data);
    })
    .catch(err => console.error('Error fetching cart:', err));
  };

  const updateQuantity = (item, newQty) => {
    if (newQty < 1) return;

    axios.post('http://localhost:8080/updateCartItem', {
      username,
      prod: { id: item.productId },
      quantity: newQty
    })
    .then(fetchCart)
    .catch(err => console.error('Error updating quantity:', err));
  };

  return (
    <div className="container">
      <h2>{username}'s Cart</h2>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <table border="1" cellPadding="8" style={{ width: "100%", textAlign: "left" }}>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Subtotal</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={idx}>
                <td>
                  <img src={item.image} alt={item.name} width="60" />
                </td>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>
                  <input
                    type="number"
                    value={item.quantity}
                    min="1"
                    onChange={(e) =>
                      updateQuantity(item, parseInt(e.target.value))
                    }
                  />
                </td>
                <td>{item.price * item.quantity}</td>
                <td>
                  <button onClick={() => updateQuantity(item, item.quantity - 1)}>-</button>
                  <button onClick={() => updateQuantity(item, item.quantity + 1)}>+</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}