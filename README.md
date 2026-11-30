# WebNova

Sitio web de WebNova hecho con React + Vite. El diseño está basado en el
prototipo HTML que está en `src/prototipo`.

## Comandos

```bash
npm install
npm run dev      # desarrollo
npm run build    # producción
npm run preview  # previsualizar el build
npm run lint     # revisar el código
```

## Estructura

```text
src/
  App.jsx                 Página de inicio
  main.jsx                Rutas de la aplicación
  styles/prototipo.css    Estilos del diseño (navbar, hero, tarjetas, etc.)
  data/
    site.js               WhatsApp, redes sociales y helper de imágenes
    projects.js           Lista de proyectos y filtros
  hooks/
    usePageMeta.js        Título y descripción por página
  component/
    Layout.jsx            Navbar + contenido + contacto + footer
    Navbar.jsx
    Footer.jsx
    ContactCTA.jsx
    Reveal.jsx            Animación al aparecer en pantalla
    Counter.jsx           Números animados
    ImageSlot.jsx         Imagen con marcador si el archivo no existe
  pages/
    ProjectPage.jsx       Ruta /projects
    MorePage.jsx          Ruta /nosotros
    NotFound.jsx          Ruta 404
public/
  img/                    Aquí van todas las fotos del sitio
```

## Agregar imágenes

1. Coloca las fotos en `public/img`.
2. Usa los nombres que están documentados en `public/img/README.md`.
3. Si falta una imagen, la página muestra un marcador con el nombre exacto que
   debes agregar. No necesitas tocar el código para las fotos ya previstas.

Ejemplo: la tarjeta "Sistema de transporte" usa `public/img/transporte-1.jpg`.

## Agregar o editar proyectos

Edita `src/data/projects.js`. Cada proyecto usa tres imágenes:

```js
{
  c: "sis",
  i: "mi-proyecto",
  t: "Mi proyecto",
  d: "Descripción",
  a: "Cómo era antes",
  b: "Cómo quedó después",
  g: ["Etiqueta 1", "Etiqueta 2"],
}
```

Con eso se cargan `mi-proyecto-1.jpg`, `mi-proyecto-2.jpg` y
`mi-proyecto-3.jpg` desde `public/img`. Si quieres rutas distintas, agrega
`images: ["/ruta/foto-1.jpg", "..."]`.

## Cambiar el WhatsApp o las redes

Todo está centralizado en `src/data/site.js`.

## Rutas

- `/` Inicio
- `/projects` Proyectos (también `/proyectos`)
- `/nosotros` Nosotros (también `/more`)
- `/services` redirige al inicio
