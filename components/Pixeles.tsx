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

// La superficie se comporta como agua: cada cubo es un resorte unido a sus vecinos.
const PASO = 1 / 120; // la física avanza siempre igual, sin importar los cuadros por segundo
const UNION = 40; // qué tan rápido pasa la onda de un cubo a otro
const REGRESO = 9; // qué tanto jala cada cubo hacia su lugar
const FRENO = 1.7; // qué tan rápido se apaga

type Cubo = {
  fila: number;
  /** Columna de la imagen. En pantallas anchas la imagen se repite. */
  columna: number;
  x: number;
  y: number;
  /** Las filas más oscuras se funden con el fondo: ahí el movimiento también se apaga. */
  fuerza: number;
  altura: number;
  velocidad: number;
  empuje: number;
  vecinos: Cubo[];
};

const suave = (n: number) => n * n * (3 - 2 * n);
const limitar = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const modulo = (n: number) => ((n % COLUMNAS) + COLUMNAS) % COLUMNAS;

/** Va de 0 a 1 sin saltos: une valores fijos al azar con una curva suave. */
const vaiven = (serie: number, t: number) => {
  const valor = (n: number) => {
    const s = Math.sin(n * 127.1 + serie * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const n = Math.floor(t);
  return valor(n) + (valor(n + 1) - valor(n)) * suave(t - n);
};

/**
 * Da movimiento a los cubos de los bordes sin cambiar la imagen: los recorta y
 * los vuelve a dibujar encima. El mouse o el dedo provoca una onda que viaja de
 * cubo en cubo; de vez en cuando nace una sola.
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
    const fuerza = (f: number) => limitar(((haciaAbajo ? f : FILAS - 1 - f) - 0.5) / 4);

    const imagen = new Image();
    const parches = new Image();
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
    const celular = window.matchMedia("(max-width: 767px)");
    // En celular basta la copia chica: "medida" convierte las coordenadas de la original.
    const archivo = celular.matches ? `${borde}-borde-celular` : `${borde}-borde`;
    let medida = 1;
    let visible = false;
    let vivo = true;
    let cuadro = 0;
    let anterior = 0;
    let t = 0;
    let pendiente = 0; // segundos que la física aún no avanza
    let siguienteOnda = 1;

    let cubos: Cubo[] = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let escala = 1;
    let inicioX = 0;
    const puntero = { x: 0, y: 0, rapidez: 0, cuando: 0 };

    /** Ajusta el lienzo al tamaño de la pantalla y une cada cubo con sus vecinos. */
    const acomodar = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      const ancho = celular.matches ? 1080 : 1440;
      escala = ancho / ANCHO;
      inicioX = celular.matches ? desfaseCelular : (w - ancho) / 2 + desfase;
      while (inicioX > 0) inicioX -= ancho;

      const desde = Math.floor(-inicioX / escala / CUBO) - 1;
      const hasta = Math.ceil((w - inicioX) / escala / CUBO) + 1;
      const mapa = new Map<string, Cubo>();
      for (let f = 0; f < FILAS; f++) {
        for (let c = desde; c <= hasta; c++) {
          if (muro[f]?.[modulo(c)] !== "#" || fuerza(f) === 0) continue;
          mapa.set(`${f},${c}`, {
            fila: f, columna: modulo(c), x: c * CUBO + 29, y: INICIO_Y + f * CUBO + 29,
            fuerza: fuerza(f), altura: 0, velocidad: 0, empuje: 0, vecinos: [],
          });
        }
      }
      for (const [lugar, cubo] of mapa) {
        const [f, c] = lugar.split(",").map(Number);
        cubo.vecinos = [[f + 1, c], [f - 1, c], [f, c + 1], [f, c - 1]].flatMap(([a, b]) => mapa.get(`${a},${b}`) ?? []);
      }
      cubos = [...mapa.values()];
    };

    const empujar = (x: number, y: number, cuanto: number, radio: number) => {
      for (const c of cubos) {
        const lejos = ((c.x - x) ** 2 + (c.y - y) ** 2) / radio ** 2;
        if (lejos < 6) c.velocidad += cuanto * Math.exp(-lejos) * c.fuerza;
      }
    };

    const avanzar = () => {
      for (const c of cubos) {
        let union = 0;
        for (const vecino of c.vecinos) union += vecino.altura - c.altura;
        c.empuje = UNION * union - REGRESO * c.altura - FRENO * c.velocidad;
      }
      for (const c of cubos) {
        c.velocidad += c.empuje * PASO;
        c.altura = limitar(c.altura + c.velocidad * PASO, -1, 1.25);
      }
    };

    /** Dibuja un cubo de la imagen con el centro en (x, y). */
    const dibujar = (c: Cubo, y: number, tamano: number, alto: number) => {
      const lado = 58 * tamano;
      const luz = Math.min(1, alto);
      if (alto > 0) {
        ctx.fillStyle = `rgb(0 8 20 / ${0.5 * luz})`;
        ctx.fillRect(c.x - lado / 2 + 7 * alto, y - lado / 2 + 10 * alto, lado, lado);
      }
      ctx.drawImage(imagen, c.columna * CUBO * medida, (INICIO_Y + c.fila * CUBO) * medida, 58 * medida, 58 * medida, c.x - lado / 2, y - lado / 2, lado, lado);
      if (alto > 0) {
        ctx.fillStyle = `rgb(127 230 246 / ${0.16 * luz})`;
        ctx.fillRect(c.x - lado / 2, y - lado / 2, lado, lado);
      }
    };

    /** Los cubos que ya venían separados del muro flotan en su lugar. */
    const dibujarSueltos = () => {
      for (let base = Math.floor(-inicioX / escala / ANCHO) * ANCHO; base < (w - inicioX) / escala; base += ANCHO) {
        sueltos.forEach(([c, f, x, y, ancho, alto], i) => {
          const dx = (vaiven(i, t * 0.35) - 0.5) * 12;
          const dy = (vaiven(i + 50, t * 0.4) - 0.5) * 28;
          ctx.drawImage(parches, i * PARCHE, 0, PARCHE, PARCHE, base + c * CUBO - 4, INICIO_Y + f * CUBO - 4, PARCHE, PARCHE);
          ctx.drawImage(imagen, x * medida, y * medida, ancho * medida, alto * medida, base + x + dx, y + dy, ancho, alto);
        });
      }
    };

    const dibujarAgua = () => {
      const levantados: Cubo[] = [];
      for (const c of cubos) {
        if (c.altura > 0.015) levantados.push(c);
        else if (c.altura < -0.02) {
          ctx.fillStyle = `rgb(0 14 32 / ${c.fuerza})`;
          ctx.fillRect(c.x - 29, c.y - 29, 58, 58);
          dibujar(c, c.y - 4 * c.altura, 1 + 0.16 * c.altura, 0);
        }
      }
      levantados.sort((a, b) => a.altura - b.altura);
      for (const c of levantados) dibujar(c, c.y - 9 * c.altura, 1 + 0.2 * c.altura, c.altura);
    };

    const pintar = (ahora: number) => {
      cuadro = requestAnimationFrame(pintar);
      const dt = Math.min((ahora - anterior) / 1000, 0.06);
      anterior = ahora;
      t += dt;
      pendiente += dt;
      if (canvas.clientWidth !== w || canvas.clientHeight !== h) acomodar();

      if (ahora - puntero.cuando < 90) empujar(puntero.x, puntero.y, puntero.rapidez * 95 * dt, 105);
      if (t > siguienteOnda && cubos.length) {
        siguienteOnda = t + 2.4 + Math.random() * 1.8;
        const c = cubos[Math.floor(Math.random() * cubos.length)];
        empujar(c.x, c.y, 8, 120);
      }
      while (pendiente >= PASO) { pendiente -= PASO; avanzar(); }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr * escala, 0, 0, dpr * escala, inicioX * dpr, (h - ALTO * escala) * dpr);
      dibujarSueltos();
      dibujarAgua();
    };

    /** Lugar del puntero en coordenadas de la imagen, o null si está fuera de los cubos. */
    const ubicar = (e: PointerEvent) => {
      const caja = canvas.getBoundingClientRect();
      const x = e.clientX - caja.left;
      const y = e.clientY - caja.top;
      if (x < 0 || y < 0 || x > caja.width || y > caja.height) return null;
      return { x: (x - inicioX) / escala, y: (y - (h - ALTO * escala)) / escala };
    };
    // Se escucha en la ventana porque el carrusel y los textos quedan encima de los cubos.
    const alMover = (e: PointerEvent) => {
      if (!visible || e.pointerType !== "mouse") return;
      const lugar = ubicar(e);
      if (!lugar) { puntero.cuando = 0; return; }
      const ahora = performance.now();
      const pausa = ahora - puntero.cuando;
      const recorrido = Math.hypot(lugar.x - puntero.x, lugar.y - puntero.y);
      puntero.rapidez = pausa < 200 ? limitar(recorrido / (Math.max(8, pausa) / 1000) / 900) : 0;
      Object.assign(puntero, lugar, { cuando: ahora });
    };
    const alTocar = (e: PointerEvent) => {
      const lugar = visible && !quieto.matches ? ubicar(e) : null;
      if (lugar) empujar(lugar.x, lugar.y, 13, 110);
    };

    const revisar = () => {
      cancelAnimationFrame(cuadro);
      if (!vivo) return;
      if (quieto.matches) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      } else if (visible) {
        anterior = performance.now();
        cuadro = requestAnimationFrame(pintar);
      }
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
    window.addEventListener("pointermove", alMover, { passive: true });
    window.addEventListener("pointerdown", alTocar, { passive: true });

    return () => {
      vivo = false;
      window.removeEventListener("load", empezar);
      window.removeEventListener("pointermove", alMover);
      window.removeEventListener("pointerdown", alTocar);
      cancelAnimationFrame(cuadro);
      observador.disconnect();
      quieto.removeEventListener("change", revisar);
    };
  }, [borde, desfase, desfaseCelular]);

  return <canvas ref={lienzo} className="pixeles" aria-hidden="true" />;
}
