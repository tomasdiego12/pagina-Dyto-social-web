/* ═══════════════════════════════════════════
   GESTIONREDES.JSX — Sección Gestión de Redes
   Contiene 3 bloques:
   1. Introducción
   2. Optimización de perfil
   3. Planes con PlanCard
═══════════════════════════════════════════ */
import PlanCard from '../../components/PlanCard/PlanCard'
import './GestionRedes.css'

/* ─────────────────────────────────────────
   DATOS DE LOS PLANES
   Array con toda la info de cada plan.
   Si la clienta cambia algo, solo se edita
   el dato acá y se actualiza en toda la UI.
───────────────────────────────────────── */
const planes = [
    {
        id: 1,
        nombre: 'Plan Básico',
        descripcion: 'Ideal para emprendedores que están dando sus primeros pasos y necesitan una identidad profesional.',
        precio: '$180.000',
        recomendado: false,
        ctaTexto: 'Consultar',
        items: [
            '8 historias mensuales',
            '8 posteos mensuales',
            'Planificación, diseño y redacción',
            'Calendarización y programación automática',
            'Análisis y estrategia de contenido',
        ]
    },
    {
        id: 2,
        nombre: 'Plan Medio',
        descripcion: 'Para marcas que ya tienen un camino recorrido y buscan mayor visibilidad y constancia.',
        precio: '$250.000',
        recomendado: true,
        ctaTexto: 'Empezar ahora',
        items: [
            '16 historias mensuales',
            '12 posteos mensuales',
            'Planificación, diseño y redacción',
            'Calendarización y programación automática',
            'Análisis y estrategia de contenido',
            'Optimización de perfil incluida',
        ]
    },
    {
        id: 3,
        nombre: 'Plan Completo DYTO',
        descripcion: 'La opción más recomendada para marcas activas que buscan posicionarse y diferenciarse en redes.',
        precio: '$300.000',
        recomendado: false,
        ctaTexto: 'Consultar',
        items: [
            '24 historias mensuales',
            '16 posteos mensuales',
            'Planificación, diseño y redacción',
            'Calendarización y programación automática',
            'Análisis y estrategia de contenido',
            'Optimización de perfil incluida',
            'Análisis de métricas mensuales',
        ]
    },
]

/* ─────────────────────────────────────────
   DATOS DE OPTIMIZACIÓN DE PERFIL
   Mismo patrón — array de objetos
───────────────────────────────────────── */
const optimizacionItems = [
    {
        id: 1,
        titulo: 'Bio estratégica',
        desc: 'Reescritura completa con palabras clave, propuesta de valor clara y llamada a la acción.',
    },
    {
        id: 2,
        titulo: 'Foto de perfil',
        desc: 'Revisión y recomendación para que tu imagen transmita profesionalismo y coherencia visual.',
    },
    {
        id: 3,
        titulo: 'Portadas de destacadas',
        desc: 'Diseño de íconos y portadas con tu identidad visual.',
    },
    {
        id: 4,
        titulo: 'Nombre y usuario',
        desc: 'Optimización para aparecer en búsquedas relevantes de tu rubro.',
    },
    {
        id: 5,
        titulo: 'Link en bio',
        desc: 'Configuración estratégica del enlace según tu objetivo.',
    },
    {
        id: 6,
        titulo: 'Organización de destacadas',
        desc: 'Estructuración de categorías por orden de importancia.',
    },
]

const GestionRedes = () => {
    return (
        <section className="gestio" id="gestion-redes">
            {/* ── BLOQUE 1 — Introducción ──────────────────
                Eyebrow + título + descripción general
            ─────────────────────────────────────────────── */}
            <div className="gestion-intro">
                <span className="gestion-eyebrow">Gestión de redes</span>
                <h2 className="gestion-title">
                    Tu presencia digital,<br />
                    <em>nuestra responsabilidad.</em>
                </h2>
                <p className="gestion-desc"> 
                    Nos encargamos de todo — estrategia, contenido, diseño y comunidad.
                    Vos te enfocás en tu negocio, nosotros hacemos crecer tu marca.
                </p>
            </div>

            {/* ── BLOQUE 2 — Optimización de perfil ───────
                Servicio único sin suscripción
                Grid de 6 items con ícono + texto
            ─────────────────────────────────────────────── */}
            <div className="gestion-optimizacion" id="optimizacion">

                {/* Encabezado del bloque */}
                <div className="gestion-opt-header">
                    <div className="gestion-opt-texto">
                        <span className="gestion-eyebrow">Servicio único · Sin suscripción</span>
                        <h3 className="gestion-opt-title">Optimización de perfil</h3>
                        <p className="gestion-opt-desc">
                            Tu perfil es la primera impresión que tiene un potencial cliente.
                            Lo transformamos en una vitrina profesional y estratégica para que
                            las personas correctas te encuentren y confíen en vos.
                        </p>
                    </div>

                    {/* Precio destacado */}
                    <div className="gestion-opt-precio">
                        <span className="gestion-opt-precio-valor">$50.000</span>
                        <span className="gestion-opt-precio-label">pago único</span>
                    </div>
                </div>

                {/* Grid de 6 items — se renderizan con .map()
                    Cada item del array optimizacionItems genera un div */}
                <div className="gestion-opt-grid">
                    {optimizacionItems.map(item => (
                        /* key={item.id} es obligatorio en .map() 
                           Le dice a React qué elemento es cuál */
                        <div key={item.id} className="gestion-opt-item">

                            {/* Ícono tilde en círculo */}
                            <span className="gestion-opt-icon">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M3 8l3.5 3.5L13 5"
                                        stroke="currentColor" strokeWidth="1.5"
                                        strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </span>

                            <div>
                                <strong className="gestion-opt-item-titulo">
                                    {item.titulo}
                                </strong>
                                <p className="gestion-opt-item-desc">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA de optimización */}
                <a href="#contacto" className="btn-primary gestion-opt-cta">
                    Quiero optimizar mi perfil
                </a>
            </div>

            {/* ── BLOQUE 3 — Planes ────────────────────────
                Título + grid de 3 PlanCard
                Los datos vienen del array "planes" de arriba
            ─────────────────────────────────────────────── */}
            <div className="gestion-planes">

                <div className="gestion-planes-header">
                    <span className="gestion-eyebrow">Planes mensuales</span>
                    <h3 className="gestion-planes-title">
                        Elegí el plan<br />
                        <em>que mejor te acompaña.</em>
                    </h3>
                </div>

                {/* Grid de PlanCard — .map() recorre el array "planes"
                    Por cada objeto crea un PlanCard con sus props */}
                <div className="gestion-planes-grid">
                    {planes.map(plan => (
                        <PlanCard
                            key={plan.id}
                            nombre={plan.nombre}
                            descripcion={plan.descripcion}
                            precio={plan.precio}
                            items={plan.items}
                            recomendado={plan.recomendado}
                            ctaTexto={plan.ctaTexto}
                        />
                    ))}
                </div>

                {/* Nota al pie — plan personalizado */}
                <p className="gestion-planes-nota">
                    ¿Ningún plan se adapta al 100%?
                    <a href="#contacto"> Diseñamos uno a tu medida.</a>
                </p>
            </div>

        </section>
    )
}

export default GestionRedes