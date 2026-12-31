import { Carrusel } from "./Carrusel";
import { Navegacion } from "./Navegacion";
import { Pixeles } from "./Pixeles";

export function Hero() {
  return (
    <header id="inicio" className="hero">
      {/* Los cubos son lo más grande que se ve al entrar: se piden antes que las capturas. */}
      <link rel="preload" as="image" href="/img/cubos-hero-borde-celular.webp" media="(max-width: 767px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/img/cubos-hero-borde.webp" media="(min-width: 768px)" fetchPriority="high" />
      <div className="hero-borde" aria-hidden="true">
        <Pixeles borde="hero" desfase={0} desfaseCelular={-420} />
      </div>
      <img className="cubo cubo-1" src="/img/cubo-cian.webp" alt="" aria-hidden="true" />
      <img className="cubo cubo-2" src="/img/cubo-noche.webp" alt="" aria-hidden="true" />
      <img className="cubo cubo-3" src="/img/cubo-brillo.webp" alt="" aria-hidden="true" />
      <div className="hero-capa">
        <Navegacion />
        <div className="hero-texto">
          <h1>
            Páginas <span className="solo-grande">web, tiendas </span>y sistemas que hacen crecer tu negocio.
          </h1>
          <p className="solo-grande">Somos Drevia, agencia de desarrollo de software en Puebla. Diseñamos y programamos lo que tu negocio necesita.</p>
          <p className="solo-celular">Agencia de software en Puebla. Diseñamos y programamos lo que necesitas.</p>
          <div className="hero-botones">
            <a className="px btn boton" href="#contacto">Cotizar mi proyecto</a>
            <a className="px ghost boton boton-noche" href="/proyectos">Ver proyectos</a>
          </div>
        </div>
        <Carrusel />
        <div className="hero-hablemos">
          <a className="px btn" href="#contacto">Hablemos de tu proyecto</a>
        </div>
        <div className="hero-aire" aria-hidden="true" />
      </div>
    </header>
  );
}
