/* ═══════════════════════════════════════════
   NAVBAR.JSX — Navegación principal DYTO Social
═══════════════════════════════════════════ */
import { useState, useEffect } from 'react'
import './Navbar.css'

const Navbar = () => {

    /* Estado del menú mobile — abierto o cerrado */
    const [menuOpen, setMenuOpen] = useState(false)

    /* Estado del scroll — para el efecto frosted glass */
    const [scrolled, setScrolled] = useState(false)

    /* Listener de scroll — activa el fondo cuando baja 30px */
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    /* Bloquea el scroll del body cuando el menú mobile está abierto */
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : ''
    }, [menuOpen])

    /* Cierra el menú al tocar un link */
    const closeMenu = () => setMenuOpen(false)

    return (
        <>
            <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>

                {/* ── LOGO ── */}
                <div className="navbar-logo">
                    <img
                        src="/logo-dyto.svg"
                        alt="DYTO Social"
                        className="navbar-logo-img"
                    />
                </div>

                {/* ── MENÚ DESKTOP ──
                    Solo visible en pantallas mayores a 900px */}
                <ul className="navbar-menu">
                    <li><a href="#inicio"        className="nav-link">Inicio</a></li>
                    <li><a href="#quienes-somos" className="nav-link">Quiénes somos</a></li>
                    <li><a href="#optimizacion"  className="nav-link">Optimización de perfil</a></li>
                    <li><a href="#gestion-redes" className="nav-link">Gestión de redes</a></li>
                    <li><a href="#contacto"      className="nav-link">Contacto</a></li>
                    <li><a href="#contacto"      className="nav-cta">Hablemos</a></li>
                </ul>

                {/* ── BURGER BUTTON ──
                    Solo visible en mobile
                    Las 3 líneas se animan cuando menuOpen es true */}
                <button
                    className={`navbar-burger ${menuOpen ? 'navbar-burger--open' : ''}`}
                    onClick={() => setMenuOpen(prev => !prev)}
                    aria-label="Abrir menú"
                >
                    <span className="burger-line" />
                    <span className="burger-line" />
                    <span className="burger-line" />
                </button>

            </nav>

            {/* ── MENÚ MOBILE ──
                Se muestra/oculta con la clase --open
                Cubre toda la pantalla debajo del navbar */}
            <div className={`navbar-mobile ${menuOpen ? 'navbar-mobile--open' : ''}`}>
                <ul className="navbar-mobile-menu">
                    <li><a href="#inicio"        className="mobile-link" onClick={closeMenu}>Inicio</a></li>
                    <li><a href="#quienes-somos" className="mobile-link" onClick={closeMenu}>Quiénes somos</a></li>
                    <li><a href="#gestion-redes" className="mobile-link" onClick={closeMenu}>Gestión de redes</a></li>
                    <li><a href="#contacto"      className="mobile-link" onClick={closeMenu}>Contacto</a></li>
                    <li><a href="#contacto"      className="mobile-cta"  onClick={closeMenu}>Hablemos</a></li>
                </ul>
            </div>
        </>
    )
}

export default Navbar