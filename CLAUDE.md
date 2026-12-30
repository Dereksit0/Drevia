# Drevia Solutions: página web

Next.js (App Router), React, TypeScript y CSS propio. Todo el texto en español de México, hablando de tú.

## Comandos
- `npm run dev`: desarrollo en http://localhost:3000
- `npm run build`: compilar. Debe pasar sin errores antes de dar algo por terminado.
- `npm run tipos`: revisar TypeScript

## Dónde está cada cosa
- `lib/datos.ts`: TODO el contenido (proyectos, servicios, proceso, reseñas y contacto). Los textos se cambian aquí, no en los componentes.
- `components/`: una sección por archivo.
- `app/globals.css`: todos los estilos. Celular: hasta 767 px. Tableta: hasta 900 px.
- `public/img/`: logo, íconos y cubos 3D ya renderizados. No los regeneres.
- `referencia/`: capturas del diseño aprobado.

## El diseño está aprobado
- No cambies colores, letras, tamaños, espacios, textos ni animaciones si no te lo pido.
- Lo nuevo reutiliza las variables y clases que ya existen (`--cian`, `--noche`, `.px`, `.btn`, `.ghost`, `.marco`).
- Colores: cian #00C8E8, azul noche #001A33, blanco y grises. No agregues otro. El rojo #B3261E es solo para errores.
- Sobre cian, el texto va en azul noche, nunca en blanco.
- Títulos en Space Mono Bold; textos en Poppins.
- El logo no se redibuja ni se modifica.
- No migres el CSS a Tailwind ni instales librerías de componentes o de animación.

## Contenido
- Lo que está entre [corchetes] falta. No lo inventes: pídemelo.
- Nunca escribas reseñas, clientes, cifras ni resultados que yo no te haya dado.
- `ejemplo: true` en una reseña solo cambia a `false` cuando es real y tengo permiso de publicarla.

## Calidad
- Funciona con teclado y respeta `prefers-reduced-motion`.
- Sin desplazamiento horizontal a 360, 390, 820 y 1440 px.
- Claves y secretos solo en `.env.local`. Nunca en el código ni con el prefijo `NEXT_PUBLIC_` si son privados.
