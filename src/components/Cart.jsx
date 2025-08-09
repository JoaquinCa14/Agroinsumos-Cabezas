import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import '../styles/Cart.css';

export function Cart() {
  const { cart, removeItem, clear, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Tu carrito está vacío</h2>
        <p>¡Agrega algunos productos para comenzar!</p>
        <Link to="/" className="btn btn-primary">
          Ver productos
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Carrito de Compras</h2>
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.imagen} alt={item.nombre} className="cart-item-image" />
            <div className="cart-item-details">
              <h3>{item.nombre}</h3>
              <p>Precio: ${item.precio}</p>
              <p>Cantidad: {item.quantity}</p>
              <p>Subtotal: ${item.precio * item.quantity}</p>
            </div>
            <button
              onClick={() => removeItem(item.id)}
              className="btn btn-danger btn-sm"
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <h3>Total: ${getTotalPrice()}</h3>
        <div className="cart-actions">
          <button onClick={clear} className="btn btn-secondary">
            Vaciar carrito
          </button>
          <Link to="/checkout" className="btn btn-success">
            Finalizar compra
          </Link>
        </div>
      </div>
    </div>
  );
}
