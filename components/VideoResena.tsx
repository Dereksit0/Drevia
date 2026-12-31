"use client";

import { useEffect, useRef, useState } from "react";
import { IconoPixel } from "./Iconos";
import type { ResenaVideo } from "@/lib/datos";

const BLOQUES = 20;

const reloj = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Safari en iPhone solo permite pantalla completa en el propio video. */
type VideoIOS = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

/** Reproductor con marco y controles de pixeles. El video se descarga hasta que le dan play. */
export function VideoResena({ resena }: { resena: ResenaVideo }) {
  const marco = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [andando, setAndando] = useState(false);
  const [empezado, setEmpezado] = useState(false);
  const [fallo, setFallo] = useState(false);
  const [segundo, setSegundo] = useState(0);
  const [mudo, setMudo] = useState(false);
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

  const alternar = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      setEmpezado(true);
      setFallo(false);
      v.play().catch((e: DOMException) => { if (e.name !== "AbortError") setFallo(true); });
    } else v.pause();
  };

  const ampliar = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (marco.current?.requestFullscreen) marco.current.requestFullscreen().catch(() => {});
    else (video.current as VideoIOS | null)?.webkitEnterFullscreen?.();
  };

  const avance = segundo / resena.duracion;

  return (
    <div className="video-marco" ref={marco}>
      <div className="video-dentro">
        <div className="video-arriba" aria-hidden="true">
          <span><i className={andando ? "andando" : undefined} />Reseña 01</span>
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
            onVolumeChange={(e) => setMudo(e.currentTarget.muted)}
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
          <button className="px video-boton" type="button" aria-label={mudo ? "Activar el sonido" : "Quitar el sonido"} onClick={() => { if (video.current) video.current.muted = !mudo; }}>
            <IconoPixel nombre={mudo ? "mudo" : "sonido"} />
          </button>
          <button className="px video-boton" type="button" aria-label="Subtítulos" aria-pressed={conSubtitulos} onClick={() => setConSubtitulos(!conSubtitulos)}>
            <IconoPixel nombre="subtitulos" />
          </button>
          <button className="px video-boton" type="button" aria-label="Pantalla completa" onClick={ampliar}>
            <IconoPixel nombre="ampliar" />
          </button>
        </div>
      </div>
    </div>
  );
}
