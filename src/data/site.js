// Enlaces y utilidades globales del sitio.
// Cambia aquí el WhatsApp o las redes y se actualiza en todas las páginas.

export const WHATSAPP = "https://wa.me/webnova_sac?s=t";

export const SOCIAL = {
  instagram: "https://www.instagram.com/webnova.pe?lqvp=MjNpMmpydHBiZ2J0",
  facebook: "https://www.facebook.com/share/1Cgbg4cYwr/",
  tiktok: "https://www.tiktok.com/@webn0va?lang=en",
};

// Las imágenes viven en /public/img y se referencian solo por su nombre.
// Ejemplo: image("transporte-1.jpg") -> "/img/transporte-1.jpg"
export const image = (file) => (file ? `/img/${file}` : null);
