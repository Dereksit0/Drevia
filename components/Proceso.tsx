import { proceso } from "@/lib/datos";

export function Proceso() {
  return (
    <section id="proceso" className="proceso">
      <div className="marco">
        <h2>Cómo trabajamos contigo</h2>
        <p className="bajada">Cuatro niveles. En cada uno ves el avance antes de pasar al siguiente.</p>
        <div className="niveles">
          <div className="niveles-linea" aria-hidden="true" />
          <div className="niveles-lista">
            {proceso.map((paso, i) => (
              <div className="nivel" key={paso.icono}>
                <div className="px nivel-icono">
                  <img src={`/img/proceso-${paso.icono}.svg`} alt="" width={70} height={70} />
                </div>
                <div className="nivel-texto">
                  <span>Nivel {i + 1}</span>
                  <h3>{paso.nombre}</h3>
                  <p>{paso.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
