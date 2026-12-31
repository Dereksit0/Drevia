import { chica, tamanos, type Proyecto } from "@/lib/datos";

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
