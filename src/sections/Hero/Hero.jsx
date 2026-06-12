/* ═══════════════════════════════════════════
   HERO.JSX — Sección principal DYTO Social
   Estructura: 2 columnas (texto | card visual)
═══════════════════════════════════════════ */
import './Hero.css'

const Hero = () => {
    return (
        <section className="hero" id="inicio">

            {/* ── COLUMNA IZQUIERDA — Texto ──────────────── */}
            <div className="hero-left">

                {/* Etiqueta pequeña sobre el título */}
                <span className="hero-eyebrow">
                    Consultoría de Marketing Digital
                </span>

                {/* Título principal — Playfair Display
                    "brillar" en em para cursiva + color tierra */}
                <h1 className="hero-title">
                    Tu marca merece <br />
                    <em>brillar</em> donde <br />
                    importa.
                </h1>

                {/* Descripción — Plus Jakarta Sans Light 300 Italic */}
                <p className="hero-desc">
                    En Dyto, transformamos tu presencia digital en una historia de éxito.
                    Con estrategias personalizadas y creatividad sin límites,
                    llevamos tu marca a nuevas alturas.
                </p>

                {/* Botones de acción
                    btn-primary → va a servicios
                    btn-ghost   → va a quiénes somos */}
                <div className="hero-actions">
                    <a href="#gestion-redes" className="btn-primary">
                        Ver servicios
                    </a>
                    <a href="#quienes-somos" className="btn-ghost">
                        Conocé la historia
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path
                                d="M3 8h10M9 4l4 4-4 4"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </a>
                </div>

                {/* Estadísticas — números clave de la marca */}
                <div className="hero-stats">
                    <div className="stat-item">
                        <span className="stat-number">+10</span>
                        <span className="stat-label">Clientes activos</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">3x</span>
                        <span className="stat-label">Crecimiento en ventas</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">+5</span>
                        <span className="stat-label">Años de experiencia</span>
                    </div>
                </div>
            </div>

            {/* ── COLUMNA DERECHA — Card visual ──────────── */}
            <div className="hero-right">

                {/* Fondo crema con corte diagonal (clip-path en CSS) */}
                <div className="hero-bg-shape" />

                {/* Badge flotante negro — rating de la consultora */}
                <div className="hero-badge">
                    ★5
                    <small>Rating</small>
                </div>

                {/* Card de resultados del mes */}
                <div className="hero-card">

                    {/* Tag pill */}
                    <span className="hero-card-tag">Resultados del mes</span>

                    <h2 className="hero-card-title">
                        Crecimiento<br />orgánico real
                    </h2>

                    <p className="hero-card-desc">
                        Estrategia + contenido + comunidad. Así crecen nuestros clientes.
                    </p>

                    {/* Métricas principales — grid 2 columnas */}
                    <div className="hero-card-metrics">
                        <div className="card-metric">
                            <span className="card-metric-value">+184%</span>
                            <span className="card-metric-label">Alcance</span>
                        </div>
                        <div className="card-metric">
                            <span className="card-metric-value">+67%</span>
                            <span className="card-metric-label">Interacción</span>
                        </div>
                    </div>

                    {/* Barras de progreso por red social
                        --target se pasa desde JSX como CSS custom property
                        El CSS lee ese valor para saber hasta dónde animar */}
                    <div className="hero-card-bars">

                        <div className="bar-row">
                            <div className="bar-header">
                                <span className="bar-label">Instagram</span>
                                <span className="bar-value">92%</span>
                            </div>
                            <div className="bar-track">
                                <div className="bar-fill" style={{ '--target': '92%' }} />
                            </div>
                        </div>

                        <div className="bar-row">
                            <div className="bar-header">
                                <span className="bar-label">LinkedIn</span>
                                <span className="bar-value">87%</span>
                            </div>
                            <div className="bar-track">
                                <div className="bar-fill" style={{ '--target': '87%' }} />
                            </div>
                        </div>

                        <div className="bar-row">
                            <div className="bar-header">
                                <span className="bar-label">TikTok</span>
                                <span className="bar-value">94%</span>
                            </div>
                            <div className="bar-track">
                                <div className="bar-fill" style={{ '--target': '94%' }} />
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* ── INDICADOR DE SCROLL ──
                Línea animada + texto — indica que hay más contenido abajo
                Se oculta en mobile (display: none en CSS) */}
            <div className="hero-scroll">
                <div className="scroll-line" />
                <span className="scroll-text">Scroll</span>
            </div>

        </section>
    )
}

export default Hero