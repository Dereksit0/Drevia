const pixel = {
  atras: "M6 1h2v2H6zM4 3h2v2H4zM2 5h2v1H2zM4 6h2v2H4zM6 8h2v2H6z",
  adelante: "M3 1h2v2H3zM5 3h2v2H5zM7 5h2v1H7zM5 6h2v2H5zM3 8h2v2H3z",
  pausa: "M2 1h3v9H2zM6 1h3v9H6z",
  reanudar: "M2 1h2v9H2zM4 2h2v7H4zM6 3h2v5H6zM8 4h1v3H8z",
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
