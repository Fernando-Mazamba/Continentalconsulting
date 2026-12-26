// Descripciones que se abren al pulsar una etapa, un sistema o un curso. Las normas tienen página propia.
// Para cambiar un texto, edítelo aquí en los tres idiomas: es, en y pt.
const INFO = {
  "es": {
    "diag": {
      "title": "Diagnóstico Inicial",
      "text": "Comparamos sus prácticas actuales con cada requisito de la norma para saber qué ya cumple, qué falta y por dónde empezar.",
      "who": "Organizaciones que quieren conocer su situación antes de invertir en la implementación.",
      "items": [
        "Análisis de conformidad y de riesgos",
        "Lista de brechas priorizadas",
        "Plan de acción e informe ejecutivo"
      ]
    },
    "full": {
      "title": "Implementación Completa",
      "text": "Ponemos en marcha todos los elementos del sistema de gestión junto con su equipo, desde la documentación hasta los indicadores.",
      "who": "Organizaciones que necesitan apoyo en todas las etapas.",
      "items": [
        "Documentación y procedimientos operativos",
        "Plan de comunicación y capacitación",
        "Sistema de indicadores"
      ]
    },
    "audit": {
      "title": "Preparación para Auditoría",
      "text": "Revisamos el sistema antes de la auditoría externa, simulamos la evaluación y ayudamos a cerrar los hallazgos.",
      "who": "Organizaciones con el sistema implementado y una auditoría próxima.",
      "items": [
        "Auditoría interna simulada",
        "Revisión de documentos y registros",
        "Plan de acciones correctivas"
      ]
    },
    "integ": {
      "title": "Sistemas Integrados",
      "text": "Unificamos calidad, medio ambiente y seguridad en un solo sistema para evitar documentos y auditorías duplicadas.",
      "who": "Organizaciones que necesitan ISO 9001, 14001 y 45001.",
      "items": [
        "Política y objetivos integrados",
        "Documentación única",
        "Programa de auditorías combinadas"
      ]
    },
    "sector": {
      "title": "Sector Específico",
      "text": "Adaptamos el sistema a las exigencias técnicas y regulatorias de cada sector.",
      "who": "Salud, alimentos, laboratorios, organismos de inspección, tecnología y energía.",
      "items": [
        "Requisitos propios de la norma sectorial",
        "Controles técnicos y trazabilidad",
        "Preparación para certificación o acreditación"
      ]
    },
    "spec": {
      "title": "Gestión Especializada",
      "text": "Complementamos su sistema con normas que fortalecen la continuidad, la integridad y la gestión de riesgos.",
      "who": "Organizaciones que ya tienen un sistema de gestión y quieren ampliarlo.",
      "items": [
        "Evaluación de riesgos",
        "Políticas y controles específicos",
        "Integración con el sistema existente"
      ]
    },
    "c9001": {
      "title": "Auditor Interno ISO 9001",
      "text": "Curso de 24 horas, nivel intermedio, para planificar y realizar auditorías internas de un sistema de gestión de la calidad.",
      "who": "Responsables de calidad, supervisores y futuros auditores internos.",
      "items": [
        "Interpretación de los requisitos",
        "Conducción de auditorías e informes",
        "Ejercicios prácticos y examen"
      ]
    },
    "c14001": {
      "title": "Auditor Líder ISO 14001",
      "text": "Curso de 40 horas, nivel avanzado, para dirigir equipos y programas de auditoría de sistemas de gestión ambiental.",
      "who": "Auditores, consultores y responsables de gestión ambiental.",
      "items": [
        "Auditoría basada en riesgos",
        "Liderazgo del equipo auditor",
        "Gestión del programa y examen"
      ]
    },
    "c45001": {
      "title": "Auditor Interno ISO 45001",
      "text": "Curso de 24 horas, nivel intermedio, para auditar sistemas de gestión de seguridad y salud en el trabajo.",
      "who": "Responsables de seguridad, supervisores y miembros de comités de seguridad.",
      "items": [
        "Identificación de peligros y riesgos",
        "Entrevistas y recolección de evidencia",
        "Casos prácticos y examen"
      ]
    },
    "minc": {
      "title": "In-Company",
      "text": "El curso se realiza en su empresa, con ejemplos y ejercicios basados en sus propios procesos.",
      "who": "Equipos de una misma organización.",
      "items": [
        "Contenido personalizado",
        "Fechas flexibles",
        "Varios participantes"
      ]
    },
    "mvir": {
      "title": "Virtual en Vivo",
      "text": "Clases en línea y en tiempo real, con participación directa y acceso a las grabaciones.",
      "who": "Participantes de distintas ciudades o países.",
      "items": [
        "Interacción con el instructor",
        "Grabación de las clases",
        "Material digital y soporte técnico"
      ]
    },
    "mpre": {
      "title": "Presencial",
      "text": "Curso en sala, con dinámicas de grupo y práctica de auditoría cara a cara.",
      "who": "Personas que prefieren aprender y practicar en grupo.",
      "items": [
        "Sala de capacitación o lugar acordado",
        "Material físico incluido",
        "Coffee breaks y refrigerios"
      ]
    }
  },
  "en": {
    "diag": {
      "title": "Initial Assessment",
      "text": "We compare your current practices with each requirement of the standard to see what you already meet, what is missing and where to start.",
      "who": "Organizations that want to know where they stand before investing in implementation.",
      "items": [
        "Conformity and risk analysis",
        "Prioritized list of gaps",
        "Action plan and executive report"
      ]
    },
    "full": {
      "title": "Complete Implementation",
      "text": "We put every element of the management system to work together with your team, from documentation to indicators.",
      "who": "Organizations that need support at every stage.",
      "items": [
        "Documentation and operating procedures",
        "Communication and training plan",
        "Indicator system"
      ]
    },
    "audit": {
      "title": "Audit Preparation",
      "text": "We review the system before the external audit, simulate the assessment and help close the findings.",
      "who": "Organizations with a system in place and an audit coming up.",
      "items": [
        "Simulated internal audit",
        "Review of documents and records",
        "Corrective action plan"
      ]
    },
    "integ": {
      "title": "Integrated Systems",
      "text": "We bring quality, environment and safety together in a single system to avoid duplicate documents and audits.",
      "who": "Organizations that need ISO 9001, 14001 and 45001.",
      "items": [
        "Integrated policy and objectives",
        "Single set of documents",
        "Combined audit program"
      ]
    },
    "sector": {
      "title": "Sector Specific",
      "text": "We adapt the system to the technical and regulatory demands of each sector.",
      "who": "Health, food, laboratories, inspection bodies, technology and energy.",
      "items": [
        "Requirements of the sector standard",
        "Technical controls and traceability",
        "Preparation for certification or accreditation"
      ]
    },
    "spec": {
      "title": "Specialized Management",
      "text": "We complement your system with standards that strengthen continuity, integrity and risk management.",
      "who": "Organizations that already have a management system and want to extend it.",
      "items": [
        "Risk assessment",
        "Specific policies and controls",
        "Integration with the existing system"
      ]
    },
    "c9001": {
      "title": "ISO 9001 Internal Auditor",
      "text": "A 24-hour, intermediate-level course on planning and conducting internal audits of a quality management system.",
      "who": "Quality managers, supervisors and future internal auditors.",
      "items": [
        "Interpretation of the requirements",
        "Conducting audits and reporting",
        "Practical exercises and exam"
      ]
    },
    "c14001": {
      "title": "ISO 14001 Lead Auditor",
      "text": "A 40-hour, advanced-level course on leading audit teams and programs for environmental management systems.",
      "who": "Auditors, consultants and environmental managers.",
      "items": [
        "Risk-based auditing",
        "Leading the audit team",
        "Program management and exam"
      ]
    },
    "c45001": {
      "title": "ISO 45001 Internal Auditor",
      "text": "A 24-hour, intermediate-level course on auditing occupational health and safety management systems.",
      "who": "Safety managers, supervisors and safety committee members.",
      "items": [
        "Hazard and risk identification",
        "Interviews and evidence gathering",
        "Practical cases and exam"
      ]
    },
    "minc": {
      "title": "In-Company",
      "text": "The course takes place at your company, with examples and exercises based on your own processes.",
      "who": "Teams from the same organization.",
      "items": [
        "Customized content",
        "Flexible dates",
        "Multiple participants"
      ]
    },
    "mvir": {
      "title": "Live Virtual",
      "text": "Online classes in real time, with direct participation and access to recordings.",
      "who": "Participants in different cities or countries.",
      "items": [
        "Interaction with the instructor",
        "Class recordings",
        "Digital materials and technical support"
      ]
    },
    "mpre": {
      "title": "In Person",
      "text": "Classroom course with group activities and face-to-face audit practice.",
      "who": "People who prefer to learn and practice in a group.",
      "items": [
        "Training room or agreed location",
        "Printed materials included",
        "Coffee breaks and refreshments"
      ]
    }
  },
  "pt": {
    "diag": {
      "title": "Diagnóstico Inicial",
      "text": "Comparamos suas práticas atuais com cada requisito da norma para saber o que já é atendido, o que falta e por onde começar.",
      "who": "Organizações que querem conhecer sua situação antes de investir na implementação.",
      "items": [
        "Análise de conformidade e de riscos",
        "Lista de lacunas priorizadas",
        "Plano de ação e relatório executivo"
      ]
    },
    "full": {
      "title": "Implementação Completa",
      "text": "Colocamos em prática todos os elementos do sistema de gestão junto com sua equipe, da documentação aos indicadores.",
      "who": "Organizações que precisam de apoio em todas as etapas.",
      "items": [
        "Documentação e procedimentos operacionais",
        "Plano de comunicação e capacitação",
        "Sistema de indicadores"
      ]
    },
    "audit": {
      "title": "Preparação para Auditoria",
      "text": "Revisamos o sistema antes da auditoria externa, simulamos a avaliação e ajudamos a fechar as constatações.",
      "who": "Organizações com o sistema implementado e uma auditoria próxima.",
      "items": [
        "Auditoria interna simulada",
        "Revisão de documentos e registros",
        "Plano de ações corretivas"
      ]
    },
    "integ": {
      "title": "Sistemas Integrados",
      "text": "Unificamos qualidade, meio ambiente e segurança em um único sistema para evitar documentos e auditorias duplicados.",
      "who": "Organizações que precisam de ISO 9001, 14001 e 45001.",
      "items": [
        "Política e objetivos integrados",
        "Documentação única",
        "Programa de auditorias combinadas"
      ]
    },
    "sector": {
      "title": "Setor Específico",
      "text": "Adaptamos o sistema às exigências técnicas e regulatórias de cada setor.",
      "who": "Saúde, alimentos, laboratórios, organismos de inspeção, tecnologia e energia.",
      "items": [
        "Requisitos próprios da norma setorial",
        "Controles técnicos e rastreabilidade",
        "Preparação para certificação ou acreditação"
      ]
    },
    "spec": {
      "title": "Gestão Especializada",
      "text": "Complementamos seu sistema com normas que fortalecem a continuidade, a integridade e a gestão de riscos.",
      "who": "Organizações que já têm um sistema de gestão e querem ampliá-lo.",
      "items": [
        "Avaliação de riscos",
        "Políticas e controles específicos",
        "Integração com o sistema existente"
      ]
    },
    "c9001": {
      "title": "Auditor Interno ISO 9001",
      "text": "Curso de 24 horas, nível intermediário, para planejar e realizar auditorias internas de um sistema de gestão da qualidade.",
      "who": "Responsáveis pela qualidade, supervisores e futuros auditores internos.",
      "items": [
        "Interpretação dos requisitos",
        "Condução de auditorias e relatórios",
        "Exercícios práticos e exame"
      ]
    },
    "c14001": {
      "title": "Auditor Líder ISO 14001",
      "text": "Curso de 40 horas, nível avançado, para liderar equipes e programas de auditoria de sistemas de gestão ambiental.",
      "who": "Auditores, consultores e responsáveis pela gestão ambiental.",
      "items": [
        "Auditoria baseada em riscos",
        "Liderança da equipe auditora",
        "Gestão do programa e exame"
      ]
    },
    "c45001": {
      "title": "Auditor Interno ISO 45001",
      "text": "Curso de 24 horas, nível intermediário, para auditar sistemas de gestão de saúde e segurança no trabalho.",
      "who": "Responsáveis pela segurança, supervisores e membros de comissões de segurança.",
      "items": [
        "Identificação de perigos e riscos",
        "Entrevistas e coleta de evidências",
        "Casos práticos e exame"
      ]
    },
    "minc": {
      "title": "In-Company",
      "text": "O curso é realizado na sua empresa, com exemplos e exercícios baseados nos seus próprios processos.",
      "who": "Equipes de uma mesma organização.",
      "items": [
        "Conteúdo personalizado",
        "Datas flexíveis",
        "Vários participantes"
      ]
    },
    "mvir": {
      "title": "Virtual ao Vivo",
      "text": "Aulas on-line em tempo real, com participação direta e acesso às gravações.",
      "who": "Participantes de diferentes cidades ou países.",
      "items": [
        "Interação com o instrutor",
        "Gravação das aulas",
        "Material digital e suporte técnico"
      ]
    },
    "mpre": {
      "title": "Presencial",
      "text": "Curso em sala, com dinâmicas de grupo e prática de auditoria frente a frente.",
      "who": "Pessoas que preferem aprender e praticar em grupo.",
      "items": [
        "Sala de capacitação ou local combinado",
        "Material físico incluído",
        "Coffee breaks e lanches"
      ]
    }
  }
};

(() => {
  const LABEL = {
    es: { who: 'Para quién', items: 'Qué incluye', ask: 'Solicitar propuesta', close: 'Cerrar', hint: 'Ver descripción' },
    en: { who: 'Who it is for', items: 'What it includes', ask: 'Request a proposal', close: 'Close', hint: 'View description' },
    pt: { who: 'Para quem', items: 'O que inclui', ask: 'Solicitar proposta', close: 'Fechar', hint: 'Ver descrição' }
  };
  const lang = INFO[document.documentElement.lang] ? document.documentElement.lang : 'es';
  const t = LABEL[lang];
  const make = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };

  const dialog = make('dialog', 'info-dialog');
  dialog.setAttribute('aria-labelledby', 'info-title');
  document.body.append(dialog);
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

  // Deja indicada en el formulario la norma, el sistema o el curso elegido.
  const fill = (key, title) => {
    const field = document.getElementById('norma') || document.getElementById('sistema') || document.getElementById('curso');
    if (field.tagName === 'SELECT') {
      const number = key.replace(/\D/g, '');
      const option = number && [...field.options].find(o => o.value.includes(number));
      if (option) { field.value = option.value; return; }
    } else { field.value = title; return; }
    const message = document.getElementById('mensaje');
    if (!message.value.trim()) message.value = title;
  };

  const open = trigger => {
    const key = trigger.dataset.info;
    const info = INFO[lang][key];
    const head = make('div', 'info-head');
    const title = make('h2', '', info.title);
    title.id = 'info-title';
    const close = make('button', 'info-close', '×');
    close.type = 'button';
    close.setAttribute('aria-label', t.close);
    close.addEventListener('click', () => dialog.close());
    head.append(title, close);

    const body = make('div', 'info-body');
    const list = make('ul');
    info.items.forEach(item => list.append(make('li', '', item)));
    const acts = make('div', 'info-acts');
    const ask = make('a', 'btn btn-primary', t.ask);
    ask.href = '#contacto';
    ask.addEventListener('click', event => {
      event.preventDefault();
      dialog.close();
      fill(key, info.title);
      document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
    });
    acts.append(ask);
    body.append(make('p', '', info.text), make('h3', '', t.who), make('p', '', info.who), make('h3', '', t.items), list, acts);
    dialog.replaceChildren(head, body);
    dialog.showModal();
    dialog.scrollTop = 0;
  };

  document.querySelectorAll('[data-info]').forEach(trigger => {
    if (!trigger.matches('a')) {
      // Tarjetas: se abre al pulsar la tarjeta o el enlace "Ver descripción".
      const hint = make('button', 'info-hint', t.hint);
      hint.type = 'button';
      hint.setAttribute('aria-label', `${t.hint}: ${INFO[lang][trigger.dataset.info].title}`);
      hint.addEventListener('click', event => { event.stopPropagation(); open(trigger); });
      const action = trigger.querySelector('.btn');
      if (action) action.before(hint); else trigger.append(hint);
    }
    trigger.addEventListener('click', event => {
      const inner = event.target.closest('a, button');
      if (inner && inner !== trigger) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      open(trigger);
    });
  });
})();
