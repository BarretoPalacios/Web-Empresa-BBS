import { useState } from "react";
import Layout from "../component/Layout";
import Reveal from "../component/Reveal";
import ImageSlot from "../component/ImageSlot";
import usePageMeta from "../hooks/usePageMeta";
import {
  CATEGORY_LABEL,
  FILTERS,
  PROJECTS,
  projectImages,
} from "../data/projects";

function ProjectGallery({ project }) {
  const images = projectImages(project);

  if (project.c === "bot") {
    return (
      <div className="gp">
        {images.map((src, index) => (
          <ImageSlot
            key={src}
            src={src}
            alt={`${project.t} - captura ${index + 1}`}
          />
        ))}
      </div>
    );
  }

  return (
    <>
      <ImageSlot className="wd" src={images[0]} alt={project.t} />
      <div className="th2">
        <ImageSlot src={images[1]} alt={`${project.t} - detalle 1`} />
        <ImageSlot src={images[2]} alt={`${project.t} - detalle 2`} />
      </div>
    </>
  );
}

function ProjectItem({ project, index, filter }) {
  const reversed = index % 2 === 1;
  const hidden = filter !== "all" && project.c !== filter;

  return (
    <article
      className={`pr ${reversed ? "rev" : ""} ${hidden ? "hide" : ""}`.trim()}
      data-c={project.c}
    >
      <Reveal className={reversed ? "r" : "l"}>
        <ProjectGallery project={project} />
      </Reveal>

      <Reveal className={reversed ? "l" : "r"} delay={0.09}>
        <span className="tag c">{CATEGORY_LABEL[project.c]}</span>
        {project.s ? <span className="tag">Próximamente</span> : null}
        <h2>{project.t}</h2>
        <p>{project.d}</p>

        {project.m ? (
          <div className="mt">
            {project.m.map(([value, label]) => (
              <div key={label}>
                <span className="big c">{value}</span>
                <small>{label}</small>
              </div>
            ))}
          </div>
        ) : null}

        <div className="vs">
          <div>
            <small>Antes</small>
            {project.a}
          </div>
          <div className="y">
            <small>Después</small>
            {project.b}
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          {project.g.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </Reveal>
    </article>
  );
}

export default function ProjectPage() {
  const [filter, setFilter] = useState("all");

  usePageMeta(
    "Proyectos | WebNova",
    "Sistemas a medida, APIs, bots de Telegram, scripts y scrapers desarrollados por WebNova."
  );

  return (
    <Layout>
      <section className="ph">
        <div className="w">
          <h1>Proyectos que ahorran tiempo y ordenan tu operación.</h1>
          <p className="sub">
            Sistemas, APIs, bots y scrapers: cada uno con su problema, su
            solución y su antes y después.
          </p>

          <div className="f">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={filter === item.id ? "on" : ""}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="w">
        {PROJECTS.map((project, index) => (
          <ProjectItem
            key={project.t}
            project={project}
            index={index}
            filter={filter}
          />
        ))}
      </div>
    </Layout>
  );
}
