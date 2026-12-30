import { servicios, whatsapp } from "@/lib/datos";

export function Servicios() {
  return (
    <section id="servicios" className="servicios">
      <div className="marco">
        <h2>¿Qué necesita tu negocio?</h2>
        <p className="bajada">Elige una opción y te abrimos WhatsApp con el mensaje ya escrito.</p>
        <div className="servicios-lista">
          {servicios.map((s) => (
            <div className="servicio" key={s.icono}>
              <img src={`/img/servicio-${s.icono}.svg`} alt="" width={84} height={84} />
              <div className="servicio-texto">
                <h3>{s.nombre}</h3>
                <p>{s.texto}</p>
                <a href={whatsapp(s.mensaje)}>Quiero esto<span className="oculto">: {s.nombre}</span></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
