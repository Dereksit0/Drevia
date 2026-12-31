import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Drevia Solutions",
    short_name: "Drevia",
    description: "Agencia de desarrollo de software en Puebla.",
    lang: "es-MX",
    start_url: "/",
    display: "browser",
    background_color: "#001A33",
    theme_color: "#001A33",
    icons: [
      { src: "/img/drevia-192.png", sizes: "192x192", type: "image/png" },
      { src: "/img/drevia-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
