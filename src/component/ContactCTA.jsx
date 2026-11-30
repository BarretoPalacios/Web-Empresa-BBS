import Reveal from "./Reveal";
import { SOCIAL, WHATSAPP } from "../data/site";

export default function ContactCTA() {
  return (
    <section id="contacto">
      <div className="w">
        <Reveal className="cta z">
          <h2>¿Listo para automatizar tu negocio?</h2>
          <p className="sub">
            Escríbenos por WhatsApp, cuéntanos qué proceso quieres mejorar y te
            respondemos con una propuesta.
          </p>
          <div className="a" style={{ marginTop: 30 }}>
            <a
              className="btn wa"
              href={WHATSAPP}
              target="_blank"
              rel="noopener"
            >
              Escribir por WhatsApp
            </a>
          </div>
          <div className="soc">
            <a href={SOCIAL.instagram} target="_blank" rel="noopener">
              Instagram
            </a>
            <a href={SOCIAL.facebook} target="_blank" rel="noopener">
              Facebook
            </a>
            <a href={SOCIAL.tiktok} target="_blank" rel="noopener">
              TikTok
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
