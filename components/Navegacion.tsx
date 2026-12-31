"use client";

import { useState } from "react";
import { IconoPixel } from "./Iconos";
import { whatsapp } from "@/lib/datos";

const enlaces = [
  ["/#servicios", "Servicios"],
  ["/#proyectos", "Proyectos"],
  ["/#proceso", "Proceso"],
  ["/#contacto", "Contacto"],
];

// El logo se arma cuadro por cuadro: 100 cuadros que se apagan en desorden.
const cuadros = Array.from({ length: 100 }, (_, n) => `${(((n * 37) % 100) / 115).toFixed(2)}s`);

export function Navegacion() {
  const [abierto, setAbierto] = useState(false);

  return (
    <div className="nav-marco">
      <div className="nav-barra">
        <div className="nav-fila">
          <a className="nav-logo" href="/#inicio" aria-label="Drevia Solutions, inicio">
            <img src="/img/logo.png" alt="Drevia Solutions" width={1085} height={265} />
            <span aria-hidden="true">
              {cuadros.map((retraso, i) => (
                <i key={i} style={{ animationDelay: retraso }} />
              ))}
            </span>
          </a>
          <nav className="nav-enlaces" aria-label="Principal">
            {enlaces.map(([href, texto]) => (
              <a key={href} href={href}>{texto}</a>
            ))}
          </nav>
          <a className="px btn nav-cotizar" href={whatsapp("quiero cotizar un proyecto.")}>Cotizar por WhatsApp</a>
          <button className="px ghost nav-menu" type="button" aria-label="Menú" aria-expanded={abierto} aria-controls="menu-celular" onClick={() => setAbierto(!abierto)}>
            <IconoPixel nombre="menu" />
          </button>
        </div>
        {abierto && (
          <nav id="menu-celular" className="nav-desplegado" aria-label="Menú">
            {enlaces.map(([href, texto]) => (
              <a key={href} href={href} onClick={() => setAbierto(false)}>{texto}</a>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
