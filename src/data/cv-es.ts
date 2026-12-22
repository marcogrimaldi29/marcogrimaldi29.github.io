/**
 * Spanish CV data — mirrors cv.ts. Experience/education bullets, group titles,
 * levels and soft skills are translated; certification and skill item names
 * (proper nouns / standard tech terms) are reused from the English data.
 */
import {
  certifications,
  technicalSkills,
  type CvEntry,
  type CertCategory,
  type SkillCategory,
  type SkillItem,
} from './cv';

export const experienceEs: CvEntry[] = [
  {
    role: 'Cloud Solution Architect',
    org: 'Concentrix',
    meta: ['A Coruña (Remoto)', '2025 – Presente'],
    points: [
      'Asesoramiento a los clientes en calidad de Cloud Solution Architect (CSA) sobre Resiliencia, Fiabilidad, Optimización de costes y Gobernanza.',
      'Dirección de talleres de resiliencia para ayudar a los clientes a construir arquitecturas cloud fiables y de alta disponibilidad.',
      'Realización de evaluaciones formales de riesgos y diseño de planes de Recuperación ante Desastres, Continuidad del Negocio y Respuesta a Incidentes Graves para minimizar el impacto de las interrupciones.',
      'Impartición de talleres de Optimización de costes, FinOps y Gobernanza, ayudando a los clientes a controlar el gasto cloud y a garantizar el cumplimiento normativo.',
      'Colaboración con los equipos de los clientes para entender sus necesidades arquitectónicas y ofrecer soluciones a medida.',
      'Formación de los clientes en las mejores prácticas para construir entornos resilientes, eficientes en costes y bien gobernados, en línea con el Azure Well-Architected Framework y el Cloud Adoption Framework.',
    ],
  },
  {
    role: 'L2 Collaboration & Communications Engineer',
    org: 'NTT DATA',
    meta: ['Madrid (Remoto)', '2023 – 2025'],
    points: [
      'Soporte de Nivel 2 para los servicios de colaboración y comunicaciones de un líder mundial en tecnología industrial, desde la infraestructura de Microsoft Teams y Cloud Voice hasta el ecosistema de puesto de trabajo de Microsoft 365.',
      'Subject Matter Expert (SME) en soluciones de colaboración e infraestructura de Cloud Voice, con un amplio conocimiento que abarca desde la calidad de llamadas y el enrutamiento de voz hasta la red subyacente.',
      'Gestión de incidencias críticas dentro del proceso de Incident Management, colaborando habitualmente con equipos N3 y proveedores en casos complejos para restablecer el servicio, y supervisión del estado de los servicios para detectar a tiempo posibles problemas.',
      'Knowledge Manager de Microsoft Teams, con la gestión del ciclo de vida de la base de conocimiento: redacción, revisión y mantenimiento de documentación, artículos y guías de resolución de problemas para ayudar al equipo a resolver incidencias de forma más rápida y coherente.',
    ],
  },
  {
    role: 'Service Desk Analyst',
    org: 'Accenture',
    meta: ['Sevilla (Remoto)', '2021 – 2023'],
    points: [
      'Primer punto de contacto para los usuarios finales de un líder mundial en tecnología para el sector de los viajes, con soporte de TI omnicanal (teléfono, chat, correo electrónico y web) en cuatro idiomas: alemán, inglés, español e italiano.',
      'Resolución de incidencias y solicitudes de servicio dentro de procesos ITSM basados en ITIL, como uno de los top performers del service desk la mayoría de los meses, con un CSAT y un volumen de tickets resueltos sobresalientes de forma constante.',
      'Diagnóstico de problemas de amplio alcance en entornos híbridos cloud y on-premises y en configuraciones de trabajo híbrido, desde redes, VPN y telefonía de Cisco hasta endpoints, VDI, cifrado de disco y aplicaciones corporativas heredadas.',
      'Atención de solicitudes de identidad y acceso en Microsoft Entra ID (Azure AD) y Active Directory y soporte de los ecosistemas de Microsoft 365 y Azure, para mantener una plantilla híbrida segura y productiva.',
    ],
  },
  {
    role: 'Profesor de Alemán y Colaborador del proyecto Erasmus+ KA2',
    org: 'Idiomas Carlos V',
    meta: ['Sevilla (Presencial)', '2021'],
    points: [
      'Docencia de alemán a alumnos adultos del programa de Educador Infantil del Ministerio de Trabajo de Baja Sajonia, en un itinerario inmersivo desde el A1 hasta el B1 (MCER).',
      'Preparación de los alumnos para el certificado B1 necesario para trabajar en el sector de la educación infantil en Alemania, con una tasa de certificación del 100%.',
      'Contribución a la gestión de un proyecto de cooperación Erasmus+ KA2 financiado por la UE, con la curación de los recursos didácticos del proyecto.',
    ],
  },
  {
    role: 'Profesor y Formador de Lenguas Extranjeras',
    org: 'Studiamo Insieme',
    meta: ['Roma (Híbrido)', '2019 – 2021'],
    points: [
      'Preparación de estudiantes y profesionales para aprobar exámenes de idiomas y obtener certificaciones en alemán, italiano, inglés y español, con clases y tutorías personalizadas, presenciales y en línea, y una tasa de éxito del 100% en los objetivos de los alumnos.',
      'Docencia a estudiantes con perfiles diversos, incluidas Necesidades Educativas Especiales (NEE) y diversidad funcional, adaptando métodos, materiales y ritmo a cada uno gracias a una formación en el ámbito educativo.',
      'Conversión de los requisitos de examen en planes de estudio estructurados y enseñanza de estrategias de aprendizaje personalizadas, para que cada estudiante comprenda su propio proceso de aprendizaje y estudie de forma más consciente y autónoma.',
    ],
  },
  {
    role: 'Personal de Recepción, Oficina Erasmus+',
    org: 'Universidad de Roma "Tor Vergata"',
    meta: ['Roma (Presencial)', '2016'],
    points: [
      'Punto de contacto para los estudiantes Erasmus+ entrantes y salientes, con atención en línea y presencial durante toda su movilidad.',
      'Gestión de las tareas administrativas de la oficina, incluidas las solicitudes de movilidad y la comunicación diaria con los estudiantes.',
      'Relación con universidades asociadas de toda Europa para coordinar los intercambios de estudiantes.',
    ],
  },
  {
    role: 'Ingeniero de Sonido y Músico',
    org: 'Freelance',
    meta: ['Roma (Presencial)', '2010 – 2018'],
    points: [
      'Planificación, organización, montaje, operación y mantenimiento de sistemas de sonido en entornos diversos: teatros, emisoras de radio, estudios de grabación, eventos al aire libre y salas de música.',
      'Grabación, mezcla y masterización de pistas de audio en estudio.',
      'Músico multiinstrumentista en distintos proyectos musicales, desde pequeñas salas hasta grandes recintos con miles de asistentes.',
    ],
  },
];

export const educationEs: CvEntry[] = [
  {
    role: 'Máster en Literatura Italiana, Filología Moderna y Lingüística',
    org: 'Universidad de Roma "Tor Vergata"',
    meta: ['Roma y Maguncia', '2018 – 2022'],
    points: [
      'Calificación final: 110/110 con matrícula de honor.',
      'Programa de intercambio Erasmus+ KA1 de 1 año, Universidad JGU de Maguncia (Alemania).',
    ],
  },
  {
    role: 'Máster en Formación del Profesorado (MAES)',
    org: 'Universidad Pablo de Olavide',
    meta: ['Sevilla', '2020 – 2021'],
    points: ['Prácticas en el IES San Isidoro, Sevilla.'],
  },
  {
    role: 'Curso Internacional de Lengua y Cultura Alemanas',
    org: 'Universidad de Heidelberg',
    meta: ['Heidelberg', '2018'],
    points: [
      'Curso intensivo de verano de 1 mes, nivel C1 (MCER), en la Universidad de Heidelberg.',
    ],
  },
  {
    role: 'Grado en Lenguas en la Sociedad de la Información',
    org: 'Universidad de Roma "Tor Vergata"',
    meta: ['Roma y Heidelberg', '2014 – 2018'],
    points: [
      'Calificación final: 110/110.',
      'Programa de intercambio Erasmus+ KA1 de 1 año, Universidad de Heidelberg (Alemania).',
      'Representante de estudiantes (cursos 2016/2017, 2017/2018).',
      'Lenguajes de programación e idiomas: HTML, CSS, JavaScript, SQL, alemán, inglés, español.',
    ],
  },
  {
    role: 'Título — Instituto Técnico Industrial, Especialidad en Informática',
    org: 'I.T.I. Lattanzio',
    meta: ['Roma', '2005 – 2010'],
    points: [
      'Lenguajes de programación: C++, Java, HTML, PHP.',
      'Asignaturas de especialidad: infraestructura de TI; administración de sistemas (Windows y Linux); redes; ciberseguridad; hardware y software; electrónica.',
    ],
  },
];

const certTitleEs: Record<string, string> = {
  'Microsoft Certifications': 'Certificaciones Microsoft',
  'Microsoft Applied Skills': 'Microsoft Applied Skills',
  'Google Professional Certificates': 'Certificados Profesionales de Google',
  'Other IT Certifications': 'Otras Certificaciones de TI',
  'Language Certifications': 'Certificaciones de Idiomas',
};
export const certificationsEs: CertCategory[] = certifications.map((g) => ({
  ...g,
  title: certTitleEs[g.title] ?? g.title,
}));

const skillTitleEs: Record<string, string> = {
  'Cloud Architecture & Advisory': 'Arquitectura Cloud y Consultoría',
  'Cloud & Infrastructure': 'Cloud e Infraestructura',
  'Security & Compliance': 'Seguridad y Cumplimiento',
  'AI & Automation': 'IA y Automatización',
  'Data & Analytics': 'Datos y Analítica',
  'Unified Communications': 'Comunicaciones Unificadas',
  'IT Operations & Support': 'Operaciones y Soporte de TI',
  'Development & Tools': 'Desarrollo y Herramientas',
  'Teaching & Training': 'Docencia y Formación',
};
const levelEs: Record<string, string> = {
  Fluent: 'Fluido',
  Advanced: 'Avanzado',
  Intermediate: 'Intermedio',
};
export const technicalSkillsEs: SkillCategory[] = technicalSkills
  .map((g) => ({
    ...g,
    title: skillTitleEs[g.title] ?? g.title,
    skills: g.skills.map((s) => ({ ...s, level: levelEs[s.level] ?? s.level })),
  }))
  // Re-sort by the translated title so categories read alphabetically in each locale.
  .sort((a, b) => a.title.localeCompare(b.title, 'es'));

export const languagesEs: SkillItem[] = [
  { name: 'Italiano', level: 'Nativo' },
  { name: 'Inglés', level: 'C2' },
  { name: 'Español', level: 'C2' },
  { name: 'Alemán', level: 'C1' },
];

export const softSkillsEs: string[] = [
  'Adaptable',
  'Mentalidad orientada al cliente',
  'Atento al detalle',
  'Aprendizaje rápido',
  'Multitarea',
  'Organizado',
  'Proactivo',
  'Resolución de problemas',
  'Trabajo en equipo',
];
