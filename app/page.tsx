import type { Metadata } from "next";
import { Contacto } from "@/components/Contacto";
import { Hero } from "@/components/Hero";
import { Flotante } from "@/components/Flotante";
import { Pie } from "@/components/Pie";
import { Proceso } from "@/components/Proceso";
import { Proyectos } from "@/components/Proyectos";
import { Resenas } from "@/components/Resenas";
import { Servicios } from "@/components/Servicios";
import { contacto, servicios } from "@/lib/datos";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Nombre con el que Google presenta el sitio en los resultados.
const sitio = {
  "@type": "WebSite",
  "@id": "https://dreviasolutions.com/#sitio",
  name: "Drevia Solutions",
  alternateName: ["Drevia", "dreviasolutions.com"],
  url: "https://dreviasolutions.com/",
  inLanguage: "es-MX",
  publisher: { "@id": "https://dreviasolutions.com/#negocio" },
};

// Datos del negocio para Google. Solo lo que ya se lee en la página o en su perfil de Google.
const negocio = {
  "@type": "ProfessionalService",
  "@id": "https://dreviasolutions.com/#negocio",
  name: "Drevia Solutions",
  alternateName: "Drevia",
  description: "Agencia de desarrollo de software en Puebla.",
  url: "https://dreviasolutions.com/",
  logo: "https://dreviasolutions.com/img/drevia-512.png",
  image: "https://dreviasolutions.com/img/drevia-512.png",
  telephone: "+52 " + contacto.telefono,
  email: contacto.correo,
  address: { "@type": "PostalAddress", addressLocality: "Puebla", addressRegion: "Puebla", addressCountry: "MX" },
  areaServed: ["Puebla", "San Pedro Cholula"].map((name) => ({ "@type": "City", name })),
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [sitio, negocio] }).replace(/</g, "\\u003c") }} />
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
        <Flotante mensaje="quiero cotizar un proyecto." />
      </div>
    </>
  );
}
