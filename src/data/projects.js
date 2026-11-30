// Datos de la página de proyectos.
// Para agregar un proyecto copia un objeto y cambia sus valores:
//   c: categoría -> sis | api | bot | scr
//   i: nombre base de las imágenes. Se usan i-1, i-2 e i-3 dentro de /public/img
//   images: (opcional) rutas exactas si no quieres usar la convención anterior
//   s: 1 = mostrar etiqueta "Próximamente"
//   m: métricas opcionales -> [[valor, descripción], ...]

export const CATEGORY_LABEL = {
  sis: "Sistema a medida",
  api: "API",
  bot: "Bot de Telegram",
  scr: "Scraper",
};

export const FILTERS = [
  { id: "all", label: "Todos" },
  { id: "sis", label: "Sistemas" },
  { id: "api", label: "APIs" },
  { id: "bot", label: "Bots de Telegram" },
  { id: "scr", label: "Scripts y scrapers" },
];

export const PROJECTS = [
  {
    c: "sis",
    i: "transporte",
    t: "Sistema de transporte a medida",
    d: "Sistema web hecho para la operación de una empresa de transporte: viajes, unidades, conductores y cobros en un solo lugar.",
    a: "Viajes, choferes y cobros repartidos entre cuadernos, chats y hojas de cálculo.",
    b: "Toda la operación centralizada, con información al día y menos errores.",
    g: ["Viajes", "Flota", "Cobros", "Reportes"],
    images: [
       "/img/transporte-1.png",
       "/img/transporte-2.png",
       "/img/transporte-3.png",
     ],
  },
  {
    c: "sis",
    i: "rag",
    t: "Sistemas RAG para cualquier rubro",
    d: "Asistentes con IA que responden usando la información de tu propia empresa: manuales, catálogos, políticas y documentos.",
    a: "El equipo respondiendo las mismas preguntas y buscando en archivos una y otra vez.",
    b: "Respuestas inmediatas y precisas, basadas en tus documentos, a cualquier hora.",
    g: ["IA", "Documentos propios", "Cualquier rubro"],
    m: [["Cualquier", "rubro"]],
    images: [
       "/img/rag-1.png",
      "/img/rag-2.png",
       "/img/rag-3.png"
     ],
  },
  {
    c: "sis",
    i: "barberos",
    s: 1,
    t: "Sistema de reservas para barberos",
    d: "Reservas online para barberías: agenda por barbero, horarios disponibles y recordatorios a los clientes.",
    a: "Citas por mensaje, huecos en la agenda y clientes que no llegan.",
    b: "Reserva online en segundos y una agenda ordenada.",
    g: ["Agenda", "Recordatorios", "Barberías"],
    images: [
       "/img/barberos-1.png",
      "/img/barberos-2.png",
       "/img/barberos-3.png"
     ],
  },
  {
    c: "sis",
    i: "pagos",
    s: 1,
    t: "Verificación automática de pagos Yape y Plin",
    d: "Sistema que confirma automáticamente los pagos recibidos por Yape y Plin, sin revisar capturas una por una.",
    a: "Revisar capturas de pantalla a mano, con riesgo de errores y fraudes.",
    b: "Confirmación automática y registro ordenado de cada pago.",
    g: ["Yape", "Plin", "Pagos"],
    images: [
       "/img/pagos-1.png",
      "/img/pagos-2.png",
      "/img/pagos-3.png",
     ],
  },
  {
    c: "api",
    i: "api-shalom",
    t: "API de Shalom sin límites",
    d: "API para conectar tus sistemas con Shalom y consultar su información sin límites de uso.",
    a: "Consultar Shalom a mano, uno por uno, sin forma de automatizarlo.",
    b: "Consultas ilimitadas desde tu propio sistema, en segundos.",
    g: ["REST", "JSON", "Sin límites"],
    m: [["Sin límites", "de consultas"]],
    images: [
       "/img/api-shalom-1.png",
      "/img/api-shalom-2.png",
        "/img/api-shalom-3.png",
     ],
  },
  // {
  //   c: "api",
  //   i: "api-ruc-dni",
  //   t: "API de consulta de RUC y DNI",
  //   d: "API que consulta RUC y DNI a partir de datos públicos, lista para tu sistema de ventas, facturación o registro de clientes.",
  //   a: "Escribir los datos del cliente a mano y revisar varias páginas.",
  //   b: "Datos autocompletados al instante desde tu sistema.",
  //   g: ["REST", "Datos públicos", "RUC", "DNI"],
  // },
  {
    c: "bot",
    i: "bot-blackboard",
    t: "Bot de alertas de Blackboard",
    d: "Bot de Telegram que avisa a estudiantes de la UCV sobre tareas, fechas y novedades de Blackboard, para que no se les pase ninguna entrega.",
    a: "Entrar al aula virtual cada día para ver si hay algo nuevo.",
    b: "Alertas directas al celular apenas aparece algo.",
    g: ["Telegram", "Blackboard", "Estudiantes"],
    images: [
       "/img/bot-blackboard-1.png",
      "/img/bot-blackboard-2.png",
     ],
  },
  {
    c: "bot",
    i: "bot-metricas",
    t: "Bot de alertas de métricas de servidor",
    d: "Bot que vigila todo un servidor y avisa por Telegram cuando algo sale de lo normal: uso de CPU, memoria, disco y servicios.",
    a: "Enterarse de una caída cuando el cliente ya reclamó.",
    b: "Alertas inmediatas y métricas a un mensaje de distancia.",
    g: ["Telegram", "Monitoreo", "Servidores"],
    images: [
      "/img/bot-metricas-1.png",
       "/img/bot-metricas-2.png",

     ],
  },
  // {
  //   c: "bot",
  //   i: "bot-backups",
  //   t: "Bot de backups de bases de datos",
  //   d: "Bot que respalda tus bases de datos de forma automática y te confirma cada copia por Telegram.",
  //   a: "Backups manuales, olvidados o sin verificar.",
  //   b: "Copias periódicas automáticas con aviso de éxito o error.",
  //   g: ["Telegram", "Backups", "Bases de datos"],
  // },

  {
    c: "scr",
    i: "scraper-academico",
    t: "Scraper de repositorios académicos",
    d: "Recorre más de 20 repositorios y portales académicos, entre ellos RENACYT y ALICIA, para reunir investigadores y publicaciones.",
    a: "Buscar en cada portal por separado, con formatos distintos.",
    b: "Resultados unificados de más de 20 portales en una sola búsqueda.",
    g: ["RENACYT", "ALICIA", "+20 portales"],
    m: [["+20", "portales"]],
    images: [
       "/img/scraper-academico-1.png",
      "/img/scraper-academico-2.png",
      "/img/scraper-academico-3.png",
     ],
  },
  {
    c: "scr",
    i: "scraper-empleo",
    t: "Scraper de portales de empleo",
    d: "Reúne ofertas de Indeed, Computrabajo, Bumeran y otros portales en un solo lugar, ordenadas y sin duplicados.",
    a: "Revisar cada portal por separado, todos los días.",
    b: "Una sola base de ofertas, siempre actualizada.",
    g: ["Indeed", "Computrabajo", "Bumeran"],
    m: [["3+", "portales de empleo"]],
    images: [
       "/img/scraper-empleo-1.png",
      "/img/scraper-empleo-2.png",
      "/img/scraper-empleo-3.png"
     ],
  },
];

// Devuelve las 3 imágenes de un proyecto usando la convención i-1, i-2, i-3.
export const projectImages = (project) => {
  if (project.images?.length) return project.images;
  return [1, 2, 3].map((n) => `/img/${project.i}-${n}.jpg`);
};
