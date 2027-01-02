"use client";

import { useEffect, useRef, useState } from "react";
import { LogoWhatsApp } from "./Iconos";
import { botonWhatsapp, whatsapp } from "@/lib/datos";

const YA_VISTO = "drevia-aviso-whatsapp";

/**
 * Botón flotante de WhatsApp. En celular va en una barra fija junto a "Cotizar mi proyecto".
 * Se quita al llegar al formulario para no taparlo.
 */
export function Flotante({ mensaje, cotizar = "#contacto" }: {
  /** Lo que se escribe en WhatsApp después de "Hola Drevia,". */
  mensaje: string;
  cotizar?: string;
}) {
  const barra = useRef<HTMLDivElement>(null);
  const [enFormulario, setEnFormulario] = useState(false);
  const [cerrado, setCerrado] = useState(false);
  const [aviso, setAviso] = useState(false);
  const enlace = whatsapp(mensaje);

  useEffect(() => {
    const formulario = document.querySelector(".formulario");
    if (!formulario) return;
    const observador = new IntersectionObserver(([e]) => setEnFormulario(e.isIntersecting));
    observador.observe(formulario);
    return () => observador.disconnect();
  }, []);

  // En celular no hay mouse: el mensaje sale solo, una vez por visita, cuando aparece la barra.
  useEffect(() => {
    const el = barra.current;
    if (!el || !window.matchMedia("(max-width: 767px)").matches) return;
    try { if (sessionStorage.getItem(YA_VISTO)) return; } catch { /* sin almacenamiento, se muestra */ }
    let espera: ReturnType<typeof setTimeout>;
    const observador = new IntersectionObserver(([e]) => {
      clearTimeout(espera);
      if (!e.isIntersecting) return;
      espera = setTimeout(() => {
        observador.disconnect();
        try { sessionStorage.setItem(YA_VISTO, "1"); } catch { /* no pasa nada */ }
        setAviso(true);
        espera = setTimeout(() => setAviso(false), 5000);
      }, 1200);
    });
    observador.observe(el);
    return () => { clearTimeout(espera); observador.disconnect(); };
  }, []);

  // Escape quita el mensaje sin tener que mover el mouse.
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") { setCerrado(true); setAviso(false); } };
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, []);

  return (
    <div ref={barra} className={enFormulario ? "flotante escondido" : "flotante"}>
      <a className="px btn boton-ancho" href={cotizar}>Cotizar mi proyecto</a>
      <a
        className={cerrado ? "wa cerrado" : "wa"}
        href={enlace}
        target="_blank"
        rel="noopener"
        aria-label={`${botonWhatsapp} por WhatsApp (se abre en otra pestaña)`}
        onPointerEnter={() => setCerrado(false)}
        onPointerLeave={() => setCerrado(false)}
        onFocus={() => setCerrado(false)}
      >
        <span className="px wa-mensaje">{botonWhatsapp}</span>
        <span className="px wa-icono">
          <LogoWhatsApp />
          <span className="wa-puntos"><i /><i /><i /></span>
        </span>
      </a>
      {aviso && (
        <div className="px wa-aviso">
          <a href={enlace} target="_blank" rel="noopener">{botonWhatsapp}<span className="oculto"> por WhatsApp (se abre en otra pestaña)</span></a>
          <button type="button" aria-label="Cerrar mensaje" onClick={() => setAviso(false)}>×</button>
        </div>
      )}
    </div>
  );
}
