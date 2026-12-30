import { Estrella } from "./Iconos";
import { resenas } from "@/lib/datos";

export function Resenas() {
  return (
    <section id="testimonios" className="resenas">
      <div className="marco">
        <h2>Lo que dicen nuestros clientes</h2>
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
      </div>
      <div className="resenas-borde" aria-hidden="true" />
    </section>
  );
}
