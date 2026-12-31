import type { MetadataRoute } from "next";
import { paginasServicio } from "@/lib/paginas-servicio";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/proyectos", ...paginasServicio.map((p) => `/servicios/${p.direccion}`), "/aviso-de-privacidad"].map((ruta) => ({ url: new URL(ruta, "https://dreviasolutions.com").href }));
}
