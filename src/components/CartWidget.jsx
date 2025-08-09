import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import '../styles/CartWidget.css';

export function CartWidget() {
    const { getTotalQuantity } = useCart();
    const totalQuantity = getTotalQuantity();

    return (
        <div className="cart-widget">
            <Link to="/cart" className="btn btn-primary cart-button">
                🛒
                {totalQuantity > 0 && (
                    <span className="cart-badge">{totalQuantity}</span>
                )}
            </Link>
        </div>
    )
}