import type { Senador } from "@/data/senadores";

export const ASUNTO =
  "Voto en contra de la Ley de Inviolabilidad de la Propiedad Privada — 6/8";

export const MENSAJE_BASE = `Senador/a {APELLIDO}:

Le escribo como argentino para exigirle su voto en contra de la Ley de Inviolabilidad de la Propiedad Privada, que el Senado trata este jueves.

Usted no es dueño de la tierra argentina, es su representante. Y representar significa defenderla, no rematarla. Este proyecto promueve la extranjerización de tierras rurales, entregando nuestra soberanía. Ya hay departamentos del país donde más de la mitad del suelo está en manos extranjeras — este proyecto no lo corrige, lo profundiza.

No hay ambigüedad posible en este voto. Votar a favor es entregar soberanía nacional a cambio de nada, y quien lo haga pasará a la historia como lo que es: un traidor a la patria.

Espero que esté a la altura del cargo que ocupa. Su voto quedará registrado, y también en nuestra memoria.

— {NOMBRE}, {PROVINCIA}`;

export function buildMensaje(
  senador: Senador,
  nombre: string,
  provincia: string,
) {
  const n = nombre.trim() || "[Tu nombre]";
  const p = provincia.trim() || "[Tu provincia]";
  return MENSAJE_BASE.replaceAll("{APELLIDO}", senador.apellido)
    .replaceAll("{NOMBRE}", n)
    .replaceAll("{PROVINCIA}", p);
}

export function gmailComposeUrl(senador: Senador, cuerpo: string) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: senador.email,
    su: ASUNTO,
    body: cuerpo,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function mailtoUrl(senador: Senador, cuerpo: string) {
  return `mailto:${senador.email}?subject=${encodeURIComponent(ASUNTO)}&body=${encodeURIComponent(cuerpo)}`;
}
