import type { Metadata } from "next";
import { Navegacion } from "@/components/Navegacion";
import { Pie } from "@/components/Pie";

export const metadata: Metadata = { title: "Página no encontrada | Drevia Solutions" };

export default function NoEncontrada() {
  return (
    <>
      <main className="interior-cabeza no-encontrada">
        <Navegacion />
        <div className="marco">
          <h1>No encontramos esta página</h1>
          <p>Puede que haya cambiado de dirección o que el enlace esté mal escrito.</p>
          <div className="no-encontrada-botones">
            <a className="px btn boton" href="/">Ir al inicio</a>
            <a className="px ghost boton" href="/proyectos">Ver proyectos</a>
          </div>
        </div>
      </main>
      <Pie />
    </>
  );
}
