"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { contacto, formulario, whatsapp } from "@/lib/datos";

type Errores = Record<string, string>;

const PASOS = ["Tu proyecto", "Tu negocio", "Tiempo, inversión y contacto"];

/** Deja los 10 dígitos aunque escriban +52 o 521. */
const limpiarTelefono = (t: string) => t.replace(/\D/g, "").replace(/^521?(?=\d{10}$)/, "");

function leerFormulario(form: HTMLFormElement) {
  const datos = new FormData(form);
  const leer = (campo: string) => String(datos.get(campo) ?? "").trim();
  const varios = (campo: string) => datos.getAll(campo).map(String).join(", ");
  return { leer, varios };
}

function revisar(paso: number, form: HTMLFormElement): Errores {
  const { leer } = leerFormulario(form);
  const e: Errores = {};
  if (paso === 0) {
    if (!leer("servicio")) e.servicio = "Elige qué necesitas.";
    if (leer("objetivo").length < 20) e.objetivo = "Cuéntanos un poco más: con una o dos frases basta.";
  }
  if (paso === 1) {
    if (!leer("negocio")) e.negocio = "Escribe el nombre de tu negocio o proyecto.";
    if (!leer("giro")) e.giro = "Escribe a qué se dedica.";
    if (!leer("situacion")) e.situacion = "Elige una opción.";
  }
  if (paso === 2) {
    if (!leer("tiempo")) e.tiempo = "Elige para cuándo lo necesitas.";
    if (!leer("inversion")) e.inversion = "Elige un rango. Si aún no lo sabes, también es una opción.";
    if (!leer("nombre")) e.nombre = "Escribe tu nombre para saber con quién hablamos.";
    if (limpiarTelefono(leer("telefono")).length !== 10) e.telefono = "Revisa tu número: deben ser 10 dígitos.";
  }
  return e;
}

function escribirMensaje(form: HTMLFormElement) {
  const { leer, varios } = leerFormulario(form);
  const renglones: [string, string][] = [
    ["Necesito", leer("servicio")],
    ["Qué quiero lograr", leer("objetivo")],
    ["Debe incluir", varios("funciones")],
    ["Negocio", `${leer("negocio")} (${leer("giro")})`],
    ["Punto de partida", leer("situacion")],
    ["Página o redes", leer("enlace")],
    ["Ya tengo", varios("material")],
    ["Para cuándo", leer("tiempo")],
    ["Inversión", leer("inversion")],
    ["Mi WhatsApp", limpiarTelefono(leer("telefono"))],
  ];
  return `soy ${leer("nombre")} y quiero cotizar un proyecto.\n\n${renglones.filter(([, v]) => v).map(([t, v]) => `*${t}:* ${v}`).join("\n")}`;
}

function Error({ id, texto }: { id: string; texto?: string }) {
  return texto ? <span id={`error-${id}`} role="alert">{texto}</span> : null;
}

function Campo({ id, etiqueta, opcional, error, children }: { id: string; etiqueta: string; opcional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}{opcional && <small> (opcional)</small>}</label>
      {children}
      <Error id={id} texto={error} />
    </div>
  );
}

function Opciones({ nombre, pregunta, nota, opciones, varias, elegida, error, alCambiar }: {
  nombre: string; pregunta: string; nota?: string; opciones: string[]; varias?: boolean; elegida?: string; error?: string; alCambiar?: (v: string) => void;
}) {
  return (
    <fieldset className="campo opciones" aria-describedby={error ? `error-${nombre}` : undefined}>
      <legend>{pregunta}{nota && <small> ({nota})</small>}</legend>
      <div>
        {opciones.map((o) => (
          <label key={o}>
            <input type={varias ? "checkbox" : "radio"} name={nombre} value={o} checked={elegida === undefined ? undefined : elegida === o} aria-invalid={error ? true : undefined} onChange={() => alCambiar?.(o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
      <Error id={nombre} texto={error} />
    </fieldset>
  );
}

export function Contacto() {
  const [paso, setPaso] = useState(0);
  const [servicio, setServicio] = useState("");
  const [errores, setErrores] = useState<Errores>({});
  const [enlace, setEnlace] = useState<string | null>(null);
  const titulo = useRef<HTMLHeadingElement>(null);
  const listo = useRef<HTMLHeadingElement>(null);
  const movido = useRef(false);

  // Al cambiar de paso, el foco y la vista van al inicio del paso nuevo.
  useEffect(() => {
    if (!movido.current) return;
    const destino = enlace ? listo.current : titulo.current;
    destino?.focus({ preventScroll: true });
    if (destino && destino.getBoundingClientRect().top < 0) destino.closest(".formulario")?.scrollIntoView({ block: "start" });
  }, [paso, enlace]);

  // Los botones "Quiero esto" traen aquí con su servicio ya elegido.
  useEffect(() => {
    const elegir = (e: MouseEvent) => {
      const opcion = (e.target as Element).closest<HTMLElement>("[data-servicio]")?.dataset.servicio;
      if (!opcion) return;
      setServicio(opcion);
      setErrores({});
      setEnlace(null);
      setPaso(0);
    };
    document.addEventListener("click", elegir);
    return () => document.removeEventListener("click", elegir);
  }, []);

  const ir = (n: number) => {
    movido.current = true;
    setErrores({});
    setEnlace(null);
    setPaso(n);
  };

  const quitarError = (campo: string) => {
    if (errores[campo]) setErrores(({ [campo]: _, ...resto }) => resto);
  };

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const actual = e.currentTarget;
    const nuevos = revisar(paso, actual);
    setErrores(nuevos);
    const primero = Object.keys(nuevos)[0];
    if (primero) {
      actual.querySelector<HTMLElement>(`[name="${primero}"]`)?.focus();
      return;
    }
    if (paso < PASOS.length - 1) return ir(paso + 1);
    // Por ahora la solicitud se manda por WhatsApp. Al conectar la base de datos,
    // guarda primero y cambia el mensaje de éxito (ver PROMPT.md).
    const url = whatsapp(escribirMensaje(actual));
    window.open(url, "_blank", "noopener");
    movido.current = true;
    setEnlace(url);
  }

  const invalido = (campo: string) => ({
    "aria-invalid": Boolean(errores[campo]),
    "aria-describedby": errores[campo] ? `error-${campo}` : undefined,
  });
  const funciones = formulario.funciones[servicio] ?? [];

  return (
    <section id="contacto" className="contacto">
      <div className="contacto-marco">
        <div className="contacto-texto">
          <div className="contacto-titulo">
            <h2>Cuéntanos tu proyecto</h2>
            <p>Dinos qué necesitas y te respondemos por WhatsApp con los siguientes pasos.</p>
          </div>
          <p className="contacto-datos">
            {contacto.telefono}<br />
            <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a>
          </p>
          <img className="contacto-icono" src="/img/icono.png" loading="lazy" alt="" width={580} height={513} />
        </div>
        <div className="formulario">
          {enlace && (
            <div className="formulario-listo">
              <img src="/img/proceso-acompanamos.svg" alt="" width={98} height={98} />
              <h3 ref={listo} tabIndex={-1}>Te abrimos WhatsApp</h3>
              <p>Tu solicitud ya está escrita: solo falta que la envíes. Si no se abrió, <a href={enlace} target="_blank" rel="noopener">ábrelo aquí</a>.</p>
              <button type="button" onClick={() => ir(0)}>Corregir mis respuestas</button>
            </div>
          )}
          {/* El formulario se oculta sin desmontarse para no perder lo que ya escribieron. */}
          <form onSubmit={enviar} onInput={(e) => quitarError((e.target as HTMLInputElement).name)} noValidate hidden={Boolean(enlace)}>
            <div className="formulario-avance">
              <p>Paso {paso + 1} de {PASOS.length}</p>
              <div aria-hidden="true">{PASOS.map((p, i) => <i key={p} className={i <= paso ? "lleno" : undefined} />)}</div>
              <h3 ref={titulo} tabIndex={-1}>{PASOS[paso]}</h3>
            </div>

            <div className="formulario-paso" hidden={paso !== 0}>
              <Opciones nombre="servicio" pregunta="¿Qué necesitas?" opciones={formulario.servicios} elegida={servicio} error={errores.servicio} alCambiar={setServicio} />
              {funciones.length > 0 && (
                <Opciones key={servicio} nombre="funciones" pregunta="¿Qué debe incluir?" nota="elige las que apliquen" opciones={funciones} varias />
              )}
              <Campo id="objetivo" etiqueta="¿Qué quieres lograr o resolver?" error={errores.objetivo}>
                <textarea id="objetivo" name="objetivo" rows={4} maxLength={600} placeholder="Ejemplo: hoy agendamos todo por mensaje y se nos pierden citas" {...invalido("objetivo")} />
              </Campo>
            </div>

            <div className="formulario-paso" hidden={paso !== 1}>
              <div className="campos-dos">
                <Campo id="negocio" etiqueta="Nombre del negocio" error={errores.negocio}>
                  <input id="negocio" name="negocio" autoComplete="organization" maxLength={80} {...invalido("negocio")} />
                </Campo>
                <Campo id="giro" etiqueta="¿A qué se dedica?" error={errores.giro}>
                  <input id="giro" name="giro" maxLength={80} placeholder="Clínica dental" {...invalido("giro")} />
                </Campo>
              </div>
              <Opciones nombre="situacion" pregunta="¿Desde dónde empezamos?" opciones={formulario.situaciones} error={errores.situacion} />
              <Campo id="enlace" etiqueta="Tu página o redes actuales" opcional>
                <input id="enlace" name="enlace" inputMode="url" autoCapitalize="none" maxLength={150} placeholder="instagram.com/tunegocio" />
              </Campo>
              <Opciones nombre="material" pregunta="¿Qué tienes listo?" nota="opcional" opciones={formulario.material} varias />
            </div>

            <div className="formulario-paso" hidden={paso !== 2}>
              <Opciones nombre="tiempo" pregunta="¿Para cuándo lo necesitas?" opciones={formulario.tiempos} error={errores.tiempo} />
              <Opciones nombre="inversion" pregunta="¿Cuánto piensas invertir?" nota="pesos mexicanos" opciones={formulario.inversiones} error={errores.inversion} />
              <div className="campos-dos">
                <Campo id="nombre" etiqueta="Tu nombre" error={errores.nombre}>
                  <input id="nombre" name="nombre" autoComplete="name" maxLength={80} placeholder="Ana García" {...invalido("nombre")} />
                </Campo>
                <Campo id="telefono" etiqueta="Tu WhatsApp" error={errores.telefono}>
                  <input id="telefono" name="telefono" type="tel" autoComplete="tel" maxLength={20} placeholder="222 123 4567" {...invalido("telefono")} />
                </Campo>
              </div>
            </div>

            <div className="formulario-botones">
              {paso > 0 && <button className="px formulario-atras" type="button" onClick={() => ir(paso - 1)}>Atrás</button>}
              <button className="px btn" type="submit">{paso < PASOS.length - 1 ? "Continuar" : "Pedir mi cotización"}</button>
            </div>
            {paso === PASOS.length - 1 && (
              <p className="formulario-aviso">Drevia Solutions (Puebla, México) usa tu nombre, tu WhatsApp y los datos de tu proyecto solo para responderte y cotizar. Cómo limitar su uso y ejercer tus derechos: <a href="/aviso-de-privacidad">aviso de privacidad</a>.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
