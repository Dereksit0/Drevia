import { Estrella } from "./Iconos";
import { Pixeles } from "./Pixeles";
import { VideoResena } from "./VideoResena";
import { proyectos, resenas, resenaVideo, whatsapp } from "@/lib/datos";

export function Resenas() {
  const proyecto = proyectos.find((p) => p.nombre === resenaVideo.proyecto);

  return (
    <section id="testimonios" className="resenas">
      <div className="marco">
        <h2>Lo que dicen nuestros clientes</h2>
        <div className="resena-video">
          <VideoResena resena={resenaVideo} />
          <div className="resena-video-texto">
            <blockquote>“{resenaVideo.frase}”</blockquote>
            <p>
              <strong>{resenaVideo.nombre}</strong><br />
              {resenaVideo.puesto}, {resenaVideo.negocio}
            </p>
            {proyecto?.computadora && proyecto.enlace && (
              <div className="resena-video-proyecto">
                <img src={proyecto.computadora} alt={`Página de ${proyecto.nombre}`} width={1600} height={1000} loading="lazy" />
                <div>
                  <strong>La página de la que habla</strong>
                  <a className="proyecto-enlace" href={proyecto.enlace} target="_blank" rel="noopener">
                    Abrir proyecto<span className="oculto"> {proyecto.nombre} (se abre en otra pestaña)</span>
                  </a>
                </div>
              </div>
            )}
            <a className="px btn boton" href={whatsapp("vi la reseña de Kraken Fitness y quiero algo así para mi negocio.")}>Quiero algo así</a>
          </div>
        </div>
        {resenas.length > 0 && (
          <div className="resenas-lista" role="region" aria-label="Testimonios" tabIndex={0}>
            {resenas.map((r, i) => (
              <figure className="resena" key={i}>
                <div className="resena-arriba">
                  <span className="resena-estrellas" role="img" aria-label={`${r.estrellas} de 5 estrellas`}>
                    {Array.from({ length: r.estrellas }, (_, n) => <Estrella key={n} />)}
                  </span>
                  {r.ejemplo && <span className="resena-ejemplo">Ejemplo</span>}
                </div>
                <blockquote>{r.texto}</blockquote>
                <figcaption>
                  {r.foto ? <img className="resena-foto" src={r.foto} alt="" /> : <div className="resena-foto espacio">Foto</div>}
                  <span>
                    <strong>{r.nombre}</strong>
                    <span>{r.negocio} · {r.servicio}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
      <div className="resenas-borde" aria-hidden="true">
        <Pixeles borde="contacto" desfase={620} desfaseCelular={-640} />
      </div>
    </section>
  );
}
