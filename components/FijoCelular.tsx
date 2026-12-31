"use client";

import { useEffect, useState } from "react";

/** Botón fijo en celular. Se quita al llegar al formulario para no taparlo. */
export function FijoCelular() {
  const [enFormulario, setEnFormulario] = useState(false);

  useEffect(() => {
    const formulario = document.querySelector(".formulario");
    if (!formulario) return;
    const observador = new IntersectionObserver(([e]) => setEnFormulario(e.isIntersecting));
    observador.observe(formulario);
    return () => observador.disconnect();
  }, []);

  return (
    <div className={enFormulario ? "fijo-celular escondido" : "fijo-celular"}>
      <a className="px btn boton-ancho" href="#contacto">Cotizar mi proyecto</a>
    </div>
  );
}
