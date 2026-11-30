import { Link } from "react-router-dom";
import Layout from "../component/Layout";
import usePageMeta from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("Página no encontrada | WebNova");

  return (
    <Layout>
      <section className="hh">
        <div className="w">
          <div className="st">
            404<i>.</i>
          </div>
          <h2 style={{ marginTop: 24 }}>Esa página no existe.</h2>
          <p className="sub">
            Puede haber cambiado de nombre o ya no estar disponible.
          </p>
          <div className="a" style={{ marginTop: 30 }}>
            <Link className="btn" to="/">
              Volver al inicio
            </Link>
            <Link className="btn o" to="/projects">
              Ver proyectos
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
