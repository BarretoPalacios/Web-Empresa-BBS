import Layout from "../component/Layout";
import Reveal from "../component/Reveal";
import ImageSlot from "../component/ImageSlot";
import usePageMeta from "../hooks/usePageMeta";
import { image } from "../data/site";

const HISTORY = [
  {
    tag: "El inicio",
    title: "Nació de un problema real",
    text: "Vimos a empresas perder horas en tareas que un programa resuelve en minutos. Empezamos creando sitios web y entendimos que el verdadero valor estaba en el software detrás.",
    img: "historia-1.jpg",
  },
  {
    tag: "El giro",
    title: "De sitios web a sistemas",
    text: "Pasamos de páginas informativas a sistemas a medida, scripts y scrapers que atacan los cuellos de botella de cada cliente.",
    img: "historia-2.jpg",
  },
  {
    tag: "Hoy",
    title: "Sistemas, APIs, bots y scrapers",
    text: "Desarrollamos sistemas de transporte, asistentes con IA, APIs de datos, bots de Telegram y scrapers de decenas de portales.",
    img: "historia-3.jpg",
  },
  {
    tag: "Lo que viene",
    title: "Reservas para barberías y pagos con Yape y Plin",
    text: "Nuestros próximos sistemas llevan la automatización a negocios de servicios y a la verificación de pagos del día a día.",
    img: "historia-4.jpg",
  },
];

const VALUES = [
  ["Resultados medibles", "Si no se puede medir, no lo prometemos.", "s2"],
  ["Simple y rápido", "Entregas pequeñas y frecuentes, sin burocracia ni sorpresas al final.", "s4 cy"],
  ["Trato directo", "Hablas con las personas que construyen tu software, sin intermediarios.", "s4"],
  ["Tecnología con propósito", "Cada línea de código resuelve un problema real.", "s2"],
];

export default function MorePage() {
  usePageMeta(
    "Nosotros | WebNova",
    "Conoce la historia, misión y visión de WebNova."
  );

  return (
    <Layout>
      <section className="hh">
        <div className="w">
          <div className="st">
            WebNova<i>.</i>
          </div>
          <p
            className="sub"
            style={{ fontSize: 24, color: "#fff", maxWidth: "36ch", margin: "30px 0 44px" }}
          >
            Sistemas, APIs, bots y scrapers hechos en Perú para que tu negocio
            trabaje más con menos esfuerzo.
          </p>
          <Reveal
            as={ImageSlot}
            src={image("nosotros.jpg")}
            alt="WebNova"
            style={{ aspectRatio: "21/9" }}
          />
        </div>
      </section>

      <section>
        <div className="w">
          <h2>Nuestra historia.</h2>
          <div className="tl">
            {HISTORY.map((item, index) => {
              const reversed = index % 2 === 1;
              return (
                <div className="ti" key={item.title}>
                  <Reveal className={reversed ? "r" : "l"}>
                    <small>{item.tag}</small>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </Reveal>
                  <Reveal
                    as={ImageSlot}
                    className={reversed ? "l" : "r"}
                    src={image(item.img)}
                    alt={item.title}
                    delay={0.09}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <div className="w">
          <h2>Misión y visión.</h2>

          <div className="mv">
            <Reveal className="l">
              <small>Misión</small>
              <p>
                Automatizar lo repetitivo para que las empresas se dediquen a lo
                que realmente las hace crecer.
              </p>
            </Reveal>
            <Reveal className="r" delay={0.09}>
              <small>Visión</small>
              <p>
                Ser el socio tecnológico de referencia de las pymes y startups de
                Latinoamérica.
              </p>
            </Reveal>
          </div>

          <div className="bento">
            {VALUES.map(([title, text, className], index) => (
              <Reveal
                as="article"
                key={title}
                className={`card ${className}`}
                delay={index * 0.09}
              >
                <div className="cb">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
