import { seedProducts } from '../utils/seedData';
import { useState } from 'react';

export function AdminPanel() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSeedProducts = async () => {
    setLoading(true);
    setMessage('');

    try {
      await seedProducts();
      setMessage('✅ Productos agregados exitosamente');
    } catch (error) {
      setMessage('❌ Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Panel de Administración</h2>
      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={handleSeedProducts}
          disabled={loading}
          className="btn btn-primary"
        >
          {loading ? 'Agregando productos...' : 'Agregar Productos de Prueba'}
        </button>
      </div>

      {message && (
        <div className={`alert ${message.includes('✅') ? 'alert-success' : 'alert-danger'}`}>
          {message}
        </div>
      )}

      <div style={{ marginTop: '20px' }}>
        <h4>Instrucciones:</h4>
        <ol>
          <li>Haz clic en "Agregar Productos de Prueba"</li>
          <li>Espera a que aparezca el mensaje de éxito</li>
          <li>Ve a la página principal para ver los productos</li>
          <li>Una vez que funcione, puedes eliminar este componente</li>
        </ol>
      </div>
    </div>
  );
}
