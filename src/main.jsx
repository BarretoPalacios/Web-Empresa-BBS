import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Home from "./App.jsx";
import "./index.css";
import "./styles/prototipo.css";
import NotFound from "./pages/NotFound.jsx";
import MorePage from "./pages/MorePage.jsx";
import ProjectPage from "./pages/ProjectPage.jsx";

// Vuelve al inicio al cambiar de ruta.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Root() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectPage />} />
        <Route path="/proyectos" element={<ProjectPage />} />
        <Route path="/nosotros" element={<MorePage />} />
        <Route path="/more" element={<MorePage />} />
        <Route path="/services" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
