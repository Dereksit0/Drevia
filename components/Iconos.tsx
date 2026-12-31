const pixel = {
  atras: "M6 1h2v2H6zM4 3h2v2H4zM2 5h2v1H2zM4 6h2v2H4zM6 8h2v2H6z",
  adelante: "M3 1h2v2H3zM5 3h2v2H5zM7 5h2v1H7zM5 6h2v2H5zM3 8h2v2H3z",
  pausa: "M2 1h3v9H2zM6 1h3v9H6z",
  reanudar: "M2 1h2v9H2zM4 2h2v7H4zM6 3h2v5H6zM8 4h1v3H8z",
  sonido: "M1 4h2v3H1zM3 3h1v5H3zM4 2h1v7H4zM6 4h1v3H6zM8 3h1v5H8z",
  mudo: "M1 4h2v3H1zM3 3h1v5H3zM4 2h1v7H4zM6 4h1v1H6zM7 5h1v1H7zM8 4h1v1H8zM6 6h1v1H6zM8 6h1v1H8z",
  subtitulos: "M0 2h11v1H0zM0 8h11v1H0zM0 3h1v5H0zM10 3h1v5h-1zM2 4h3v1H2zM2 5h1v1H2zM2 6h3v1H2zM6 4h3v1H6zM6 5h1v1H6zM6 6h3v1H6z",
  ampliar: "M1 1h3v1H1zM1 2h1v2H1zM7 1h3v1H7zM9 2h1v2H9zM1 7h1v3H1zM2 9h2v1H2zM9 7h1v3H9zM7 9h2v1H7z",
  menu: "M1 2h9v1H1zM1 5h9v1H1zM1 8h9v1H1z",
};

export function IconoPixel({ nombre }: { nombre: keyof typeof pixel }) {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 11 11" fill="currentColor" shapeRendering="crispEdges">
      <path d={pixel[nombre]} />
    </svg>
  );
}

export function IconoWhatsApp() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20l1.4-4.2A8.5 8.5 0 1 1 8.6 19z" />
    </svg>
  );
}

export function LogoWhatsApp() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function IconoCorreo() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="M3 7l9 6.5L21 7" />
    </svg>
  );
}

export function IconoInstagram() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7h.01" strokeLinecap="round" />
    </svg>
  );
}

export function IconoFacebook() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 3h-2a4 4 0 0 0-4 4v14M7 12h8" />
    </svg>
  );
}

export function Estrella() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="#00A9C6">
      <path d="M10 1.2l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L10 15.1 4.6 18l1.1-6.1L1.2 7.6l6.1-.8z" />
    </svg>
  );
}
