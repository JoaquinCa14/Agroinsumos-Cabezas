import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { db } from '../firebase/config';
import { collection, addDoc } from 'firebase/firestore';
import '../styles/Checkout.css';

export function Checkout() {
  const { cart, getTotalPrice, clear } = useCart();
  const [orderId, setOrderId] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    direccion: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const order = {
        buyer: formData,
        items: cart,
        total: getTotalPrice(),
        date: new Date().toISOString()
      };

      const docRef = await addDoc(collection(db, 'orders'), order);
      setOrderId(docRef.id);
      clear();
    } catch (error) {
      console.error('Error al crear la orden:', error);
      alert('Error al procesar la orden. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="checkout-success">
        <h2>¡Orden creada exitosamente!</h2>
        <p>Tu número de orden es: <strong>{orderId}</strong></p>
        <p>Te enviaremos un email con los detalles de tu compra.</p>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>No hay productos en el carrito</h2>
        <p>Agrega productos antes de proceder al checkout.</p>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h2>Finalizar Compra</h2>
      <div className="checkout-content">
        <div className="checkout-form">
          <h3>Información de Contacto</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nombre">Nombre completo:</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="telefono">Teléfono:</label>
              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={formData.telefono}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="direccion">Dirección:</label>
              <textarea
                id="direccion"
                name="direccion"
                value={formData.direccion}
                onChange={handleInputChange}
                required
              />
            </div>
            <button
              type="submit"
              className="btn btn-success"
              disabled={loading}
            >
              {loading ? 'Procesando...' : 'Confirmar Orden'}
            </button>
          </form>
        </div>
        <div className="checkout-summary">
          <h3>Resumen de la Orden</h3>
          {cart.map((item) => (
            <div key={item.id} className="summary-item">
              <span>{item.nombre} x {item.quantity}</span>
              <span>${item.precio * item.quantity}</span>
            </div>
          ))}
          <div className="summary-total">
            <strong>Total: ${getTotalPrice()}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
