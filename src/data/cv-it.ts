/**
 * Italian CV data — mirrors cv.ts. Experience/education bullets, group titles,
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

export const experienceIt: CvEntry[] = [
  {
    role: 'Cloud Solution Architect',
    org: 'Concentrix',
    meta: ['A Coruña (Remoto)', '2025 – Presente'],
    points: [
      'Consulenza ai clienti in qualità di Cloud Solution Architect (CSA) su Resilienza, Affidabilità, Ottimizzazione dei costi e Governance.',
      'Conduzione di workshop sulla resilienza per aiutare i clienti a costruire architetture cloud affidabili e ad alta disponibilità.',
      'Svolgimento di valutazioni formali del rischio e progettazione di piani di Disaster Recovery, Business Continuity e Major Incident Response per ridurre al minimo l’impatto delle interruzioni.',
      'Erogazione di workshop su Ottimizzazione dei costi, FinOps e Governance, a supporto dei clienti nel controllo della spesa cloud e nel mantenimento della conformità.',
      'Collaborazione con i team dei clienti per comprenderne le esigenze architetturali e fornire soluzioni su misura.',
      'Formazione dei clienti sulle best practice per costruire ambienti resilienti, efficienti in termini di costi e ben governati, in linea con l’Azure Well-Architected Framework e il Cloud Adoption Framework.',
    ],
  },
  {
    role: 'L2 Collaboration & Communications Engineer',
    org: 'NTT DATA',
    meta: ['Madrid (Remoto)', '2023 – 2025'],
    points: [
      'Supporto di Livello 2 per i servizi di collaborazione e comunicazione di un leader globale della tecnologia industriale, dall’infrastruttura Microsoft Teams e Cloud Voice fino all’ecosistema di workplace Microsoft 365, inclusi identità, SharePoint e OneDrive.',
      'Subject Matter Expert (SME) per le soluzioni di Collaboration e l’infrastruttura Cloud Voice, dalla qualità delle chiamate al routing vocale fino alla rete sottostante, dopo un rapido percorso di crescita supportato dalle certificazioni MS-700 e MS-721.',
      'Gestione degli incident critici nell’ambito dell’Incident Management, in stretta collaborazione con team L3 e vendor sui casi complessi per ripristinare il servizio, e monitoraggio dello stato dei servizi per intercettare per tempo potenziali problemi.',
      'Knowledge Manager per Microsoft Teams, con la gestione del ciclo di vita della knowledge base: scrittura, revisione e manutenzione di documentazione, articoli e guide di troubleshooting per aiutare il team a risolvere i problemi in modo più rapido e uniforme.',
    ],
  },
  {
    role: 'Service Desk Analyst',
    org: 'Accenture',
    meta: ['Siviglia (Remoto)', '2021 – 2023'],
    points: [
      'Primo punto di contatto per gli utenti finali di un leader globale della tecnologia per il settore dei viaggi, con supporto IT omnicanale (telefono, chat, email e web) in quattro lingue: tedesco, inglese, spagnolo e italiano.',
      'Risoluzione diretta di incident e richieste di servizio al primo contatto anziché il semplice smistamento delle chiamate: dopo una rapida curva di apprendimento, tra i top performer del service desk nella maggior parte dei mesi, con CSAT e volumi di ticket risolti costantemente eccellenti.',
      'Troubleshooting a 360 gradi in ambienti ibridi cloud e on-premises e in configurazioni per il lavoro ibrido, da rete, VPN e telefonia Cisco fino a endpoint, VDI, crittografia del disco e applicazioni aziendali legacy, con escalation ai team di competenza solo quando necessario.',
      'Gestione delle richieste di identità e accesso su Microsoft Entra ID (Azure AD) e Active Directory e supporto agli ecosistemi Microsoft 365 e Azure, per una forza lavoro ibrida sicura e produttiva.',
    ],
  },
  {
    role: 'Insegnante di Tedesco & Contributor progetto Erasmus+ KA2',
    org: 'Idiomas Carlos V',
    meta: ['Siviglia (In sede)', '2021'],
    points: [
      'Insegnamento del tedesco ad allievi adulti del programma di Educatore per l’infanzia del Ministero del Lavoro della Bassa Sassonia, lungo un percorso immersivo dal livello principiante (A1) al B1 (QCER).',
      'Preparazione dei corsisti al certificato B1 necessario per lavorare nei servizi per l’infanzia in Germania, con un tasso di certificazione del 100%.',
      'Contributo alla gestione di un partenariato Erasmus+ KA2 finanziato dall’UE, con la cura delle risorse didattiche del progetto.',
    ],
  },
  {
    role: 'Insegnante e Formatore di Lingue Straniere',
    org: 'Studiamo Insieme',
    meta: ['Roma (Ibrido)', '2019 – 2021'],
    points: [
      'Preparazione di studenti e professionisti al superamento di esami linguistici e al conseguimento di certificazioni in tedesco, italiano, inglese e spagnolo, con lezioni e tutoraggio personalizzati in presenza e online.',
      'Specializzazione in studenti con Bisogni Educativi Speciali (BES), adattando metodi, materiali e ritmi al profilo di ciascuno.',
      'Trasformazione dei requisiti d’esame in piani di studio strutturati e insegnamento di strategie di apprendimento personalizzate, per aiutare ogni studente a comprendere il proprio processo di apprendimento e a studiare in modo più consapevole e autonomo.',
    ],
  },
  {
    role: 'Addetto Front Office, Ufficio Erasmus+',
    org: 'Università di Roma "Tor Vergata"',
    meta: ['Roma (In sede)', '2016'],
    points: [
      'Punto di riferimento per gli studenti Erasmus+ in entrata e in uscita, con assistenza online e di persona per l’intero periodo di mobilità.',
      'Gestione delle attività amministrative dell’ufficio, tra cui candidature di mobilità e comunicazioni quotidiane con gli studenti.',
      'Rapporti con le università partner in tutta Europa per il coordinamento degli scambi studenteschi.',
    ],
  },
  {
    role: 'Tecnico del Suono & Musicista',
    org: 'Freelance',
    meta: ['Roma (In sede)', '2010 – 2018'],
    points: [
      'Preparazione, organizzazione e gestione degli aspetti tecnici e organizzativi di eventi musicali dal vivo, dall’inizio alla fine.',
      'Esibizioni in spettacoli artistici e multi-strumentali in eventi di intrattenimento.',
      'Registrazione, missaggio e mastering di tracce audio in studio.',
    ],
  },
];

export const educationIt: CvEntry[] = [
  {
    role: 'Laurea Magistrale in Letteratura Italiana, Filologia Moderna e Linguistica',
    org: 'Università di Roma "Tor Vergata"',
    meta: ['Roma & Magonza', '2018 – 2022'],
    points: [
      'Voto finale: 110/110 e lode.',
      'Programma di scambio Erasmus+ KA1 di 1 anno, Università JGU di Magonza (Germania).',
    ],
  },
  {
    role: 'Master in Formazione degli Insegnanti (MAES)',
    org: 'Università Pablo de Olavide',
    meta: ['Siviglia', '2020 – 2021'],
    points: ['Tirocinio presso l’IES San Isidoro, Siviglia.'],
  },
  {
    role: 'Corso Internazionale di Lingua e Cultura Tedesca',
    org: 'Università di Heidelberg',
    meta: ['Heidelberg', '2018'],
    points: [
      'Corso estivo intensivo di 1 mese, livello C1 (QCER), presso l’Università di Heidelberg.',
    ],
  },
  {
    role: 'Laurea Triennale in Lingue nella Società dell’Informazione',
    org: 'Università di Roma "Tor Vergata"',
    meta: ['Roma & Heidelberg', '2014 – 2018'],
    points: [
      'Voto finale: 110/110.',
      'Programma di scambio Erasmus+ KA1 di 1 anno, Università di Heidelberg (Germania).',
      'Rappresentante degli studenti (anni accademici 2016/2017, 2017/2018).',
      'Linguaggi di programmazione e lingue straniere: HTML, CSS, JavaScript, SQL, tedesco, inglese, spagnolo.',
    ],
  },
  {
    role: 'Diploma — Istituto Tecnico Industriale, Specializzazione Informatica',
    org: 'I.T.I. Lattanzio',
    meta: ['Roma', '2005 – 2010'],
    points: [
      'Linguaggi di programmazione: C++, Java, HTML, PHP.',
      'Materie di specializzazione: infrastruttura IT; amministrazione di sistema (Windows e Linux); reti; cybersecurity; hardware e software; elettronica.',
    ],
  },
];

const certTitleIt: Record<string, string> = {
  'Microsoft Certifications': 'Certificazioni Microsoft',
  'Microsoft Applied Skills': 'Microsoft Applied Skills',
  'Google Professional Certificates': 'Certificati Professionali Google',
  'Other IT Certifications': 'Altre Certificazioni IT',
  'Language Certifications': 'Certificazioni Linguistiche',
};
export const certificationsIt: CertCategory[] = certifications.map((g) => ({
  ...g,
  title: certTitleIt[g.title] ?? g.title,
}));

const skillTitleIt: Record<string, string> = {
  'Cloud Architecture & Advisory': 'Architettura Cloud & Advisory',
  'Cloud & Infrastructure': 'Cloud & Infrastruttura',
  'Security & Compliance': 'Sicurezza & Compliance',
  'AI & Automation': 'IA & Automazione',
  'Data & Analytics': 'Dati & Analytics',
  'Unified Communications': 'Unified Communications',
  'IT Operations & Support': 'IT Operations & Supporto',
  'Development & Tools': 'Sviluppo & Strumenti',
  'Teaching & Training': 'Insegnamento & Formazione',
};
const levelIt: Record<string, string> = {
  Fluent: 'Fluente',
  Advanced: 'Avanzato',
  Intermediate: 'Intermedio',
};
export const technicalSkillsIt: SkillCategory[] = technicalSkills
  .map((g) => ({
    ...g,
    title: skillTitleIt[g.title] ?? g.title,
    skills: g.skills.map((s) => ({ ...s, level: levelIt[s.level] ?? s.level })),
  }))
  // Re-sort by the translated title so categories read alphabetically in each locale.
  .sort((a, b) => a.title.localeCompare(b.title, 'it'));

export const languagesIt: SkillItem[] = [
  { name: 'Italiano', level: 'Nativo' },
  { name: 'Inglese', level: 'C2' },
  { name: 'Spagnolo', level: 'C2' },
  { name: 'Tedesco', level: 'C1' },
];

export const softSkillsIt: string[] = [
  'Adattabile',
  'Mentalità client-first',
  'Attento ai dettagli',
  'Apprendimento rapido',
  'Multitasking',
  'Organizzato',
  'Proattivo',
  'Problem solver',
  'Gioco di squadra',
];
