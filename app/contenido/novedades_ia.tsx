export const sections = [
  {
    "id": "seccion-1",
    "title": "Google Antigravity y Gemini 4 Neon"
  },
  {
    "id": "seccion-2",
    "title": "Modelos MAI Code 2, Ergo y GPT-6.2 Astra / Sol"
  },
  {
    "id": "seccion-3",
    "title": "AWS Project C2 y revisión multiagente en GitHub Copilot"
  },
  {
    "id": "seccion-4",
    "title": "Skills distribuidas mediante servidores MCP"
  },
  {
    "id": "seccion-5",
    "title": "Claude Managed Agents en AWS Bedrock y herramientas de Google"
  },
  {
    "id": "seccion-6",
    "title": "Modelos de ciberseguridad: GPT-6.2 Cyber, Claude Fable 5.2 y Mythos 5.2"
  }
];

export default function Contenido() {
  return (
    <>
      <p>Este documento recopila lo más importante de seis bloques de noticias recientes. Cada noticia incluye su titular, las fuentes consultadas (anuncios oficiales, changelogs o medios especializados) y un resumen breve. Cuando las fuentes no coinciden en un dato, se indica en el resumen.</p>
      <h2 id="seccion-1">Google Antigravity y Gemini 4 Neon</h2>
      <h3>Gemini 4 Neon llega a Google Antigravity y lidera los leaderboards</h3>
      <p><strong>Fuentes:</strong></p>
      <ul>
      <li><a href="https://antigravity.google/blog/gemini-4-neon-in-google-antigravity/">Anuncio oficial en el blog de Antigravity</a></li>
      <li><a href="https://thenewstack.io/gemini-neon-antigravity-harness/">The New Stack: Gemini Neon y el harness de Antigravity</a></li>
      <li><a href="https://officechai.com/ai/gemini-4-neon-places-ahead-of-gemini-4-carbon-on-artificial-analysis-intelligence-index-becomes-googles-top-model/">OfficeChai: posición en el Artificial Analysis Intelligence Index</a></li>
      </ul>
      <p><strong>Resumen:</strong> Google incorpora Gemini 4 Neon a Antigravity, entre Carbon e Hydrogen, como modelo por defecto para los planes que lo incluyen. Ofrece cuatro niveles de razonamiento, 512K tokens de contexto y un modo Orquestador. Google lo sitúa tercero en el Artificial Analysis Index y segundo en Agent Arena, aunque las fuentes no coinciden en el ranking. Su resultado en SWE-sweep sube del 12,8 % al 39,0 % dentro de Antigravity.</p>
      <h2 id="seccion-2">Modelos MAI Code 2, Ergo y GPT-6.2 Astra / Sol</h2>
      <h3>Microsoft lanza los modelos MAI Code 2 y MAI Code 2 Flash</h3>
      <p><strong>Fuentes:</strong></p>
      <ul>
      <li><a href="https://www.infoworld.com/article/4250152/microsoft-launches-mai-code-2-models-to-challenge-openai-and-anthropic-in-ai-coding.html">InfoWorld: Microsoft lanza MAI Code 2</a></li>
      <li><a href="https://thenewstack.io/microsoft-mai-code-2/">The New Stack: MAI Code 2</a></li>
      <li><a href="https://www.digitaltrends.com/computing/microsofts-new-ai-coder-is-gunning-for-claude-and-chatgpt-its-coming-with-a-price-advantage">Digital Trends: precio y posicionamiento</a></li>
      </ul>
      <p><strong>Resumen:</strong> Microsoft lanza MAI Code 2, modelo de programación solo por API, y MAI Code 2 Flash, más barato para tareas de alto volumen. Se orienta a depuración y cambios en varios archivos, y está disponible en GitHub Copilot. Según Microsoft, logra un 63,2 % de acierto a 0,31 dólares por tarea, frente al 65,3 % de Claude Opus 5.5 a 6,31 dólares; son datos del fabricante. La fecha de lanzamiento varía entre fuentes.</p>
      <h3>AWS presenta Ergo, un modelo abierto para ingeniería de software</h3>
      <p><strong>Fuentes:</strong></p>
      <ul>
      <li><a href="https://aws.amazon.com/pt/products/ergo/">Página oficial de AWS sobre Ergo</a></li>
      <li><a href="https://www.bankinfosecurity.com/aws-enters-open-weight-ai-race-ergo-a-33559">BankInfoSecurity: AWS entra en la carrera de modelos abiertos con Ergo</a></li>
      <li><a href="https://techjacksolutions.com/ai-tools/aws/amazon-ergo/">TechJack Solutions: uso en Bedrock</a></li>
      </ul>
      <p><strong>Resumen:</strong> Ergo es el modelo abierto de AWS para ingeniería de software y trabajo agéntico, lanzado el 1 de diciembre de 2026. Se usa como modelo gestionado en Amazon Bedrock o se descarga desde Hugging Face, con licencia comercial. Cuesta 1 dólar por millón de tokens de entrada y 3 de salida. En Bedrock se invoca mediante perfiles de inferencia; las fuentes no coinciden en el ID exacto.</p>
      <h3>OpenAI lanza GPT-6.2 Astra y GPT-6.2 Sol</h3>
      <p><strong>Fuentes:</strong></p>
      <ul>
      <li><a href="https://openai.com/index/introducing-gpt-6-2-astra-sol">Anuncio oficial de OpenAI</a></li>
      <li><a href="https://www.marktechpost.com/2026/11/17/openai-gpt-6-2-astra-sol-release/">MarkTechPost: lanzamiento de GPT-6.2 Astra y Sol</a></li>
      <li><a href="https://letsdatascience.com/news/openai-launches-gpt-62-astra-frontier-model-and-gpt-62-sol-ccad09ba">Let&apos;s Data Science: modelo frontera y modelo económico</a></li>
      </ul>
      <p><strong>Resumen:</strong> OpenAI lanza GPT-6.2 Astra, su modelo de máxima capacidad para trabajo profesional complejo, y GPT-6.2 Sol, más económico para el uso diario. Astra lidera los modelos probados por OpenAI en GDPval v2, y Sol queda a 0,5 puntos de Astra en FrontierCode 2.0 a una quinta parte del coste. Astra cuesta 8 y 40 dólares por millón de tokens (entrada y salida); Sol, 2 y 10. Las cifras son de OpenAI.</p>
      <h2 id="seccion-3">AWS Project C2 y revisión multiagente en GitHub Copilot</h2>
      <h3>Amazon Web Services presenta Project C2 para detectar errores difíciles</h3>
      <p><strong>Fuentes:</strong></p>
      <ul>
      <li><a href="https://www.aboutamazon.com/md/news/aws/aws-project-c2-finds-bugs-ai-models-miss">AboutAmazon: Project C2 encuentra errores que los modelos de IA no detectan</a></li>
      <li><a href="https://www.constellationr.com/insights/news/aws-launches-project-c2-melds-automated-reasoning-and-bug-hunting">Constellation Research: AWS lanza Project C2</a></li>
      </ul>
      <p><strong>Resumen:</strong> AWS anuncia Project C2 en re:Invent 2026: combina modelos de lenguaje con razonamiento automatizado para encontrar errores raros de concurrencia que los modelos de frontera suelen pasar por alto. Según AWS, ha hallado más de 800 errores en 22 proyectos de código abierto. Está en acceso anticipado por solicitud, sin disponibilidad general. Las fuentes dan fechas distintas (30 de noviembre o 3 de diciembre).</p>
      <h3>GitHub Copilot usa un sistema multiagente para revisar código</h3>
      <p><strong>Fuentes:</strong></p>
      <ul>
      <li><a href="https://github.blog/ai-and-ml/github-copilot/more-agents-fewer-blind-spots-inside-github-copilot-code-review/">Blog de GitHub: arquitectura de la revisión de código de Copilot</a></li>
      <li><a href="https://docs.github.com/en/copilot/code-review">Documentación oficial de Copilot code review</a></li>
      </ul>
      <p><strong>Resumen:</strong> GitHub sustituye el revisor único por varios revisores independientes cuyos hallazgos combina un agente de agregación. La razón: un agente que detecta un error con un 60 % de probabilidad puede acertar en una pasada y fallar en la siguiente. Otros agentes clasifican la gravedad y comprueban si el comentario fue atendido. Lee instrucciones de CLAUDE.md, GEMINI.md y REVIEW.md, y está disponible en todos los planes de pago.</p>
      <h2 id="seccion-4">Skills distribuidas mediante servidores MCP</h2>
      <h3>Los servidores MCP ya pueden distribuir skills</h3>
      <p><strong>Fuentes:</strong></p>
      <ul>
      <li><a href="https://modelcontextprotocol.io/extensions/skills/overview">Especificación oficial: Skills over MCP</a></li>
      <li><a href="https://modelcontextprotocol.io/seps/2640">SEP-2640: propuesta de extensión de skills</a></li>
      </ul>
      <p><strong>Resumen:</strong> La extensión Skills over MCP permite que un servidor MCP exponga skills (carpetas con un <code>SKILL.md</code> y sus archivos de apoyo) con los recursos que MCP ya tiene. Los clientes las listan con <code>skills/list</code>, obtienen sus metadatos con <code>skills/get</code> y leen su contenido mediante URIs <code>skill://</code>. Incluye límites de seguridad: 512 archivos y 16 MiB por skill. La propuesta SEP-2640 es final desde el 13 de septiembre de 2026.</p>
      <h2 id="seccion-5">Claude Managed Agents en AWS Bedrock y herramientas de Google</h2>
      <h3>Claude Managed Agents llega a Amazon Bedrock</h3>
      <p><strong>Fuentes:</strong></p>
      <ul>
      <li><a href="https://claude.com/blog/claude-managed-agents-for-amazon-bedrock">Anthropic: Claude Managed Agents para Amazon Bedrock</a></li>
      <li><a href="https://docs.aws.amazon.com/bedrock/latest/userguide/claude-managed-agents-bedrock.md">Guía de usuario de AWS Bedrock</a></li>
      <li><a href="https://unite.ai/anthropic-launches-claude-managed-agents-beta-on-amazon-bedrock">Unite.ai: lanzamiento en Bedrock</a></li>
      </ul>
      <p><strong>Resumen:</strong> Los agentes gestionados de Claude llegan a Amazon Bedrock en vista previa pública (algunos medios dicen beta). AWS opera el servicio y los datos (prompts, salidas, memoria y sesiones) se quedan dentro de AWS. No hay cargo adicional por Managed Agents: se paga el uso normal de Claude en Bedrock. Limitaciones de la vista previa: Enterprise Frontier Safeguards no cubre sus sesiones y la cobertura HIPAA BAA es parcial.</p>
      <h3>Google publica Android CLI 1.0 para agentes de programación</h3>
      <p><strong>Fuentes:</strong></p>
      <ul>
      <li><a href="https://android-developers.googleblog.com/2026/05/android-cli-stable-1-0-agent-development.html">Blog de Android Developers: Android CLI 1.0</a></li>
      <li><a href="https://developer.android.com/blog/posts/android-cli-now-stable-1-accelerate-developing-for-android-using-any-agent">Android Developers: versión estable 1.0</a></li>
      </ul>
      <p><strong>Resumen:</strong> Android CLI llegó a la versión estable 1.0 el 19 de mayo de 2026, así que no es una novedad de diciembre. Permite a cualquier agente trabajar con proyectos Android: Gemini en Android Studio, Antigravity 2.0 o agentes de terceros como Claude Code o Codex. Incluye un comando <code>android studio</code> para acceder a búsquedas de declaraciones y usos, y <em>Journeys</em>, descripciones en lenguaje natural de flujos de usuario. Se instala con apt-get, winget o Homebrew.</p>
      <h3>Google Labs presenta Stitch Loop, un agente que mejora productos tras su lanzamiento</h3>
      <p><strong>Fuentes:</strong></p>
      <ul>
      <li><a href="https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-loop/">Blog de Google: Introducing Stitch Loop</a></li>
      </ul>
      <p><strong>Resumen:</strong> Stitch Loop, anunciado el 18 de noviembre de 2026 como experimento de Google Labs, vigila métricas en vivo y propone mejoras de código tras lanzar una función. Prueba los cambios en un entorno aislado y abre pull requests que requieren aprobación; nunca fusiona su propio trabajo. Es solo por lista de espera, con prioridad para AI Ultra, sin precio ni fecha de disponibilidad general.</p>
      <h2 id="seccion-6">Modelos de ciberseguridad: GPT-6.2 Cyber, Claude Fable 5.2 y Mythos 5.2</h2>
      <h3>OpenAI anuncia GPT-6.2 Cyber</h3>
      <p><strong>Fuentes:</strong></p>
      <ul>
      <li><a href="https://www.datacamp.com/blog/gpt-6-2-cyber-openai">DataCamp: GPT-6.2 Cyber</a></li>
      <li><a href="https://aireleasetracker.com/model/openai/gpt-6.2-cyber">AI Release Tracker: ficha de GPT-6.2 Cyber</a></li>
      </ul>
      <p><strong>Resumen:</strong> OpenAI anuncia GPT-6.2 Cyber el 1 de diciembre de 2026 como sucesor de GPT-6 Cyber. Está pensado para trabajo de seguridad autorizado que los modelos generales suelen rechazar, como descubrir vulnerabilidades o validar exploits, y está ligado al programa de acceso Daybreak. OpenAI indica que llegará a Bedrock. Las fuentes no coinciden en la fecha de disponibilidad, y aún no hay system card, precios ni benchmarks oficiales de esta versión.</p>
      <h3>Anthropic lanza Claude Fable 5.2 y Claude Mythos 5.2</h3>
      <p><strong>Fuentes:</strong></p>
      <ul>
      <li><a href="https://www.anthropic.com/news/claude-fable-and-mythos-5-2">Anuncio oficial de Anthropic</a></li>
      <li><a href="https://bleepingcomputer.com/news/artificial-intelligence/anthropics-claude-fable-52-blocks-fewer-security-tasks-while-mythos-gets-better-at-finding-bugs">BleepingComputer: Fable 5.2 bloquea menos tareas de seguridad</a></li>
      <li><a href="https://infoworld.com/article/4246681/anthropic-unveils-claude-fable-5-2-mythos-5-2-with-coding-gains-and-lower-prices.html">InfoWorld: mejoras en programación y precios</a></li>
      </ul>
      <p><strong>Resumen:</strong> Anthropic publica Claude Fable 5.2 y Mythos 5.2 en noviembre de 2026. Mythos 5.2 es su modelo más capaz para ciberseguridad, con un 10,2 % más de vulnerabilidades encontradas que Opus 5.5 en su evaluación interna. Fable 5.2 está disponible para todos, con salvaguardas que bloquean la mayoría de tareas de ciberseguridad. Mythos 5.2 solo está disponible para organizaciones auditadas.</p>
    </>
  );
}
