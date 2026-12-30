// Todo el contenido editable de la página vive aquí.
// Lo que está entre [corchetes] falta por llenar: no lo inventes.

export const contacto = {
  telefono: "222 549 7631",
  whatsapp: "522225497631",
  correo: "dreviasolutions@gmail.com",
  instagram: "https://www.instagram.com/dreviasolutions/",
  facebook: "https://www.facebook.com/profile.php?id=61586295823455",
};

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

const pendiente = (n: number): Proyecto => ({
  nombre: `[Proyecto ${n}]`,
  descripcion: "[Qué es y para quién, en una frase]",
  dato: "[Dato real]",
  dominio: "[dominio.com]",
  enlace: null,
  computadora: null,
  celular: null,
});

export const proyectos: Proyecto[] = [1, 2, 3, 4, 5, 6].map(pendiente);

export const servicios = [
  { nombre: "Páginas web", corto: "Páginas web", icono: "web", texto: "Para que te encuentren, te entiendan y te escriban.", mensaje: "quiero cotizar una página web." },
  { nombre: "Tiendas en línea", corto: "Tiendas en línea", icono: "tienda", texto: "Para vender a cualquier hora, aunque el local esté cerrado.", mensaje: "quiero cotizar una tienda en línea." },
  { nombre: "Chatbots", corto: "Chatbots", icono: "chatbot", texto: "Para contestar al momento las preguntas de siempre.", mensaje: "quiero cotizar un chatbot." },
  { nombre: "Sistemas a la medida", corto: "Sistemas", icono: "sistema", texto: "Para dejar el Excel y trabajar como tu negocio funciona.", mensaje: "quiero cotizar un sistema a la medida." },
  { nombre: "CRM", corto: "CRM", icono: "crm", texto: "Para saber quién te preguntó y darle seguimiento.", mensaje: "quiero cotizar un CRM." },
  { nombre: "ERP", corto: "ERP", icono: "erp", texto: "Para ver ventas, compras e inventario en un solo lugar.", mensaje: "quiero cotizar un ERP." },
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

export const resenas: Resena[] = [
  { ejemplo: true, estrellas: 5, texto: "[Qué problema tenía antes y qué cambió con su página nueva. Dos o tres renglones, con las palabras de tu cliente.]", nombre: "[Nombre del cliente]", negocio: "[Negocio]", servicio: "Página web", foto: null },
  { ejemplo: true, estrellas: 5, texto: "[Cómo fue trabajar con ustedes: si contestaron rápido, si cumplieron la fecha y si le explicaron todo claro.]", nombre: "[Nombre del cliente]", negocio: "[Negocio]", servicio: "Tienda en línea", foto: null },
  { ejemplo: true, estrellas: 5, texto: "[Un resultado que se pueda contar: más mensajes, más citas o menos horas capturando datos a mano.]", nombre: "[Nombre del cliente]", negocio: "[Negocio]", servicio: "Sistema a la medida", foto: null },
];

export const opcionesFormulario = ["Página web", "Tienda en línea", "Chatbot", "Sistema a la medida", "CRM", "ERP"];
