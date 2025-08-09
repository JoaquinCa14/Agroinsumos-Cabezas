import { useState } from 'react';
import { db } from '../firebase/config';
import { collection, addDoc } from 'firebase/firestore';
import '../styles/AddProductForm.css';

export function AddProductForm({ onProductAdded }) {
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    nombre: '',
    categoria: 'insumos',
    descripcion: '',
    precio: '',
    stock: '',
    imagen: '/Don Mario lg.png'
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
    setMessage('');

    try {
      const productData = {
        ...formData,
        precio: Number(formData.precio),
        stock: Number(formData.stock)
      };

      const productsCollection = collection(db, 'products');
      await addDoc(productsCollection, productData);

      setMessage('✅ Producto agregado exitosamente');
      setFormData({
        nombre: '',
        categoria: 'insumos',
        descripcion: '',
        precio: '',
        stock: '',
        imagen: '/Don Mario lg.png'
      });


      if (onProductAdded) {
        onProductAdded();
      }


      setTimeout(() => {
        setShowForm(false);
        setMessage('');
      }, 2000);

    } catch (error) {
      setMessage('❌ Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-container">
      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="btn btn-success add-product-btn"
        >
          ➕ Agregar Producto
        </button>
      ) : (
        <div className="add-product-form">
          <h3>Agregar Nuevo Producto</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nombre">Nombre del producto:</label>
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
              <label htmlFor="categoria">Categoría:</label>
              <select
                id="categoria"
                name="categoria"
                value={formData.categoria}
                onChange={handleInputChange}
                required
              >
                <option value="insumos">Insumos</option>
                <option value="quimicos">Químicos</option>
                <option value="semillas">Semillas</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="descripcion">Descripción:</label>
              <textarea
                id="descripcion"
                name="descripcion"
                value={formData.descripcion}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="precio">Precio:</label>
                <input
                  type="number"
                  id="precio"
                  name="precio"
                  value={formData.precio}
                  onChange={handleInputChange}
                  required
                  min="0"
                />
              </div>

              <div className="form-group">
                <label htmlFor="stock">Stock:</label>
                <input
                  type="number"
                  id="stock"
                  name="stock"
                  value={formData.stock}
                  onChange={handleInputChange}
                  required
                  min="0"
                />
              </div>
            </div>

            
            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Agregando...' : 'Agregar Producto'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowForm(false)}
              >
                Cancelar
              </button>
            </div>
          </form>

          {message && (
            <div className={`alert ${message.includes('✅') ? 'alert-success' : 'alert-danger'}`}>
              {message}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
