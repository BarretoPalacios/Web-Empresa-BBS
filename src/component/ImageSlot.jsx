import { forwardRef, useEffect, useState } from "react";

/**
 * Espacio de imagen con reserva de proporción.
 *
 * - Si `src` existe y carga, muestra la foto.
 * - Si no existe (o falla), deja un marcador elegante con el nombre del archivo
 *   que debes colocar en /public/img.
 *
 * Ejemplos:
 *   <ImageSlot src="/img/transporte-1.jpg" alt="Sistema de transporte" />
 *   <ImageSlot src={image("rag-1.jpg")} alt="Sistema RAG" className="wd" />
 */
const ImageSlot = forwardRef(function ImageSlot(
  { src, alt = "", className = "", style, children, hint },
  ref
) {
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    setFailed(!src);
  }, [src]);

  return (
    <div ref={ref} className={`im ${className}`.trim()} style={style}>
      {src && !failed ? (
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <span className="ph-label">
          <span>{alt || "Imagen del proyecto"}</span>
          <b>{hint || (src ? src.replace(/^\//, "") : "Agrega una imagen en /public/img")}</b>
        </span>
      )}
      {children}
    </div>
  );
});

ImageSlot.displayName = "ImageSlot";

export default ImageSlot;
