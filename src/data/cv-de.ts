/**
 * German CV data — mirrors cv.ts. Experience/education bullets, group titles,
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

export const experienceDe: CvEntry[] = [
  {
    role: 'Cloud Solution Architect',
    org: 'Concentrix',
    meta: ['A Coruña (Remote)', '2025 – Heute'],
    points: [
      'Beratung von Kunden als Cloud Solution Architect (CSA) in den Bereichen Resilienz, Zuverlässigkeit, Kostenoptimierung und Governance.',
      'Leitung von Resilienz-Workshops, um Kunden beim Aufbau zuverlässiger, hochverfügbarer Cloud-Architekturen zu unterstützen.',
      'Erstellung formaler Risikobewertungen und Entwurf von Notfallwiederherstellungs-, Business-Continuity- und Major-Incident-Response-Plänen, um die Auswirkungen von Ausfällen zu minimieren.',
      'Durchführung von Workshops zu Kostenoptimierung, FinOps und Governance, damit Kunden ihre Cloud-Ausgaben im Griff behalten und Compliance-Vorgaben einhalten.',
      'Zusammenarbeit mit Kundenteams, um deren Architekturanforderungen zu verstehen und maßgeschneiderte Lösungen zu liefern.',
      'Schulung von Kunden in Best Practices für den Aufbau resilienter und kosteneffizienter Umgebungen mit klarer Governance, ausgerichtet am Azure Well-Architected Framework und am Cloud Adoption Framework.',
    ],
  },
  {
    role: 'L2 Collaboration & Communications Engineer',
    org: 'NTT DATA',
    meta: ['Madrid (Remote)', '2023 – 2025'],
    points: [
      'Support der Stufe 2 für die Collaboration- und Kommunikationsdienste eines weltweit führenden Unternehmens der Industrietechnologie, von Microsoft Teams und der Cloud-Voice-Infrastruktur bis zum gesamten Microsoft-365-Arbeitsplatz, einschließlich Identitäten, SharePoint und OneDrive.',
      'Subject Matter Expert (SME) für Collaboration und die Cloud-Voice-Infrastruktur – von Anrufqualität über Voice-Routing bis zum zugrunde liegenden Netzwerk – nach schneller Einarbeitung, untermauert durch die Zertifizierungen MS-700 und MS-721.',
      'Bearbeitung kritischer Incidents im Incident-Management in regelmäßiger Zusammenarbeit mit L3-Teams und Herstellern bei komplexen Fällen zur Wiederherstellung des Service sowie Überwachung des Servicezustands, um potenzielle Probleme frühzeitig zu erkennen.',
      'Knowledge Manager für Microsoft Teams mit Verantwortung für den Lebenszyklus der Wissensdatenbank: Verfassen, Überprüfen und Pflegen von Dokumentation, Artikeln und Troubleshooting-Anleitungen, damit das Team Probleme schneller und einheitlicher löst.',
    ],
  },
  {
    role: 'Service Desk Analyst',
    org: 'Accenture',
    meta: ['Sevilla (Remote)', '2021 – 2023'],
    points: [
      'Erste Anlaufstelle für die Endanwender eines weltweit führenden Unternehmens der Reisetechnologie, mit Omnichannel-IT-Support (Telefon, Chat, E-Mail und Web) in vier Sprachen: Deutsch, Englisch, Spanisch und Italienisch.',
      'Eigenständige Lösung von Incidents und Serviceanfragen im Erstkontakt statt bloßer Weiterleitung von Anrufen – nach schneller Einarbeitung in den meisten Monaten unter den leistungsstärksten Mitarbeitenden des Service Desks, mit durchweg herausragenden CSAT-Werten und Lösungsvolumina.',
      'Breit gefächertes Troubleshooting in hybriden Cloud- und On-Premises-Umgebungen sowie hybriden Arbeitsplatz-Setups, von Netzwerk, VPN und Cisco-Telefonie bis zu Endgeräten, VDI, Festplattenverschlüsselung und Legacy-Geschäftsanwendungen, mit Eskalation an Fachteams nur bei Bedarf.',
      'Abwicklung von Identitäts- und Zugriffsanfragen in Microsoft Entra ID (Azure AD) und Active Directory sowie Support für die Microsoft-365- und Azure-Ökosysteme, für eine sichere und produktive hybride Belegschaft.',
    ],
  },
  {
    role: 'Deutschlehrer & Mitwirkender am Erasmus+-KA2-Projekt',
    org: 'Idiomas Carlos V',
    meta: ['Sevilla (Vor Ort)', '2021'],
    points: [
      'Deutschunterricht für erwachsene Teilnehmende des Programms zur Erzieherausbildung des Arbeitsministeriums von Niedersachsen, in einem immersiven Lernpfad vom Anfängerniveau (A1) bis B1 (GER).',
      'Vorbereitung der Teilnehmenden auf das B1-Zertifikat, das sie für die Arbeit in der Kinderbetreuung in Deutschland benötigen, mit einer Zertifizierungsquote von 100 %.',
      'Mitwirkung am Projektmanagement einer EU-geförderten Erasmus+-KA2-Partnerschaft mit Kuratierung der Lernressourcen des Projekts.',
    ],
  },
  {
    role: 'Fremdsprachenlehrer & Sprachtrainer',
    org: 'Studiamo Insieme',
    meta: ['Rom (Hybrid)', '2019 – 2021'],
    points: [
      'Vorbereitung von Schülern und Berufstätigen auf Sprachprüfungen und Zertifikate in Deutsch, Italienisch, Englisch und Spanisch, mit maßgeschneidertem Unterricht und Tutoring vor Ort und online.',
      'Spezialisierung auf Lernende mit sonderpädagogischem Förderbedarf, mit Anpassung von Methoden, Materialien und Tempo an das individuelle Profil.',
      'Umsetzung von Prüfungsanforderungen in strukturierte Lernpläne und Vermittlung individueller Lernstrategien, damit alle Lernenden ihren eigenen Lernprozess verstehen und bewusster und selbstständiger lernen.',
    ],
  },
  {
    role: 'Empfangsmitarbeiter, Erasmus+-Büro',
    org: 'Universität Rom „Tor Vergata“',
    meta: ['Rom (Vor Ort)', '2016'],
    points: [
      'Anlaufstelle für ein- und ausgehende Erasmus+-Studierende, mit Betreuung online und persönlich während des gesamten Mobilitätsaufenthalts.',
      'Erledigung der Verwaltungsaufgaben des Büros, darunter Mobilitätsbewerbungen und die tägliche Kommunikation mit den Studierenden.',
      'Kontakt mit Partneruniversitäten in ganz Europa zur Koordination des Studierendenaustauschs.',
    ],
  },
  {
    role: 'Tontechniker & Musiker',
    org: 'Freiberuflich',
    meta: ['Rom (Vor Ort)', '2010 – 2018'],
    points: [
      'Vorbereitung, Organisation und Steuerung der technischen und organisatorischen Aspekte von Live-Musikveranstaltungen von Anfang bis Ende.',
      'Auftritte bei künstlerischen und Multi-Instrumentalshows bei Unterhaltungsveranstaltungen.',
      'Aufnahme, Mischung und Mastering von Audiotracks im Studio.',
    ],
  },
];

export const educationDe: CvEntry[] = [
  {
    role: 'Master in Italienischer Literatur, Moderner Philologie und Linguistik',
    org: 'Universität Rom „Tor Vergata“',
    meta: ['Rom & Mainz', '2018 – 2022'],
    points: [
      'Abschlussnote: 110/110 mit Auszeichnung.',
      '1-jähriges Erasmus+-KA1-Austauschprogramm, JGU Mainz (Deutschland).',
    ],
  },
  {
    role: 'Master in Lehrerausbildung (MAES)',
    org: 'Universität Pablo de Olavide',
    meta: ['Sevilla', '2020 – 2021'],
    points: ['Praktikum am IES San Isidoro, Sevilla.'],
  },
  {
    role: 'Internationaler Kurs für deutsche Sprache und Kultur',
    org: 'Universität Heidelberg',
    meta: ['Heidelberg', '2018'],
    points: ['1-monatiger Intensivsommerkurs, Niveau C1 (GER), an der Universität Heidelberg.'],
  },
  {
    role: 'Bachelor in Sprachen in der Informationsgesellschaft',
    org: 'Universität Rom „Tor Vergata“',
    meta: ['Rom & Heidelberg', '2014 – 2018'],
    points: [
      'Abschlussnote: 110/110.',
      '1-jähriges Erasmus+-KA1-Austauschprogramm, Universität Heidelberg (Deutschland).',
      'Studierendenvertreter (Studienjahre 2016/2017, 2017/2018).',
      'Programmier- und Fremdsprachen: HTML, CSS, JavaScript, SQL, Deutsch, Englisch, Spanisch.',
    ],
  },
  {
    role: 'Abschluss — Technisches Industrieinstitut, Fachrichtung Informatik',
    org: 'I.T.I. Lattanzio',
    meta: ['Rom', '2005 – 2010'],
    points: [
      'Programmiersprachen: C++, Java, HTML, PHP.',
      'Fachbezogene Fächer: IT-Infrastruktur; Systemadministration (Windows und Linux); Netzwerke; Cybersicherheit; Hardware und Software; Elektronik.',
    ],
  },
];

const certTitleDe: Record<string, string> = {
  'Microsoft Certifications': 'Microsoft-Zertifizierungen',
  'Microsoft Applied Skills': 'Microsoft Applied Skills',
  'Google Professional Certificates': 'Google Professional Certificates',
  'Other IT Certifications': 'Weitere IT-Zertifizierungen',
  'Language Certifications': 'Sprachzertifizierungen',
};
export const certificationsDe: CertCategory[] = certifications.map((g) => ({
  ...g,
  title: certTitleDe[g.title] ?? g.title,
}));

const skillTitleDe: Record<string, string> = {
  'Cloud Architecture & Advisory': 'Cloud-Architektur & Beratung',
  'Cloud & Infrastructure': 'Cloud & Infrastruktur',
  'Security & Compliance': 'Security & Compliance',
  'AI & Automation': 'KI & Automatisierung',
  'Data & Analytics': 'Daten & Analytics',
  'Unified Communications': 'Unified Communications',
  'IT Operations & Support': 'IT-Betrieb & Support',
  'Development & Tools': 'Entwicklung & Tools',
  'Teaching & Training': 'Lehre & Training',
};
const levelDe: Record<string, string> = {
  Fluent: 'Fließend',
  Advanced: 'Fortgeschritten',
  Intermediate: 'Mittelstufe',
};
export const technicalSkillsDe: SkillCategory[] = technicalSkills
  .map((g) => ({
    ...g,
    title: skillTitleDe[g.title] ?? g.title,
    skills: g.skills.map((s) => ({ ...s, level: levelDe[s.level] ?? s.level })),
  }))
  // Re-sort by the translated title so categories read alphabetically in each locale.
  .sort((a, b) => a.title.localeCompare(b.title, 'de'));

export const languagesDe: SkillItem[] = [
  { name: 'Italienisch', level: 'Muttersprachlich' },
  { name: 'Englisch', level: 'C2' },
  { name: 'Spanisch', level: 'C2' },
  { name: 'Deutsch', level: 'C1' },
];

export const softSkillsDe: string[] = [
  'Anpassungsfähig',
  'Kundenorientierte Denkweise',
  'Detailgenau',
  'Schnelle Auffassungsgabe',
  'Multitasking',
  'Organisiert',
  'Proaktiv',
  'Problemlöser',
  'Teamplayer',
];
