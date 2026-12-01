import { FormEvent, ReactNode, useEffect, useState } from "react";

type IconName =
  | "arrow"
  | "bars"
  | "briefcase"
  | "chat"
  | "check"
  | "chevron"
  | "clipboard"
  | "document"
  | "lock"
  | "mail"
  | "menu"
  | "people"
  | "search"
  | "send"
  | "shield"
  | "sparkles"
  | "x";

function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m14 7 5 5-5 5" />
      </>
    ),
    bars: (
      <>
        <path d="M4 20V10" />
        <path d="M10 20V4" />
        <path d="M16 20v-7" />
        <path d="M22 20V7" />
      </>
    ),
    briefcase: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
      </>
    ),
    chat: (
      <>
        <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z" />
        <path d="M8 9h8M8 13h5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m7 10 5 5 5-5" />,
    clipboard: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4V2h6v2M9 12l2 2 4-4" />
      </>
    ),
    document: (
      <>
        <path d="M6 2h8l4 4v16H6Z" />
        <path d="M14 2v5h5M9 12h6M9 16h6" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    people: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    send: (
      <>
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    sparkles: (
      <>
        <path d="m12 3 1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4ZM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8Z" />
      </>
    ),
    x: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.9"
    >
      {paths[name]}
    </svg>
  );
}

function Logo() {
  return (
    <a className="logo" href="#inicio" aria-label="RepHub, inicio">
      <span className="logo-mark">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span>RepHub</span>
    </a>
  );
}

const navItems = [
  ["inicio", "Inicio"],
  ["funcionalidades", "Funcionalidades"],
  ["como-funciona", "Cómo funciona"],
  ["acceso", "¿Quiénes pueden acceder?"],
  ["preguntas", "Preguntas frecuentes"],
];

function Header({ onLogin, onRequest }: { onLogin: () => void; onRequest: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-shell">
        <div className="partner-logo" aria-label="ANDI Seccional Valle del Cauca">
          <strong>ANDI</strong>
          <span>
            MÁS
            <br />
            PAÍS
          </span>
          <small>
            SECCIONAL
            <br />
            VALLE DEL CAUCA
          </small>
        </div>
        <span className="nav-divider" />
        <Logo />
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Abrir menú">
          <Icon name={open ? "x" : "menu"} />
        </button>
        <nav className={open ? "main-nav open" : "main-nav"}>
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <div className="mobile-actions">
            <button className="button button-outline" onClick={onLogin}>
              Ingresar
            </button>
            <button className="button button-primary" onClick={onRequest}>
              Solicitar acceso
            </button>
          </div>
        </nav>
        <div className="header-actions">
          <button className="button button-outline" onClick={onLogin}>
            Ingresar
          </button>
          <button className="button button-primary" onClick={onRequest}>
            Solicitar acceso
          </button>
        </div>
      </div>
    </header>
  );
}

function DashboardMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`dashboard-wrap ${compact ? "compact" : ""}`}
      aria-label="Vista previa de la plataforma RepHub"
    >
      <div className="dashboard">
        <aside>
          <Logo />
          {["Chat Narrativo", "RepData", "RepAudit", "Mis documentos"].map((item, index) => (
            <span className={index === 0 ? "selected" : ""} key={item}>
              <Icon name={["chat", "bars", "clipboard", "document"][index] as IconName} size={15} />
              {item}
            </span>
          ))}
        </aside>
        <main>
          <div className="dash-title">
            <Icon name="chat" size={19} />
            <b>Chat Narrativo</b>
          </div>
          <div className="message">
            ¿Cómo comunicar el impacto de mi empresa en el Valle del Cauca?
          </div>
          <div className="response">
            <Icon name="sparkles" size={25} />
            <div>
              <p>Puedes estructurar tu mensaje alrededor de tres ejes:</p>
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="prompt">
            Escribe tu consulta… <b>›</b>
          </div>
        </main>
      </div>
      <span className="float-card float-one">
        <Icon name="bars" />
      </span>
      <span className="float-card float-two">
        <Icon name="check" />
      </span>
    </div>
  );
}

const features = [
  {
    icon: "chat",
    title: "Chat Narrativo",
    copy: "Genera mensajes, discursos y contenidos alineados con la narrativa regional.",
    example: "Redacta un mensaje sobre nuestro aporte al empleo en el Valle",
  },
  {
    icon: "bars",
    title: "RepData",
    copy: "Consulta estudios y datos sobre reputación, percepción y contexto empresarial.",
    example: "¿Cómo se percibe al empresariado en la región?",
  },
  {
    icon: "clipboard",
    title: "RepAudit",
    copy: "Evalúa la madurez de tu narrativa y recibe recomendaciones de mejora.",
    example: "Diagnostica la comunicación de mi empresa",
  },
  {
    icon: "document",
    title: "Mis Documentos",
    copy: "Carga documentos propios para obtener análisis y respuestas personalizadas.",
    example: "Analiza nuestro informe de sostenibilidad",
  },
];

function SectionTitle({
  eyebrow,
  title,
  copy,
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="section-heading">
      {eyebrow && (
        <span className="eyebrow">
          <Icon name="sparkles" size={17} />
          {eyebrow}
        </span>
      )}
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function Landing({ onRequest }: { onRequest: () => void }) {
  return (
    <>
      <section className="hero" id="inicio">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">
              <Icon name="sparkles" size={17} />
              Inteligencia narrativa para empresas del Valle
            </span>
            <h1>
              Comunica con confianza.
              <br />
              Decide con información.
            </h1>
            <p>
              Accede a herramientas de inteligencia artificial, estudios de reputación y recursos
              estratégicos para fortalecer la comunicación y el posicionamiento de tu empresa en la
              región.
            </p>
            <div className="hero-actions">
              <button className="button button-primary button-large" onClick={onRequest}>
                Solicitar acceso <Icon name="arrow" size={19} />
              </button>
              <a className="button button-outline button-large" href="#como-funciona">
                Ver cómo funciona
              </a>
            </div>
            <div className="trust-row">
              <span>
                <Icon name="shield" />
                Información segura
                <br />y privada
              </span>
              <span>
                <Icon name="sparkles" />
                Respuestas ágiles
                <br />
                con IA
              </span>
              <span>
                <Icon name="bars" />
                Datos y estudios
                <br />
                confiables
              </span>
            </div>
          </div>
          <DashboardMockup />
        </div>
      </section>

      <section className="section features-section" id="funcionalidades">
        <SectionTitle
          title="Herramientas para una comunicación estratégica"
          copy="Un ecosistema de soluciones que te ayuda a analizar, crear y gestionar tu narrativa empresarial."
        />
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="icon-tile">
                <Icon name={feature.icon as IconName} />
              </span>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
              </div>
              <div className="example">
                <b>Ejemplo:</b> “{feature.example}” <Icon name="arrow" size={18} />
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function HowItWorks({ onRequest }: { onRequest: () => void }) {
  const steps = [
    [
      "document",
      "Solicita acceso",
      "Diligencia el formulario con la información de tu empresa y equipo.",
    ],
    [
      "mail",
      "Espera la aprobación",
      "Nuestro equipo valida tu solicitud y te envía el enlace de acceso.",
    ],
    ["lock", "Comienza a usarlo", "Ingresa y accede a las herramientas, estudios y recursos."],
  ];
  return (
    <section className="section how-section" id="como-funciona">
      <SectionTitle
        eyebrow="Paso a paso"
        title="Así funciona RepHub"
        copy="Un proceso simple para que tu empresa acceda a inteligencia narrativa, realice análisis y gestione sus recursos de reputación."
      />
      <div className="steps">
        {steps.map(([icon, title, copy], index) => (
          <article className="step-card" key={title}>
            <span className="step-number">{index + 1}</span>
            <span className="icon-tile">
              <Icon name={icon as IconName} />
            </span>
            <div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="tour">
        <div>
          <h3>Un recorrido por la plataforma</h3>
          <p>
            Conoce cómo puedes usar las herramientas de RepHub para fortalecer la comunicación de tu
            empresa.
          </p>
        </div>
        <DashboardMockup compact />
      </div>
      <div className="cta-bar">
        <div>
          <b>¿Listo para empezar?</b>
          <span>Solicita el acceso para tu empresa y recibe acompañamiento del equipo ANDI.</span>
        </div>
        <button className="button button-white" onClick={onRequest}>
          Solicitar acceso <Icon name="arrow" size={18} />
        </button>
      </div>
    </section>
  );
}

const profiles = [
  {
    icon: "briefcase",
    title: "Líderes empresariales",
    copy: "Directivos y voceros que definen la estrategia y el posicionamiento de su empresa en la región.",
    bullets: [
      "Consultar estudios y datos.",
      "Generar mensajes estratégicos.",
      "Evaluar la reputación de su organización.",
    ],
  },
  {
    icon: "people",
    title: "Equipos de comunicaciones",
    copy: "Equipos que diseñan, producen y gestionan contenidos, vocerías y relaciones con medios.",
    bullets: [
      "Usar el Chat Narrativo.",
      "Acceder a insumos y estudios.",
      "Cargar documentos propios para análisis.",
    ],
  },
  {
    icon: "people",
    title: "Gremios y aliados regionales",
    copy: "Organizaciones del ecosistema empresarial y de desarrollo del Valle.",
    bullets: [
      "Consultar información regional.",
      "Analizar percepciones y tendencias.",
      "Coordinar mensajes y enfoques comunes.",
    ],
  },
];

function AccessProfiles({ onRequest }: { onRequest: () => void }) {
  return (
    <section className="section access-section" id="acceso">
      <SectionTitle
        eyebrow="Acceso y perfiles"
        title="¿Quiénes pueden acceder a RepHub?"
        copy="Es una plataforma de uso privado para empresas y aliados de la ANDI Valle del Cauca, diseñada para líderes, equipos de comunicación y organizaciones que trabajan por la región."
      />
      <div className="profile-intro">
        <h3>Perfiles con acceso</h3>
        <p>
          RepHub está disponible para organizaciones y equipos que impulsan la narrativa empresarial
          del Valle.
        </p>
      </div>
      <div className="profile-grid">
        {profiles.map((profile) => (
          <article className="profile-card" key={profile.title}>
            <span className="icon-tile">
              <Icon name={profile.icon as IconName} />
            </span>
            <h3>{profile.title}</h3>
            <p>{profile.copy}</p>
            <div className="profile-list">
              <b>Pueden:</b>
              {profile.bullets.map((item) => (
                <span key={item}>
                  <Icon name="check" size={18} />
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
      <div className="security-strip">
        <div>
          <span className="icon-tile">
            <Icon name="shield" />
          </span>
          <p>
            <b>Acceso exclusivo y seguro</b>El acceso es por solicitud y validación del equipo de
            ANDI Valle.
          </p>
        </div>
        <div>
          <span className="icon-tile">
            <Icon name="lock" />
          </span>
          <p>
            <b>Uso responsable de la información</b>La plataforma cuenta con lineamientos de
            privacidad.
          </p>
        </div>
      </div>
      <div className="cta-bar">
        <div>
          <b>¿Tu organización hace parte del ecosistema?</b>
          <span>Solicita el acceso y comienza a usar RepHub con tu equipo.</span>
        </div>
        <button className="button button-white" onClick={onRequest}>
          Solicitar acceso <Icon name="arrow" size={18} />
        </button>
      </div>
    </section>
  );
}

const faqs = [
  [
    "¿Qué es RepHub?",
    "Es la plataforma de inteligencia narrativa de la ANDI Valle del Cauca que centraliza herramientas, estudios y recursos para fortalecer la comunicación y la reputación empresarial en la región.",
  ],
  [
    "¿Quiénes pueden acceder a la plataforma?",
    "Líderes empresariales, equipos de comunicaciones, gremios y aliados regionales cuya solicitud haya sido aprobada.",
  ],
  [
    "¿Cómo solicito el acceso?",
    "Completa el formulario de solicitud con los datos de tu organización. Nuestro equipo revisará la información y te contactará.",
  ],
  [
    "¿Cuánto tiempo tarda la aprobación?",
    "La validación normalmente toma entre dos y cinco días hábiles.",
  ],
  [
    "¿Qué herramientas incluye RepHub?",
    "Incluye Chat Narrativo, RepData, RepAudit y un espacio privado para analizar los documentos de tu organización.",
  ],
  [
    "¿Puedo cargar documentos de mi empresa?",
    "Sí. Puedes cargar documentos autorizados para obtener análisis y respuestas contextualizadas.",
  ],
  [
    "¿Cómo se protege la información que subo?",
    "El acceso es privado y la información se trata bajo lineamientos de seguridad y confidencialidad.",
  ],
];

function FAQ() {
  const [open, setOpen] = useState(0);
  const [query, setQuery] = useState("");
  const visible = faqs.filter(([question]) => question.toLowerCase().includes(query.toLowerCase()));
  return (
    <section className="section faq-section" id="preguntas">
      <SectionTitle
        eyebrow="Preguntas frecuentes"
        title="Resuelve tus dudas sobre RepHub"
        copy="Encuentra aquí las respuestas a las preguntas más comunes sobre el acceso, el uso de la plataforma y la gestión de la información."
      />
      <label className="faq-search">
        <Icon name="search" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Busca una pregunta: acceso, privacidad, herramientas…"
        />
      </label>
      <div className="faq-list">
        {visible.map(([question, answer]) => {
          const index = faqs.findIndex(([item]) => item === question);
          return (
            <article className={open === index ? "faq-item open" : "faq-item"} key={question}>
              <button onClick={() => setOpen(open === index ? -1 : index)}>
                <span>
                  <Icon name="document" />
                  {question}
                </span>
                <Icon name="chevron" />
              </button>
              {open === index && <p>{answer}</p>}
            </article>
          );
        })}
        {!visible.length && (
          <p className="empty-state">No encontramos preguntas que coincidan con tu búsqueda.</p>
        )}
      </div>
    </section>
  );
}

function RequestAccess({
  submitted,
  onSubmit,
}: {
  submitted: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <section className="request-section" id="solicitar">
      <div className="request-intro">
        <span className="eyebrow">
          <Icon name="people" size={17} />
          Solicitar acceso
        </span>
        <h2>Solicita el acceso a RepHub</h2>
        <p>
          Diligencia la información de tu organización y equipo. Nuestro equipo de ANDI Valle del
          Cauca validará tu solicitud.
        </p>
        <div className="request-benefits">
          <span>
            <Icon name="sparkles" />
            <b>Acompañamiento del equipo ANDI</b>
            <small>Te guiaremos en el acceso y primer uso.</small>
          </span>
          <span>
            <Icon name="shield" />
            <b>Uso seguro y confidencial</b>
            <small>Tus datos y documentos están protegidos.</small>
          </span>
          <span>
            <Icon name="bars" />
            <b>Herramientas estratégicas</b>
            <small>Chat Narrativo, RepData, RepAudit y más.</small>
          </span>
        </div>
      </div>
      <form className="request-form" onSubmit={onSubmit}>
        {submitted ? (
          <div className="success-message">
            <span>
              <Icon name="check" size={34} />
            </span>
            <h3>¡Solicitud enviada!</h3>
            <p>
              Gracias por tu interés en RepHub. Revisaremos la información y nos comunicaremos
              contigo.
            </p>
          </div>
        ) : (
          <>
            <h2>Formulario de solicitud</h2>
            <p>Completa la información de tu organización y del equipo que usará la plataforma.</p>
            <fieldset>
              <legend>
                <Icon name="briefcase" />
                1. Información de la organización
              </legend>
              <div className="form-grid">
                <label>
                  Nombre de la empresa u organización *
                  <input required placeholder="Ej. Empresa del Valle S.A.S." />
                </label>
                <label>
                  NIT *<input required placeholder="Ej. 900123456-7" />
                </label>
                <label>
                  Sector *
                  <select required defaultValue="">
                    <option value="" disabled>
                      Selecciona un sector
                    </option>
                    <option>Industria</option>
                    <option>Servicios</option>
                    <option>Comercio</option>
                    <option>Tecnología</option>
                    <option>Otro</option>
                  </select>
                </label>
                <label>
                  Tamaño de la organización *
                  <select required defaultValue="">
                    <option value="" disabled>
                      Selecciona una opción
                    </option>
                    <option>1 a 20 personas</option>
                    <option>21 a 100 personas</option>
                    <option>Más de 100 personas</option>
                  </select>
                </label>
              </div>
            </fieldset>
            <fieldset>
              <legend>
                <Icon name="people" />
                2. Información del solicitante
              </legend>
              <div className="form-grid">
                <label>
                  Nombre completo *<input required placeholder="Ej. María Gómez" />
                </label>
                <label>
                  Cargo *<input required placeholder="Ej. Jefe de Comunicaciones" />
                </label>
                <label>
                  Correo institucional *
                  <input required type="email" placeholder="nombre@empresa.com" />
                </label>
                <label>
                  Teléfono (opcional)
                  <input type="tel" placeholder="Ej. 300 123 4567" />
                </label>
              </div>
            </fieldset>
            <fieldset>
              <legend>
                <Icon name="people" />
                3. Equipo que usará RepHub
              </legend>
              <div className="checkbox-row">
                {["Líderes empresariales", "Equipo de Comunicaciones", "Otros equipos"].map(
                  (item) => (
                    <label key={item}>
                      <input type="checkbox" />
                      {item}
                    </label>
                  ),
                )}
              </div>
            </fieldset>
            <label className="privacy-check">
              <input required type="checkbox" />
              Acepto el tratamiento de mis datos de acuerdo con la Política de Privacidad de la
              ANDI. *
            </label>
            <button className="button button-primary submit-button" type="submit">
              <Icon name="send" />
              Enviar solicitud de acceso
            </button>
          </>
        )}
      </form>
    </section>
  );
}

function LoginModal({ onClose, onRequest }: { onClose: () => void; onRequest: () => void }) {
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [onClose]);
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="login-modal" role="dialog" aria-modal="true" aria-labelledby="login-title">
        <button className="modal-close" onClick={onClose} aria-label="Cerrar">
          <Icon name="x" />
        </button>
        <Logo />
        {sent ? (
          <div className="success-message">
            <span>
              <Icon name="mail" size={32} />
            </span>
            <h3>Revisa tu correo</h3>
            <p>Si tu dirección está aprobada, recibirás un enlace seguro para ingresar a RepHub.</p>
          </div>
        ) : (
          <>
            <h2 id="login-title">Ingresa a tu cuenta</h2>
            <p>Accede con el correo aprobado por el equipo de ANDI Valle del Cauca.</p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setSent(true);
              }}
            >
              <label>
                Correo electrónico
                <input required type="email" autoFocus placeholder="nombre@empresa.com" />
              </label>
              <button className="button button-primary submit-button" type="submit">
                Enviarme un enlace de acceso <Icon name="send" size={19} />
              </button>
            </form>
            <div className="login-note">
              <Icon name="lock" />
              <span>
                <b>Acceso sin contraseña</b>Te enviaremos un enlace seguro a tu correo.
              </span>
            </div>
            <hr />
            <b className="login-question">¿Aún no tienes acceso?</b>
            <button
              className="button button-outline submit-button"
              onClick={() => {
                onClose();
                onRequest();
              }}
            >
              <Icon name="people" />
              Solicitar acceso
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const goToRequest = () =>
    document.getElementById("solicitar")?.scrollIntoView({ behavior: "smooth" });
  const submitRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setTimeout(
      () => document.getElementById("solicitar")?.scrollIntoView({ behavior: "smooth" }),
      20,
    );
  };
  return (
    <div>
      <Header onLogin={() => setLoginOpen(true)} onRequest={goToRequest} />
      <main>
        <Landing onRequest={goToRequest} />
        <HowItWorks onRequest={goToRequest} />
        <AccessProfiles onRequest={goToRequest} />
        <FAQ />
        <RequestAccess submitted={submitted} onSubmit={submitRequest} />
      </main>
      <footer>
        <div>
          <Logo />
          <p>
            Inteligencia narrativa para fortalecer la comunicación empresarial del Valle del Cauca.
          </p>
        </div>
        <span>© 2025 ANDI Seccional Valle del Cauca</span>
      </footer>
      {loginOpen && <LoginModal onClose={() => setLoginOpen(false)} onRequest={goToRequest} />}
    </div>
  );
}
