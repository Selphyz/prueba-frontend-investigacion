export const sections = [
  {
    "id": "seccion-1",
    "title": "Criterio"
  },
  {
    "id": "seccion-2",
    "title": "Priorización"
  },
  {
    "id": "seccion-3",
    "title": "Información necesaria para afinar"
  },
  {
    "id": "seccion-4",
    "title": "Plan de dos semanas"
  }
];

export default function Contenido() {
  return (
    <>
      <h2 id="seccion-1">Criterio</h2>
      <p>Se ordena por: <strong>(A)</strong> urgencia real (fechas y plazos vigentes), <strong>(B)</strong> impacto y riesgo de no actuar, <strong>(C)</strong> bloqueo a otras personas o iniciativas, y <strong>(D)</strong> esfuerzo, solo como desempate. Priorizar no es secuenciar: tareas pequeñas pueden hacerse en paralelo, y si la iniciativa 6 resulta bloquear a otros equipos, debe subir de posición.</p>
      <h2 id="seccion-2">Priorización</h2>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Priorización"><table>
      <thead><tr><th scope="col"><strong>Pos.</strong></th><th scope="col"><strong>Iniciativa</strong></th><th scope="col"><strong>Por qué esta posición</strong></th><th scope="col"><strong>Esfuerzo</strong></th></tr></thead><tbody>
      <tr><th scope="row">1</th><td>Guía de onboarding (lunes 14)</td><td>Única con fecha fija e inminente; sin ella, los nuevos entran sin contexto. Entregar versión mínima.</td><td>Medio</td></tr>
      <tr><th scope="row">2</th><td>Corregir documentación crítica</td><td>Errores ya detectados en producto crítico; riesgo de decisiones erróneas.</td><td>Medio</td></tr>
      <tr><th scope="row">3</th><td>Mejora de herramienta interna</td><td>Impacto alto en 4 equipos; el coste está en coordinación, así que empezar por requisitos.</td><td>Alto</td></tr>
      <tr><th scope="row">4</th><td>Seguimiento de iniciativa retrasada</td><td>Barata de activar y puede desbloquear a otras; el coste crece si se alarga.</td><td>Bajo-medio</td></tr>
      <tr><th scope="row">5</th><td>Newsletter mensual IA</td><td>Valor interno, sin fecha ni bloqueos; puede planificarse para enero.</td><td>Medio</td></tr>
      <tr><th scope="row">6</th><td>Artículo para Medium</td><td>Sin fecha ni compromiso; visibilidad externa, no operativa.</td><td>Medio</td></tr>
      </tbody></table></div>
      <h2 id="seccion-3">Información necesaria para afinar</h2>
      <ul>
      <li><strong>Onboarding:</strong> contenido mínimo del primer día, revisor y si hay versión aceptable para el lunes.</li>
      <li><strong>Documentación:</strong> número y severidad de errores, riesgo operativo inmediato y dueño del producto.</li>
      <li><strong>Herramienta:</strong> petición original de negocio, cambios concretos, equipos afectados y fecha de negocio.</li>
      <li><strong>Iniciativa retrasada:</strong> validaciones pendientes, a quién corresponden, desde cuándo y plazo comprometido.</li>
      <li><strong>Newsletter y artículo:</strong> si hay compromisos externos con fecha.</li>
      <li><strong>Transversal:</strong> capacidad real del equipo y quién decide en caso de conflicto.</li>
      </ul>
      <h2 id="seccion-4">Plan de dos semanas</h2>
      <p>Hoy es viernes 11 de diciembre. La semana del 21 al 24 tendrá probablemente menos capacidad.</p>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Plan de dos semanas"><table>
      <thead><tr><th scope="col"><strong>Cuándo</strong></th><th scope="col"><strong>Actividades</strong></th></tr></thead><tbody>
      <tr><th scope="row"><strong>Vie 11</strong></th><td>Definir el mínimo viable del onboarding. Pedir datos de la iniciativa 6.</td></tr>
      <tr><th scope="row"><strong>Lun 14</strong></th><td>Entregar onboarding v1 (accesos, contactos, primeros pasos). Triaje de errores de la 2 por severidad. Enviar a stakeholders de la 6 la lista de validaciones pendientes con fechas.</td></tr>
      <tr><th scope="row"><strong>Mar 15 – Jue 17</strong></th><td>Corregir y publicar errores críticos de la 2. Sesión de una hora con los 4 equipos para requisitos de la 3. Escalar validaciones bloqueadas de la 6.</td></tr>
      <tr><th scope="row"><strong>Vie 18</strong></th><td>Revisión semanal. Preguntar a los nuevos qué les ha faltado en la guía.</td></tr>
      <tr><th scope="row"><strong>Sem. 21 – 24</strong></th><td><strong>3:</strong> cerrar alcance y plan de cambios. <strong>2:</strong> corregir errores restantes y validar con usuarios. <strong>1:</strong> incorporar feedback de nuevos miembros. <strong>4:</strong> seguimiento semanal hasta cerrar validaciones. <strong>5 y 6:</strong> solo formato de la newsletter para enero y esquema del artículo, máximo dos horas a la semana.</td></tr>
      </tbody></table></div>
    </>
  );
}
