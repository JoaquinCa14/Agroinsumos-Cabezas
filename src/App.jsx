import { NavBar } from './components/NavBar'
import { Footer } from './components/Footer'
import { Routes, Route } from 'react-router-dom'
import './styles/App.css'
import { ItemListContainer } from './components/ItemListContainer'
import { ItemDetailContainer } from './components/ItemDetailContainer'
import { Cart } from './components/Cart'
import { Checkout } from './components/Checkout'
import { NotFound } from './components/NotFound'
import { CartProvider } from './context/CartContext'
import "./firebase/config.js"

export function App() {
  return (
    <CartProvider>
      <div className="app-container">
        <NavBar/>
        <Routes>
          <Route path="/" element={<ItemListContainer greeting="¡Bienvenidos a Agroinsumos Cabezas!" />} />
          <Route path="/category/:categoryId" element={<ItemListContainer />} />
          <Route path="/item/:itemId" element={<ItemDetailContainer />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer/>
      </div>
    </CartProvider>
  )
}