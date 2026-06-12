/* ═══════════════════════════════════════════
   CONTACTO.JSX — Sección de contacto
   Permite al usuario elegir entre:
   - WhatsApp directo
   - Email via Formspree
═══════════════════════════════════════════ */
import { useState } from 'react'
import './Contacto.css'


const WHATSAPP_NUMBER = '543777637912'
const FORMSPREE_URL   = 'https://formspree.io/f/xgobnkzv'
/* ↑ Reemplazá XXXXXXXX con el endpoint real de Formspree */

const Contacto = () => {

    /* Canal elegido por el usuario: 'whatsapp' o 'email' */
    const [canal, setCanal] = useState('whatsapp')

    /* Estado del formulario */
    const [form, setForm] = useState({
        nombre:     '',
        email:      '',
        redSocial:  '',
        consulta:   '',
    })

    /* Estado del envío:
       idle     = sin acción
       loading  = enviando
       success  = enviado correctamente
       error    = hubo un error */
    const [estado, setEstado] = useState('idle')

    /* Actualiza el campo que cambió en el formulario
       [e.target.name] usa el name del input como key
       Así una sola función maneja todos los campos */
    const handleChange = (e) => {
        setForm(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    /* Arma el mensaje para WhatsApp con los datos del form
       encodeURIComponent convierte espacios y caracteres
       especiales para que la URL funcione correctamente */
    const buildWhatsAppMessage = () => {
        const mensaje = `Hola! Te escribo desde tu web 👋

*Nombre:* ${form.nombre}
*Email:* ${form.email}
*Red social:* ${form.redSocial}

*Consulta:*
${form.consulta}`

        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`
    }

    /* Maneja el envío del formulario */
    const handleSubmit = async (e) => {
        e.preventDefault()
        /* e.preventDefault() evita que la página recargue
           al hacer submit — comportamiento default del form */

        setEstado('loading')

        if (canal === 'whatsapp') {
            /* WhatsApp no necesita fetch ni backend
               Solo abre la URL armada con los datos */
            window.open(buildWhatsAppMessage(), '_blank')
            setEstado('success')
            return
        }

        /* Si eligió email, manda los datos a Formspree */
        try {
            const response = await fetch(FORMSPREE_URL, {
                method:  'POST',
                headers: { 'Content-Type': 'application/json' },
                body:    JSON.stringify({
                    nombre:    form.nombre,
                    email:     form.email,
                    redSocial: form.redSocial,
                    consulta:  form.consulta,
                    canal:     'Email'
                })
            })

            if (response.ok) {
                setEstado('success')
            } else {
                setEstado('error')
            }
        } catch (err) {
            /* Si hay un error de red o el servidor no responde */
            setEstado('error')
        }
    }

    /* Resetea el formulario para enviar otra consulta */
    const handleReset = () => {
        setForm({ nombre: '', email: '', redSocial: '', consulta: '' })
        setEstado('idle')
        setCanal('whatsapp')
    }

    return (
        <section className="contacto" id="contacto">

            {/* ── COLUMNA IZQUIERDA — Texto ──────────────── */}
            <div className="contacto-left">

                <span className="contacto-eyebrow">Contacto</span>

                <h2 className="contacto-title">
                    ¿Lista para impulsar<br />
                    <em>tu marca?</em>
                </h2>

                <p className="contacto-desc">
                    Contanos sobre tu negocio y te armamos
                    la propuesta ideal. Sin compromiso.
                </p>

                {/* Datos de contacto directo */}
                <div className="contacto-datos">

                    <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}`}
                        target="_blank"
                        rel="noreferrer"
                        className="contacto-dato"
                        >
                        {/* Ícono WhatsApp */}
                        <span className="contacto-dato-icon">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"
                                    stroke="currentColor" strokeWidth="1.5"
                                    strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M9 10c0 5 6 5 6 0"
                                    stroke="currentColor" strokeWidth="1.5"
                                    strokeLinecap="round"/>
                            </svg>
                        </span>
                        <div>
                            <span className="contacto-dato-label">WhatsApp</span>
                            <span className="contacto-dato-valor">3777 - 637912</span>
                        </div>
                    </a>

                    <a
                        href="mailto:dytosocial@gmail.com"
                        className="contacto-dato"
                    >
                        {/* Ícono Email */}
                        <span className="contacto-dato-icon">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <rect x="2" y="4" width="20" height="16" rx="2"
                                    stroke="currentColor" strokeWidth="1.5"/>
                                <path d="M2 7l10 7 10-7"
                                    stroke="currentColor" strokeWidth="1.5"
                                    strokeLinecap="round"/>
                            </svg>
                        </span>
                        <div>
                            <span className="contacto-dato-label">Email</span>
                            <span className="contacto-dato-valor">dytosocial@gmail.com</span>
                        </div>
                    </a>

                    <a
                        href="https://instagram.com/dyto.social"
                        target="_blank"
                        rel="noreferrer"
                        className="contacto-dato"
                    >
                        {/* Ícono Instagram */}
                        <span className="contacto-dato-icon">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                <rect x="2" y="2" width="20" height="20" rx="5"
                                    stroke="currentColor" strokeWidth="1.5"/>
                                <circle cx="12" cy="12" r="4"
                                    stroke="currentColor" strokeWidth="1.5"/>
                                <circle cx="17.5" cy="6.5" r="0.5"
                                    fill="currentColor"/>
                            </svg>
                        </span>
                        <div>
                            <span className="contacto-dato-label">Instagram</span>
                            <span className="contacto-dato-valor">@dyto.social</span>
                        </div>
                    </a>

                </div>
            </div>

            {/* ── COLUMNA DERECHA — Formulario ───────────── */}
            <div className="contacto-right">

                {/* Si el envío fue exitoso muestra mensaje de éxito
                    Si no muestra el formulario */}
                {estado === 'success' ? (

                    /* ── ESTADO ÉXITO ── */
                    <div className="contacto-success">
                        <div className="contacto-success-icon">
                            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                                <circle cx="16" cy="16" r="14"
                                    stroke="currentColor" strokeWidth="1.5"/>
                                <path d="M9 16l4.5 4.5L23 11"
                                    stroke="currentColor" strokeWidth="1.5"
                                    strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </div>
                        <h3 className="contacto-success-title">
                            {canal === 'whatsapp'
                                ? '¡WhatsApp abierto!'
                                : '¡Mensaje enviado!'}
                        </h3>
                        <p className="contacto-success-desc">
                            {canal === 'whatsapp'
                                ? 'Se abrió WhatsApp con tu consulta lista para enviar.'
                                : 'Recibimos tu consulta. Te respondemos a la brevedad.'}
                        </p>
                        <button className="contacto-reset" onClick={handleReset}>
                            Enviar otra consulta
                        </button>
                    </div>

                ) : (

                    /* ── FORMULARIO ── */
                    <form className="contacto-form" onSubmit={handleSubmit}>

                        {/* Selector de canal
                            Dos botones que cambian el estado "canal" */}
                        <div className="contacto-canal">
                            <p className="contacto-canal-label">
                                ¿Cómo preferís que te contactemos?
                            </p>
                            <div className="contacto-canal-btns">

                                <button
                                    type="button"
                                    className={`canal-btn ${canal === 'whatsapp' ? 'canal-btn--active' : ''}`}
                                    onClick={() => setCanal('whatsapp')}
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"
                                            stroke="currentColor" strokeWidth="1.5"
                                            strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                    WhatsApp
                                </button>

                                <button
                                    type="button"
                                    className={`canal-btn ${canal === 'email' ? 'canal-btn--active' : ''}`}
                                    onClick={() => setCanal('email')}
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                        <rect x="2" y="4" width="20" height="16" rx="2"
                                            stroke="currentColor" strokeWidth="1.5"/>
                                        <path d="M2 7l10 7 10-7"
                                            stroke="currentColor" strokeWidth="1.5"
                                            strokeLinecap="round"/>
                                    </svg>
                                    Email
                                </button>

                            </div>
                        </div>

                        {/* Campos del formulario
                            name={} tiene que coincidir con las keys del estado form
                            para que handleChange funcione correctamente */}
                        <div className="contacto-campos">

                            <div className="campo-grupo">
                                <label className="campo-label" htmlFor="nombre">
                                    Nombre
                                </label>
                                <input
                                    id="nombre"
                                    name="nombre"
                                    type="text"
                                    className="campo-input"
                                    placeholder="Tu nombre"
                                    value={form.nombre}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="campo-grupo">
                                <label className="campo-label" htmlFor="email">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    className="campo-input"
                                    placeholder="tu@email.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="campo-grupo">
                                <label className="campo-label" htmlFor="redSocial">
                                    Red social
                                </label>
                                <input
                                    id="redSocial"
                                    name="redSocial"
                                    type="text"
                                    className="campo-input"
                                    placeholder="@tuusuario"
                                    value={form.redSocial}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="campo-grupo campo-grupo--full">
                                <label className="campo-label" htmlFor="consulta">
                                    Consulta
                                </label>
                                <textarea
                                    id="consulta"
                                    name="consulta"
                                    className="campo-textarea"
                                    placeholder="Contanos sobre tu negocio y qué necesitás..."
                                    rows={5}
                                    value={form.consulta}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        {/* Mensaje de error */}
                        {estado === 'error' && (
                            <p className="contacto-error">
                                Hubo un error al enviar. Intentá de nuevo o escribinos directo por WhatsApp.
                            </p>
                        )}
                        <button
                            type="submit"
                            className="contacto-submit"
                            disabled={estado === 'loading'}
                        >
                            {estado === 'loading' ? 'Enviando...' :
                                canal === 'whatsapp' ? 'Enviar por WhatsApp' : 'Enviar consulta'}
                        </button>

                    </form>
                )}
            </div>

        </section>
    )
}

export default Contacto