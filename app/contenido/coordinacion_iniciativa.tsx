export const sections = [
  {
    "id": "seccion-1",
    "title": "1. Primeras 24 horas"
  },
  {
    "id": "seccion-2",
    "title": "2. Orden de la conversación"
  },
  {
    "id": "seccion-3",
    "title": "3. Documentos y sesiones de seguimiento"
  }
];

export default function Contenido() {
  return (
    <>
      <h2 id="seccion-1">1. Primeras 24 horas</h2>
      <ol>
      <li><strong>Reunir a los responsables</strong> de ambos lados en una sesión corta (30–45 min): sponsor de negocio, líder técnico y product owner.</li>
      <li><strong>Separar lo conocido de lo pendiente</strong>: qué está definido, qué no, qué depende de qué y qué bloquea.</li>
      <li><strong>Pedir a negocio el objetivo, no la fecha</strong>: qué problema resolver, qué pasa si no se entrega y cuál sería un primer valor útil.</li>
      <li><strong>Pedir a desarrollo estimaciones por rangos y dependencia</strong>: «si X llega el día Y, el trabajo tarda entre A y B».</li>
      <li><strong>Identificar bloqueos reales</strong>, asignando a cada uno una persona dueña y una fecha de respuesta.</li>
      <li><strong>Proponer un primer corte de alcance</strong> (MVP o fase 1) entregable sin esperar a las dependencias bloqueadas; el resto pasa a fase 2.</li>
      <li><strong>Enviar un mensaje conjunto</strong> con objetivo, decisiones tomadas y fecha de la siguiente revisión.</li>
      </ol>
      <h2 id="seccion-2">2. Orden de la conversación</h2>
      <ol>
      <li><strong>Objetivo y «para qué».</strong> Negocio explica el problema y el valor; desarrollo pregunta por alcance. Se cierra con una frase de objetivo que ambos firman.</li>
      <li><strong>Alcance y dependencias.</strong> Cada requisito se marca como <em>definido</em>, <em>pendiente</em> o <em>fuera de alcance</em>. Negocio decide prioridades frente a la fecha.</li>
      <li><strong>Compromiso condicionado.</strong> «Si se cumplen estas condiciones, entregamos esto en esta fecha», revisado periódicamente.</li>
      </ol>
      <p><strong>Reglas:</strong> hablar de <em>trade-offs</em> («A en tres semanas o A+B en seis»); no dar fechas sin supuestos explícitos; no reducir fechas sin reducir alcance; separar el debate de prioridades del debate de estimaciones; dejar por escrito cada decisión y su responsable.</p>
      <h2 id="seccion-3">3. Documentos y sesiones de seguimiento</h2>
      <h3>Documentos</h3>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Documentos"><table>
      <tbody>
      <tr><th scope="row">Acta de inicio (charter)</th><td>Objetivo, métricas de éxito, alcance inicial, fuera de alcance, responsables y criterios de decisión.</td></tr>
      <tr><th scope="row">Registro de definiciones abiertas</th><td>Preguntas de negocio o técnicas sin respuesta, con dueño y fecha límite.</td></tr>
      <tr><th scope="row">Mapa de dependencias</th><td>Qué depende de qué, dueño, estado (bloqueado, en curso, listo) y fecha de desbloqueo.</td></tr>
      <tr><th scope="row">Backlog por fases</th><td>MVP, fase 2 e ideas; cada ítem con criterio de «terminado».</td></tr>
      <tr><th scope="row">Registro de decisiones</th><td>Qué se decidió, cuándo, quién y qué alternativas se descartaron.</td></tr>
      <tr><th scope="row">Registro de riesgos</th><td>Probabilidad, impacto, mitigación y dueño.</td></tr>
      <tr><th scope="row">Escenarios de fecha</th><td>Alcance, fecha estimada y supuestos para cada escenario; herramienta clave para negociar.</td></tr>
      </tbody></table></div>
      <h3>Sesiones</h3>
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Sesiones"><table>
      <tbody>
      <tr><th scope="row">Kickoff de alineación (una vez)</th><td>Objetivo, alcance y dependencias.</td></tr>
      <tr><th scope="row">Revisión de bloqueos (2 veces/semana, 15 min)</th><td>Solo dependencias y definiciones pendientes.</td></tr>
      <tr><th scope="row">Seguimiento semanal (30 min)</th><td>Avance frente al plan, riesgos nuevos y decisiones necesarias; negocio y desarrollo presentes.</td></tr>
      <tr><th scope="row">Revisión de alcance (cada 2 semanas)</th><td>Negocio decide qué entra y qué sale según el avance real.</td></tr>
      <tr><th scope="row">Retrospectiva de fase (al cerrar)</th><td>Qué funcionó en la coordinación y qué cambiar.</td></tr>
      </tbody></table></div>
    </>
  );
}
