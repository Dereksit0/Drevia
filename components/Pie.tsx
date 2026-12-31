import { IconoCorreo, IconoFacebook, IconoInstagram, LogoWhatsApp } from "./Iconos";
import { contacto, servicios } from "@/lib/datos";
import { rutaServicio } from "@/lib/paginas-servicio";

export function Pie() {
  return (
    <footer className="pie">
      <div className="marco">
        <div className="pie-arriba">
          <div className="pie-marca">
            <img src="/img/logo.webp" alt="Drevia Solutions" width={1085} height={265} />
            <p>Puebla, México</p>
          </div>
          <div className="pie-servicios">
            <strong>Servicios</strong>
            <div>
              {servicios.map((s) => (
                <a key={s.icono} href={rutaServicio(s.icono)}>
                  <span className="solo-grande">{s.nombre}</span>
                  <span className="solo-celular">{s.corto}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="pie-contacto">
            <strong>Contacto</strong>
            <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a>
            <div className="pie-redes">
              <a className="px" href={`https://wa.me/${contacto.whatsapp}`} aria-label="WhatsApp de Drevia"><LogoWhatsApp /></a>
              <a className="px" href={`mailto:${contacto.correo}`} aria-label="Enviar un correo a Drevia"><IconoCorreo /></a>
              <a className="px" href={contacto.instagram} aria-label="Instagram de Drevia"><IconoInstagram /></a>
              <a className="px" href={contacto.facebook} aria-label="Facebook de Drevia"><IconoFacebook /></a>
            </div>
          </div>
        </div>
        <div className="pie-abajo">
          <span>© 2026 Drevia Solutions</span>
          <a href="/aviso-de-privacidad">Aviso de privacidad</a>
        </div>
      </div>
    </footer>
  );
}
