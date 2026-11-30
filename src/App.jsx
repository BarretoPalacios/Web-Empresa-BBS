import { Link } from "react-router-dom";
import Layout from "./component/Layout";
import Reveal from "./component/Reveal";
import Counter from "./component/Counter";
import ImageSlot from "./component/ImageSlot";
import usePageMeta from "./hooks/usePageMeta";
import { WHATSAPP, image } from "./data/site";

const BARS = [
  { mes: "Ene", base: 30, auto: 34 },
  { mes: "Feb", base: 31, auto: 46 },
  { mes: "Mar", base: 33, auto: 58 },
  { mes: "Abr", base: 34, auto: 70 },
  { mes: "May", base: 35, auto: 84 },
  { mes: "Jun", base: 36, auto: 100 },
];

const MARQUEE = [
  "Telegram",
  "Blackboard",
  "Yape",
  "Plin",
  "Shalom",
  "Indeed",
  "Computrabajo",
  "Bumeran",
  "RENACYT",
  "ALICIA",
];

const RESOLVEMOS = [
  ["Tareas repetitivas", "Copiar datos, revisar pagos, armar reportes: lo automatizamos."],
  ["Procesos sin sistema", "Reservas, transporte o atención que hoy viven en chats y planillas."],
  ["Información dispersa", "Datos de portales, documentos y archivos, reunidos y listos para usar."],
  ["Avisos que llegan tarde", "Alertas, métricas y respaldos directo a tu Telegram."],
];

const PARA_QUIEN = [
  ["Pymes en crecimiento", "Que pierden horas en procesos manuales y quieren escalar sin contratar más."],
  ["Negocios de servicios", "Como transporte o barberías, que necesitan orden y clientes recurrentes."],
  ["Equipos técnicos y de datos", "Que necesitan APIs, bots o scrapers confiables."],
  ["Estudiantes e instituciones", "Que buscan estar al día y organizar información académica."],
];

const STEPS = [
  ["01", "Diagnóstico", "Entendemos tu proceso y definimos qué medir."],
  ["02", "Diseño", "Prototipo y alcance claro antes de programar."],
  ["03", "Desarrollo", "Entregas por etapas para que veas el avance."],
  ["04", "Lanzamiento", "Puesta en marcha, capacitación y soporte."],
];

const STATS = [
  { value: 20, prefix: "+", label: "portales académicos conectados", accent: true },
  { value: 3, label: "bots de Telegram en marcha" },
  { value: 2, label: "APIs de consulta de datos" },
  { value: 4, label: "sistemas a medida, 2 próximos a lanzar" },
];

const FAQS = [
  [
    "¿Cuánto tiempo toma un proyecto?",
    "Depende del alcance. Un bot, script o scraper puede estar listo en semanas; un sistema completo se entrega por etapas para que veas avances desde el inicio.",
  ],
  [
    "¿Cuánto cuesta?",
    "Cada proyecto es distinto. Tras una conversación inicial te enviamos una propuesta con alcance, plazo y precio cerrados.",
  ],
  [
    "¿El código y los datos son míos?",
    "Sí. Lo que desarrollamos para ti es tuyo, y te entregamos la documentación necesaria para operarlo.",
  ],
  [
    "¿Ofrecen soporte después del lanzamiento?",
    "Sí. Acompañamos la puesta en marcha y puedes contratar mantenimiento y mejoras continuas.",
  ],
  [
    "¿Es legal usar scrapers?",
    "Trabajamos con información pública y respetamos los términos de uso y la normativa vigente. Si tienes dudas sobre un caso, lo revisamos juntos antes de empezar.",
  ],
];

const LIST_ITEMS = (items) =>
  items.map(([title, text]) => (
    <li key={title}>
      <strong>{title}</strong>
      <span>{text}</span>
    </li>
  ));

function Hero() {
  return (
    <section className="hero">
      <div className="w g2">
        <div>
          <h1>Automatiza tu empresa y vende más.</h1>
          <p className="sub">
            Creamos sistemas a medida, APIs, bots de Telegram, scrapers y scripts
            que reemplazan el trabajo manual para que tu equipo se dedique a
            vender y crecer.
          </p>
          <div className="a">
            <a className="btn" href={WHATSAPP} target="_blank" rel="noopener">
              Cuéntanos tu problema
            </a>
            <Link className="btn o" to="/projects">
              Ver proyectos
            </Link>
          </div>
          <div className="tr">
            <span>Entregas por etapas</span>
            <span>El código es tuyo</span>
            <span>Soporte tras el lanzamiento</span>
          </div>
        </div>

        <div className="dash">
          <div className="tb">
            <i />
            <i />
            <i />
            <span>Ventas mensuales · simulación ilustrativa</span>
          </div>

          <div className="cmp">
            <div>
              <small>Sin automatización</small>
              <Counter as="b" className="g" value={14200} prefix="S/ " />
              <span>Todo a mano, respuestas lentas</span>
            </div>
            <div>
              <small>Con WebNova</small>
              <Counter as="b" className="c" value={51800} prefix="S/ " />
              <span>Pedidos y atención 24/7</span>
            </div>
          </div>

          <div className="bars">
            {BARS.map((bar, index) => (
              <div key={bar.mes} style={{ "--k": index }}>
                <i style={{ height: `${bar.base}%` }} />
                <i className="c" style={{ height: `${bar.auto}%` }} />
                <small>{bar.mes}</small>
              </div>
            ))}
          </div>

          <div className="lg">
            <span>Con WebNova</span>
            <span>Sin automatización</span>
          </div>

          <div className="chip a1">✓ Pedidos automáticos</div>
          <div className="chip b1">Bots activos 24/7</div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="mq">
      <div>
        {items.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}

function Problems() {
  return (
    <section>
      <div className="w">
        <h2>Qué resolvemos y para quién.</h2>
        <div className="ct">
          <Reveal className="l">
            <h3>Lo que resolvemos</h3>
            <ul>{LIST_ITEMS(RESOLVEMOS)}</ul>
          </Reveal>
          <Reveal className="r" delay={0.09}>
            <h3>Para quién trabajamos</h3>
            <ul>{LIST_ITEMS(PARA_QUIEN)}</ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section>
      <div className="w">
        <h2>Cuatro formas de ahorrarte tiempo.</h2>
        <p className="sub">
          Cada servicio se diseña según tu operación. No vendemos plantillas.
        </p>

        <div className="bento">
          <Reveal as="article" className="card s3 r2">
            <ImageSlot src={image("transporte-1.png")} alt="Sistema a medida" />
            <div className="cb">
              <span className="tag c">Sistemas</span>
              <h3>Sistemas a medida</h3>
              <p>
                Sistemas web hechos para tu operación: transporte, reservas,
                verificación de pagos y asistentes con IA (RAG) para cualquier
                rubro.
              </p>
              <div>
                <span className="tag">Transporte</span>
                <span className="tag">RAG</span>
                <span className="tag">Reservas</span>
                <span className="tag">Pagos</span>
              </div>
            </div>
          </Reveal>

          <Reveal as="article" className="card s3 z" delay={0.09}>
            <div className="cb">
              <span className="tag c">APIs</span>
              <h3>APIs listas para conectar</h3>
              <p>
                Integra tu sistema con consultas de RUC y DNI (datos públicos) y
                con Shalom, sin límites de uso.
              </p>
            </div>
          </Reveal>

          <Reveal as="article" className="card s3 r" delay={0.18}>
            <div className="cb">
              <span className="tag c">Telegram</span>
              <h3>Bots de Telegram</h3>
              <p>
                Alertas, monitoreo de servidores y respaldos de bases de datos
                directo a tu celular.
              </p>
            </div>
          </Reveal>

          <Reveal as="article" className="card s4 l" delay={0.27}>
            <div className="cb">
              <span className="tag c">Scripts y scrapers</span>
              <h3>Información de la web, ordenada</h3>
              <p>
                Reunimos ofertas de portales de empleo y datos de más de 20
                repositorios académicos en una sola base, actualizada sola.
              </p>
              <div>
                <span className="tag">Empleo</span>
                <span className="tag">Repositorios</span>
                <span className="tag">Automatización</span>
              </div>
            </div>
          </Reveal>

          <Reveal as="article" className="card s2 cy z" delay={0.36}>
            <div className="cb">
              <h3>¿No ves lo que necesitas?</h3>
              <p>Si se puede programar, lo construimos.</p>
              <a className="btn" href={WHATSAPP} target="_blank" rel="noopener">
                Hablemos
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section>
      <div className="w">
        <h2>Así trabajamos, de la idea al lanzamiento.</h2>
        <div className="steps">
          {STEPS.map(([number, title, text], index) => (
            <Reveal key={number} className="stp" delay={index * 0.09}>
              <b>{number}</b>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SuccessCases() {
  return (
    <section>
      <div className="w">
        <h2>Casos de éxito.</h2>
        <p className="sub">Así se veía el trabajo antes y así quedó después.</p>

        <div className="bento">
          <Reveal as="article" className="card h s4 l">
            <ImageSlot
              src={image("transporte-2.png")}
              alt="Sistema de transporte a medida"
            />
            <div className="cb">
              <span className="tag c">Sistema a medida</span>
              <h3>Sistema de transporte</h3>
              <div className="vs">
                <div>
                  <small>Antes</small>
                  Viajes y cobros repartidos en chats y cuadernos.
                </div>
                <div className="y">
                  <small>Después</small>
                  Toda la operación en un solo sistema.
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal as="article" className="card s2 r" delay={0.09}>
            <ImageSlot
              className="tall"
              src={image("bot-blackboard-1.png")}
              alt="Bot de alertas de Blackboard"
            />
            <div className="cb">
              <span className="tag c">Bot de Telegram</span>
              <h3>Alertas de Blackboard</h3>
              <p>Avisos de tareas y novedades directo al celular.</p>
            </div>
          </Reveal>

          <Reveal as="article" className="card s2 z" delay={0.18}>
            <ImageSlot
              src={image("scraper-academico-1.png")}
              alt="Scraper académico"
            />
            <div className="cb">
              <span className="tag c">Scraper</span>
              <h3>Repositorios académicos</h3>
              <Counter className="big c" value={20} prefix="+" />
              <p>portales en una sola búsqueda.</p>
            </div>
          </Reveal>

          <Reveal as="article" className="card h s4 l" delay={0.27}>
            <ImageSlot src={image("rag-2.png")} alt="Sistema RAG" />
            <div className="cb">
              <span className="tag c">Sistema RAG</span>
              <h3>Asistente con tus documentos</h3>
              <div className="vs">
                <div>
                  <small>Antes</small>
                  El equipo buscando y respondiendo lo mismo una y otra vez.
                </div>
                <div className="y">
                  <small>Después</small>
                  Respuestas inmediatas basadas en tu información.
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Link className="btn o" style={{ marginTop: 34 }} to="/projects">
          Ver todos los proyectos
        </Link>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section>
      <div className="w">
        <div className="stats">
          {STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.09}>
              <Counter
                className={`big ${stat.accent ? "c" : ""}`.trim()}
                value={stat.value}
                prefix={stat.prefix}
              />
              <small>{stat.label}</small>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section>
      <div className="w faq">
        <div>
          <h2>Preguntas frecuentes.</h2>
        </div>
        <Reveal>
          {FAQS.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  usePageMeta(
    "WebNova | Sistemas a medida, APIs, bots y scrapers",
    "Automatizamos tu empresa con sistemas a medida, APIs, bots de Telegram, scripts y scrapers."
  );

  return (
    <Layout>
      <Hero />
      <Marquee />
      <Problems />
      <Services />
      <Steps />
      <SuccessCases />
      <Stats />
      <Faq />
    </Layout>
  );
}
