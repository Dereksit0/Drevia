"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { IconoPixel } from "./Iconos";
import type { ResenaVideo } from "@/lib/datos";

const BLOQUES = 20;
const BLOQUES_VOLUMEN = 10;

const reloj = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Safari en iPhone solo permite pantalla completa en el propio video. */
type VideoIOS = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

/** Reproductor de pixeles junto a la frase y los momentos del video. El video se descarga hasta que le dan play. */
export function VideoResena({ resena, children }: { resena: ResenaVideo; children?: ReactNode }) {
  const marco = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [andando, setAndando] = useState(false);
  const [empezado, setEmpezado] = useState(false);
  const [fallo, setFallo] = useState(false);
  const [segundo, setSegundo] = useState(0);
  const [volumen, setVolumen] = useState(1); // 0 a 1; en silencio es 0
  const [conVolumen, setConVolumen] = useState(true);
  const [volumenAbierto, setVolumenAbierto] = useState(false);
  const botonVolumen = useRef<HTMLButtonElement>(null);
  const [conSubtitulos, setConSubtitulos] = useState(true);
  const [subtitulo, setSubtitulo] = useState("");

  useEffect(() => {
    const v = video.current;
    const pista = v?.textTracks[0];
    if (!v || !pista) return;
    // "hidden" lee los subtítulos sin que el navegador los dibuje: los pintamos con nuestro estilo.
    pista.mode = "hidden";
    const cambiar = () => setSubtitulo(((pista.activeCues?.[0] as VTTCue | undefined)?.text ?? "").replace(/\n/g, " "));
    const entrar = () => { pista.mode = "showing"; };
    const salir = () => { pista.mode = "hidden"; };
    pista.addEventListener("cuechange", cambiar);
    v.addEventListener("webkitbeginfullscreen", entrar);
    v.addEventListener("webkitendfullscreen", salir);
    return () => {
      pista.removeEventListener("cuechange", cambiar);
      v.removeEventListener("webkitbeginfullscreen", entrar);
      v.removeEventListener("webkitendfullscreen", salir);
    };
  }, []);

  // iPhone no deja que una página cambie el volumen: ahí solo queda quitar y poner el sonido.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.volume = 0.5;
    const espera = setTimeout(() => {
      setConVolumen(v.volume === 0.5);
      v.volume = 1;
    }, 50);
    return () => clearTimeout(espera);
  }, []);

  const mudo = volumen === 0;

  const cambiarVolumen = (n: number) => {
    const v = video.current;
    if (!v) return;
    v.muted = n === 0;
    if (n > 0) v.volume = n;
  };

  const alternarSonido = () => {
    if (video.current) video.current.muted = !mudo;
  };

  const alternar = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      setEmpezado(true);
      setFallo(false);
      v.play().catch((e: DOMException) => { if (e.name !== "AbortError") setFallo(true); });
    } else v.pause();
  };

  const irA = (s: number) => {
    const v = video.current;
    if (!v) return;
    // Sin datos todavía, Safari ignora el salto: se hace en cuanto conoce la duración.
    if (v.readyState === 0) v.addEventListener("loadedmetadata", () => { v.currentTime = s; }, { once: true });
    else v.currentTime = s;
    setSegundo(s);
    if (v.paused) alternar();
    marco.current?.scrollIntoView({ block: "nearest" });
  };

  const ampliar = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (marco.current?.requestFullscreen) marco.current.requestFullscreen().catch(() => {});
    else (video.current as VideoIOS | null)?.webkitEnterFullscreen?.();
  };

  const avance = segundo / resena.duracion;

  return (
    <div className="resena-video">
      <div className="video-marco" ref={marco}>
        <div className="video-dentro">
          <div className="video-arriba" aria-hidden="true">
            <span><i className={andando ? "andando" : undefined} />{resena.nombre}</span>
            <b>{resena.etiqueta}</b>
          </div>
          <div className="video-pantalla">
            <video
              ref={video}
              src={resena.video}
              poster={resena.portada}
              preload="none"
              playsInline
              aria-label={`Reseña en video de ${resena.nombre}, ${resena.negocio}`}
              onClick={alternar}
              onPlay={() => setAndando(true)}
              onPause={() => setAndando(false)}
              onEnded={() => { setEmpezado(false); setSubtitulo(""); }}
              onTimeUpdate={(e) => setSegundo(e.currentTarget.currentTime)}
              onVolumeChange={(e) => setVolumen(e.currentTarget.muted ? 0 : e.currentTarget.volume)}
            >
              <track kind="captions" src={resena.subtitulos} srcLang="es-MX" label="Español" default />
            </video>
            <div className="video-esquinas" aria-hidden="true"><i /><i /><i /><i /></div>
            {!andando && (
              <button className="px btn video-play" type="button" aria-label={empezado ? "Seguir viendo la reseña" : "Ver la reseña en video"} onClick={alternar}>
                <IconoPixel nombre="reanudar" />
              </button>
            )}
            {fallo && <p className="video-subtitulo" role="alert">No se pudo abrir el video. Intenta de nuevo.</p>}
            {!fallo && conSubtitulos && subtitulo && <p className="video-subtitulo" aria-hidden="true"><span>{subtitulo}</span></p>}
          </div>
          <div className="video-abajo">
            <button className="px video-boton" type="button" aria-label={andando ? "Pausar" : "Reproducir"} onClick={alternar}>
              <IconoPixel nombre={andando ? "pausa" : "reanudar"} />
            </button>
            <div className="video-barra">
              <div aria-hidden="true">
                {Array.from({ length: BLOQUES }, (_, i) => <i key={i} className={avance * BLOQUES > i ? "lleno" : undefined} />)}
              </div>
              <input
                type="range"
                min={0}
                max={resena.duracion}
                step={1}
                value={Math.round(segundo)}
                aria-label="Avance del video"
                aria-valuetext={`${reloj(segundo)} de ${reloj(resena.duracion)}`}
                onChange={(e) => {
                  const s = Number(e.target.value);
                  setSegundo(s);
                  if (video.current) video.current.currentTime = s;
                }}
              />
            </div>
            <span className="video-tiempo">{reloj(empezado ? resena.duracion - segundo : resena.duracion)}</span>
            <button
              ref={botonVolumen}
              className="px video-boton"
              type="button"
              aria-label={conVolumen ? "Volumen" : mudo ? "Activar el sonido" : "Quitar el sonido"}
              aria-expanded={conVolumen ? volumenAbierto : undefined}
              onClick={() => (conVolumen ? setVolumenAbierto(!volumenAbierto) : alternarSonido())}
            >
              <IconoPixel nombre={mudo ? "mudo" : "sonido"} />
            </button>
            {volumenAbierto && (
              <div
                className="video-volumen"
                role="group"
                aria-label="Volumen"
                onKeyDown={(e) => {
                  if (e.key !== "Escape") return;
                  setVolumenAbierto(false);
                  botonVolumen.current?.focus();
                }}
              >
                <button className="px video-boton" type="button" aria-label={mudo ? "Activar el sonido" : "Quitar el sonido"} onClick={alternarSonido}>
                  <IconoPixel nombre={mudo ? "mudo" : "sonido"} />
                </button>
                <div className="video-barra">
                  <div aria-hidden="true">
                    {Array.from({ length: BLOQUES_VOLUMEN }, (_, i) => <i key={i} className={Math.round(volumen * BLOQUES_VOLUMEN) > i ? "lleno" : undefined} />)}
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={10}
                    value={Math.round(volumen * 100)}
                    aria-label="Subir o bajar el volumen"
                    aria-valuetext={`${Math.round(volumen * 100)} %`}
                    onChange={(e) => cambiarVolumen(Number(e.target.value) / 100)}
                  />
                </div>
                <span className="video-tiempo">{Math.round(volumen * 100)}%</span>
              </div>
            )}
            <button className="px video-boton" type="button" aria-label="Subtítulos" aria-pressed={conSubtitulos} onClick={() => setConSubtitulos(!conSubtitulos)}>
              <IconoPixel nombre="subtitulos" />
            </button>
            <button className="px video-boton" type="button" aria-label="Pantalla completa" onClick={ampliar}>
              <IconoPixel nombre="ampliar" />
            </button>
          </div>
        </div>
      </div>
      <div className="resena-video-texto">
        <blockquote>“{resena.frase}”</blockquote>
        <p>
          <strong>{resena.nombre}</strong><br />
          {resena.puesto}, {resena.negocio}
        </p>
        <ul className="resena-momentos" aria-label="Momentos del video">
          {resena.momentos.map((m) => {
            const activo = empezado && segundo >= m.segundo && segundo < m.hasta;
            return (
              <li key={m.segundo}>
                <button type="button" className={activo ? "activo" : undefined} onClick={() => irA(m.segundo)}>
                  <span className="px"><IconoPixel nombre="reanudar" /></span>
                  <span>“{m.texto}”</span>
                  <time><span className="oculto">Ver desde el minuto </span>{reloj(m.segundo)}</time>
                </button>
              </li>
            );
          })}
        </ul>
        {children}
      </div>
    </div>
  );
}
