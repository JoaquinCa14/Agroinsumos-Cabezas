import { useState } from 'react';
import { ItemCount } from './ItemCount';
import { useCart } from '../context/CartContext';
import '../styles/ItemDetail.css';

export function ItemDetail({ producto }) {
  const { addItem, isInCart } = useCart();
  const [showItemCount, setShowItemCount] = useState(true);

  const handleAddToCart = (quantity) => {
    addItem(producto, quantity);
    setShowItemCount(false);
  };

  return (
    <div className="item-detail-container">
      <div className="item-detail-image">
        <img src={producto.imagen} alt={producto.nombre} />
      </div>
      <div className="item-detail-info">
        <h2>{producto.nombre}</h2>
        <p className="item-description">{producto.descripcion}</p>
        <p className="item-category">Categoría: {producto.categoria}</p>
        <p className="item-price">Precio: ${producto.precio}</p>
        <p className="item-stock">Stock disponible: {producto.stock}</p>

        {producto.stock > 0 ? (
          showItemCount && !isInCart(producto.id) ? (
            <ItemCount
              stock={producto.stock}
              initial={1}
              onAdd={handleAddToCart}
            />
          ) : (
            <div className="item-added-message">
              {isInCart(producto.id) ? (
                <p className="text-success">¡Producto agregado al carrito!</p>
              ) : (
                <p className="text-success">¡Producto agregado al carrito!</p>
              )}
            </div>
          )
        ) : (
          <p className="text-danger">Sin stock disponible</p>
        )}
      </div>
    </div>
  );
} 