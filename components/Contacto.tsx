"use client";

import { useState, type FormEvent } from "react";
import { contacto, opcionesFormulario, whatsapp } from "@/lib/datos";

export function Contacto() {
  const [errores, setErrores] = useState({ nombre: false, telefono: false });
  const [enlace, setEnlace] = useState<string | null>(null);

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const leer = (campo: string) => String(datos.get(campo) ?? "").trim();
    const nombre = leer("nombre");
    const telefono = leer("telefono").replace(/\D/g, "");
    const nuevos = { nombre: !nombre, telefono: telefono.length !== 10 };
    setErrores(nuevos);
    if (nuevos.nombre || nuevos.telefono) {
      e.currentTarget.querySelector<HTMLInputElement>(nuevos.nombre ? "#nombre" : "#telefono")?.focus();
      return;
    }
    // Por ahora la solicitud se manda por WhatsApp. Al conectar la base de datos,
    // guarda primero y cambia el mensaje de éxito (ver PROMPT.md).
    const mensaje = leer("mensaje");
    const url = whatsapp(`soy ${nombre} y necesito: ${leer("servicio")}. Mi WhatsApp es ${telefono}.${mensaje ? ` ${mensaje}` : ""}`);
    window.open(url, "_blank", "noopener");
    setEnlace(url);
  }

  return (
    <section id="contacto" className="contacto">
      <div className="contacto-marco">
        <div className="contacto-texto">
          <div className="contacto-titulo">
            <h2>Cuéntanos tu proyecto</h2>
            <p>Dinos qué necesitas y te respondemos por WhatsApp con los siguientes pasos.</p>
          </div>
          <a className="px ghost boton boton-noche contacto-whatsapp" href={whatsapp("quiero cotizar un proyecto.")}>Prefiero escribir por WhatsApp</a>
          <p className="contacto-datos">
            {contacto.telefono}<br />
            <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a>
          </p>
          <img className="contacto-icono" src="/img/icono.png" alt="" width={580} height={513} />
        </div>
        <div className="formulario">
          {enlace ? (
            <div className="formulario-listo" role="status">
              <img src="/img/proceso-acompanamos.svg" alt="" width={98} height={98} />
              <h3>Te abrimos WhatsApp</h3>
              <p>Tu mensaje ya está escrito: solo falta que lo envíes. Si no se abrió, <a href={enlace} target="_blank" rel="noopener">ábrelo aquí</a>.</p>
              <button type="button" onClick={() => setEnlace(null)}>Escribir otra solicitud</button>
            </div>
          ) : (
            <form onSubmit={enviar} noValidate>
              <div className="campo">
                <label htmlFor="nombre">Nombre</label>
                <input id="nombre" name="nombre" autoComplete="name" placeholder="Ana García" aria-invalid={errores.nombre} aria-describedby="error-nombre" />
                {errores.nombre && <span id="error-nombre" role="alert">Escribe tu nombre para saber con quién hablamos.</span>}
              </div>
              <div className="campo">
                <label htmlFor="telefono">WhatsApp</label>
                <input id="telefono" name="telefono" type="tel" autoComplete="tel" placeholder="222 123 4567" aria-invalid={errores.telefono} aria-describedby="error-telefono" />
                {errores.telefono && <span id="error-telefono" role="alert">Revisa tu número: deben ser 10 dígitos.</span>}
              </div>
              <div className="campo">
                <label htmlFor="servicio">¿Qué necesitas?</label>
                <select id="servicio" name="servicio">
                  {opcionesFormulario.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div className="campo">
                <label htmlFor="mensaje">Mensaje <small>(opcional)</small></label>
                <textarea id="mensaje" name="mensaje" rows={4} placeholder="Cuéntanos de tu negocio" />
              </div>
              <button className="px btn" type="submit">Pedir mi cotización</button>
              <p className="formulario-aviso">Drevia Solutions (Puebla, México) usa tu nombre, tu WhatsApp y tu mensaje solo para responderte y cotizar. Cómo limitar su uso y ejercer tus derechos: <a href="/aviso-de-privacidad">aviso de privacidad</a>.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
