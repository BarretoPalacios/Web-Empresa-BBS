import { useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ContactCTA from "./ContactCTA";

/**
 * Estructura común: navbar, contenido, sección de contacto y footer.
 */
export default function Layout({ children }) {
  useEffect(() => {
    const onMouseMove = (event) => {
      const card = event.target.closest?.(".card");
      if (!card) return;

      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--y", `${event.clientY - rect.top}px`);
    };

    document.addEventListener("mousemove", onMouseMove);
    return () => document.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        {children}
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
