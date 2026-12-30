import { Contacto } from "@/components/Contacto";
import { Hero } from "@/components/Hero";
import { IconoWhatsApp } from "@/components/Iconos";
import { Pie } from "@/components/Pie";
import { Proceso } from "@/components/Proceso";
import { Proyectos } from "@/components/Proyectos";
import { Resenas } from "@/components/Resenas";
import { Servicios } from "@/components/Servicios";
import { whatsapp } from "@/lib/datos";

export default function Inicio() {
  return (
    <>
      <Hero />
      <div className="contenido">
        <main>
          <Proyectos />
          <Servicios />
          <Proceso />
          <Resenas />
          <Contacto />
        </main>
        <Pie />
        <div className="fijo-celular">
          <a className="px btn boton-ancho" href={whatsapp("quiero cotizar un proyecto.")}>
            <IconoWhatsApp />
            Cotizar por WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
