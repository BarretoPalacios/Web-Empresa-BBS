import { useEffect } from "react";

/**
 * Cambia el título y la descripción de la pestaña al entrar a una página.
 */
export default function usePageMeta(title, description) {
  useEffect(() => {
    if (title) document.title = title;

    const meta = document.querySelector('meta[name="description"]');
    if (description && meta) meta.setAttribute("content", description);
  }, [title, description]);
}
