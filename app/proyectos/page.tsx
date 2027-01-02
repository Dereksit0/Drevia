import type { Metadata } from "next";
import { Flotante } from "@/components/Flotante";
import { Navegacion } from "@/components/Navegacion";
import { Pie } from "@/components/Pie";
import { TarjetaProyecto } from "@/components/Proyectos";
import { proyectos } from "@/lib/datos";

export const metadata: Metadata = {
  alternates: { canonical: "/proyectos" },
  title: "Proyectos: páginas web, tiendas y sistemas | Drevia Solutions",
  description: "Páginas web, tiendas en línea y sistemas que hemos diseñado y programado en Drevia Solutions.",
};

export default function PaginaProyectos() {
  return (
    <>
      <header className="interior-cabeza">
        <Navegacion />
        <div className="marco">
          <h1>Todos nuestros proyectos</h1>
          <p>Páginas web, tiendas en línea y sistemas que ya están en uso. Abre cualquiera y recórrelo.</p>
        </div>
      </header>
      <main className="proyectos todos">
        <div className="proyectos-marco">
          <h2 className="oculto">Lista de proyectos</h2>
          <div className="proyectos-lista">
            {proyectos.map((proyecto, i) => (
              <TarjetaProyecto key={proyecto.dominio} proyecto={proyecto} indice={i} />
            ))}
          </div>
        </div>
      </main>
      <Pie />
      <Flotante mensaje="vi sus proyectos y quiero cotizar el mío." cotizar="/#contacto" />
    </>
  );
}
