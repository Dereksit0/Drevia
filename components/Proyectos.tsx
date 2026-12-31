import { chica, proyectos, tamanos, type Proyecto } from "@/lib/datos";

/** Cuántos proyectos salen en la página de inicio. En /proyectos salen todos. */
const EN_INICIO = 6;

function Dispositivos({ proyecto, indice }: { proyecto: Proyecto; indice: number }) {
  const retraso = { animationDelay: `-${(indice * 1.3).toFixed(1)}s` };
  return (
    <div className="dispositivos">
      <div className="piso" aria-hidden="true" />
      <div className="laptop flota" style={retraso}>
        <div className="laptop-tapa">
          {proyecto.computadora ? (
            <img className="laptop-pantalla" src={proyecto.computadora} srcSet={tamanos(proyecto.computadora)} sizes="(max-width: 767px) 80vw, 340px" alt={`${proyecto.nombre} en computadora`} loading="lazy" />
          ) : (
            <div className="laptop-pantalla espacio">Computadora</div>
          )}
        </div>
        <div className="laptop-base"><i /></div>
      </div>
      <div className="telefono flota" style={retraso}>
        <div className="telefono-marco">
          {proyecto.celular ? (
            <img className="telefono-pantalla" src={chica(proyecto.celular, 360)} alt={`${proyecto.nombre} en celular`} loading="lazy" />
          ) : (
            <div className="telefono-pantalla espacio">Celular</div>
          )}
          <i aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export function TarjetaProyecto({ proyecto, indice }: { proyecto: Proyecto; indice: number }) {
  return (
    <article className="proyecto">
      <Dispositivos proyecto={proyecto} indice={indice} />
      <div className="proyecto-texto">
        <span className="proyecto-numero">/{String(indice + 1).padStart(2, "0")}</span>
        <h3>{proyecto.nombre}</h3>
        <p>{proyecto.descripcion}</p>
        <p className="proyecto-dato">{proyecto.dato}</p>
        {proyecto.enlace && (
          <a className="proyecto-enlace" href={proyecto.enlace} target="_blank" rel="noopener">
            Abrir proyecto<span className="oculto"> {proyecto.nombre} (se abre en otra pestaña)</span>
          </a>
        )}
      </div>
    </article>
  );
}

export function Proyectos() {
  return (
    <section id="proyectos" className="proyectos">
      <div className="proyectos-marco">
        <div className="proyectos-titulo">
          <h2>Proyectos que ya están trabajando.</h2>
          <p>Negocios reales, en línea hoy. Abre cualquiera y úsalo como lo haría su cliente.</p>
        </div>
        <div className="proyectos-lista" role="region" aria-label="Proyectos destacados" tabIndex={0}>
          {proyectos.slice(0, EN_INICIO).map((proyecto, i) => (
            <TarjetaProyecto key={proyecto.dominio} proyecto={proyecto} indice={i} />
          ))}
        </div>
        <div className="proyectos-todos">
          <a className="px ghost boton boton-oscuro" href="/proyectos">Ver todos los proyectos</a>
        </div>
      </div>
    </section>
  );
}
