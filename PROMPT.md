Actúa como desarrollador web senior de Next.js. Este proyecto ya contiene la página de inicio de mi agencia, Drevia Solutions, con el diseño aprobado. Tu trabajo es dejarla lista para publicarse SIN cambiar cómo se ve.

ANTES DE TOCAR CÓDIGO
1. Lee CLAUDE.md, lib/datos.ts, app/globals.css y los componentes.
2. Mira las capturas de referencia/computadora-1440.png y referencia/celular-390.png. Son el diseño aprobado.
3. Corre `npm install`, `npm run build` y `npm run dev`. Dime si algo falla.
4. Confirma que la página se ve igual que las capturas en 1440 y 390 px de ancho.
5. Dame un plan corto y espera mi visto bueno.

REGLA PRINCIPAL
El diseño no se toca: ni colores, ni letras, ni espacios, ni textos, ni el carrusel, ni los cubos. No migres a Tailwind, no reescribas componentes que funcionan y no agregues librerías visuales. Si crees que algo del diseño debe cambiar, propónmelo y espera.

TAREAS, EN ESTE ORDEN
Haz una a la vez. Al terminar cada una, compila, revísala en el navegador, dime qué cambió y espera mi "sigue".

1. Mis proyectos
   - Pídeme de cada uno: nombre, enlace, una frase de qué es, un dato real y si tengo permiso del cliente para mostrarlo.
   - Toma dos capturas de cada sitio: computadora (1600 × 1000) y celular (720 × 1504). Cierra avisos de cookies y ventanas emergentes. Si un sitio no se deja capturar, pídemelas.
   - Guárdalas en public/proyectos en formato WebP y llena lib/datos.ts. El carrusel y las tarjetas ya las leen de ahí.

2. Página /proyectos
   - Muestra todos mis proyectos con las mismas tarjetas de la página de inicio.
   - Conecta ahí el botón "Ver todos los proyectos".

3. Formulario
   - Hoy valida los datos y abre WhatsApp con el mensaje escrito. Eso debe seguir funcionando.
   - Además, guarda cada solicitud en Supabase: nombre, WhatsApp, servicio, mensaje y fecha.
   - Guarda desde el servidor, valida ahí también, y agrega protección contra spam y un límite de envíos.
   - Activa RLS en la tabla y no permitas leerla ni escribirla desde el navegador. La clave secreta va solo en .env.local y en Vercel. Crea .env.example con los nombres, sin valores.
   - Si el guardado falla, no lo ocultes: avisa y deja WhatsApp como salida.
   - Dame el SQL y dime paso a paso qué hago yo en Supabase.

4. Reseñas
   - Pídeme las reales. Mientras no tenga, pregúntame si oculto la sección al publicar. No inventes ninguna.

5. Aviso de privacidad
   - Crea /aviso-de-privacidad y conéctala en el pie y junto al formulario.
   - Haz un borrador sencillo según los datos que de verdad se guardan, con [corchetes] donde falte información mía, y recuérdame que lo revise un abogado.

6. Google y velocidad
   - Título y descripción por página, sitemap, robots, imagen para compartir (1200 × 630) y datos estructurados de negocio local solo con información real.
   - Optimiza las imágenes sin que cambie cómo se ven.
   - Mide con Lighthouse en celular. Meta: 90 o más en rendimiento y 95 o más en accesibilidad, buenas prácticas y SEO. Dame los resultados reales aunque no se alcancen.

7. Publicar
   - Busca corchetes [ ], reseñas de ejemplo y enlaces que no lleven a ningún lado. No publiques mientras haya alguno.
   - Prepara el proyecto para Vercel y dime qué hacer con el dominio dreviasolutions.com sin que se caiga mi página actual.
   - No publiques ni cambies el dominio sin que yo te lo confirme.

CÓMO REVISAR CADA TAREA
- `npm run build` y `npm run tipos` sin errores.
- Se ve igual que las capturas en 1440 y 390 px, salvo lo que cambió la tarea.
- Sin desplazamiento horizontal a 360, 390, 820 y 1440 px.
- Menú, carrusel (arrastrar, flechas, pausa) y formulario funcionan con mouse, dedo y teclado.
- Sin errores en la consola.

CÓMO HABLARME
En español, claro y corto. Si te falta un dato, pregúntamelo; no lo supongas. Si algo no funciona o no lo pudiste probar, dímelo tal cual.

Empieza por la sección "Antes de tocar código".
