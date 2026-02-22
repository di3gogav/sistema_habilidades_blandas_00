// =============================
// NAVEGACIÓN CORREGIDA
// =============================

function mostrarSeccion(id) {
  document.querySelectorAll(".screen").forEach((sec) => {
    sec.classList.remove("activa");
  });

  document.getElementById(id).classList.add("activa");
  window.scrollTo(0, 0);
}

function volver() {
  document.querySelectorAll(".screen").forEach((sec) => {
    sec.classList.remove("activa");
  });

  document.getElementById("home").classList.add("activa");
  window.scrollTo(0, 0);
}

// =============================
// PREGUNTAS LIDERAZGO
// =============================

const preguntasLiderazgo = [
  // Autocrático
  "Prefiero tomar decisiones sin consultar al equipo.",
  "Considero que el líder debe mantener control total sobre las tareas.",
  "La disciplina estricta es clave para lograr resultados.",
  "Las instrucciones deben seguirse sin cuestionamientos.",

  // Democrático
  "Escucho activamente las opiniones antes de decidir.",
  "Fomento la participación del grupo en la solución de problemas.",
  "Prefiero el consenso antes que imponer una decisión.",
  "Promuevo un ambiente donde todos puedan opinar libremente.",

  // Situacional
  "Ajusto mi estilo según la experiencia del equipo.",
  "A veces dirijo de forma directa y otras delego según la situación.",
  "Evalúo capacidad y motivación antes de actuar.",
  "No existe un único estilo ideal para todas las situaciones.",

  // Adaptativo
  "Ayudo al equipo a enfrentar cambios complejos.",
  "Fomento el aprendizaje ante problemas nuevos.",
  "Promuevo reflexión ante desafíos difíciles.",
  "Impulso innovación en contextos inciertos.",

  // Efectivo
  "Busco resultados sin descuidar bienestar.",
  "Actúo con valores y principios claros.",
  "Equilibro firmeza con empatía.",
  "Evalúo desempeño constantemente para mejorar.",
];

// =============================
// GENERAR PREGUNTAS DINÁMICAMENTE
// =============================

const contenedor = document.getElementById("preguntas");

if (contenedor) {
  preguntasLiderazgo.forEach((texto, index) => {
    const div = document.createElement("div");
    div.classList.add("pregunta");

    div.innerHTML = `
      <p>${index + 1}. ${texto}</p>
      <select id="p${index}">
        <option value="1">1 - Totalmente en desacuerdo</option>
        <option value="2">2 - En desacuerdo</option>
        <option value="3" selected>3 - Neutral</option>
        <option value="4">4 - De acuerdo</option>
        <option value="5">5 - Totalmente de acuerdo</option>
      </select>
    `;

    contenedor.appendChild(div);
  });
}

// =============================
// BASE DE RESULTADOS PROFESIONAL
// =============================

const resultadosLiderazgo = {
  autocratico: {
    titulo: "Liderazgo Autocrático",
    descripcion:
      "Tiendes a ejercer control directo y centralizado en la toma de decisiones. Este estilo puede ser eficaz en situaciones de crisis o cuando se requiere rapidez.",
    fortalezas: [
      "Rapidez en toma de decisiones",
      "Claridad en instrucciones",
      "Alto control sobre resultados",
    ],
    riesgos: [
      "Baja participación del equipo",
      "Dependencia excesiva del líder",
      "Posible desmotivación",
    ],
    recomendaciones: [
      "Practicar escucha activa",
      "Delegar progresivamente",
      "Fomentar espacios de retroalimentación",
    ],
  },

  democratico: {
    titulo: "Liderazgo Democrático",
    descripcion:
      "Fomentas la participación y valoras las opiniones del equipo antes de tomar decisiones. Genera compromiso y clima laboral positivo.",
    fortalezas: [
      "Alta motivación del equipo",
      "Ambiente colaborativo",
      "Mayor compromiso grupal",
    ],
    riesgos: ["Toma de decisiones lenta", "Dificultad en situaciones urgentes"],
    recomendaciones: [
      "Establecer límites de tiempo para decidir",
      "Mantener firmeza cuando sea necesario",
    ],
  },

  situacional: {
    titulo: "Liderazgo Situacional",
    descripcion:
      "Adaptas tu estilo según el nivel de desarrollo y competencia del equipo. No existe un único estilo ideal.",
    fortalezas: [
      "Alta flexibilidad",
      "Mejor ajuste a contextos cambiantes",
      "Desarrollo progresivo del equipo",
    ],
    riesgos: [
      "Inconsistencia percibida",
      "Falta de claridad si no se comunica bien",
    ],
    recomendaciones: [
      "Evaluar constantemente habilidades del equipo",
      "Comunicar claramente cambios de enfoque",
    ],
  },

  adaptativo: {
    titulo: "Liderazgo Adaptativo",
    descripcion:
      "Te enfocas en enfrentar desafíos complejos promoviendo aprendizaje y transformación organizacional.",
    fortalezas: [
      "Promueve innovación",
      "Gestión efectiva del cambio",
      "Fomenta aprendizaje continuo",
    ],
    riesgos: [
      "Genera incomodidad en entornos rígidos",
      "Puede crear incertidumbre si no se guía bien",
    ],
    recomendaciones: [
      "Guiar emocionalmente durante el cambio",
      "Establecer metas claras en procesos inciertos",
    ],
  },

  efectivo: {
    titulo: "Liderazgo Efectivo Basado en Principios",
    descripcion:
      "Equilibras resultados con bienestar del equipo, actuando bajo valores claros y mejora continua.",
    fortalezas: [
      "Equilibrio entre productividad y humanidad",
      "Credibilidad y coherencia",
      "Cultura organizacional sólida",
    ],
    riesgos: ["Alta autoexigencia", "Posible sobrecarga por responsabilidad"],
    recomendaciones: [
      "Mantener espacios de autocuidado",
      "Delegar estratégicamente",
    ],
  },
};

// =============================
// CALCULAR RESULTADO
// =============================

function calcularLiderazgo() {
  let puntajes = {
    autocratico: 0,
    democratico: 0,
    situacional: 0,
    adaptativo: 0,
    efectivo: 0,
  };

  for (let i = 0; i < 20; i++) {
    let valor = parseInt(document.getElementById("p" + i).value);

    if (i < 4) puntajes.autocratico += valor;
    else if (i < 8) puntajes.democratico += valor;
    else if (i < 12) puntajes.situacional += valor;
    else if (i < 16) puntajes.adaptativo += valor;
    else puntajes.efectivo += valor;
  }

  let estiloPredominante = Object.keys(puntajes).reduce((a, b) =>
    puntajes[a] > puntajes[b] ? a : b,
  );

  mostrarResultado(estiloPredominante, puntajes);
}

function crearBarra(nombre, valor) {
  const porcentaje = valor * 5; // Ajusta si tu máximo no es 20

  return `
    <div class="barra-item">
      <div class="barra-header">
        <span>${nombre}</span>
        <span>${valor}</span>
      </div>
      <div class="barra">
        <div class="progreso" style="width:${porcentaje}%"></div>
      </div>
    </div>
  `;
}

// =============================
// MOSTRAR RESULTADO PRINCIPAL
// =============================

function mostrarResultado(tipo, puntajes) {
  const botones = `
    <div class="selector-estilos">
      <h3>Explorar otros estilos:</h3>
      <button onclick="mostrarDetalle('autocratico')">Autocrático</button>
      <button onclick="mostrarDetalle('democratico')">Democrático</button>
      <button onclick="mostrarDetalle('situacional')">Situacional</button>
      <button onclick="mostrarDetalle('adaptativo')">Adaptativo</button>
      <button onclick="mostrarDetalle('efectivo')">Efectivo</button>
    </div>
  `;

  document.getElementById("resultadoLiderazgo").innerHTML = `
    <div id="detalleEstilo"></div>
    ${botones}
    <hr>
    <p><div class="card-puntajes">
  <h3>Resumen de Puntajes</h3>

  ${crearBarra("Autocrático", puntajes.autocratico)}
  ${crearBarra("Democrático", puntajes.democratico)}
  ${crearBarra("Situacional", puntajes.situacional)}
  ${crearBarra("Adaptativo", puntajes.adaptativo)}
  ${crearBarra("Efectivo", puntajes.efectivo)}
</div></p>
  `;

  mostrarDetalle(tipo);
}

// =============================
// MOSTRAR DETALLE DE CADA ESTILO
// =============================

function mostrarDetalle(tipo) {
  const data = resultadosLiderazgo[tipo];

  let html = `
    <div class="resultado">
      <h2>${data.titulo}</h2>
      <p>${data.descripcion}</p>

      <h3>Fortalezas</h3>
      <ul>${data.fortalezas.map((f) => `<li>${f}</li>`).join("")}</ul>

      <h3>Áreas de Riesgo</h3>
      <ul>${data.riesgos.map((r) => `<li>${r}</li>`).join("")}</ul>

      <h3>Recomendaciones</h3>
      <ul>${data.recomendaciones.map((rec) => `<li>${rec}</li>`).join("")}</ul>
    </div>
  `;

  document.getElementById("detalleEstilo").innerHTML = html;
}

// =============================
// PREGUNTAS INTELIGENCIA EMOCIONAL
// =============================

const preguntasIE = [
  // Autoconciencia (0-3)
  "Identifico con claridad lo que estoy sintiendo en diferentes situaciones.",
  "Soy consciente de cómo mis emociones influyen en mis decisiones.",
  "Reconozco mis fortalezas y debilidades emocionales.",
  "Sé qué situaciones detonan mis reacciones emocionales.",

  // Autorregulación (4-7)
  "Mantengo el control cuando enfrento situaciones estresantes.",
  "Evito reaccionar impulsivamente ante provocaciones.",
  "Sé manejar mi enojo de manera adecuada.",
  "Me adapto emocionalmente a los cambios inesperados.",

  // Motivación (8-11)
  "Mantengo el enfoque en mis metas a largo plazo.",
  "Persisto a pesar de los obstáculos o fracasos.",
  "Me esfuerzo por mejorar continuamente.",
  "Trabajo con entusiasmo incluso cuando las tareas son difíciles.",

  // Empatía (12-15)
  "Percibo cuando alguien está incómodo aunque no lo exprese verbalmente.",
  "Intento comprender los sentimientos de los demás antes de juzgar.",
  "Me resulta fácil ponerme en el lugar de otras personas.",
  "Considero las emociones de los demás al tomar decisiones.",

  // Habilidades Sociales (16-19)
  "Me comunico de forma clara y respetuosa.",
  "Manejo conflictos de manera constructiva.",
  "Trabajo bien en equipo.",
  "Influyo positivamente en el ambiente emocional del grupo.",
];

// =============================
// PREGUNTAS COMUNICACIÓN EFECTIVA
// =============================

const preguntasComunicacion = [
  // Claridad
  "Expreso mis ideas de manera clara y estructurada.",
  "Me aseguro de que el mensaje sea comprendido correctamente.",
  "Evito ambigüedades al comunicar instrucciones.",
  "Adapto mi lenguaje según la persona con quien hablo.",

  // Escucha activa
  "Presto atención sin interrumpir cuando alguien habla.",
  "Hago preguntas para asegurarme de haber entendido bien.",
  "Demuestro interés genuino por lo que otros dicen.",
  "Parafraseo o confirmo lo que escucho para evitar malentendidos.",

  // Empatía y relación
  "Considero el impacto emocional de mis palabras.",
  "Cuido mi tono y lenguaje corporal al comunicarme.",
  "Intento comprender el contexto antes de responder.",
  "Mantengo respeto incluso en desacuerdos.",

  // Retroalimentación
  "Ofrezco retroalimentación constructiva.",
  "Acepto críticas sin reaccionar defensivamente.",
  "Busco confirmar si mi mensaje fue entendido correctamente.",
  "Utilizo la retroalimentación para mejorar mi desempeño.",

  // Asertividad
  "Expreso mis opiniones sin agredir ni someterme.",
  "Sé decir 'no' cuando es necesario.",
  "Defiendo mis ideas con respeto.",
  "Manejo conflictos mediante el diálogo.",
];

const contenedorCom = document.getElementById("preguntasComunicacion");

if (contenedorCom) {
  preguntasComunicacion.forEach((texto, index) => {
    const div = document.createElement("div");
    div.classList.add("pregunta");

    div.innerHTML = `
      <p>${index + 1}. ${texto}</p>
      <select id="com${index}">
        <option value="1">1 - Totalmente en desacuerdo</option>
        <option value="2">2 - En desacuerdo</option>
        <option value="3" selected>3 - Neutral</option>
        <option value="4">4 - De acuerdo</option>
        <option value="5">5 - Totalmente de acuerdo</option>
      </select>
    `;

    contenedorCom.appendChild(div);
  });
}

const ejerciciosComunicacion = {
  claridad: [
    "Practicar estructurar mensajes en 3 puntos clave.",
    "Evitar tecnicismos innecesarios.",
    "Confirmar comprensión al finalizar una explicación.",
  ],
  escucha: [
    "Aplicar escucha activa sin interrumpir.",
    "Parafrasear antes de responder.",
    "Eliminar distracciones al conversar.",
  ],
  empatia: [
    "Observar lenguaje corporal.",
    "Validar emociones antes de argumentar.",
    "Preguntar antes de asumir.",
  ],
  retroalimentacion: [
    "Aplicar método sándwich (positivo–mejora–positivo).",
    "Solicitar feedback regularmente.",
    "Evitar críticas personales.",
  ],
  asertividad: [
    "Practicar decir 'no' con respeto.",
    "Expresar desacuerdos con enfoque en hechos.",
    "Usar comunicación directa sin agresividad.",
  ],
};

function calcularComunicacion() {
  let puntajes = {
    claridad: 0,
    escucha: 0,
    empatia: 0,
    retroalimentacion: 0,
    asertividad: 0,
  };

  preguntasComunicacion.forEach((_, index) => {
    const valor = parseInt(document.getElementById(`com${index}`).value);

    if (index <= 3) puntajes.claridad += valor;
    else if (index <= 7) puntajes.escucha += valor;
    else if (index <= 11) puntajes.empatia += valor;
    else if (index <= 15) puntajes.retroalimentacion += valor;
    else puntajes.asertividad += valor;
  });

  const total =
    puntajes.claridad +
    puntajes.escucha +
    puntajes.empatia +
    puntajes.retroalimentacion +
    puntajes.asertividad;

  mostrarResultadoComunicacion(puntajes, total);
}

function nivelComunicacion(puntaje) {
  if (puntaje >= 16) return "Alto";
  if (puntaje >= 11) return "Moderado";
  return "Área de desarrollo";
}

function crearBarraComunicacion(nombre, valor) {
  const porcentaje = (valor / 20) * 100; // cada dimensión máximo 20

  return `
    <div class="barra-item">
      <div class="barra-header">
        <span>${nombre}</span>
        <span>${valor}/20</span>
      </div>
      <div class="barra">
        <div class="progreso" style="width:${porcentaje}%"></div>
      </div>
    </div>
  `;
}

function mostrarResultadoComunicacion(puntajes, total) {
  let html = `
  <div class="resultado-header">
    <h2>Resultado Final</h2>
    <p>Análisis detallado de desempeño</p>
  </div>

  <div class="card-puntajes">
    <h3>Resumen de Dimensiones</h3>

    ${crearBarraComunicacion("Claridad", puntajes.claridad)}
    ${crearBarraComunicacion("Escucha Activa", puntajes.escucha)}
    ${crearBarraComunicacion("Empatía", puntajes.empatia)}
    ${crearBarraComunicacion("Retroalimentación", puntajes.retroalimentacion)}
    ${crearBarraComunicacion("Asertividad", puntajes.asertividad)}
  </div>
`;

  let index = 0;

  for (let dimension in puntajes) {
    const nivel = nivelDimension(puntajes[dimension]);

    let claseNivel = "";
    if (nivel === "Alto") claseNivel = "nivel-alto";
    else if (nivel === "Moderado") claseNivel = "nivel-moderado";
    else claseNivel = "nivel-bajo";

    const contenidoId = "contenidoCom" + index;

    html += `
      <div class="bloque-dimension" onclick="toggleEjercicios('${contenidoId}')">
        <h3>
          ${dimension.toUpperCase()} — ${puntajes[dimension]} puntos 
          (<span class="${claseNivel}">${nivel}</span>)
          <span class="toggle-icon">+</span>
        </h3>

        <div id="${contenidoId}" class="contenido-ejercicios">
          <strong>Ejercicios recomendados:</strong>
          <ul>
            ${ejerciciosComunicacion[dimension]
              .map((ej) => `<li>${ej}</li>`)
              .join("")}
          </ul>
        </div>
      </div>
    `;

    index++;
  }

  let nivelGlobal = "";
  if (total >= 80) nivelGlobal = "Comunicación altamente efectiva";
  else if (total >= 60) nivelGlobal = "Nivel adecuado";
  else if (total >= 40) nivelGlobal = "Nivel medio con áreas de mejora";
  else nivelGlobal = "Necesita fortalecimiento significativo";

  html += `
    <div class="resultado-global">
      Puntaje Global: ${total}/100 <br>
      ${nivelGlobal}
    </div>
  `;

  document.getElementById("resultadoComunicacion").innerHTML = html;
}

const contenedorIE = document.getElementById("preguntasIE");

if (contenedorIE) {
  preguntasIE.forEach((texto, index) => {
    const div = document.createElement("div");
    div.classList.add("pregunta");

    div.innerHTML = `
      <p>${index + 1}. ${texto}</p>
      <select id="ie${index}">
        <option value="1">1 - Totalmente en desacuerdo</option>
        <option value="2">2 - En desacuerdo</option>
        <option value="3" selected>3 - Neutral</option>
        <option value="4">4 - De acuerdo</option>
        <option value="5">5 - Totalmente de acuerdo</option>
      </select>
    `;

    contenedorIE.appendChild(div);
  });
}

const ejerciciosIE = {
  autoconciencia: [
    "Llevar un diario emocional durante 7 días.",
    "Identificar detonantes emocionales recurrentes.",
    "Practicar mindfulness 10 minutos diarios.",
  ],
  autorregulacion: [
    "Practicar respiración 4-4-4 ante estrés.",
    "Aplicar la técnica de pausa de 6 segundos antes de responder.",
    "Reformular pensamientos negativos.",
  ],
  motivacion: [
    "Definir metas SMART semanales.",
    "Registrar logros diarios.",
    "Visualización positiva de objetivos.",
  ],
  empatia: [
    "Escucha activa sin interrumpir.",
    "Parafrasear lo que la otra persona expresa.",
    "Practicar perspectiva inversa en conflictos.",
  ],
  habilidades: [
    "Practicar comunicación asertiva.",
    "Resolver un conflicto usando enfoque ganar-ganar.",
    "Solicitar retroalimentación constructiva.",
  ],
};

function calcularIE() {
  let puntajes = {
    autoconciencia: 0,
    autorregulacion: 0,
    motivacion: 0,
    empatia: 0,
    habilidades: 0,
  };

  preguntasIE.forEach((_, index) => {
    const valor = parseInt(document.getElementById(`ie${index}`).value);

    if (index <= 3) puntajes.autoconciencia += valor;
    else if (index <= 7) puntajes.autorregulacion += valor;
    else if (index <= 11) puntajes.motivacion += valor;
    else if (index <= 15) puntajes.empatia += valor;
    else puntajes.habilidades += valor;
  });

  const total =
    puntajes.autoconciencia +
    puntajes.autorregulacion +
    puntajes.motivacion +
    puntajes.empatia +
    puntajes.habilidades;

  mostrarResultadoIE(puntajes, total);
}

function nivelDimension(puntaje) {
  if (puntaje >= 16) return "Alto";
  if (puntaje >= 11) return "Moderado";
  return "Área de desarrollo";
}

function crearBarraIE(nombre, valor) {
  const porcentaje = (valor / 20) * 100; // cada dimensión máximo 20

  return `
    <div class="barra-item">
      <div class="barra-header">
        <span>${nombre}</span>
        <span>${valor}/20</span>
      </div>
      <div class="barra">
        <div class="progreso" style="width:${porcentaje}%"></div>
      </div>
    </div>
  `;
}

function mostrarResultadoIE(puntajes, total) {
  let html = `
  <div class="resultado-header">
    <h2>Resultado Final</h2>
    <p>Análisis detallado de desempeño</p>
  </div>

  <div class="card-puntajes">
    <h3>Resumen de Dimensiones</h3>

    ${crearBarraIE("Autoconciencia", puntajes.autoconciencia)}
    ${crearBarraIE("Autorregulación", puntajes.autorregulacion)}
    ${crearBarraIE("Motivación", puntajes.motivacion)}
    ${crearBarraIE("Empatía", puntajes.empatia)}
    ${crearBarraIE("Habilidades Sociales", puntajes.habilidades)}
  </div>
  `;

  let index = 0;

  for (let dimension in puntajes) {
    const nivel = nivelDimension(puntajes[dimension]);

    let claseNivel = "";
    if (nivel === "Alto") claseNivel = "nivel-alto";
    else if (nivel === "Moderado") claseNivel = "nivel-moderado";
    else claseNivel = "nivel-bajo";

    const contenidoId = "contenidoIE" + index;

    html += `
      <div class="bloque-dimension" onclick="toggleEjercicios('${contenidoId}')">
        <h3>
          ${dimension.toUpperCase()} — ${puntajes[dimension]} puntos 
          (<span class="${claseNivel}">${nivel}</span>)
          <span class="toggle-icon">+</span>
        </h3>

        <div id="${contenidoId}" class="contenido-ejercicios">
          <strong>Ejercicios recomendados:</strong>
          <ul>
            ${ejerciciosIE[dimension].map((ej) => `<li>${ej}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;

    index++;
  }

  html += `
    <div class="resultado-global">
      Puntaje Global: ${total}/100
    </div>
  `;

  document.getElementById("resultadoIE").innerHTML = html;
}

function toggleEjercicios(id) {
  const contenido = document.getElementById(id);
  if (!contenido) return;

  contenido.classList.toggle("activo");

  // Cambiar icono
  const bloque = contenido.closest(".bloque-dimension");
  const icono = bloque.querySelector(".toggle-icon");

  if (contenido.classList.contains("activo")) {
    icono.textContent = "−";
  } else {
    icono.textContent = "+";
  }
}

// =============================
// PREGUNTAS ADMINISTRACIÓN DEL TIEMPO
// =============================

const preguntasTiempo = [
  // Planificación
  "Planifico mis actividades diarias con anticipación.",
  "Establezco metas claras antes de comenzar una tarea.",
  "Uso listas o herramientas para organizar pendientes.",
  "Defino prioridades según importancia y urgencia.",

  // Organización
  "Mantengo mi espacio de trabajo ordenado.",
  "Distribuyo adecuadamente el tiempo entre tareas.",
  "Evito acumular actividades sin planificar.",
  "Cumplo con plazos establecidos.",

  // Procrastinación
  "Evito posponer tareas importantes.",
  "Comienzo tareas difíciles sin retrasarlas innecesariamente.",
  "Mantengo concentración sin distraerme fácilmente.",
  "Finalizo lo que inicio.",

  // Productividad
  "Trabajo de forma constante sin perder ritmo.",
  "Optimizo tiempos muertos.",
  "Reviso avances periódicamente.",
  "Evalúo mi desempeño para mejorar.",
];

const contenedorTiempo = document.getElementById("preguntasTiempo");

if (contenedorTiempo) {
  preguntasTiempo.forEach((texto, index) => {
    const div = document.createElement("div");
    div.classList.add("pregunta");

    div.innerHTML = `
      <p>${index + 1}. ${texto}</p>
      <select id="tiempo${index}">
        <option value="1">1 - Totalmente en desacuerdo</option>
        <option value="2">2 - En desacuerdo</option>
        <option value="3" selected>3 - Neutral</option>
        <option value="4">4 - De acuerdo</option>
        <option value="5">5 - Totalmente de acuerdo</option>
      </select>
    `;

    contenedorTiempo.appendChild(div);
  });
}

const ejerciciosTiempo = {
  planificacion: [
    "Usar matriz de Eisenhower para priorizar.",
    "Planificar el día la noche anterior.",
    "Definir 3 tareas clave diarias.",
  ],
  organizacion: [
    "Aplicar método 5S en tu espacio de trabajo.",
    "Bloquear tiempos específicos en calendario.",
    "Agrupar tareas similares.",
  ],
  procrastinacion: [
    "Aplicar técnica Pomodoro (25-5).",
    "Dividir tareas grandes en micro-tareas.",
    "Eliminar distracciones digitales.",
  ],
  productividad: [
    "Revisar avances al final del día.",
    "Medir tiempo real invertido en tareas.",
    "Establecer metas semanales medibles.",
  ],
};

function calcularTiempo() {
  let puntajes = {
    planificacion: 0,
    organizacion: 0,
    procrastinacion: 0,
    productividad: 0,
  };

  preguntasTiempo.forEach((_, index) => {
    const valor = parseInt(document.getElementById(`tiempo${index}`).value);

    if (index <= 3) puntajes.planificacion += valor;
    else if (index <= 7) puntajes.organizacion += valor;
    else if (index <= 11) puntajes.procrastinacion += valor;
    else puntajes.productividad += valor;
  });

  const total =
    puntajes.planificacion +
    puntajes.organizacion +
    puntajes.procrastinacion +
    puntajes.productividad;

  mostrarResultadoTiempo(puntajes, total);
}

function crearBarraTiempo(nombre, valor) {
  const porcentaje = (valor / 20) * 100; // cada dimensión máximo 20

  return `
    <div class="barra-item">
      <div class="barra-header">
        <span>${nombre}</span>
        <span>${valor}/20</span>
      </div>
      <div class="barra">
        <div class="progreso" style="width:${porcentaje}%"></div>
      </div>
    </div>
  `;
}

function mostrarResultadoTiempo(puntajes, total) {
  let html = `
  <div class="resultado-header">
    <h2>Resultado Final</h2>
    <p>Análisis detallado de desempeño</p>
  </div>

  <div class="card-puntajes">
    <h3>Resumen de Dimensiones</h3>

    ${crearBarraTiempo("Planificación", puntajes.planificacion)}
    ${crearBarraTiempo("Organización", puntajes.organizacion)}
    ${crearBarraTiempo("Procrastinación", puntajes.procrastinacion)}
    ${crearBarraTiempo("Productividad", puntajes.productividad)}
  </div>
  `;

  let index = 0;

  for (let dimension in puntajes) {
    const nivel = nivelDimension(puntajes[dimension]);

    let claseNivel = "";
    if (nivel === "Alto") claseNivel = "nivel-alto";
    else if (nivel === "Moderado") claseNivel = "nivel-moderado";
    else claseNivel = "nivel-bajo";

    const contenidoId = "contenidoTiempo" + index;

    html += `
      <div class="bloque-dimension" onclick="toggleEjercicios('${contenidoId}')">
        <h3>
          ${dimension.toUpperCase()} — ${puntajes[dimension]} puntos 
          (<span class="${claseNivel}">${nivel}</span>)
          <span class="toggle-icon">+</span>
        </h3>

        <div id="${contenidoId}" class="contenido-ejercicios">
          <strong>Ejercicios recomendados:</strong>
          <ul>
            ${ejerciciosTiempo[dimension].map((ej) => `<li>${ej}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;

    index++;
  }

  html += `
    <div class="resultado-global">
      Puntaje Global: ${total}/80
    </div>
  `;

  document.getElementById("resultadoTiempo").innerHTML = html;
}

// =============================
// EFECTO DINÁMICO EN SELECTS
// =============================

document.addEventListener("change", function (e) {
  if (e.target.tagName === "SELECT") {
    const valor = parseInt(e.target.value);

    if (valor >= 4) {
      e.target.style.background = "#d4f8e8"; // verde suave
    } else if (valor == 3) {
      e.target.style.background = "#fff3cd"; // amarillo suave
    } else {
      e.target.style.background = "#ffd6d6"; // rojo suave
    }
  }
});
