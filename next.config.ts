import type { NextConfig } from "next";
import { paginasServicio } from "./lib/paginas-servicio";

const actuales = paginasServicio.map((p) => `${p.direccion}$`).join("|");

const config: NextConfig = {
  // Direcciones de la página anterior.
  async redirects() {
    return [
      { source: "/casos/:resto*", destination: "/proyectos", permanent: true },
      { source: "/servicios/ecommerce", destination: "/servicios/tiendas-en-linea", permanent: true },
      { source: "/servicios/desarrollos-a-medida", destination: "/servicios/sistemas-a-la-medida", permanent: true },
      { source: "/servicios", destination: "/#servicios", permanent: true },
      // Cualquier otra dirección vieja de servicios que ya no existe.
      { source: `/servicios/:viejo((?!${actuales}).*)`, destination: "/#servicios", permanent: true },
      { source: "/privacidad", destination: "/aviso-de-privacidad", permanent: true },
      // Todavía no hay página de términos: cámbialo cuando exista.
      { source: "/terminos", destination: "/", permanent: false },
    ];
  },
};

export default config;
