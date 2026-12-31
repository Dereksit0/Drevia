import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/proyectos", "/aviso-de-privacidad"].map((ruta) => ({ url: new URL(ruta, "https://dreviasolutions.com").href }));
}
