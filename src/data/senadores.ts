import raw from "./senadores.json";

export type Voto = "En contra" | "Indeciso" | "A favor";

export type RedesSenador = {
  facebook?: string;
  twitter?: string;
  instagram?: string;
  youtube?: string;
  tiktok?: string;
};

export type Senador = {
  id: string;
  provincia: string;
  nombre: string;
  apellido: string;
  email: string;
  voto: Voto;
  bloque?: string;
  mandatoInicio?: string;
  mandatoFin?: string;
  telefono?: string;
  internos?: string;
  redes?: RedesSenador;
};

export const senadores = raw as Senador[];

export function countByVoto() {
  const contra = senadores.filter((s) => s.voto === "En contra").length;
  const indeciso = senadores.filter((s) => s.voto === "Indeciso").length;
  const favor = senadores.filter((s) => s.voto === "A favor").length;
  return { contra, indeciso, favor, total: senadores.length };
}

export function getSenadorById(id: string) {
  return senadores.find((s) => s.id === id);
}

export function senadorFotoUrl(id: string) {
  return `/senadores/${id}.jpg`;
}
