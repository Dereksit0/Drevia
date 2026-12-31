// Textos de las páginas /servicios/... Los nombres e íconos vienen de lib/datos.ts.
export type PaginaServicio = {
  direccion: string;
  /** Campo "icono" del servicio en lib/datos.ts. */
  icono: string;
  titulo: string;
  bajada: string;
  /** Lo que se lee en Google debajo del título. */
  descripcion: string;
  conviene: string[];
  explicacion: string;
  /** Nombres exactos de proyectos en lib/datos.ts. */
  proyectos: string[];
};

export const paginasServicio: PaginaServicio[] = [
  {
    direccion: "paginas-web",
    icono: "web",
    titulo: "Páginas web en Puebla",
    bajada: "Diseñamos y programamos la página de tu negocio para que te encuentren, te entiendan y te escriban.",
    descripcion: "Diseño y desarrollo de páginas web en Puebla. Tu negocio claro, en computadora y celular, con contacto por WhatsApp. Cuéntanos qué necesitas.",
    conviene: [
      "Te buscan en internet y no encuentran información clara de tu negocio.",
      "Contestas todo el día las mismas preguntas sobre servicios, horarios o ubicación.",
      "Ya tienes una página, pero se ve mal en el celular o nadie te escribe desde ella.",
    ],
    explicacion: "Primero ordenamos lo que tu cliente necesita saber antes de escribirte. Después diseñamos la página para computadora y celular, la programamos y la publicamos.",
    proyectos: ["Central Dent", "Kraken Fitness", "MAAP Grúas", "Alumax"],
  },
  {
    direccion: "tiendas-en-linea",
    icono: "tienda",
    titulo: "Tiendas en línea en Puebla",
    bajada: "Creamos tu tienda para vender a cualquier hora, aunque el local esté cerrado.",
    descripcion: "Desarrollo de tiendas en línea en Puebla: catálogo, pagos, envíos e inventario según lo que vendes. Mira tiendas que ya están en uso y cotiza la tuya.",
    conviene: [
      "Vendes por mensajes y se te va el día pasando precios, fotos y existencias.",
      "Tienes muchos productos y tus clientes no pueden verlos todos.",
      "Quieres recibir pedidos sin depender del horario del local.",
    ],
    explicacion: "Partimos de tus productos y de cómo los entregas hoy. Con eso definimos el catálogo, la forma de pago y los envíos, y construimos una tienda que tu cliente pueda usar desde el celular.",
    proyectos: ["Graphicolor", "IN.Stock Depósito Dental", "MusclEvolution"],
  },
  {
    direccion: "chatbots",
    icono: "chatbot",
    titulo: "Chatbots para negocios en Puebla",
    bajada: "Programamos un chatbot que contesta al momento las preguntas de siempre.",
    descripcion: "Chatbots para negocios en Puebla: responden dudas, agendan citas, toman pedidos y pasan la conversación a una persona cuando hace falta.",
    conviene: [
      "Recibes las mismas preguntas una y otra vez.",
      "Te escriben fuera de tu horario y nadie contesta.",
      "Tu equipo dedica más tiempo a responder mensajes que a atender.",
    ],
    explicacion: "Reunimos las preguntas que de verdad te hacen y las respuestas que tú darías. Definimos qué resuelve el chatbot y en qué momento debe pasar la conversación con una persona.",
    proyectos: [],
  },
  {
    direccion: "sistemas-a-la-medida",
    icono: "sistema",
    titulo: "Sistemas a la medida en Puebla",
    bajada: "Desarrollamos el sistema que tu negocio necesita para dejar el Excel y trabajar como tú trabajas.",
    descripcion: "Desarrollo de sistemas a la medida en Puebla: usuarios, reportes, inventario, agenda y cobros en un programa hecho para tu forma de trabajar.",
    conviene: [
      "Llevas la operación en varios archivos de Excel que no siempre coinciden.",
      "Los programas que probaste te obligan a cambiar tu forma de trabajar.",
      "Necesitas que cada persona vea y haga solo lo que le toca.",
    ],
    explicacion: "Revisamos contigo cómo se hace el trabajo hoy, paso por paso. A partir de ahí definimos qué debe hacer el sistema, en qué orden conviene construirlo y quién usará cada parte.",
    proyectos: ["OLA Inmuebles", "Ludimente"],
  },
  {
    direccion: "crm",
    icono: "crm",
    titulo: "CRM para negocios en Puebla",
    bajada: "Creamos un CRM para saber quién te preguntó, en qué quedaron y a quién toca darle seguimiento.",
    descripcion: "Desarrollo de CRM en Puebla: registro de clientes, seguimiento de ventas, cotizaciones y recordatorios en un solo lugar. Cuéntanos cómo vendes.",
    conviene: [
      "Tus clientes están repartidos entre chats, libretas y hojas de cálculo.",
      "Mandas cotizaciones y después se te olvida preguntar qué pasó.",
      "Varias personas venden y no sabes qué lleva cada una.",
    ],
    explicacion: "Ordenamos los pasos por los que pasa un cliente, desde que pregunta hasta que compra. El CRM guarda cada contacto y muestra qué sigue con cada uno.",
    proyectos: ["OLA Inmuebles"],
  },
  {
    direccion: "erp",
    icono: "erp",
    titulo: "ERP para empresas en Puebla",
    bajada: "Desarrollamos un ERP para ver ventas, compras e inventario en un solo lugar.",
    descripcion: "Desarrollo de ERP en Puebla: ventas, compras, inventario, finanzas y sucursales conectados en un solo sistema. Cuéntanos cómo opera tu empresa.",
    conviene: [
      "Ventas, compras y almacén manejan números distintos.",
      "Para saber cómo va el negocio tienes que pedir un reporte a cada área.",
      "Tienes más de una sucursal y quieres verlas juntas.",
    ],
    explicacion: "No hace falta empezar por todo. Vemos qué área te urge más, construimos esa parte y después conectamos las demás para que todos trabajen con la misma información.",
    proyectos: [],
  },
  {
    direccion: "aplicaciones-moviles",
    icono: "app",
    titulo: "Aplicaciones móviles en Puebla",
    bajada: "Diseñamos y programamos la aplicación para que tus clientes tengan tu negocio a la mano en su celular.",
    descripcion: "Desarrollo de aplicaciones móviles en Puebla para Android y iPhone: cuentas de usuario, pagos, notificaciones y más. Cuéntanos tu idea.",
    conviene: [
      "Tus clientes te compran o te consultan seguido.",
      "Necesitas avisarles algo directo en su celular.",
      "Tu equipo trabaja fuera de la oficina y necesita consultar o registrar datos.",
    ],
    explicacion: "Antes de programar revisamos si de verdad necesitas una aplicación o si una página web resuelve lo mismo. Si la aplicación es el camino, definimos sus funciones y para qué celulares será.",
    proyectos: [],
  },
  {
    direccion: "desarrollo-de-videojuegos",
    icono: "videojuego",
    titulo: "Desarrollo de videojuegos en Puebla",
    bajada: "Convertimos tu idea en un juego que se abre en el navegador, sin instalar nada.",
    descripcion: "Desarrollo de videojuegos en Puebla: juegos educativos, promocionales o para varios jugadores. Juega los que ya hicimos y cuéntanos tu idea.",
    conviene: [
      "Quieres promocionar tu marca con algo que la gente pueda jugar.",
      "Buscas enseñar un tema de forma más entretenida.",
      "Tienes la idea de un juego y necesitas quién lo diseñe y lo programe.",
    ],
    explicacion: "Empezamos por lo más importante: qué hace el jugador y por qué querría seguir jugando. Después definimos el estilo, los niveles y dónde se va a jugar.",
    proyectos: ["Void Harvest", "FrankenTillería"],
  },
];

export const rutaServicio = (icono: string) =>
  `/servicios/${paginasServicio.find((p) => p.icono === icono)?.direccion ?? ""}`;
