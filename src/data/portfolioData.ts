/**
 * Toutes les données du portfolio sont centralisées ici.
 * Pour mettre à jour un projet, une compétence ou une expérience,
 * modifie simplement ce fichier : les composants s'adaptent automatiquement.
 *
 * Astuce : le texte placé entre `backticks` est affiché en police monospace.
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type SectionId = 'profil' | 'projets' | 'experiences' | 'formation' | 'competences' | 'contact'

export interface NavSection {
  id: SectionId
  label: string
}

export interface AboutCard {
  id: string
  badge: string
  title: string
  icon: 'user' | 'flask' | 'globe'
  text: string
}

export interface SportBlock {
  id: string
  badge: string
  title: string
  icon: 'dumbbell' | 'trophy'
  text: string
}

export interface SportCard {
  badge: string
  title: string
  blocks: SportBlock[]
  pills: string[]
}

export interface ProjectDetail {
  heading?: string
  text: string
}

export interface Project {
  id: string
  title: string
  tags: string[]
  summary: string
  details: ProjectDetail[]
}

export type LabNodeId = 'proxmox' | 'lanSegment' | 'wan' | 'firewall' | 'lan' | 'wazuh' | 'vms' | 'attack'

export interface LabNode {
  id: LabNodeId
  label: string
  sublabel: string
  /** Titre plus court affiché dans le schéma (optionnel). */
  diagramLabel?: string
  /** Sous-titre plus court affiché dans le schéma (optionnel). */
  diagramSublabel?: string
  description: string
  components: string[]
  rules: { action: 'Autorisé' | 'Bloqué' | 'Alerte' | 'Flux'; text: string }[]
}

export interface GalleryPhoto {
  src: string
  caption: string
}

export interface Experience {
  id: string
  badge: string
  title: string
  organization: string
  place: string
  dates: string
  summary?: string
  missions: string[]
  tools: string[]
  gallery?: GalleryPhoto[]
}

export interface Education {
  id: string
  title: string
  institution: string
  place: string
  dates: string
  description: string
  current?: boolean
}

export type SkillCategory =
  | 'Sécurité & Défense'
  | 'Systèmes & Réseaux'
  | 'Virtualisation & Cloud'
  | 'Audit & Pentest'
  | 'Développement & OS'

export interface SkillGroup {
  category: SkillCategory
  /** Libellé du bouton de filtre correspondant. */
  filterLabel: string
  skills: string[]
}

// ---------------------------------------------------------------------------
// Identité & liens
// ---------------------------------------------------------------------------

export const profile = {
  firstName: 'Grégoire',
  lastName: 'Salou',
  fullName: 'Grégoire Salou',
  availability: 'Disponible dès septembre 2027 · Alternance en Cybersécurité (1 an)',
  subtitle: 'Élève-ingénieur en Cybersécurité · ESAIP (4ᵉ année)',
  pitch:
    "Étudiant en 4ᵉ année d'école d'ingénieurs à l'ESAIP (spécialisation Cybersécurité), je me forme à l'administration et à la sécurisation des infrastructures systèmes, réseaux et cloud, à travers mon cursus et mon laboratoire personnel. Mon objectif pour mon alternance de 5ᵉ année : contribuer à la protection des systèmes d'information — de la sécurisation des architectures jusqu'à la détection et la réponse aux incidents.",
  email: 'gregoire.salou@gmail.com',
  phone: '07 67 55 63 45',
  phoneHref: 'tel:+33767556345',
  linkedin: 'https://www.linkedin.com/in/gregoire-salou/',
  linkedinLabel: 'linkedin.com/in/gregoire-salou',
  location: 'Nantes / Angers (Mobile France entière)',
  photoUrl: '/photo-CV.jpg',
  cvUrl: '/CV_Gregoire_SALOU.pdf',
  cvLabel: 'Télécharger mon CV (PDF)',
}

export const navSections: NavSection[] = [
  { id: 'profil', label: 'Profil' },
  { id: 'projets', label: 'Projets & Lab' },
  { id: 'experiences', label: 'Expériences' },
  { id: 'formation', label: 'Formation' },
  { id: 'competences', label: 'Compétences' },
  { id: 'contact', label: 'Contact' },
]

// ---------------------------------------------------------------------------
// Section 1 : Profil
// ---------------------------------------------------------------------------

/*
 * Section « Qui suis-je ? »
 * Mise en forme possible dans les textes : **gras**, `code`, [lien](https://…)
 */
export const aboutCards: AboutCard[] = [
  {
    id: 'profil',
    badge: '21 ans · Élève-ingénieur IR4 (ESAIP)',
    title: 'Profil & État d’esprit',
    icon: 'user',
    text: 'Rigoureux, curieux et doté d’un esprit analytique. J’apprends par la pratique : comprendre comment un système fonctionne, le sécuriser, puis tester ses limites en laboratoire.',
  },
  {
    id: 'pratique',
    badge: 'Home Lab & CTF',
    title: 'Pratique personnelle',
    icon: 'flask',
    text: 'Administration d’une infrastructure virtualisée segmentée (Proxmox, OPNsense, Wazuh) et entraînement continu sur **TryHackMe** et **Root-Me**.',
  },
  {
    id: 'international',
    badge: 'Hongrie & Indonésie',
    title: 'Expérience internationale',
    icon: 'globe',
    text: 'Semestre d’échange Erasmus en anglais à **Budapest** (Óbuda University) suivi d’une mission humanitaire de 2 mois à **Bali** (Chloé Orphans).',
  },
]

export const sportCard: SportCard = {
  badge: 'Discipline & Création de contenu',
  title: 'Parcours sportif & Sponsoring',
  blocks: [
    {
      id: 'musculation',
      badge: 'Partenariat de marque',
      title: 'Musculation & Partenariat Toutelanutrition',
      icon: 'dumbbell',
      text: 'Pratiquant assidu de musculation depuis **3 ans, à raison de 4 à 5 séances par semaine**, j’ai été **sponsorisé par la marque [Toutelanutrition](https://www.toutelanutrition.com/)** pour produire du contenu promotionnel fitness et nutrition. Un partenariat de confiance qui m’a suivi à l’international, notamment lors de mes séjours à **Budapest** et à **Bali**.',
    },
    {
      id: 'competition',
      badge: 'Compétition & Bénévolat',
      title: 'Compétition & Engagements',
      icon: 'trophy',
      text: '**Ancien pongiste compétiteur** (de 13 à 18 ans, classé 10 — niveau pré-régional / régional) et **ancien footballeur**. Revenu en 2025–2026 m’investir bénévolement dans mon club formateur (coaching en compétition régionale, relanceur en stage et animation événementielle).',
    },
  ],
  pills: ['Régularité', 'Gestion du stress', 'Esprit d’équipe'],
}

// ---------------------------------------------------------------------------
// Section 2 : Projets & Lab
// ---------------------------------------------------------------------------

export const projectsIntro =
  "En parallèle de mes cours à l'ESAIP, j'administre et je sécurise mon propre environnement virtualisé pour mettre en pratique l'architecture réseau, la supervision et la défense active."

export const labNodes: LabNode[] = [
  {
    id: 'proxmox',
    label: 'Hyperviseur Proxmox VE',
    sublabel: 'Serveur dédié · KVM',
    description:
      'Socle de virtualisation du lab : un serveur dédié sous Proxmox VE héberge toutes les machines virtuelles (KVM) et conteneurs LXC. La segmentation réseau repose sur des bridges Linux distincts, et des snapshots permettent de revenir à un état sain avant/après chaque test.',
    components: ['Proxmox VE', 'KVM', 'LXC', 'vmbr0 — WAN', 'vmbr1 — LAN', 'vmbr2 — ATTACK', 'Snapshots'],
    rules: [
      { action: 'Flux', text: 'vmbr0 relie l’interface WAN d’OPNsense à Internet' },
      { action: 'Flux', text: 'vmbr1 (LAN) et vmbr2 (ATTACK) ne communiquent qu’à travers OPNsense' },
      { action: 'Alerte', text: 'Force brute SSH sur l’hyperviseur détectée par Wazuh (T1110.001)' },
    ],
  },
  {
    id: 'wan',
    label: 'Internet / WAN',
    sublabel: 'VPN WireGuard',
    description:
      'Point d’entrée externe du lab. L’accès d’administration à distance passe uniquement par un tunnel VPN WireGuard chiffré : aucun service interne n’est exposé directement.',
    components: ['WireGuard', 'vmbr0'],
    rules: [
      { action: 'Autorisé', text: 'Accès d’administration via le tunnel WireGuard uniquement' },
      { action: 'Bloqué', text: 'Trafic entrant non sollicité vers les segments internes' },
    ],
  },
  {
    id: 'firewall',
    label: 'Pare-feu OPNsense',
    sublabel: 'Suricata IDS / IPS',
    description:
      'Cœur de l’architecture : routage et filtrage entre `vmbr0` (WAN), `vmbr1` (LAN) et `vmbr2` (ATTACK), DNS et DHCP. Suricata inspecte le trafic avec les règles Emerging Threats (`emerging-scan`), d’abord en détection (IDS) puis en blocage actif (IPS), et exporte ses alertes vers Wazuh dans le réseau interne.',
    components: ['OPNsense', 'Suricata', 'Emerging Threats', 'DNS', 'DHCP'],
    rules: [
      { action: 'Bloqué', text: 'Drop IPS : `vmbr2` (ATTACK) → `vmbr1` (LAN), 100 % de perte de paquets vérifiée depuis Kali' },
      { action: 'Flux', text: 'Export des alertes Suricata vers Wazuh (LAN · `vmbr1`)' },
    ],
  },
  {
    id: 'lanSegment',
    label: 'Segment LAN · vmbr1',
    sublabel: 'Réseau interne de production',
    description:
      'Réseau interne relié au pare-feu OPNsense via le bridge `vmbr1`. Il héberge l’Active Directory, le SIEM Wazuh ainsi que les VMs et conteneurs LXC (postes clients et services internes) : la supervision se trouve au cœur du réseau qu’elle protège.',
    components: ['vmbr1', 'Active Directory', 'Wazuh SIEM / XDR', 'VMs', 'Conteneurs LXC'],
    rules: [
      { action: 'Bloqué', text: 'Tout flux provenant de `vmbr2` (ATTACK) — Drop IPS' },
      { action: 'Flux', text: 'Logs et télémétrie Sysmon de l’Active Directory et des VMs vers Wazuh' },
      { action: 'Flux', text: 'Réception des alertes Suricata depuis OPNsense' },
    ],
  },
  {
    id: 'lan',
    label: 'Active Directory',
    sublabel: 'Windows Server 2022 · LAN vmbr1',
    diagramSublabel: 'Windows Server 2022',
    description:
      'Contrôleur de domaine `company.local` sous Windows Server 2022, hébergé dans le réseau interne (`vmbr1`) : durcissement par GPO et serveur de mises à jour WSUS. Sa télémétrie Sysmon et ses Windows Security Logs sont centralisés dans Wazuh.',
    components: ['Windows Server 2022', 'company.local', 'GPO', 'WSUS', 'Sysmon'],
    rules: [
      { action: 'Bloqué', text: 'Tout flux provenant du segment ATTACK (Drop IPS)' },
      { action: 'Flux', text: 'Télémétrie Sysmon et Windows Security Logs vers Wazuh' },
      { action: 'Alerte', text: 'Ouvertures de session privilégiées' },
    ],
  },
  {
    id: 'wazuh',
    label: 'Wazuh SIEM / XDR',
    sublabel: 'Supervision & détection centralisée · LAN vmbr1',
    diagramSublabel: 'SIEM · détection',
    description:
      'Centre de détection hébergé dans le réseau interne (`vmbr1`) : collecte et corrélation des événements Sysmon, des Windows Security Logs et des alertes Suricata. Règles de détection XML personnalisées et notifications en temps réel vers Microsoft Teams via webhook (script Python).',
    components: ['Wazuh', 'Sysmon (SwiftOnSecurity)', 'Windows Security Logs', 'Alertes Suricata', 'Règles XML', 'Python', 'Webhook Teams'],
    rules: [
      { action: 'Flux', text: 'Reçoit les logs de l’Active Directory et des VMs, et les alertes d’OPNsense / Suricata' },
      { action: 'Alerte', text: 'Notification temps réel des alertes critiques dans Microsoft Teams' },
      { action: 'Alerte', text: 'Force brute SSH (MITRE ATT&CK T1110.001)' },
    ],
  },
  {
    id: 'vms',
    label: 'VMs & Conteneurs LXC',
    sublabel: 'Postes clients & services internes · LAN vmbr1',
    diagramLabel: 'VMs & LXC',
    diagramSublabel: 'Postes & services',
    description:
      'Postes clients et services internes virtualisés (VM KVM et conteneurs LXC), hébergés dans le réseau interne (`vmbr1`) et instrumentés avec Sysmon pour remonter leur télémétrie vers Wazuh.',
    components: ['VM (KVM)', 'Conteneurs LXC', 'Postes clients', 'Services internes', 'Sysmon'],
    rules: [
      { action: 'Bloqué', text: 'Tout flux provenant du segment ATTACK (Drop IPS)' },
      { action: 'Flux', text: 'Logs et télémétrie Sysmon vers Wazuh' },
    ],
  },
  {
    id: 'attack',
    label: 'Kali Linux',
    sublabel: 'Segment ATTACK · vmbr2',
    diagramSublabel: 'ATTACK · vmbr2',
    description:
      'Environnement offensif isolé sur `vmbr2`, séparé du réseau interne, pour simuler des attaques — scans Nmap, ARP spoofing, tests Active Directory — afin de valider le blocage IPS et la remontée des alertes dans Wazuh.',
    components: ['Kali Linux', 'Nmap', 'ARP spoofing', 'Tests AD'],
    rules: [
      { action: 'Bloqué', text: 'Accès au Segment LAN `vmbr1` (Drop IPS)' },
      { action: 'Alerte', text: 'Scans Nmap détectés par Suricata (`-sS -T4`)' },
    ],
  },
]

export const projects: Project[] = [
  {
    id: 'homelab-siem',
    title: 'Home Lab Sécurisé & Supervision SIEM (Wazuh)',
    tags: ['Proxmox VE', 'OPNsense', 'Windows Server 2022 (AD)', 'WireGuard', 'Wazuh SIEM', 'Sysmon', 'Python'],
    summary:
      "Conception d'une infrastructure d'entreprise cloisonnée pour en maîtriser l'administration, la visibilité et la détection d'incidents.",
    details: [
      {
        heading: 'Architecture',
        text: 'Hyperviseur Proxmox VE (VM et conteneurs LXC), pare-feu OPNsense gérant le routage, le DNS, le DHCP et les règles de filtrage, domaine Active Directory (Windows Server 2022) et accès distant sécurisé via tunnel VPN WireGuard.',
      },
      {
        heading: 'Détection & Automatisation',
        text: "Déploiement du SIEM Wazuh (extraction manuelle d'image disque vers Proxmox), enrichi par la télémétrie Windows Sysmon (configuration SwiftOnSecurity) et les alertes Suricata. Création de règles XML sur mesure (analyse du log brut, vérification du décodeur, tests) et script Python envoyant automatiquement les alertes critiques vers Microsoft Teams.",
      },
      {
        heading: "Cas d'usage testés",
        text: "Détection d'ouvertures de session privilégiées et de tentatives de force brute SSH sur l'hyperviseur (MITRE ATT&CK `T1110.001`).",
      },
    ],
  },
  {
    id: 'ids-ips',
    title: "Détection et Prévention d'Intrusion Réseau (Suricata IDS / IPS)",
    tags: ['OPNsense', 'Suricata', 'Emerging Threats', 'Kali Linux', 'Nmap'],
    summary:
      "Détection puis blocage actif de scans et d'attaques lancés depuis un segment réseau isolé vers l'infrastructure interne.",
    details: [
      {
        heading: 'Mise en œuvre',
        text: 'Installation de Suricata sur OPNsense avec le jeu de règles Emerging Threats (`emerging-scan`) et création d’un sous-réseau isolé `ATTACK` hébergeant une machine Kali Linux.',
      },
      {
        heading: 'Passage en mode IPS',
        text: 'Bascule de la détection (IDS) vers le blocage actif (IPS) après ajustement de l’accélération matérielle des cartes réseau.',
      },
      {
        heading: 'Validation empirique',
        text: 'Comparaison de scans Nmap (scan standard discret vs scan SYN rapide `-sS -T4`), puis validation d’une règle `Drop` entre Kali et l’Active Directory vérifiée depuis la machine attaquante (100 % de perte de paquets).',
      },
      {
        heading: 'Enseignement',
        text: 'Une mention « bloqué » dans un journal ne suffit pas — toute règle de filtrage doit être vérifiée du point de vue de l’attaquant.',
      },
    ],
  },
  {
    id: 'honeypot',
    title: 'Honeypot Cloud & Analyse des Menaces (T-Pot sur AWS)',
    tags: ['AWS EC2', 'Security Groups', 'T-Pot', 'Analyse de logs'],
    summary: "Déploiement d'un honeypot dans le cloud pour observer et qualifier des attaques automatisées réelles.",
    details: [
      {
        text: "Déploiement de T-Pot sur une instance AWS EC2, restriction stricte des accès d'administration via les groupes de sécurité AWS, collecte et qualification des journaux d'activité pour identifier les vecteurs et comportements d'attaque.",
      },
    ],
  },
  {
    id: 'training-dev',
    title: 'Entraînement Continu & Développement',
    tags: ['TryHackMe', 'Root-Me', 'Python', 'Java', 'C', 'SQL', 'Git'],
    summary: "Pratique régulière sur plateformes cybersécurité et développement d'outils logiciels.",
    details: [
      {
        text: 'Challenges offensifs et défensifs sur TryHackMe et Root-Me (analyse réseau Wireshark, audit web Burp Suite / FFUF, cassage de mots de passe Hashcat / John the Ripper) et projets de développement en Python, Java, C et SQL.',
      },
    ],
  },
]

// ---------------------------------------------------------------------------
// Section 3 : Expériences professionnelles
// ---------------------------------------------------------------------------

export const experiences: Experience[] = [
  {
    id: 'bali',
    badge: 'Stage international',
    title: "Professeur d'informatique — Mission humanitaire",
    organization: 'Orphelinat Chloé Orphans',
    place: 'Denpasar, Bali (Indonésie)',
    dates: 'Juillet – Août 2026',
    summary:
      "Mission de deux mois menée à quatre élèves-ingénieurs de l'ESAIP auprès d'une quinzaine d'enfants (7 à 15 ans) dans un orphelinat de 25 enfants.",
    missions: [
      'Animation en anglais d’ateliers adaptés : algorithmique, graphisme, montage vidéo et bureautique.',
      'Sensibilisation à la sécurité numérique via `Interland` (mots de passe, phishing, protection des données).',
      'Remise en état de postes lents.',
      'Adaptation pédagogique visuelle face à la barrière de la langue et aux contraintes matérielles.',
    ],
    tools: ['Code.org', 'Canva', 'CapCut', 'Excel', 'Interland'],
    gallery: [
      { src: '/bali-cours.jpg', caption: "Atelier d'initiation à l'algorithmique (Code.org) avec les enfants" },
      { src: '/bali-groupe.jpg', caption: "L'équipe ESAIP avec les enfants et l'encadrement de Chloé Orphans" },
      { src: '/bali-enfants.jpg', caption: "Temps d'échange et de partage au sein de l'orphelinat à Denpasar" },
    ],
  },
  {
    id: 'tibco',
    badge: 'Stage',
    title: 'Stage découverte — Cybersécurité, Systèmes & Réseaux',
    organization: 'TIBCO',
    place: 'Saint-Aignan-Grandlieu',
    dates: 'Janvier – Février 2024',
    summary:
      "Immersion de 4 semaines au sein d'une ESN spécialisée dans l'infogérance, le cloud et la cyberdéfense (pôles Run & Build, Cybersécurité sous engagement de confidentialité, et Commerce).",
    missions: [
      'Suivi d’incidents de supervision (`SNMP` / `EVO`).',
      'Étude des sauvegardes (`Veeam Backup`) et des correctifs (`WSUS`).',
      'Découverte de la qualification des alertes et de l’`EDR`.',
      'Déploiement d’un serveur Windows Server 2022 sous VMware.',
      'Réalisation de deux présentations techniques devant les équipes.',
    ],
    tools: ['SNMP', 'EVO', 'Veeam Backup', 'WSUS', 'EDR', 'VMware', 'Windows Server 2022'],
  },
  {
    id: 'kelio',
    badge: 'Stage',
    title: 'Stage',
    organization: 'Kélio',
    place: 'Cholet',
    dates: 'Juillet 2022',
    summary: 'Immersion dans les équipes techniques et le service cybersécurité (SAS).',
    missions: ['Réalisation d’un projet de programmation en Java.'],
    tools: ['Java'],
  },
  {
    id: 'ludwig',
    badge: 'Stage',
    title: 'Stage',
    organization: 'Ludwig Informatique',
    place: 'Bouaye',
    dates: 'Décembre 2019',
    missions: ['Diagnostic matériel.', 'Rénovation de PC.', 'Installation sur site chez des clients.'],
    tools: [],
  },
]

// ---------------------------------------------------------------------------
// Section 3 (suite) : Engagement bénévole
// ---------------------------------------------------------------------------

export interface VolunteerMission {
  title: string
  meta: string
  text: string
}

export const volunteering = {
  title: 'Engagement bénévole & Mentorat sportif',
  organization: 'US Pont Saint Martin Tennis de Table',
  dates: 'Novembre 2025 – Janvier 2026',
  duration: '~35 heures d’engagement',
  context:
    "J'ai pratiqué le tennis de table en compétition de 13 à 18 ans (arrêt en 2023, niveau classé 10 / pré-régional et régional), dont 4 années passées à l'US Pont Saint Martin Tennis de Table. Durant ces 4 années, j'ai participé sans exception à chaque stage de 3 jours (9h–17h) organisé durant les vacances scolaires par mon entraîneur Thomas Le Mansec (actuellement 261ᵉ joueur français, évoluant en Nationale 1). Souhaitant redonner au club formateur ce que j'y avais reçu, je suis revenu m'investir bénévolement à ses côtés entre novembre 2025 et janvier 2026 autour de trois missions :",
  missions: [
    {
      title: 'Relanceur lors des stages jeunes',
      meta: '2 jours intensifs · 16 h',
      text: "Retour derrière la table après plus de deux ans d'arrêt pour épauler mon ancien entraîneur (de 9h à 17h). Rôle de partenaire d'entraînement régulier auprès de jeunes de tous niveaux : renvoi de balles avec précision, mise en place d'exercices techniques et correction des gestes.",
    },
    {
      title: 'Coaching individuel en compétition régionale',
      meta: '1 journée · ~9 h',
      text: "Accompagnement en autonomie d'un jeune joueur de 8 ans (sélectionné au comité départemental) lors d'un tournoi régional réunissant 50 participants. Gestion tactique et émotionnelle tout au long de la journée jusqu'en quart de finale (5ᵉ place finale après un match très serré).",
    },
    {
      title: 'Organisation du Super Loto du club',
      meta: '1 journée · ~10 h',
      text: "Participation complète à la logistique de l'événement annuel de levée de fonds (montage de la salle, gestion des inscriptions et des encaissements) et animation au micro devant plus de 350 participants pour la vérification des grilles gagnantes.",
    },
  ] as VolunteerMission[],
  skills: ['Pédagogie & Mentorat', 'Gestion du stress', 'Prise de parole en public', 'Organisation logistique', "Esprit d'équipe"],
}

// ---------------------------------------------------------------------------
// Section 4 : Formation
// ---------------------------------------------------------------------------

export const education: Education[] = [
  {
    id: 'esaip',
    title: 'Cycle Ingénieur — Informatique, Réseaux & Cybersécurité',
    institution: 'ESAIP École d’Ingénieurs',
    place: 'Angers',
    dates: '2023 – 2028',
    description: 'Actuellement en 4ᵉ année, spécialisation Cybersécurité.',
    current: true,
  },
  {
    id: 'erasmus',
    title: "Semestre d'échange universitaire Erasmus — Informatique",
    institution: 'Óbuda University, John von Neumann Faculty of Informatics',
    place: 'Budapest, Hongrie',
    dates: 'Février – Juin 2026',
    description: 'Cursus suivi en anglais (sécurité cloud, bases de données, développement web, gestion de projet international).',
  },
]

export const certifications: { title: string; detail: string }[] = [
  { title: 'TOEIC — 775 points', detail: 'Certification d’anglais' },
]

export const practicePlatforms: { name: string; description: string }[] = [
  {
    name: 'TryHackMe',
    description: 'Rooms offensives et défensives : analyse réseau (Wireshark), audit web (Burp Suite / FFUF), cassage de mots de passe (Hashcat / John the Ripper).',
  },
  {
    name: 'Root-Me',
    description: 'Challenges techniques réguliers pour entretenir et approfondir la pratique de la cybersécurité.',
  },
]

// ---------------------------------------------------------------------------
// Section 5 : Compétences
// ---------------------------------------------------------------------------

export const skillGroups: SkillGroup[] = [
  {
    category: 'Sécurité & Défense',
    filterLabel: 'Sécurité & Défense',
    skills: ['SIEM / XDR (Wazuh)', 'IDS/IPS (Suricata)', 'EDR', 'Pare-feu OPNsense', 'IAM', 'Analyse de logs', 'MITRE ATT&CK'],
  },
  {
    category: 'Systèmes & Réseaux',
    filterLabel: 'Systèmes & Réseaux',
    skills: ['Active Directory', 'Windows Server', 'GPO', 'WSUS', 'DHCP', 'DNS', 'Segmentation VLAN', 'Routage', 'VPN WireGuard', 'SNMP'],
  },
  {
    category: 'Virtualisation & Cloud',
    filterLabel: 'Virtualisation & Cloud',
    skills: ['Proxmox VE', 'VMware', 'Hyper-V', 'Docker', 'AWS (EC2, Security Groups)'],
  },
  {
    category: 'Audit & Pentest',
    filterLabel: 'Audit & Pentest',
    skills: ['Nmap', 'Wireshark', 'Burp Suite', 'FFUF', 'Hashcat', 'John the Ripper', 'Kali Linux'],
  },
  {
    category: 'Développement & OS',
    filterLabel: 'Développement',
    skills: ['Python', 'Java', 'C', 'SQL', 'Git', 'Windows', 'Linux (Ubuntu, Debian, Kali)'],
  },
]

export const languages: { name: string; level: string }[] = [
  { name: 'Français', level: 'Langue maternelle' },
  { name: 'Anglais', level: 'B2' },
  { name: 'Espagnol', level: 'A2' },
  { name: 'Allemand', level: 'A2' },
]

export const strengths = ['Esprit d’analyse', 'Rigueur', 'Autonomie', 'Adaptabilité', 'Curiosité', 'Travail en équipe']
