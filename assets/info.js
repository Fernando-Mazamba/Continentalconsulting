// Descripciones que se abren al pulsar una norma, un servicio o un curso.
// Para cambiar un texto, edítelo aquí en los tres idiomas: es, en y pt.
const INFO = {
  "es": {
    "9001": {
      "title": "ISO 9001: Gestión de la calidad",
      "text": "Define los requisitos para que una organización entregue productos y servicios de forma consistente, cumpla lo que pide el cliente y mejore de manera continua.",
      "who": "Empresas de cualquier tamaño y sector.",
      "items": [
        "Mapa de procesos y objetivos de calidad",
        "Procedimientos, registros e indicadores",
        "Auditoría interna y revisión por la dirección"
      ]
    },
    "14001": {
      "title": "ISO 14001: Gestión ambiental",
      "text": "Ayuda a identificar y controlar los impactos ambientales, cumplir la legislación aplicable y mejorar el desempeño ambiental.",
      "who": "Industria, construcción, servicios y toda organización con impactos ambientales.",
      "items": [
        "Matriz de aspectos e impactos ambientales",
        "Requisitos legales y controles operacionales",
        "Preparación ante emergencias ambientales"
      ]
    },
    "45001": {
      "title": "ISO 45001: Seguridad y salud en el trabajo",
      "text": "Establece un sistema para prevenir lesiones y enfermedades laborales y ofrecer lugares de trabajo seguros y saludables.",
      "who": "Organizaciones que quieren reducir riesgos laborales y accidentes.",
      "items": [
        "Identificación de peligros y evaluación de riesgos",
        "Controles, permisos y respuesta a emergencias",
        "Participación de trabajadores e investigación de incidentes"
      ]
    },
    "22000": {
      "title": "ISO 22000: Inocuidad alimentaria",
      "text": "Reúne la gestión y los principios HACCP para controlar los peligros que pueden afectar la inocuidad de los alimentos.",
      "who": "Toda la cadena alimentaria: producción, industria, transporte, almacenamiento y servicios de alimentación.",
      "items": [
        "Programas de prerrequisitos y buenas prácticas",
        "Análisis de peligros y plan de control",
        "Trazabilidad y retiro de productos"
      ]
    },
    "27001": {
      "title": "ISO/IEC 27001: Seguridad de la información",
      "text": "Permite proteger la confidencialidad, la integridad y la disponibilidad de la información mediante la gestión de riesgos.",
      "who": "Tecnología, finanzas, salud y organizaciones que manejan datos sensibles.",
      "items": [
        "Inventario de activos y análisis de riesgos",
        "Declaración de aplicabilidad y controles",
        "Gestión de incidentes y concienciación"
      ]
    },
    "50001": {
      "title": "ISO 50001: Gestión de la energía",
      "text": "Ayuda a medir y mejorar el desempeño energético para usar la energía de forma más eficiente.",
      "who": "Industria, edificios, transporte y organizaciones con consumo energético relevante.",
      "items": [
        "Revisión energética y línea de base",
        "Indicadores y objetivos de desempeño energético",
        "Plan de medición y seguimiento"
      ]
    },
    "22301": {
      "title": "ISO 22301: Continuidad del negocio",
      "text": "Prepara a la organización para responder a interrupciones y recuperar sus actividades críticas.",
      "who": "Organizaciones cuyos servicios no pueden detenerse.",
      "items": [
        "Análisis de impacto en el negocio",
        "Estrategias y planes de continuidad",
        "Ejercicios y pruebas de los planes"
      ]
    },
    "37001": {
      "title": "ISO 37001: Antisoborno",
      "text": "Establece medidas para prevenir, detectar y enfrentar el soborno dentro de la organización y en sus relaciones comerciales.",
      "who": "Empresas, instituciones públicas y proveedores del Estado.",
      "items": [
        "Evaluación de riesgos de soborno",
        "Política, controles y debida diligencia",
        "Canal de denuncias e investigación"
      ]
    },
    "13485": {
      "title": "ISO 13485: Dispositivos médicos",
      "text": "Define requisitos de calidad específicos para organizaciones que intervienen en el ciclo de vida de los dispositivos médicos.",
      "who": "Fabricantes, importadores, distribuidores y proveedores de servicios del sector.",
      "items": [
        "Gestión de riesgos y requisitos regulatorios",
        "Control de diseño, producción y proveedores",
        "Trazabilidad y tratamiento de reclamos"
      ]
    },
    "17020": {
      "title": "ISO/IEC 17020: Organismos de inspección",
      "text": "Establece los requisitos de competencia, imparcialidad y consistencia para los organismos que realizan inspecciones. El reconocimiento se obtiene por acreditación.",
      "who": "Organismos de inspección que buscan la acreditación o deben adaptarse a la edición 2026.",
      "items": [
        "Imparcialidad, independencia y confidencialidad",
        "Competencia de inspectores, equipos y métodos",
        "Informes de inspección, quejas y apelaciones"
      ]
    },
    "17025": {
      "title": "ISO/IEC 17025: Laboratorios",
      "text": "Define los requisitos para que los laboratorios de ensayo y calibración demuestren competencia y resultados válidos. El reconocimiento se obtiene por acreditación.",
      "who": "Laboratorios de ensayo y de calibración.",
      "items": [
        "Validación de métodos e incertidumbre de medición",
        "Equipos, calibración y trazabilidad",
        "Aseguramiento de la validez de los resultados"
      ]
    },
    "31000": {
      "title": "ISO 31000: Gestión de riesgos",
      "text": "Ofrece directrices para identificar, analizar y tratar los riesgos de la organización. Es una guía de buenas prácticas y no es certificable.",
      "who": "Organizaciones que quieren decidir con una visión clara de sus riesgos.",
      "items": [
        "Contexto y criterios de riesgo",
        "Matriz de riesgos y planes de tratamiento",
        "Seguimiento y comunicación de riesgos"
      ]
    },
    "41001": {
      "title": "ISO 41001: Gestión de instalaciones",
      "text": "Define un sistema para gestionar edificios, instalaciones y servicios de apoyo de forma eficaz y alineada con la organización.",
      "who": "Empresas de facility management y organizaciones que administran instalaciones propias.",
      "items": [
        "Diagnóstico de servicios e instalaciones",
        "Acuerdos de nivel de servicio e indicadores",
        "Planificación y control de proveedores"
      ]
    },
    "cons": {
      "title": "Consultoría Integral ISO",
      "text": "Acompañamos a su organización en todo el camino: diagnóstico, planificación, implementación y preparación para la auditoría de certificación.",
      "who": "Organizaciones que empiezan desde cero o quieren ordenar un sistema existente.",
      "items": [
        "Diagnóstico de brechas e informe ejecutivo",
        "Plan con cronograma, recursos y responsables",
        "Acompañamiento durante la auditoría"
      ]
    },
    "impl": {
      "title": "Implementación de Sistemas",
      "text": "Desarrollamos un sistema de gestión a la medida de sus procesos, con documentación técnica y procedimientos que su equipo puede usar todos los días.",
      "who": "Organizaciones que ya eligieron una norma y necesitan ponerla en práctica.",
      "items": [
        "Manual, procedimientos y registros",
        "Capacitación del personal",
        "Indicadores y plan de mejora continua"
      ]
    },
    "train": {
      "title": "Capacitación Acreditada",
      "text": "Cursos para auditores internos y auditores líderes en normas ISO, en modalidad in-company, virtual en vivo o presencial.",
      "who": "Profesionales y equipos que auditan o gestionan sistemas ISO.",
      "items": [
        "Interpretación de los requisitos de la norma",
        "Ejercicios prácticos y estudios de caso",
        "Material didáctico y examen"
      ]
    },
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
    "9001": {
      "title": "ISO 9001: Quality management",
      "text": "Sets the requirements for an organization to deliver products and services consistently, meet customer requirements and improve continually.",
      "who": "Companies of any size and sector.",
      "items": [
        "Process map and quality objectives",
        "Procedures, records and indicators",
        "Internal audit and management review"
      ]
    },
    "14001": {
      "title": "ISO 14001: Environmental management",
      "text": "Helps identify and control environmental impacts, comply with applicable legislation and improve environmental performance.",
      "who": "Industry, construction, services and any organization with environmental impacts.",
      "items": [
        "Environmental aspects and impacts matrix",
        "Legal requirements and operational controls",
        "Preparation for environmental emergencies"
      ]
    },
    "45001": {
      "title": "ISO 45001: Occupational health and safety",
      "text": "Establishes a system to prevent work-related injury and ill health and to provide safe and healthy workplaces.",
      "who": "Organizations that want to reduce workplace risks and accidents.",
      "items": [
        "Hazard identification and risk assessment",
        "Controls, permits and emergency response",
        "Worker participation and incident investigation"
      ]
    },
    "22000": {
      "title": "ISO 22000: Food safety",
      "text": "Combines management and HACCP principles to control hazards that can affect the safety of food.",
      "who": "The whole food chain: production, industry, transport, storage and food service.",
      "items": [
        "Prerequisite programs and good practices",
        "Hazard analysis and control plan",
        "Traceability and product recall"
      ]
    },
    "27001": {
      "title": "ISO/IEC 27001: Information security",
      "text": "Protects the confidentiality, integrity and availability of information through risk management.",
      "who": "Technology, finance, health and organizations that handle sensitive data.",
      "items": [
        "Asset inventory and risk analysis",
        "Statement of applicability and controls",
        "Incident management and awareness"
      ]
    },
    "50001": {
      "title": "ISO 50001: Energy management",
      "text": "Helps measure and improve energy performance so that energy is used more efficiently.",
      "who": "Industry, buildings, transport and organizations with significant energy consumption.",
      "items": [
        "Energy review and baseline",
        "Energy performance indicators and objectives",
        "Measurement and monitoring plan"
      ]
    },
    "22301": {
      "title": "ISO 22301: Business continuity",
      "text": "Prepares the organization to respond to disruptions and recover its critical activities.",
      "who": "Organizations whose services cannot stop.",
      "items": [
        "Business impact analysis",
        "Continuity strategies and plans",
        "Exercises and testing of the plans"
      ]
    },
    "37001": {
      "title": "ISO 37001: Anti-bribery",
      "text": "Establishes measures to prevent, detect and address bribery within the organization and in its business relationships.",
      "who": "Companies, public institutions and government suppliers.",
      "items": [
        "Bribery risk assessment",
        "Policy, controls and due diligence",
        "Reporting channel and investigation"
      ]
    },
    "13485": {
      "title": "ISO 13485: Medical devices",
      "text": "Sets specific quality requirements for organizations involved in the life cycle of medical devices.",
      "who": "Manufacturers, importers, distributors and service providers in the sector.",
      "items": [
        "Risk management and regulatory requirements",
        "Control of design, production and suppliers",
        "Traceability and complaint handling"
      ]
    },
    "17020": {
      "title": "ISO/IEC 17020: Inspection bodies",
      "text": "Sets the requirements for competence, impartiality and consistency for bodies that perform inspections. Recognition comes through accreditation.",
      "who": "Inspection bodies seeking accreditation or adapting to the 2026 edition.",
      "items": [
        "Impartiality, independence and confidentiality",
        "Inspector competence, equipment and methods",
        "Inspection reports, complaints and appeals"
      ]
    },
    "17025": {
      "title": "ISO/IEC 17025: Laboratories",
      "text": "Sets the requirements for testing and calibration laboratories to demonstrate competence and valid results. Recognition comes through accreditation.",
      "who": "Testing and calibration laboratories.",
      "items": [
        "Method validation and measurement uncertainty",
        "Equipment, calibration and traceability",
        "Ensuring the validity of results"
      ]
    },
    "31000": {
      "title": "ISO 31000: Risk management",
      "text": "Offers guidelines for identifying, analyzing and treating the organization’s risks. It is a good-practice guide and is not certifiable.",
      "who": "Organizations that want to make decisions with a clear view of their risks.",
      "items": [
        "Risk context and criteria",
        "Risk matrix and treatment plans",
        "Risk monitoring and communication"
      ]
    },
    "41001": {
      "title": "ISO 41001: Facility management",
      "text": "Defines a system for managing buildings, facilities and support services effectively and in line with the organization.",
      "who": "Facility management companies and organizations that run their own facilities.",
      "items": [
        "Assessment of services and facilities",
        "Service level agreements and indicators",
        "Supplier planning and control"
      ]
    },
    "cons": {
      "title": "Comprehensive ISO Consulting",
      "text": "We support your organization all the way: assessment, planning, implementation and preparation for the certification audit.",
      "who": "Organizations starting from zero or wanting to put an existing system in order.",
      "items": [
        "Gap assessment and executive report",
        "Plan with schedule, resources and owners",
        "Support during the audit"
      ]
    },
    "impl": {
      "title": "System Implementation",
      "text": "We develop a management system tailored to your processes, with technical documentation and procedures your team can use every day.",
      "who": "Organizations that have chosen a standard and need to put it into practice.",
      "items": [
        "Manual, procedures and records",
        "Staff training",
        "Indicators and continual improvement plan"
      ]
    },
    "train": {
      "title": "Accredited Training",
      "text": "Courses for internal auditors and lead auditors in ISO standards, delivered in-company, live online or in person.",
      "who": "Professionals and teams who audit or manage ISO systems.",
      "items": [
        "Interpretation of the standard’s requirements",
        "Practical exercises and case studies",
        "Course materials and exam"
      ]
    },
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
    "9001": {
      "title": "ISO 9001: Gestão da qualidade",
      "text": "Define os requisitos para que uma organização entregue produtos e serviços de forma consistente, atenda ao que o cliente pede e melhore continuamente.",
      "who": "Empresas de qualquer porte e setor.",
      "items": [
        "Mapa de processos e objetivos da qualidade",
        "Procedimentos, registros e indicadores",
        "Auditoria interna e análise crítica pela direção"
      ]
    },
    "14001": {
      "title": "ISO 14001: Gestão ambiental",
      "text": "Ajuda a identificar e controlar os impactos ambientais, cumprir a legislação aplicável e melhorar o desempenho ambiental.",
      "who": "Indústria, construção, serviços e toda organização com impactos ambientais.",
      "items": [
        "Matriz de aspectos e impactos ambientais",
        "Requisitos legais e controles operacionais",
        "Preparação para emergências ambientais"
      ]
    },
    "45001": {
      "title": "ISO 45001: Saúde e segurança no trabalho",
      "text": "Estabelece um sistema para prevenir lesões e doenças do trabalho e oferecer locais de trabalho seguros e saudáveis.",
      "who": "Organizações que querem reduzir riscos ocupacionais e acidentes.",
      "items": [
        "Identificação de perigos e avaliação de riscos",
        "Controles, permissões e resposta a emergências",
        "Participação dos trabalhadores e investigação de incidentes"
      ]
    },
    "22000": {
      "title": "ISO 22000: Segurança de alimentos",
      "text": "Reúne a gestão e os princípios HACCP (APPCC) para controlar os perigos que podem afetar a segurança dos alimentos.",
      "who": "Toda a cadeia de alimentos: produção, indústria, transporte, armazenamento e serviços de alimentação.",
      "items": [
        "Programas de pré-requisitos e boas práticas",
        "Análise de perigos e plano de controle",
        "Rastreabilidade e recolhimento de produtos"
      ]
    },
    "27001": {
      "title": "ISO/IEC 27001: Segurança da informação",
      "text": "Permite proteger a confidencialidade, a integridade e a disponibilidade da informação por meio da gestão de riscos.",
      "who": "Tecnologia, finanças, saúde e organizações que lidam com dados sensíveis.",
      "items": [
        "Inventário de ativos e análise de riscos",
        "Declaração de aplicabilidade e controles",
        "Gestão de incidentes e conscientização"
      ]
    },
    "50001": {
      "title": "ISO 50001: Gestão da energia",
      "text": "Ajuda a medir e melhorar o desempenho energético para usar a energia de forma mais eficiente.",
      "who": "Indústria, edifícios, transporte e organizações com consumo de energia relevante.",
      "items": [
        "Revisão energética e linha de base",
        "Indicadores e objetivos de desempenho energético",
        "Plano de medição e monitoramento"
      ]
    },
    "22301": {
      "title": "ISO 22301: Continuidade de negócios",
      "text": "Prepara a organização para responder a interrupções e recuperar suas atividades críticas.",
      "who": "Organizações cujos serviços não podem parar.",
      "items": [
        "Análise de impacto nos negócios",
        "Estratégias e planos de continuidade",
        "Exercícios e testes dos planos"
      ]
    },
    "37001": {
      "title": "ISO 37001: Antissuborno",
      "text": "Estabelece medidas para prevenir, detectar e enfrentar o suborno na organização e em suas relações comerciais.",
      "who": "Empresas, instituições públicas e fornecedores do Estado.",
      "items": [
        "Avaliação de riscos de suborno",
        "Política, controles e due diligence",
        "Canal de denúncias e investigação"
      ]
    },
    "13485": {
      "title": "ISO 13485: Dispositivos médicos",
      "text": "Define requisitos de qualidade específicos para organizações que atuam no ciclo de vida dos dispositivos médicos.",
      "who": "Fabricantes, importadores, distribuidores e prestadores de serviços do setor.",
      "items": [
        "Gestão de riscos e requisitos regulatórios",
        "Controle de projeto, produção e fornecedores",
        "Rastreabilidade e tratamento de reclamações"
      ]
    },
    "17020": {
      "title": "ISO/IEC 17020: Organismos de inspeção",
      "text": "Estabelece os requisitos de competência, imparcialidade e consistência para os organismos que realizam inspeções. O reconhecimento é obtido por acreditação.",
      "who": "Organismos de inspeção que buscam a acreditação ou precisam se adaptar à edição 2026.",
      "items": [
        "Imparcialidade, independência e confidencialidade",
        "Competência de inspetores, equipamentos e métodos",
        "Relatórios de inspeção, reclamações e apelações"
      ]
    },
    "17025": {
      "title": "ISO/IEC 17025: Laboratórios",
      "text": "Define os requisitos para que os laboratórios de ensaio e calibração demonstrem competência e resultados válidos. O reconhecimento é obtido por acreditação.",
      "who": "Laboratórios de ensaio e de calibração.",
      "items": [
        "Validação de métodos e incerteza de medição",
        "Equipamentos, calibração e rastreabilidade",
        "Garantia da validade dos resultados"
      ]
    },
    "31000": {
      "title": "ISO 31000: Gestão de riscos",
      "text": "Oferece diretrizes para identificar, analisar e tratar os riscos da organização. É um guia de boas práticas e não é certificável.",
      "who": "Organizações que querem decidir com uma visão clara dos seus riscos.",
      "items": [
        "Contexto e critérios de risco",
        "Matriz de riscos e planos de tratamento",
        "Monitoramento e comunicação de riscos"
      ]
    },
    "41001": {
      "title": "ISO 41001: Gestão de facilities",
      "text": "Define um sistema para gerir edifícios, instalações e serviços de apoio de forma eficaz e alinhada com a organização.",
      "who": "Empresas de facility management e organizações que administram instalações próprias.",
      "items": [
        "Diagnóstico de serviços e instalações",
        "Acordos de nível de serviço e indicadores",
        "Planejamento e controle de fornecedores"
      ]
    },
    "cons": {
      "title": "Consultoria Integral ISO",
      "text": "Acompanhamos sua organização em todo o caminho: diagnóstico, planejamento, implementação e preparação para a auditoria de certificação.",
      "who": "Organizações que começam do zero ou querem organizar um sistema existente.",
      "items": [
        "Diagnóstico de lacunas e relatório executivo",
        "Plano com cronograma, recursos e responsáveis",
        "Acompanhamento durante a auditoria"
      ]
    },
    "impl": {
      "title": "Implementação de Sistemas",
      "text": "Desenvolvemos um sistema de gestão sob medida para seus processos, com documentação técnica e procedimentos que sua equipe pode usar todos os dias.",
      "who": "Organizações que já escolheram uma norma e precisam colocá-la em prática.",
      "items": [
        "Manual, procedimentos e registros",
        "Capacitação do pessoal",
        "Indicadores e plano de melhoria contínua"
      ]
    },
    "train": {
      "title": "Capacitação Acreditada",
      "text": "Cursos para auditores internos e auditores líderes em normas ISO, nas modalidades in-company, virtual ao vivo ou presencial.",
      "who": "Profissionais e equipes que auditam ou gerenciam sistemas ISO.",
      "items": [
        "Interpretação dos requisitos da norma",
        "Exercícios práticos e estudos de caso",
        "Material didático e exame"
      ]
    },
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
    es: { who: 'Para quién', items: 'Qué incluye', ask: 'Solicitar propuesta', page: 'Ver página completa', close: 'Cerrar', hint: 'Ver descripción' },
    en: { who: 'Who it is for', items: 'What it includes', ask: 'Request a proposal', page: 'View full page', close: 'Close', hint: 'View description' },
    pt: { who: 'Para quem', items: 'O que inclui', ask: 'Solicitar proposta', page: 'Ver página completa', close: 'Fechar', hint: 'Ver descrição' }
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
    if (trigger.dataset.page) {
      const page = make('a', 'btn btn-secondary', t.page);
      page.href = trigger.dataset.page;
      page.style.cssText = 'background:var(--secondary);color:var(--dark)';
      acts.append(page);
    }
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
