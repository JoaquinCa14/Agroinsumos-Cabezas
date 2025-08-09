import { useState } from 'react';
import '../styles/ItemCount.css';

export function ItemCount({ stock, initial, onAdd }) {
  const [cantidad, setCantidad] = useState(initial);

  const incrementar = () => {
    if (cantidad < stock) setCantidad(cantidad + 1);
  };

  const decrementar = () => {
    if (cantidad > 1) setCantidad(cantidad - 1);
  };

  return (
    <div className="item-count">
      <div className="quantity-controls">
        <button
          className="btn btn-outline-secondary quantity-btn"
          onClick={decrementar}
          disabled={cantidad <= 1}
        >
          -
        </button>
        <span className="quantity-display">{cantidad}</span>
        <button
          className="btn btn-outline-secondary quantity-btn"
          onClick={incrementar}
          disabled={cantidad >= stock}
        >
          +
        </button>
      </div>
      <button
        className="btn btn-primary add-to-cart-btn"
        onClick={() => onAdd(cantidad)}
      >
        Agregar al carrito
      </button>
      <p className="stock-info">Stock disponible: {stock}</p>
    </div>
  );
} 