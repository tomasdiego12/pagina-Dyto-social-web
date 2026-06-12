/* ═══════════════════════════════════════════
PLANCARD.JSX — Tarjeta de plan individual
Recibe datos como props y los muestra.
Se usa dentro de GestionRedes.jsx

Props que recibe:
- nombre: string — nombre del plan
- descripcion: string — texto corto
- precio: string — precio del plan
- items: array — lista de lo que incluye
- recomendado: boolean — muestra badge y borde azul
- ctaTexto: string — texto del botón
- icono: string — clase del ícono (opcional)
═══════════════════════════════════════════ */
import { useState } from 'react'
import './PlanCard.css'

const PlanCard = ({ nombre, descripcion, precio, items, recomendado, ctaTexto }) => {

    /* Controla si el modal está abierto o cerrado */
    const [modalOpen, setModalOpen] = useState(false)

    return (
        <>
            {/* ── CARD PRINCIPAL ──
                Al hacer click abre el modal con los detalles */}
            <div
                className={`plan-card ${recomendado ? 'plan-card--featured' : ''}`}
                onClick={() => setModalOpen(true)}
            >
                {/* Badge recomendado — solo aparece si recomendado=true */}
                {recomendado && (
                    <span className="plan-card__badge">Recomendado</span>
                )}

                {/* Ícono decorativo según el plan */}
                <div className="plan-card__icon">
                    {recomendado ? (
                        /* Cohete para el plan destacado */
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2C12 2 7 6 7 12c0 2.5 1 4.5 2.5 6L12 22l2.5-4c1.5-1.5 2.5-3.5 2.5-6 0-6-5-10-5-10z"
                                stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                            <circle cx="12" cy="11" r="2" stroke="currentColor" strokeWidth="1.5"/>
                        </svg>
                    ) : nombre.includes('Completo') ? (
                        /* Corona para el plan completo */
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                            <path d="M3 17h18M5 17L3 8l5 4 4-6 4 6 5-4-2 9"
                                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    ) : (
                        /* Brote para el plan básico */
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                            <path d="M12 22V12M12 12C12 7 7 4 3 5c0 4 3 8 9 7zM12 12c0-5 5-8 9-7-1 4-4 8-9 7z"
                                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    )}
                </div>

                <h3 className="plan-card__nombre">{nombre}</h3>
                <p className="plan-card__desc">{descripcion}</p>

                {/* Flecha que invita a ver más */}
                <span className="plan-card__ver">
                    Ver plan
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8h10M9 4l4 4-4 4"
                            stroke="currentColor" strokeWidth="1.5"
                            strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </span>
            </div>

            {/* ── MODAL / BOTTOM SHEET ──
                Desktop: aparece centrado con overlay
                Mobile: sube desde abajo como bottom sheet
                Se activa cuando modalOpen es true */}
            {modalOpen && (
                <div
                    className="plan-modal__overlay"
                    onClick={() => setModalOpen(false)}
                >
                    {/* stopPropagation evita que el click en el modal
                        llegue al overlay y lo cierre */}
                    <div
                        className="plan-modal"
                        onClick={e => e.stopPropagation()}
                    >
                        {/* Header del modal */}
                        <div className="plan-modal__header">
                            <h3 className="plan-modal__nombre">{nombre}</h3>
                            <button
                                className="plan-modal__close"
                                onClick={() => setModalOpen(false)}
                                aria-label="Cerrar"
                            >
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                    <path d="M4 4l10 10M14 4L4 14"
                                        stroke="currentColor" strokeWidth="1.5"
                                        strokeLinecap="round"/>
                                </svg>
                            </button>
                        </div>

                        {/* Lista de items incluidos
                            Cada item del array se renderiza con un tilde */}
                        <ul className="plan-modal__items">
                            {items.map((item, index) => (
                                <li key={index} className="plan-modal__item">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M3 8l3.5 3.5L13 5"
                                            stroke="currentColor" strokeWidth="1.5"
                                            strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        {/* Precio */}
                        <div className="plan-modal__precio">
                            {precio}
                            <span>/ mes</span>
                        </div>

                        {/* CTA — lleva a la sección contacto */}
                        <a
                            href="#contacto"
                            className="plan-modal__cta"
                            onClick={() => setModalOpen(false)}
                        >
                            {ctaTexto}
                        </a>
                    </div>
                </div>
            )}
        </>
    )
}

export default PlanCard