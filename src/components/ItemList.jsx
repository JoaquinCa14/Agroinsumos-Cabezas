import { Link } from 'react-router-dom';
import '../styles/ItemList.css';

export function ItemList({ productos }) {
  return (
    <div className="item-list">
      {productos.map((producto) => (
        <div key={producto.id} className="item-card">
          <img src={producto.imagen} alt={producto.nombre} className="item-image" />
          <div className="item-info">
            <h3>{producto.nombre}</h3>
            <p className="item-description">{producto.descripcion}</p>
            <p className="item-price">${producto.precio}</p>
            <p className="item-stock">Stock: {producto.stock}</p>
            <Link to={`/item/${producto.id}`} className="btn btn-primary">
              Ver detalle
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
} 