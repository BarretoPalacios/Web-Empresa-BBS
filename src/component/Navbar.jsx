import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { WHATSAPP } from "../data/site";

const LINKS = [
  { to: "/", label: "Inicio" },
  { to: "/projects", label: "Proyectos" },
  { to: "/nosotros", label: "Nosotros" },
];

const ALIASES = {
  "/": ["/"],
  "/projects": ["/projects", "/proyectos"],
  "/nosotros": ["/nosotros", "/more"],
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = (path) => (ALIASES[path] || [path]).includes(pathname);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="w">
        <Link className="logo" to="/" onClick={close}>
          WebNova<i />
        </Link>

        <button
          type="button"
          className="tg"
          aria-label="Menú"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          Menú
        </button>

        <ul className={open ? "o" : ""}>
          {LINKS.map((link) => (
            <li key={link.to}>
              <Link
                className={`l ${isActive(link.to) ? "on" : ""}`}
                to={link.to}
                onClick={close}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              className="btn s"
              href={WHATSAPP}
              target="_blank"
              rel="noopener"
              onClick={close}
            >
              Hablemos
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
