import logo from '../assets/logo.png'
import { CartWidget } from './CartWidget'
import '../styles/NavBar.css'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export function NavBar() {
    const [menuAbierto, setMenuAbierto] = useState(false)

    const toggleMenu = () => setMenuAbierto(!menuAbierto)

    return (
        <header className="navbar-header">
            <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">
                <div className="container">
                    <Link className="navbar-brand d-flex align-items-center" to="/">
                        <img
                            src={logo}
                            alt="Agroinsumos Cabezas Logo"
                            className="me-2 navbar-logo"
                        />
                        AgroInsumos Cabezas
                    </Link>
                    <button className="navbar-toggler" type="button" onClick={toggleMenu} aria-controls="navbarNav" aria-expanded={menuAbierto} aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className={`collapse navbar-collapse${menuAbierto ? ' show' : ''}`} id="navbarNav">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active" to="/">Inicio</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/category/insumos">Insumos</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/category/quimicos">Químicos</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/category/semillas">Semillas</Link>
                            </li>
                        </ul>
                        <div className="d-flex">
                            <CartWidget />
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}