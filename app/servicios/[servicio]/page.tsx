import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Contacto } from "@/components/Contacto";
import { Flotante } from "@/components/Flotante";
import { Navegacion } from "@/components/Navegacion";
import { Pie } from "@/components/Pie";
import { Proceso } from "@/components/Proceso";
import { TarjetaProyecto } from "@/components/Proyectos";
import { formulario, proyectos, servicios } from "@/lib/datos";
import { paginasServicio } from "@/lib/paginas-servicio";

type Props = { params: Promise<{ servicio: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return paginasServicio.map((p) => ({ servicio: p.direccion }));
}

function buscar(direccion: string) {
  const pagina = paginasServicio.find((p) => p.direccion === direccion);
  const servicio = servicios.find((s) => s.icono === pagina?.icono);
  if (!pagina || !servicio) notFound();
  return { pagina, servicio };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pagina } = buscar((await params).servicio);
  return {
    title: `${pagina.titulo} | Drevia Solutions`,
    description: pagina.descripcion,
    alternates: { canonical: `/servicios/${pagina.direccion}` },
  };
}

export default async function PaginaServicio({ params }: Props) {
  const { pagina, servicio } = buscar((await params).servicio);
  const url = `https://dreviasolutions.com/servicios/${pagina.direccion}`;
  const hechos = proyectos.filter((p) => pagina.proyectos.includes(p.nombre));
  const datos = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: pagina.titulo,
        serviceType: servicio.nombre,
        description: pagina.descripcion,
        url,
        provider: { "@type": "ProfessionalService", "@id": "https://dreviasolutions.com/#negocio", name: "Drevia Solutions", url: "https://dreviasolutions.com/" },
        areaServed: ["Puebla", "San Pedro Cholula"].map((name) => ({ "@type": "City", name })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: "https://dreviasolutions.com/" },
          { "@type": "ListItem", position: 2, name: servicio.nombre, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }} />
      <header className="interior-cabeza">
        <Navegacion />
        <div className="marco">
          <h1>{pagina.titulo}</h1>
          <p>{pagina.bajada}</p>
          <div className="no-encontrada-botones">
            <a className="px btn boton" href="#contacto" data-servicio={servicio.opcion}>Cotizar mi proyecto</a>
          </div>
        </div>
      </header>
      <div className="contenido">
        <main>
          <section className="aviso">
            <div className="marco">
              <h2>Cuándo te conviene</h2>
              <ul>{pagina.conviene.map((c) => <li key={c}>{c}</li>)}</ul>
              <h2>Cómo lo hacemos</h2>
              <p>{pagina.explicacion}</p>
              <h2>Qué puede incluir</h2>
              <ul>{formulario.funciones[servicio.opcion].map((f) => <li key={f}>{f}</li>)}</ul>
              <h2>Cuánto cuesta</h2>
              <p>Depende de lo que necesites. Cuéntanos tu proyecto y, antes de empezar, te decimos qué haremos, cuánto cuesta y en qué orden.</p>
            </div>
          </section>
          {hechos.length > 0 && (
            <section className="proyectos todos">
              <div className="proyectos-marco">
                <div className="proyectos-titulo">
                  <h2>{hechos.length > 1 ? "Proyectos que hicimos" : "Un proyecto que hicimos"}</h2>
                </div>
                <div className="proyectos-lista">
                  {hechos.map((p, i) => <TarjetaProyecto key={p.dominio} proyecto={p} indice={i} />)}
                </div>
              </div>
            </section>
          )}
          <Proceso />
          <Contacto />
        </main>
        <Pie />
        <Flotante mensaje={servicio.mensaje} />
      </div>
    </>
  );
}
