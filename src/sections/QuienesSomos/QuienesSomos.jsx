/* ═══════════════════════════════════════════
QUIENESSOMOS.JSX — Sección "Quiénes somos"
Objetivo: generar confianza mostrando quién
está detrás de DYTO Social
═══════════════════════════════════════════ */
import './QuienesSomos.css'

const QuienesSomos = () => {
    return (
        <section className="quienes" id="quienes-somos">
            {/* ── COLUMNA IZQUIERDA — Foto ──────────────────
                Por ahora es un placeholder gris.
                Cuando la clienta mande la foto, reemplazás
                el div.quienes-foto-placeholder por:
                <img src="/foto-fundadora.jpg" alt="Fundadora DYTO Social" className="quienes-foto" />
            ─────────────────────────────────────────────── */}
            <div className="quienes-left">
                <div className="quienes-foto-wrapper">

                {/* Placeholder — se reemplaza por <img> cuando haya foto */}
                    <div className="quienes-foto-placeholder">
                        <span>Foto</span>
                    </div>
                {/* Tarjeta flotante con dato clave Aparece sobre la foto para dar contexto visual */}
                <div className="quienes-float-card">
                    <span className="quienes-float-number">+5</span>
                    <span className="quienes-float-label">años transformando marcas</span>
                    </div>
                
                </div>
            </div>
                {/* ── COLUMNA DERECHA — Texto ───────────────────
                Tres bloques en orden:
                1. Eyebrow (etiqueta pequeña)
                2. Título + bio
                3. Lista de valores
                4. CTA
            ─────────────────────────────────────────────── */}
        <div className="quienes-right">
            {/* Etiqueta pequeña — igual que en el Hero */}
            <span className="quienes-eyebrow">Quienes somos</span>

            {/* Título — Playfair Display como indica el manual */}
            <h2 className="quienes-title">
                Presencia digital <br />
                <em>profesional y estratégica.</em>
            </h2>

            {/* Bio de la fundadora — Plus Jakarta Sans Light Italic
                Tono cercano, no corporativo */}
            <p className="quienes-bio">En DYTO Social acompañamos a marcas y emprendedores a construir una presencia digital profesional, auténtica y estratégica. No trabajamos con fórmulas genéricas — nos involucramos con tu negocio, entendemos tu audiencia y creamos contenido que conecta de verdad con las personas correctas.
            </p>

            {/* Lista de valores — tres pilares de la marca Cada item tiene un ícono SVG minimalista + texto */}
            <ul className="quienes-valores">
                <li className="quienes-valor-item">
                    {/* Ícono de estrella — representa calidad */}
                    <span className="quienes-valor-icon">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                <path d="M9 2l1.8 5h5.2l-4.2 3 1.6 5L9 12l-4.4 3 1.6-5L2 7h5.2z"
                                    stroke="currentColor" strokeWidth="1.2"
                                    strokeLinejoin="round" />
                        </svg>
                    </span>
                    <div>
                        <strong>Estrategia </strong>
                            <p>Planificamos cada acción con un objetivo claro.</p>
                    </div>
                </li>

                <li className="quienes-valor-item">
                    {/* Ícono de corazón — representa conexión humana */}
                    <span className="quienes-valor-icon">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                <path d="M9 15s-7-4.5-7-9a4 4 0 018 0 4 4 0 018 0c0 4.5-7 9-7 9z"
                                    stroke="currentColor" strokeWidth="1.2"
                                    strokeLinejoin="round" />
                            </svg>
                        </span>
                        <div>
                            <strong>Creatividad</strong>
                                <p>Diseñamos contenido que diferencia tu marca.</p>
                        </div>
                    </li>

                    <li className="quienes-valor-item">
                        <span className="quienes-valor-icon">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                <path d="M2 14l4-4 3 3 4-5 3 3"
                                    stroke="currentColor" strokeWidth="1.2"
                                    strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                        <div>
                            <strong>Resultados</strong>
                            <p>Medimos y optimizamos para que crezcas.</p>
                        </div>
                    </li>
            
            </ul>

            {/* CTA — lleva directo a contacto Mismo estilo que btn-primary del Hero */}
            <a href="#contacto" className="btn-primary">
                Trabajemos juntos
            </a>

        </div>
    </section>
    )
}

export default QuienesSomos