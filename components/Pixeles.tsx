"use client";

import { useEffect, useRef } from "react";
import { bordes } from "@/lib/pixeles";

const ANCHO = 2880; // px de la imagen original
const ALTO = 960;
const CUBO = 60;
const INICIO_Y = 30; // la primera fila empieza 30 px abajo
const COLUMNAS = 48;
const FILAS = 15;
const PARCHE = 68;
const VUELTA = Math.PI * 2;

type Cambio = { fila: number; columna: number; inicio: number };
type Suelto = { fila: number; columna: number; inicio: number; largo: number; deriva: number };

const suave = (n: number) => n * n * (3 - 2 * n);
const limitar = (n: number) => Math.min(1, Math.max(0, n));
const azar = (n: number) => Math.floor(Math.random() * n);

/**
 * Da movimiento a los cubos de los bordes sin cambiar la imagen: los recorta y
 * los vuelve a dibujar encima. Tres movimientos: una ola que los levanta, vecinos
 * que cambian de lugar y cubos que se desprenden de la orilla.
 * La imagen fija sigue debajo; es lo que se ve sin JavaScript o con movimiento reducido.
 */
export function Pixeles({ borde, desfase, desfaseCelular }: {
  borde: keyof typeof bordes;
  /** Lugar de la imagen respecto al centro (computadora) y a la izquierda (celular), igual que en el CSS. */
  desfase: number;
  desfaseCelular: number;
}) {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = lienzo.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const { muro, sueltos } = bordes[borde];
    const haciaAbajo = borde === "hero";
    const fuera = haciaAbajo ? 1 : -1;
    // Bajo el carrusel el movimiento es más calmado, para no quitarle atención a los proyectos.
    const ritmo = haciaAbajo
      ? { velocidad: 0.55, realce: 0.4, brillo: 0.05, cambios: 3, cadaCambio: 0.5, caidas: 4, cadaCaida: 0.9 }
      : { velocidad: 1, realce: 1, brillo: 0.2, cambios: 12, cadaCambio: 0.09, caidas: 14, cadaCaida: 0.28 };
    const esMuro = (f: number, c: number) => muro[f]?.[(c + COLUMNAS) % COLUMNAS] === "#";
    // Las filas más oscuras se funden con el fondo: ahí el movimiento también se apaga.
    const fuerza = (f: number) => limitar(((haciaAbajo ? f : FILAS - 1 - f) - 0.5) / 4);

    const cubos: [number, number][] = [];
    const orilla: [number, number][] = [];
    for (let f = 0; f < FILAS; f++) {
      for (let c = 0; c < COLUMNAS; c++) {
        if (!esMuro(f, c) || fuerza(f) === 0) continue;
        cubos.push([f, c]);
        if (!esMuro(f + fuera, c)) orilla.push([f, c]);
      }
    }

    const imagen = new Image();
    const parches = new Image();

    // Qué cubo de la imagen ocupa cada lugar. Cambia cuando dos vecinos se mueven.
    const lugar = muro.map(() => Array.from({ length: COLUMNAS }, (_, c) => c));
    let cambios: Cambio[] = [];
    let caidas: Suelto[] = [];
    let siguienteCambio = 0;
    let siguienteCaida = 0;
    const ocupado = (f: number, c: number) =>
      cambios.some((m) => m.fila === f && (m.columna === c || m.columna + 1 === c));

    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
    const celular = window.matchMedia("(max-width: 767px)");
    // En celular basta la copia chica: "medida" convierte las coordenadas de la original.
    const archivo = celular.matches ? `${borde}-borde-celular` : `${borde}-borde`;
    let medida = 1;
    let visible = false;
    let cuadro = 0;
    let anterior = 0;
    let t = 0;
    let vivo = true;

    /** Dibuja un cubo de la imagen con el centro en (x, y). */
    const cubo = (f: number, c: number, x: number, y: number, escala = 1, alto = 0) => {
      const lado = 58 * escala;
      if (alto > 0) {
        ctx.fillStyle = `rgb(0 8 20 / ${0.5 * alto})`;
        ctx.fillRect(x - lado / 2 + 7 * alto, y - lado / 2 + 10 * alto, lado, lado);
      }
      ctx.drawImage(imagen, c * CUBO * medida, (INICIO_Y + f * CUBO) * medida, 58 * medida, 58 * medida, x - lado / 2, y - lado / 2, lado, lado);
      if (alto > 0) {
        ctx.fillStyle = `rgb(127 230 246 / ${ritmo.brillo * alto})`;
        ctx.fillRect(x - lado / 2, y - lado / 2, lado, lado);
      }
    };

    const centro = (f: number, c: number): [number, number] => [c * CUBO + 29, INICIO_Y + f * CUBO + 29];

    const ola = (f: number, c: number) => {
      const x = (c / COLUMNAS) * VUELTA; // vueltas enteras: la imagen se repite sin corte
      const n = Math.sin(3 * x + f * 0.55 - t * 1.1) * Math.sin(2 * x - f * 0.4 + t * 0.7);
      return suave(limitar((n - 0.35) / 0.6)) * fuerza(f) * ritmo.realce;
    };

    const avanzar = () => {
      if (t > siguienteCambio && cambios.length < ritmo.cambios) {
        siguienteCambio = t + ritmo.cadaCambio;
        const [f, c] = cubos[azar(cubos.length)];
        if (c + 1 < COLUMNAS && esMuro(f, c + 1) && !ocupado(f, c) && !ocupado(f, c + 1)) {
          cambios.push({ fila: f, columna: c, inicio: t });
        }
      }
      if (t > siguienteCaida && caidas.length < ritmo.caidas) {
        siguienteCaida = t + ritmo.cadaCaida;
        const [f, c] = orilla[azar(orilla.length)];
        caidas.push({ fila: f, columna: c, inicio: t, largo: 130 + Math.random() * 170, deriva: (Math.random() - 0.5) * 50 });
      }
      cambios = cambios.filter((m) => {
        if (t - m.inicio < 0.8) return true;
        const fila = lugar[m.fila];
        [fila[m.columna], fila[m.columna + 1]] = [fila[m.columna + 1], fila[m.columna]];
        return false;
      });
      caidas = caidas.filter((s) => t - s.inicio < 3.4);
    };

    const pintarImagen = () => {
      sueltos.forEach(([c, f, x, y, w, h], i) => {
        const fase = t * 1.1 + i * 1.9;
        ctx.drawImage(parches, i * PARCHE, 0, PARCHE, PARCHE, c * CUBO - 4, INICIO_Y + f * CUBO - 4, PARCHE, PARCHE);
        ctx.drawImage(imagen, x * medida, y * medida, w * medida, h * medida, x + Math.sin(fase * 0.7) * 5, y + Math.sin(fase) * 13, w, h);
      });

      const levantados: [number, number, number][] = [];
      for (const [f, c] of cubos) {
        if (ocupado(f, c)) continue;
        const alto = ola(f, c);
        if (alto > 0.02) levantados.push([f, c, alto]);
        else if (lugar[f][c] !== c) cubo(f, lugar[f][c], ...centro(f, c));
      }

      for (const { fila, columna, inicio } of cambios) {
        const p = suave(limitar((t - inicio) / 0.8));
        const alto = Math.sin(p * Math.PI) * fuerza(fila) * ritmo.realce;
        const [x, y] = centro(fila, columna);
        ctx.fillStyle = `rgb(0 14 32 / ${fuerza(fila)})`;
        ctx.fillRect(x - 29, y - 29, CUBO + 58, 58);
        cubo(fila, lugar[fila][columna + 1], x + CUBO * (1 - p), y, 1 - 0.14 * alto);
        cubo(fila, lugar[fila][columna], x + CUBO * p, y, 1 + 0.16 * alto, alto);
      }

      levantados.sort((a, b) => a[2] - b[2]);
      for (const [f, c, alto] of levantados) {
        const [x, y] = centro(f, c);
        cubo(f, lugar[f][c], x, y - 7 * alto, 1 + 0.2 * alto, alto);
      }

      for (const s of caidas) {
        const p = (t - s.inicio) / 3.4;
        const [x, y] = centro(s.fila, s.columna);
        ctx.globalAlpha = limitar(p * 8) * limitar((1 - p) * 3);
        cubo(s.fila, lugar[s.fila][s.columna], x + s.deriva * p, y + fuera * s.largo * p * (0.5 + 0.5 * p), 0.95 - 0.5 * p);
        ctx.globalAlpha = 1;
      }
    };

    const pintar = (ahora: number) => {
      cuadro = requestAnimationFrame(pintar);
      const paso = ahora - anterior;
      if (paso < 30) return; // unos 30 cuadros por segundo bastan
      anterior = ahora;
      t += (Math.min(paso, 100) / 1000) * ritmo.velocidad;
      avanzar();

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ancho = celular.matches ? 1080 : 1440;
      const escala = ancho / ANCHO;
      let x = celular.matches ? desfaseCelular : (w - ancho) / 2 + desfase;
      while (x > 0) x -= ancho;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (; x < w; x += ancho) {
        ctx.setTransform(dpr * escala, 0, 0, dpr * escala, x * dpr, (h - ALTO * escala) * dpr);
        pintarImagen();
      }
    };

    const revisar = () => {
      cancelAnimationFrame(cuadro);
      if (!vivo) return;
      if (quieto.matches) ctx.clearRect(0, 0, canvas.width, canvas.height);
      else if (visible) cuadro = requestAnimationFrame(pintar);
    };

    // Solo trabaja mientras se ve en pantalla.
    const observador = new IntersectionObserver(([e]) => { visible = e.isIntersecting; revisar(); });
    // La animación espera a que la página termine de cargar.
    const empezar = () => {
      imagen.src = `/img/cubos-${archivo}.webp`;
      parches.src = `/img/pixeles-${borde}.webp`;
      Promise.all([imagen.decode(), parches.decode()]).then(() => {
        medida = imagen.naturalWidth / ANCHO;
        if (vivo) observador.observe(canvas);
      }).catch(() => {});
    };
    if (document.readyState === "complete") empezar();
    else window.addEventListener("load", empezar, { once: true });
    quieto.addEventListener("change", revisar);

    return () => {
      vivo = false;
      window.removeEventListener("load", empezar);
      cancelAnimationFrame(cuadro);
      observador.disconnect();
      quieto.removeEventListener("change", revisar);
    };
  }, [borde, desfase, desfaseCelular]);

  return <canvas ref={lienzo} className="pixeles" aria-hidden="true" />;
}
