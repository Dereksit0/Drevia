import type { NextConfig } from "next";

const config: NextConfig = {
  // Direcciones de la página anterior.
  async redirects() {
    return [
      { source: "/casos/:resto*", destination: "/proyectos", permanent: true },
      { source: "/servicios/:resto*", destination: "/#servicios", permanent: true },
      { source: "/privacidad", destination: "/aviso-de-privacidad", permanent: true },
      // Todavía no hay página de términos: cámbialo cuando exista.
      { source: "/terminos", destination: "/", permanent: false },
    ];
  },
};

export default config;
