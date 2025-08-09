import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ItemList } from './ItemList';
import { AddProductForm } from './AddProductForm';
import { getProducts, getProductsByCategory } from '../services/firebase';

export function ItemListContainer({ greeting }) {
  const { categoryId } = useParams();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let products;
      if (categoryId) {
        products = await getProductsByCategory(categoryId);
      } else {
        products = await getProducts();
      }
      setProductos(products);
    } catch (error) {
      console.error('Error cargando productos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [categoryId, refreshKey]);

  const handleProductAdded = () => {
    setRefreshKey(prev => prev + 1);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p>Cargando productos...</p>
      </div>
    );
  }

  return (
    <div>
      {greeting && <h2 className="greeting">{greeting}</h2>}
      <AddProductForm onProductAdded={handleProductAdded} />
      {productos.length === 0 ? (
        <div className="no-products">
          <h3>No se encontraron productos</h3>
          <p>Intenta con otra categoría o vuelve más tarde.</p>
        </div>
      ) : (
        <ItemList productos={productos} />
      )}
    </div>
  );
}