import type { Metadata } from "next";
import { Navegacion } from "@/components/Navegacion";
import { Pie } from "@/components/Pie";
import { contacto } from "@/lib/datos";

export const metadata: Metadata = {
  alternates: { canonical: "/aviso-de-privacidad" },
  title: "Aviso de privacidad | Drevia Solutions",
  description: "Qué datos personales recibe Drevia Solutions, para qué los usa y cómo puedes ejercer tus derechos.",
};

export default function AvisoDePrivacidad() {
  const correo = <a href={`mailto:${contacto.correo}`}>{contacto.correo}</a>;
  return (
    <>
      <header className="interior-cabeza">
        <Navegacion />
        <div className="marco">
          <h1>Aviso de privacidad</h1>
          <p>Última actualización: 30 de diciembre de 2026.</p>
        </div>
      </header>
      <main className="aviso">
        <div className="marco">
          <h2>Quién es responsable de tus datos</h2>
          <p>Derek Ramírez Enríquez, persona física con el nombre comercial Drevia Solutions, agencia de desarrollo de software en Puebla, México, es responsable del uso y la protección de los datos personales que nos compartes. Para cualquier tema de privacidad escríbenos a {correo} o por WhatsApp al {contacto.telefono}.</p>

          <h2>Qué datos recibimos</h2>
          <ul>
            <li>Tu nombre.</li>
            <li>Tu número de WhatsApp.</li>
            <li>El nombre y el giro de tu negocio y, si la compartes, tu página o tus redes.</li>
            <li>Los datos de tu proyecto: el servicio que te interesa, qué quieres lograr, qué debe incluir, qué tienes listo, para cuándo lo necesitas y cuánto piensas invertir.</li>
          </ul>
          <p>No pedimos datos personales sensibles, como los de salud, ni datos bancarios. Te pedimos no incluirlos en tus respuestas.</p>

          <h2>Cómo los recibimos</h2>
          <p>El formulario de esta página no guarda tus datos en una base de datos nuestra. Al enviarlo se abre WhatsApp con tu mensaje escrito, y lo recibimos solo si tú lo mandas. También podemos recibir tus datos si nos escribes por correo o por redes sociales.</p>

          <h2>Para qué los usamos</h2>
          <ul>
            <li>Responder tu solicitud y resolver tus dudas.</li>
            <li>Preparar tu cotización.</li>
            <li>Dar seguimiento al proyecto si decides contratarnos.</li>
          </ul>
          <p>No los usamos para mandarte publicidad ni para fines distintos a estos. Si eso cambia, te pediremos tu consentimiento antes.</p>

          <h2>Con quién los compartimos</h2>
          <p>No vendemos tus datos ni los transferimos a terceros sin tu consentimiento, salvo cuando la ley lo permita o una autoridad competente lo requiera.</p>
          <p>Para comunicarnos usamos servicios de otras empresas, como WhatsApp y Gmail, y esta página está alojada en Vercel. Cada uno trata la información según su propio aviso de privacidad.</p>

          <h2>Cookies y datos técnicos</h2>
          <p>Esta página no usa cookies de publicidad ni herramientas de análisis. Como cualquier sitio, el servicio de alojamiento puede registrar datos técnicos de tu visita, por ejemplo la dirección IP y el tipo de navegador, para que la página funcione y sea segura.</p>

          <h2>Cuánto tiempo los conservamos</h2>
          <p>Conservamos tus datos el tiempo necesario para atender tu solicitud, dar seguimiento a tu proyecto y cumplir con nuestras obligaciones legales. Después los eliminamos.</p>

          <h2>Tus derechos</h2>
          <p>Puedes pedirnos acceder a tus datos, corregirlos, cancelarlos u oponerte a que los usemos (derechos ARCO). También puedes retirar tu consentimiento o limitar el uso de tus datos.</p>
          <p>Escríbenos a {correo} con:</p>
          <ul>
            <li>Tu nombre y un medio para responderte.</li>
            <li>Un documento que acredite tu identidad o, en su caso, la de tu representante.</li>
            <li>El derecho que quieres ejercer y los datos a los que se refiere.</li>
            <li>Si pides una corrección, el dato correcto y el documento que lo respalde.</li>
          </ul>
          <p>Te responderemos en un máximo de 20 días hábiles. Si tu solicitud procede, la haremos efectiva dentro de los 15 días hábiles siguientes. Si el caso lo justifica, cada plazo puede ampliarse una sola vez por un periodo igual. El trámite es gratuito; solo podrían cobrarse gastos de envío o de copias.</p>
          <p>Si consideras que no atendimos bien tu solicitud, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno dentro de los 15 días siguientes a nuestra respuesta.</p>

          <h2>Cambios a este aviso</h2>
          <p>Si cambiamos este aviso, publicaremos la nueva versión en esta página con su fecha de actualización.</p>
        </div>
      </main>
      <Pie />
    </>
  );
}
