"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { IconoPixel } from "./Iconos";
import { proyectos, tamanos } from "@/lib/datos";

const RADIO = 3.8; // radio de la curva, en anchos de ventana
const VELOCIDAD = 0.075; // ventanas por segundo
const GRADOS = 180 / Math.PI;
// Enfoque al pasar el mouse: crece un poco, gira hacia el frente y oscurece a los demás.
const CRECER = 0.06;
const ENDEREZAR = 0.6;
const VELO = 0.55;
const ESPERA = 90; // ms sobre la ventana antes de enfocarla, para que no parpadee al cruzar

const CERCA = 2; // ventanas a cada lado del centro que cargan su captura de inmediato

/**
 * Ventanas de navegador sobre una curva. Avanza solo y en ciclo sin duplicar
 * elementos: cada ventana calcula su lugar y da la vuelta fuera de la pantalla.
 */
export function Carrusel() {
  const pista = useRef<HTMLDivElement>(null);
  const mover = useRef<(pasos: number) => void>(() => {});
  const [todas, setTodas] = useState(false);
  const n = proyectos.length;

  // Las capturas que no se ven al entrar esperan a que termine de cargar la página.
  useEffect(() => {
    const cargar = () => setTodas(true);
    if (document.readyState === "complete") return cargar();
    window.addEventListener("load", cargar, { once: true });
    return () => window.removeEventListener("load", cargar);
  }, []);

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    const ventanas = [...el.querySelectorAll<HTMLElement>("[data-ventana]")];
    if (!n) return;

    const menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");
    // En computadora dos ventanas flanquean el centro; en celular va una centrada.
    const inicio = window.matchMedia("(max-width: 767px)").matches ? 0 : 0.5;
    let actual = inicio;
    let meta = inicio;
    let antes = 0;
    let encima = false;
    let conTeclado = false;
    let recorrido = 0; // px arrastrados: si se movió, no es un clic
    let arrastre: { x: number; meta: number } | null = null;
    let cuadro = 0;
    let candidata = -1; // ventana bajo el mouse
    let desde = 0;
    const focos = ventanas.map(() => 0); // 0 = normal, 1 = enfocada
    let velo = 0;

    mover.current = (pasos) => {
      meta = Math.round(meta - inicio + pasos) + inicio;
    };

    const pintar = (t: number) => {
      cuadro = requestAnimationFrame(pintar);
      const dt = Math.min(0.05, (t - antes) / 1000 || 0);
      antes = t;
      const ancho = ventanas[0].offsetWidth;
      if (!ancho) return;
      const paso = ancho + (ancho < 340 ? 12 : 20);
      const radio = ancho * RADIO;
      if (!menosMovimiento.matches && !encima && !conTeclado && !arrastre) meta -= dt * VELOCIDAD;
      actual = menosMovimiento.matches ? meta : actual + (meta - actual) * (1 - Math.exp(-dt * (arrastre ? 18 : 5)));
      const enfocada = !arrastre && candidata >= 0 && t - desde > ESPERA ? candidata : -1;
      const suavizar = menosMovimiento.matches ? 1 : 1 - Math.exp(-dt * 11);
      velo += ((enfocada >= 0 ? VELO : 0) - velo) * suavizar;
      ventanas.forEach((ventana, i) => {
        focos[i] += ((i === enfocada ? 1 : 0) - focos[i]) * suavizar;
        const foco = focos[i];
        const tamano = menosMovimiento.matches ? 1 : 1 + CRECER * foco;
        const giro = menosMovimiento.matches ? 1 : 1 - ENDEREZAR * foco;
        const lugar = ((((i + actual + n / 2) % n) + n) % n) - n / 2;
        const angulo = (lugar * paso) / radio;
        ventana.style.transform = `translate3d(${(radio * Math.sin(angulo)).toFixed(2)}px, 0, ${(-radio * (1 - Math.cos(angulo))).toFixed(2)}px) rotateY(${(angulo * GRADOS * giro).toFixed(3)}deg) scale(${tamano.toFixed(4)})`;
        // Más allá de un radián ya no se ven en ninguna pantalla: tampoco deben recibir el foco.
        ventana.style.visibility = Math.abs(angulo) > 1 ? "hidden" : "";
        ventana.style.zIndex = i === enfocada ? "2" : foco > 0.05 ? "1" : "";
        ventana.style.setProperty("--velo", (velo * (1 - foco)).toFixed(3));
      });
    };

    const control = new AbortController();
    const { signal } = control;
    el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") encima = true; }, { signal });
    el.addEventListener("pointerleave", () => { encima = false; candidata = -1; }, { signal });
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const ventana = (e.target as Element).closest<HTMLElement>("[data-ventana]");
      const nueva = ventana ? ventanas.indexOf(ventana) : -1;
      if (nueva !== candidata) { candidata = nueva; desde = performance.now(); }
    }, { signal });
    el.addEventListener("pointerdown", (e) => { recorrido = 0; arrastre = { x: e.clientX, meta }; el.style.cursor = "grabbing"; }, { signal });
    window.addEventListener("pointermove", (e) => {
      if (!arrastre) return;
      recorrido = Math.max(recorrido, Math.abs(e.clientX - arrastre.x));
      meta = arrastre.meta + ((e.clientX - arrastre.x) / ventanas[0].offsetWidth) * 1.1;
    }, { signal });
    const soltar = () => { arrastre = null; el.style.cursor = ""; };
    window.addEventListener("pointerup", soltar, { signal });
    window.addEventListener("pointercancel", soltar, { signal });
    el.addEventListener("click", (e) => { if (recorrido > 6) e.preventDefault(); }, { signal, capture: true });
    // Con el teclado, la ventana enfocada viene al centro y el carrusel la espera.
    el.addEventListener("focusin", (e) => {
      if (!(e.target as Element).matches(":focus-visible")) return;
      const i = ventanas.indexOf(e.target as HTMLElement);
      if (i < 0) return;
      conTeclado = true;
      meta = -i + n * Math.round((meta + i) / n);
    }, { signal });
    el.addEventListener("focusout", () => { conTeclado = false; }, { signal });

    cuadro = requestAnimationFrame(pintar);
    return () => { cancelAnimationFrame(cuadro); control.abort(); };
    // Si cambia la cantidad de proyectos, vuelve a contar las ventanas.
  }, [n]);

  return (
    <div className="carrusel" role="region" aria-roledescription="carrusel" aria-label="Proyectos recientes">
      <div className="carrusel-pista" ref={pista}>
        {proyectos.map((proyecto, i) => {
          const lugar = ((i + n / 2) % n) - n / 2;
          const contenido = (
            <>
              <div className="ventana-barra">
                <i /><i /><i />
                <span>{proyecto.dominio}</span>
              </div>
              {proyecto.computadora && (todas || Math.abs(lugar) <= CERCA) ? (
                <img
                  className="ventana-imagen"
                  src={proyecto.computadora}
                  srcSet={tamanos(proyecto.computadora)}
                  sizes="(max-width: 767px) 302px, 34vw"
                  alt={`Página de ${proyecto.nombre}`}
                  draggable={false}
                />
              ) : (
                <div className="ventana-imagen" />
              )}
            </>
          );
          const comun = {
            "data-ventana": true,
            className: "ventana",
            // Lugar inicial, para que se vea bien antes de que cargue el JavaScript.
            style: { "--k": lugar } as CSSProperties,
          };
          return proyecto.enlace ? (
            <a key={proyecto.dominio} {...comun} href={proyecto.enlace} target="_blank" rel="noopener" draggable={false}>
              {contenido}
              <span className="oculto"> (se abre en otra pestaña)</span>
            </a>
          ) : (
            <div key={proyecto.dominio} {...comun}>{contenido}</div>
          );
        })}
        <div className="carrusel-sombra izquierda" aria-hidden="true" />
        <div className="carrusel-sombra derecha" aria-hidden="true" />
      </div>
      <div className="carrusel-controles">
        <button className="px ghost carrusel-flecha" type="button" aria-label="Proyecto anterior" onClick={() => mover.current(1)}>
          <IconoPixel nombre="atras" />
        </button>
        <button className="px ghost carrusel-flecha" type="button" aria-label="Proyecto siguiente" onClick={() => mover.current(-1)}>
          <IconoPixel nombre="adelante" />
        </button>
      </div>
    </div>
  );
}
