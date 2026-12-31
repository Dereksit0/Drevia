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
