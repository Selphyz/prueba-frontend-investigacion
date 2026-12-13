import type { ComponentType } from "react";
import Novedades, { sections as novedades } from "./contenido/novedades_ia";
import NovedadesII, { sections as novedadesII } from "./contenido/novedades_ia_2";
import Priorizacion, { sections as priorizacion } from "./contenido/priorizacion_iniciativas";
import Coordinacion, { sections as coordinacion } from "./contenido/coordinacion_iniciativa";

export type Documento = {
  slug: string;
  title: string;
  linkTitle: string;
  description: string;
  date?: string;
  sections: { id: string; title: string }[];
  Content: ComponentType;
};

export const boletin: Documento = {
  slug: "novedades-ia",
  title: "Novedades de IA: resumen de seis noticias para desarrolladores",
  linkTitle: "Novedades de IA para desarrolladores",
  description: "Modelos de programación, revisión de código, skills por MCP y agentes en la nube.",
  sections: novedades,
  Content: Novedades,
};

export const boletinII: Documento = {
  slug: "novedades-ia-2",
  title: "Novedades de IA (II): resumen de seis noticias para negocio",
  linkTitle: "Novedades de IA para negocio",
  description: "EU AI Act, control del gasto agéntico, novedades de AWS y resultados tras los pilotos.",
  sections: novedadesII,
  Content: NovedadesII,
};

export const planificacion: Documento = {
  slug: "priorizacion-iniciativas",
  title: "Priorización y planificación de iniciativas",
  linkTitle: "Priorización y planificación",
  description: "Criterios para ordenar seis iniciativas y plan de trabajo para las próximas dos semanas.",
  date: "11 de diciembre de 2026",
  sections: priorizacion,
  Content: Priorizacion,
};

export const coordinacionDeIniciativa: Documento = {
  slug: "coordinacion-iniciativa",
  title: "Coordinación de una iniciativa entre negocio y desarrollo",
  linkTitle: "Coordinación entre negocio y desarrollo",
  description: "Marco de actuación: primeras 24 horas, conversación entre equipos y seguimiento.",
  sections: coordinacion,
  Content: Coordinacion,
};

export const grupos = [
  { title: "Novedades de IA", documents: [boletin, boletinII] },
  { title: "Gestión de iniciativas", documents: [planificacion, coordinacionDeIniciativa] },
];
