"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { IconoPixel } from "./Iconos";
import { proyectos } from "@/lib/datos";

const RADIO = 3.8; // radio de la curva, en anchos de ventana
const VELOCIDAD = 0.075; // ventanas por segundo
const GRADOS = 180 / Math.PI;
// Enfoque al pasar el mouse: crece un poco, gira hacia el frente y oscurece a los demás.
const CRECER = 0.06;
const ENDEREZAR = 0.6;
const VELO = 0.55;
const ESPERA = 90; // ms sobre la ventana antes de enfocarla, para que no parpadee al cruzar

/**
 * Ventanas de navegador sobre una curva. Avanza solo y en ciclo sin duplicar
 * elementos: cada ventana calcula su lugar y da la vuelta fuera de la pantalla.
 */
export function Carrusel() {
  const pista = useRef<HTMLDivElement>(null);
  const mover = useRef<(pasos: number) => void>(() => {});
  const [pausado, setPausado] = useState(false);
  const pausa = useRef(false);
  const n = proyectos.length;

  useEffect(() => {
    pausa.current = pausado;
  }, [pausado]);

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
      if (!menosMovimiento.matches && !pausa.current && !encima && !arrastre) meta -= dt * VELOCIDAD;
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
    el.addEventListener("pointerdown", (e) => { arrastre = { x: e.clientX, meta }; el.style.cursor = "grabbing"; }, { signal });
    window.addEventListener("pointermove", (e) => {
      if (arrastre) meta = arrastre.meta + ((e.clientX - arrastre.x) / ventanas[0].offsetWidth) * 1.1;
    }, { signal });
    const soltar = () => { arrastre = null; el.style.cursor = ""; };
    window.addEventListener("pointerup", soltar, { signal });
    window.addEventListener("pointercancel", soltar, { signal });

    cuadro = requestAnimationFrame(pintar);
    return () => { cancelAnimationFrame(cuadro); control.abort(); };
    // Si cambia la cantidad de proyectos, vuelve a contar las ventanas.
  }, [n]);

  return (
    <div className="carrusel" role="region" aria-roledescription="carrusel" aria-label="Proyectos recientes">
      <div className="carrusel-pista" ref={pista}>
        {proyectos.map((proyecto, i) => (
          <div
            key={i}
            data-ventana
            className="ventana"
            // Lugar inicial, para que se vea bien antes de que cargue el JavaScript.
            style={{ "--k": ((i + n / 2) % n) - n / 2 } as CSSProperties}
          >
            <div className="ventana-barra">
              <i /><i /><i />
              <span>{proyecto.dominio}</span>
            </div>
            {proyecto.computadora ? (
              <img className="ventana-imagen" src={proyecto.computadora} alt={`Página de ${proyecto.nombre}`} draggable={false} />
            ) : (
              <div className="ventana-imagen espacio">Captura del proyecto {i + 1}</div>
            )}
          </div>
        ))}
        <div className="carrusel-sombra izquierda" aria-hidden="true" />
        <div className="carrusel-sombra derecha" aria-hidden="true" />
      </div>
      <div className="carrusel-controles">
        <button className="px ghost carrusel-flecha" type="button" aria-label="Proyecto anterior" onClick={() => mover.current(1)}>
          <IconoPixel nombre="atras" />
        </button>
        <button className="px ghost carrusel-pausa" type="button" aria-label={pausado ? "Reanudar el carrusel" : "Pausar el carrusel"} onClick={() => setPausado(!pausado)}>
          <IconoPixel nombre={pausado ? "reanudar" : "pausa"} />
        </button>
        <button className="px ghost carrusel-flecha" type="button" aria-label="Proyecto siguiente" onClick={() => mover.current(-1)}>
          <IconoPixel nombre="adelante" />
        </button>
      </div>
    </div>
  );
}
