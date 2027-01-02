// Todo el contenido editable de la página vive aquí.
// Lo que está entre [corchetes] falta por llenar: no lo inventes.

export const contacto = {
  telefono: "222 549 7631",
  whatsapp: "522225497631",
  correo: "dreviasolutions@gmail.com",
  instagram: "https://www.instagram.com/dreviasolutions/",
  facebook: "https://www.facebook.com/profile.php?id=61586295823455",
};

/** Texto del botón flotante de WhatsApp. */
export const botonWhatsapp = "Solicitar cotización";

/** Enlace de WhatsApp con el mensaje ya escrito. */
export const whatsapp = (mensaje: string) =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(`Hola Drevia, ${mensaje}`)}`;

export type Proyecto = {
  nombre: string;
  descripcion: string;
  dato: string;
  dominio: string;
  /** Enlace al sitio. Mientras sea null no se muestra "Abrir proyecto". */
  enlace: string | null;
  /** Capturas en /public/proyectos. Mientras sean null se ve el espacio vacío. */
  computadora: string | null; // 1600 × 1000 px (16:10)
  celular: string | null; // 720 × 1504 px (9:18.8)
};

/** Copia ligera de una captura. Las copias están en /public/proyectos/chicas: 640 y 960 px (computadora) y 360 px (celular). */
export const chica = (captura: string, ancho: 360 | 640 | 960) =>
  captura.replace("/proyectos/", "/proyectos/chicas/").replace(".webp", `-${ancho}.webp`);

/** El navegador elige el tamaño según la pantalla. */
export const tamanos = (captura: string) =>
  `${chica(captura, 640)} 640w, ${chica(captura, 960)} 960w, ${captura} 1600w`;

// Los datos salen de lo que cada negocio publica en su propio sitio (30 de diciembre de 2026).
// Los primeros 6 aparecen en la página de inicio; todos aparecen en el carrusel y en /proyectos.
export const proyectos: Proyecto[] = [
  {
    nombre: "OLA Inmuebles",
    descripcion: "Portal inmobiliario y CRM para una inmobiliaria en Puebla.",
    dato: "Casas, terrenos, locales y oficinas en venta y renta",
    dominio: "olainmuebles.com",
    enlace: "https://olainmuebles.com/",
    computadora: "/proyectos/ola-computadora.webp",
    celular: "/proyectos/ola-celular.webp",
  },
  {
    nombre: "Graphicolor",
    descripcion: "Tienda en línea de stickers e imprenta en Puebla.",
    dato: "Stickers, DTF, grabado láser y bordados en un solo lugar",
    dominio: "graphicolorestudio.com",
    enlace: "https://graphicolorestudio.com/es",
    computadora: "/proyectos/graphicolor-computadora.webp",
    celular: "/proyectos/graphicolor-celular.webp",
  },
  {
    nombre: "Central Dent",
    descripcion: "Página web de una clínica dental con sucursales en varios estados.",
    dato: "17 sucursales",
    dominio: "centraldentmx.com",
    enlace: "https://centraldentmx.com/",
    computadora: "/proyectos/centraldent-computadora.webp",
    celular: "/proyectos/centraldent-celular.webp",
  },
  {
    nombre: "IN.Stock Depósito Dental",
    descripcion: "Tienda en línea de insumos y equipo para odontólogos.",
    dato: "Más de 9,500 productos",
    dominio: "instockdepositodental.com",
    enlace: "https://www.instockdepositodental.com/",
    computadora: "/proyectos/instock-computadora.webp",
    celular: "/proyectos/instock-celular.webp",
  },
  {
    nombre: "Kraken Fitness",
    descripcion: "Página web de un gimnasio de cross training en Puebla.",
    dato: "Gimnasio oficial de HYROX",
    dominio: "krakenfitnesspuebla.com",
    enlace: "https://krakenfitnesspuebla.com/",
    computadora: "/proyectos/kraken-computadora.webp",
    celular: "/proyectos/kraken-celular.webp",
  },
  {
    nombre: "MusclEvolution",
    descripcion: "Tienda en línea de suplementos deportivos.",
    dato: "Más de 10 mil clientes",
    dominio: "musclevolution.com",
    enlace: "https://musclevolution.com/",
    computadora: "/proyectos/musclevolution-computadora.webp",
    celular: "/proyectos/musclevolution-celular.webp",
  },
  {
    nombre: "Alumax",
    descripcion: "Página web de una vidriería que instala en Edomex y CDMX.",
    dato: "Más de 30 años de experiencia",
    dominio: "alumaxmexico.com",
    enlace: "https://www.alumaxmexico.com/",
    computadora: "/proyectos/alumax-computadora.webp",
    celular: "/proyectos/alumax-celular.webp",
  },
  {
    nombre: "MAAP Grúas",
    descripcion: "Página web de renta de grúas y maniobras industriales en Puebla.",
    dato: "Seis grúas propias, de hasta 70 toneladas",
    dominio: "gruasmaap.vercel.app",
    enlace: "https://gruasmaap.vercel.app/",
    computadora: "/proyectos/gruasmaap-computadora.webp",
    celular: "/proyectos/gruasmaap-celular.webp",
  },
  {
    nombre: "Mente en Crisis",
    descripcion: "Página web de un psicólogo en Playa del Carmen.",
    dato: "Terapia presencial y en línea en todo México",
    dominio: "menteencrisis.vercel.app",
    enlace: "https://menteencrisis.vercel.app/",
    computadora: "/proyectos/menteencrisis-computadora.webp",
    celular: "/proyectos/menteencrisis-celular.webp",
  },
  {
    nombre: "Void Harvest",
    descripcion: "Videojuego de naves con estética neón.",
    dato: "10 oleadas y 3 jefes, sin instalar nada",
    dominio: "void-harvest.vercel.app",
    enlace: "https://void-harvest.vercel.app/",
    computadora: "/proyectos/voidharvest-computadora.webp",
    celular: "/proyectos/voidharvest-celular.webp",
  },
  {
    nombre: "FrankenTillería",
    descripcion: "Videojuego de artillería por turnos para dos jugadores.",
    dato: "Criaturas armadas con piezas de cinco donantes",
    dominio: "videojuegotopicos.vercel.app",
    enlace: "https://videojuegotopicos.vercel.app/",
    computadora: "/proyectos/frakentilleria-computadora.webp",
    celular: "/proyectos/frakentilleria-celular.webp",
  },
  {
    nombre: "Ludimente",
    descripcion: "Sistema de gestión para un consultorio de psicopedagogía infantil.",
    dato: "Pacientes, agenda, pagos y portal para papás",
    dominio: "ludimente.app",
    enlace: null, // Sistema privado: no se enlaza el inicio de sesión.
    computadora: "/proyectos/ludimente-computadora.webp",
    celular: "/proyectos/ludimente-celular.webp",
  },
  {
    nombre: "DidacticosIQ",
    descripcion: "Página web de una distribuidora de material didáctico al mayoreo.",
    dato: "Más de 500 productos",
    dominio: "didacticosiq.com",
    enlace: "https://didacticosiq.com/",
    computadora: "/proyectos/didacticosiq-computadora.webp",
    celular: "/proyectos/didacticosiq-celular.webp",
  },
  {
    nombre: "PLATA925",
    descripcion: "Página web de joyería mexicana de plata para Estados Unidos.",
    dato: "Plata .925 con certificado de Taxco",
    dominio: "compraplata925.com",
    enlace: "https://compraplata925.com/es",
    computadora: "/proyectos/plata925-computadora.webp",
    celular: "/proyectos/plata925-celular.webp",
  },
];

/** "opcion" es la respuesta que se marca en el formulario al elegir "Quiero esto"; "mensaje", lo que se escribe en WhatsApp desde la página del servicio. */
export const servicios = [
  { nombre: "Páginas web", corto: "Páginas web", icono: "web", texto: "Para que te encuentren, te entiendan y te escriban.", opcion: "Página web", mensaje: "quiero cotizar una página web." },
  { nombre: "Tiendas en línea", corto: "Tiendas en línea", icono: "tienda", texto: "Para vender a cualquier hora, aunque el local esté cerrado.", opcion: "Tienda en línea", mensaje: "quiero cotizar una tienda en línea." },
  { nombre: "Chatbots", corto: "Chatbots", icono: "chatbot", texto: "Para contestar al momento las preguntas de siempre.", opcion: "Chatbot", mensaje: "quiero cotizar un chatbot." },
  { nombre: "Sistemas a la medida", corto: "Sistemas", icono: "sistema", texto: "Para dejar el Excel y trabajar como tu negocio funciona.", opcion: "Sistema a la medida", mensaje: "quiero cotizar un sistema a la medida." },
  { nombre: "CRM", corto: "CRM", icono: "crm", texto: "Para saber quién te preguntó y darle seguimiento.", opcion: "CRM", mensaje: "quiero cotizar un CRM." },
  { nombre: "ERP", corto: "ERP", icono: "erp", texto: "Para ver ventas, compras e inventario en un solo lugar.", opcion: "ERP", mensaje: "quiero cotizar un ERP." },
  { nombre: "Aplicaciones móviles", corto: "Apps móviles", icono: "app", texto: "Para que tus clientes tengan tu negocio a la mano en su celular.", opcion: "Aplicación móvil", mensaje: "quiero cotizar una aplicación móvil." },
  { nombre: "Desarrollo de videojuegos", corto: "Videojuegos", icono: "videojuego", texto: "Para convertir tu idea en un juego que se abre en el navegador, sin instalar nada.", opcion: "Videojuego", mensaje: "quiero cotizar un videojuego." },
];

export const proceso = [
  { nombre: "Escuchamos", icono: "escuchamos", texto: "Nos cuentas de tu negocio y qué quieres lograr." },
  { nombre: "Planeamos", icono: "planeamos", texto: "Te decimos qué haremos, cuánto cuesta y en qué orden." },
  { nombre: "Construimos", icono: "construimos", texto: "Diseñamos y programamos mientras revisas avances." },
  { nombre: "Acompañamos", icono: "acompanamos", texto: "Publicamos y seguimos contigo para lo que venga." },
];

export type Resena = {
  /** true muestra la etiqueta "Ejemplo". Ponlo en false solo con una reseña real y con permiso. */
  ejemplo: boolean;
  estrellas: number;
  texto: string;
  nombre: string;
  negocio: string;
  servicio: string;
  foto: string | null;
};

// Reseñas escritas. Mientras no haya ninguna real, solo se muestra el video.
export const resenas: Resena[] = [];

export type ResenaVideo = {
  nombre: string;
  puesto: string;
  negocio: string;
  /** Texto corto de la esquina del reproductor. */
  etiqueta: string;
  /** Palabras exactas del video. */
  frase: string;
  video: string;
  portada: string;
  subtitulos: string;
  duracion: number; // segundos
  /** Frases exactas y el segundo en que las dice. */
  momentos: { segundo: number; hasta: number; texto: string }[];
  /** Nombre del proyecto en la lista de arriba. */
  proyecto: string;
};

export const resenaVideo: ResenaVideo = {
  nombre: "Claudia Hernández",
  puesto: "Head coach",
  negocio: "Kraken Fitness",
  etiqueta: "Kraken",
  frase: "Se enfocan en lo que necesites y es lo que los hace diferentes.",
  video: "/videos/resena-kraken.mp4",
  portada: "/videos/resena-kraken.webp",
  subtitulos: "/videos/resena-kraken.vtt",
  duracion: 69.6,
  momentos: [
    { segundo: 16.4, hasta: 22.2, texto: "Crean una página desde cero" },
    { segundo: 39.7, hasta: 43, texto: "La facilidad con la que entendieron mi mercado" },
    { segundo: 62.9, hasta: 69.7, texto: "El tiempo de entrega fue muy rápido" },
  ],
  proyecto: "Kraken Fitness",
};

/** Preguntas del formulario de contacto. "funciones" cambia según el servicio elegido. */
export const formulario: {
  servicios: string[];
  funciones: Record<string, string[]>;
  situaciones: string[];
  material: string[];
  tiempos: string[];
  inversiones: string[];
} = {
  servicios: ["Página web", "Tienda en línea", "Chatbot", "Sistema a la medida", "CRM", "ERP", "Aplicación móvil", "Videojuego", "Necesito orientación"],
  funciones: {
    "Página web": ["Mostrar servicios", "Catálogo", "Agendar citas", "Contacto por WhatsApp", "Blog", "Varios idiomas"],
    "Tienda en línea": ["Pago con tarjeta", "Envíos", "Control de inventario", "Cupones", "Cuentas de clientes", "Facturación"],
    "Chatbot": ["Responder dudas", "Agendar citas", "Tomar pedidos", "Atender por WhatsApp", "Atender en mi página", "Pasar con una persona"],
    "Sistema a la medida": ["Usuarios y permisos", "Reportes", "Inventario", "Citas o agenda", "Cobros", "Conectar con otro sistema"],
    "CRM": ["Registro de clientes", "Seguimiento de ventas", "Cotizaciones", "Recordatorios", "WhatsApp", "Reportes"],
    "ERP": ["Ventas", "Compras", "Inventario", "Finanzas", "Personal", "Facturación", "Varias sucursales"],
    "Aplicación móvil": ["Android", "iPhone", "Cuentas de usuario", "Pagos", "Notificaciones", "Uso sin internet"],
    "Videojuego": ["Celular", "Computadora", "Navegador", "Varios jugadores", "Educativo", "Promocional"],
  },
  situaciones: ["Empiezo desde cero", "Ya tengo algo y quiero mejorarlo", "Quiero reemplazar lo que uso"],
  material: ["Logo", "Textos", "Fotos", "Dominio", "Lista de productos o servicios"],
  tiempos: ["Lo antes posible", "En 1 mes", "En 2 o 3 meses", "Solo estoy explorando"],
  inversiones: ["Menos de $10,000", "$10,000 a $25,000", "$25,000 a $60,000", "Más de $60,000", "Aún no lo sé"],
};
