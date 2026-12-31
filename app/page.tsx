import type { Metadata } from "next";
import { Contacto } from "@/components/Contacto";
import { Hero } from "@/components/Hero";
import { FijoCelular } from "@/components/FijoCelular";
import { Pie } from "@/components/Pie";
import { Proceso } from "@/components/Proceso";
import { Proyectos } from "@/components/Proyectos";
import { Resenas } from "@/components/Resenas";
import { Servicios } from "@/components/Servicios";
import { contacto, servicios } from "@/lib/datos";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Datos del negocio para Google. Solo lo que ya se lee en la página.
const negocio = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://dreviasolutions.com/#negocio",
  name: "Drevia Solutions",
  description: "Agencia de desarrollo de software en Puebla.",
  url: "https://dreviasolutions.com",
  logo: "https://dreviasolutions.com/img/logo.png",
  image: "https://dreviasolutions.com/img/logo.png",
  telephone: "+52 " + contacto.telefono,
  email: contacto.correo,
  address: { "@type": "PostalAddress", addressLocality: "Puebla", addressRegion: "Puebla", addressCountry: "MX" },
  sameAs: [contacto.instagram, contacto.facebook],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios",
    itemListElement: servicios.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.nombre, description: s.texto } })),
  },
};

export default function Inicio() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(negocio).replace(/</g, "\\u003c") }} />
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
        <FijoCelular />
      </div>
    </>
  );
}
