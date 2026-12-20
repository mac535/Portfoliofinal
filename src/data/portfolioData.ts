export type RoleLensId =
  | 'all'
  | 'fullstack'
  | 'mobile-iot'
  | 'data-systems'
  | 'support-sdlc';

export interface RoleLensOption {
  id: RoleLensId;
  label: string;
  shortDesc: string;
}

export interface HeroMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
  lenses: RoleLensId[];
}

export interface ExperienceBullet {
  text: string;
  lenses: RoleLensId[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  status?: string;
  roleTags: string[];
  lenses: RoleLensId[];
  summary: string;
  bullets: ExperienceBullet[];
  architectureNotes: string[];
  techStack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  badgeTone: 'emerald' | 'navy' | 'amber' | 'violet' | 'sky';
  tagline: string;
  techStack: string[];
  lenses: RoleLensId[];
  problem: string;
  architecture: string[];
  outcomes: string[];
  githubUrl?: string;
  liveUrl?: string;
  isPrivateRepo?: boolean;
}

export interface MoreBuildItem {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  lenses: RoleLensId[];
  githubUrl: string;
}

export interface SkillEntry {
  name: string;
  lenses: RoleLensId[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillEntry[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  highlight: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Honor' | 'Certification' | 'Leadership';
  detail?: string;
}

export interface CampusRoleItem {
  id: string;
  role: string;
  organization: string;
  focus: string;
}

export const PROFILE = {
  name: 'Maria Alex Chakola',
  monogram: 'MAC',
  roleSubtitle:
    'Software Engineer • Full-Stack Developer • Application Support & Delivery',
  location: 'Kochi / Thrissur, Kerala',
  graduation: 'B.Tech IT, CUSAT • Class of 2027',
  cgpa: '8.75 / 10',
  email: 'mariaalexchakola@gmail.com',
  phone: '+91 8078907618',
  linkedin: 'https://www.linkedin.com/in/maria-alex-chakola-090005292/',
  github: 'https://github.com/mac535',
  resumePath: '/resume.pdf',
  photoPath: '/maria-portfolio.jpg',
  intro:
    'B.Tech Information Technology undergraduate at CUSAT (CGPA 8.75) with hands-on production experience shipping multi-district government web portals on AWS, cross-platform Flutter apps, and ROS2 robotics software. Focused on reliable full-stack engineering, structured SDLC delivery, and data-driven systems.',
};

export const ROLE_LENSES: RoleLensOption[] = [
  {
    id: 'all',
    label: 'All Work',
    shortDesc: 'Complete placement profile across all engineering domains',
  },
  {
    id: 'fullstack',
    label: 'Full-Stack & Cloud',
    shortDesc: 'React, Node.js, PostgreSQL, REST APIs, JWT/RBAC & AWS',
  },
  {
    id: 'mobile-iot',
    label: 'Mobile & IoT',
    shortDesc: 'Flutter, Dart, Firebase, ESP32 hardware & ROS2 robotics',
  },
  {
    id: 'data-systems',
    label: 'Data & Systems',
    shortDesc: 'Deep Learning, TrOCR, MediaPipe, Python & data workflows',
  },
  {
    id: 'support-sdlc',
    label: 'Support & SDLC',
    shortDesc: 'Live production support, Postman API testing, SRS & Agile',
  },
];

export const HERO_METRICS: HeroMetric[] = [
  {
    id: 'cgpa',
    value: '8.75 / 10',
    label: 'CGPA • CUSAT',
    detail: 'B.Tech Information Technology (2023 – 2027)',
    lenses: ['fullstack', 'data-systems', 'support-sdlc'],
  },
  {
    id: 'internships',
    value: '4',
    label: 'Industry Internships',
    detail: 'Full-Stack, Robotics, Game Dev & Mobile',
    lenses: ['fullstack', 'mobile-iot', 'support-sdlc'],
  },
  {
    id: 'hackathon',
    value: '1st Prize',
    label: 'Incepto Hackathon',
    detail: 'Out of 20+ teams with decentralized E-Vote',
    lenses: ['fullstack'],
  },
  {
    id: 'ghci',
    value: '3× Scholar',
    label: 'GHCI & FOSS India',
    detail: 'GHCI 2025 & 2027 Student Scholar • FOSS India 2026 Diversity Scholar',
    lenses: ['all', 'data-systems', 'fullstack'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'curiefy',
    role: 'Web Developer Intern',
    organization: 'Curiefy',
    location: 'Kerala (Remote / Hybrid)',
    period: 'Jun 2026 – Present',
    status: 'Active Production',
    roleTags: ['Full-Stack', 'AWS Cloud', 'Live Support'],
    lenses: ['fullstack', 'support-sdlc'],
    summary:
      "Built and maintain a live full-stack government school portal supporting Kerala's Stream Hub initiative across districts, serving active coordinators and 23 Stream Hub experts.",
    bullets: [
      {
        text: "Built and maintain a live full-stack government school portal (React, Node.js, PostgreSQL) supporting Kerala's Stream Hub initiative across districts.",
        lenses: ['fullstack'],
      },
      {
        text: 'Designed role-based access (Admin/Expert) for BRC-level attendance tracking and stock verification.',
        lenses: ['fullstack', 'support-sdlc'],
      },
      {
        text: 'Deployed and managed production workloads on AWS (EC2, S3) with reliable media/document storage.',
        lenses: ['fullstack'],
      },
      {
        text: 'Actively resolve live production issues for 23 Stream Hub experts and validate file uploads tied to expert payouts.',
        lenses: ['support-sdlc'],
      },
      {
        text: 'Secured API endpoints and workflows using JWT authentication and Zod schema input validation.',
        lenses: ['fullstack', 'support-sdlc'],
      },
    ],
    architectureNotes: [
      'RBAC middleware separates Admin oversight from BRC-level Expert submissions.',
      'Zod request schemas enforce strict payload and payout-attachment validation prior to S3 persistence.',
      'PostgreSQL relational schema models district, BRC, attendance, stock, and payout verification states.',
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'AWS EC2', 'AWS S3', 'JWT', 'Zod'],
  },
  {
    id: 'rextech',
    role: 'Game Development Intern',
    organization: 'RexTech Studios',
    location: 'Remote',
    period: 'May 2025 – Jun 2025',
    roleTags: ['UI Systems', 'Animations', 'Cross-Functional'],
    lenses: ['fullstack', 'support-sdlc'],
    summary:
      'Delivered interactive animations, UI enhancements, and cross-functional technical deliverables in a fast-paced studio environment.',
    bullets: [
      {
        text: 'Built responsive animations and interactive UI enhancements to elevate player feedback and visual polish.',
        lenses: ['fullstack'],
      },
      {
        text: 'Contributed to cross-functional technical deliverables beyond core game development, collaborating across design and engineering.',
        lenses: ['support-sdlc'],
      },
    ],
    architectureNotes: [
      'Modularized UI state transitions and animation triggers for predictable frame pacing.',
      'Partnered with multidisciplinary team members to document and ship milestone deliverables on schedule.',
    ],
    techStack: ['Game UI', 'Animation Systems', 'Cross-Functional SDLC'],
  },
  {
    id: 'horizon',
    role: 'Robotics Software Intern',
    organization: 'Horizon, CUSAT',
    location: 'Kochi, Kerala',
    period: 'Mar 2025 – Jun 2025',
    roleTags: ['ROS2', 'Autonomous Navigation', 'Sensors'],
    lenses: ['mobile-iot', 'data-systems'],
    summary:
      'Developed autonomous rover mapping, path planning, and control software integrating LIDAR and ZED2 stereo depth perception.',
    bullets: [
      {
        text: 'Developed autonomous rover mapping, path planning, and control systems using ROS2.',
        lenses: ['mobile-iot'],
      },
      {
        text: 'Integrated LIDAR and ZED2 depth camera sensor streams for real-time environment perception and obstacle avoidance.',
        lenses: ['mobile-iot', 'data-systems'],
      },
    ],
    architectureNotes: [
      'ROS2 node graph fused 2D/3D LIDAR scans with ZED2 depth point clouds for SLAM localization.',
      'Closed-loop path planner published velocity commands with safety-bounds telemetry.',
    ],
    techStack: ['ROS2', 'LIDAR', 'ZED2 Depth Camera', 'Python', 'C++'],
  },
  {
    id: 'keltron',
    role: 'App Development Intern',
    organization: 'Keltron, Kochi',
    location: 'Kochi, Kerala',
    period: 'May 2024 – Jun 2024',
    roleTags: ['Mobile', 'Flutter', 'MVC'],
    lenses: ['mobile-iot', 'support-sdlc'],
    summary:
      'Engineered and delivered a cross-platform mobile productivity application using Flutter, Dart, and clean MVC separation.',
    bullets: [
      {
        text: 'Engineered and delivered a cross-platform To-Do productivity mobile app in Flutter and Dart.',
        lenses: ['mobile-iot'],
      },
      {
        text: 'Structured the codebase using Model-View-Controller (MVC) architecture for maintainability and clean state updates.',
        lenses: ['mobile-iot', 'support-sdlc'],
      },
    ],
    architectureNotes: [
      'Separated task models, controller logic, and reusable Material UI views under strict MVC boundaries.',
      'Verified cross-platform layout consistency across Android form factors.',
    ],
    techStack: ['Flutter', 'Dart', 'MVC Architecture', 'Responsive UI'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'stream-hub',
    title: 'Curiefy STREAM Hub Portal',
    badge: 'Live Production',
    badgeTone: 'emerald',
    tagline:
      'Multi-district government school portal with RBAC, attendance/stock workflows, and live support for 23 experts.',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'AWS (EC2, S3)', 'JWT', 'Zod'],
    lenses: ['fullstack', 'support-sdlc'],
    problem:
      "Kerala's Stream Hub initiative needed a centralized, auditable web platform to coordinate BRC-level school attendance, lab stock verification, and payout-linked document uploads across districts.",
    architecture: [
      'React frontend communicating with a RESTful Node.js / Express backend and PostgreSQL database.',
      'Role-Based Access Control (Admin / Expert) authenticated via stateless JWT tokens.',
      'Zod schema validation on API payloads and uploaded file metadata before persisting assets to AWS S3.',
      'Production deployment hosted on AWS EC2 with ongoing live issue triage.',
    ],
    outcomes: [
      'Actively serves 23 Stream Hub experts across districts in live production.',
      'Eliminated manual spreadsheet reconciliation for BRC attendance and stock verification.',
      'Ensured payout integrity through validated file upload workflows.',
    ],
    githubUrl: undefined,
    liveUrl: 'https://curiefy-streamhub.duckdns.org/',
    isPrivateRepo: true,
  },
  {
    id: 'shaca',
    title: 'SHACA – Community Tool Rental App',
    badge: 'Mobile',
    badgeTone: 'sky',
    tagline:
      'Cross-platform app enabling gated-community residents to list, discover, and borrow tools with real-time DB, auth, and approval flows.',
    techStack: ['Flutter', 'Dart', 'Firebase Auth', 'Realtime DB', 'Cloud Storage'],
    lenses: ['mobile-iot', 'fullstack'],
    problem:
      'Residents in gated communities frequently purchase rarely used tools; there was no trusted, hyper-local way to discover, request, and track borrowed tools among neighbors.',
    architecture: [
      'Cross-platform Flutter & Dart client with responsive listing, search, and booking status views.',
      'Firebase Authentication for verified resident onboarding and session management.',
      'Firebase Realtime Database for instant availability updates and request/approval state machines.',
      'Firebase Cloud Storage for tool photography and item condition records.',
    ],
    outcomes: [
      'End-to-end peer-to-peer lending lifecycle from listing to approval and return.',
      'Real-time synchronization prevents double-booking conflicts.',
    ],
    githubUrl: 'https://github.com/mac535/Shaca',
  },
  {
    id: 'e-vote',
    title: 'E-Vote System',
    badge: '1st Prize – Incepto Hackathon',
    badgeTone: 'amber',
    tagline:
      'Decentralized, tamper-proof e-voting prototype using real-time distributed data sync; placed 1st out of 20+ teams.',
    techStack: ['JavaScript', 'Gun.js', 'Distributed Graph Sync', 'Web UI'],
    lenses: ['fullstack'],
    problem:
      'Centralized voting prototypes introduce single points of failure and trust bottlenecks during rapid campus or community elections.',
    architecture: [
      'Peer-to-peer decentralized state layer powered by Gun.js distributed graph synchronization.',
      'Tamper-evident ballot recording and real-time tally aggregation without a single central database.',
      'Clean, accessible voter interface built in vanilla JavaScript for low-latency interaction.',
    ],
    outcomes: [
      'Awarded 1st Prize out of 20+ competing teams at Incepto Hackathon.',
      'Demonstrated live multi-node vote propagation and tamper resistance during judging.',
    ],
    githubUrl: 'https://github.com/mac535/E-Vote',
  },
  {
    id: 'posturesync',
    title: 'PostureSync',
    badge: 'Chrome Extension',
    badgeTone: 'violet',
    tagline:
      'Real-time privacy-first Chrome extension tracking posture and blink rate via local webcam to flag neck and eye strain habits.',
    techStack: ['React', 'TypeScript', 'MediaPipe', 'Chrome Extensions API'],
    lenses: ['data-systems', 'fullstack'],
    problem:
      'Long coding and study sessions cause unnoticed forward-head posture and reduced blink rates, while cloud-based wellness tools raise webcam privacy concerns.',
    architecture: [
      '100% client-side computer vision inference using MediaPipe Face & Pose landmarks — zero video frames leave the browser.',
      'TypeScript + React popup and background service worker tracking ergonomic thresholds over time.',
      'Non-intrusive alerts when neck tilt or low blink-rate intervals exceed healthy baselines.',
    ],
    outcomes: [
      'Zero-server, privacy-preserving ergonomic monitoring directly inside Chrome.',
      'Real-time landmark tracking with low CPU overhead during daily workflows.',
    ],
    githubUrl: 'https://github.com/mac535/syncpostureextension',
  },
  {
    id: 'prescription-ocr',
    title: 'Handwritten Prescription Recognition',
    badge: 'In Progress',
    badgeTone: 'navy',
    tagline:
      'Team major project digitising handwritten medical prescriptions to reduce medication errors, benchmarking TrOCR against Tesseract and EasyOCR.',
    techStack: ['Python', 'Deep Learning', 'TrOCR', 'Tesseract', 'EasyOCR'],
    lenses: ['data-systems'],
    problem:
      'Illegible handwritten medical prescriptions contribute to dispensing delays and medication errors in clinical and pharmacy workflows.',
    architecture: [
      'Transformer-based OCR (TrOCR) pipeline fine-tuned for cursive and domain-specific medical terminology.',
      'Structured evaluation harness designed to benchmark Character Error Rate (CER) and Word Error Rate (WER) against Tesseract and EasyOCR baselines.',
      'Image preprocessing pipeline for contrast normalization and line segmentation.',
    ],
    outcomes: [
      'Active B.Tech major team project targeting measurable CER/WER improvements over classical OCR.',
      'Modular Python evaluation pipeline ready for comparative benchmarking.',
    ],
    githubUrl: undefined,
  },
  {
    id: 'iot-attendance',
    title: 'IoT Attendance Tracker',
    badge: 'Hardware + Cloud',
    badgeTone: 'sky',
    tagline:
      'Real-time attendance system with REST-style cloud-hardware communication; presented at Build for Thrissur & HackEuropa.',
    techStack: ['React', 'Firebase', 'ESP32', 'REST APIs', 'Embedded C++'],
    lenses: ['mobile-iot', 'fullstack'],
    problem:
      'Manual roll calls consume instructional time and are prone to proxy entries or delayed digital record keeping.',
    architecture: [
      'ESP32 microcontroller capturing attendance events and dispatching REST-style payloads to Firebase.',
      'React dashboard subscribing to real-time attendance logs for instant verification and reporting.',
      'Hardware-to-cloud synchronization with fault-tolerant retry handling.',
    ],
    outcomes: [
      'Selected and presented at both Build for Thrissur and HackEuropa.',
      'Delivered sub-second hardware-to-dashboard attendance updates.',
    ],
    githubUrl: 'https://github.com/mac535/auto_attend',
  },
];

export const MORE_BUILDS: MoreBuildItem[] = [
  {
    id: 'movie-buff',
    title: 'Movie Buff',
    description:
      'Full-stack movie discovery and watchlist web app integrating TMDB metadata with relational SQL persistence.',
    techStack: ['Node.js', 'Express.js', 'SQL', 'TMDB API'],
    lenses: ['fullstack'],
    githubUrl: 'https://github.com/mac535/moviebuff',
  },
  {
    id: 'stock-prediction',
    title: 'Stock Prediction App',
    description:
      'Interactive financial trend explorer and forecasting dashboard pulling live market series via yfinance.',
    techStack: ['Python', 'Streamlit', 'yfinance'],
    lenses: ['data-systems'],
    githubUrl: 'https://github.com/mac535/stock-prediction',
  },
  {
    id: 'lifestyle-chatbot',
    title: 'Lifestyle Chatbot (Dr. Pashupathy)',
    description:
      'Interactive wellness and daily-habit assistant built in Python with structured REST API integration.',
    techStack: ['Python', 'REST API integration'],
    lenses: ['data-systems'],
    githubUrl: 'https://github.com/expertcoder69/Dr.Pashupathy',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming, OOP & algorithmic problem solving',
    skills: [
      { name: 'Java (OOP, DSA)', lenses: ['fullstack', 'support-sdlc'] },
      { name: 'JavaScript', lenses: ['fullstack'] },
      { name: 'TypeScript', lenses: ['fullstack', 'data-systems'] },
      { name: 'Python', lenses: ['data-systems', 'mobile-iot'] },
      { name: 'C', lenses: ['mobile-iot'] },
      { name: 'C++', lenses: ['mobile-iot'] },
      { name: 'Dart', lenses: ['mobile-iot'] },
      { name: 'PHP', lenses: ['fullstack'] },
    ],
  },
  {
    id: 'frontend-mobile',
    title: 'Frontend & Mobile',
    subtitle: 'Responsive web interfaces & cross-platform mobile apps',
    skills: [
      { name: 'React', lenses: ['fullstack', 'mobile-iot'] },
      { name: 'Flutter', lenses: ['mobile-iot'] },
      { name: 'HTML5', lenses: ['fullstack'] },
      { name: 'CSS3', lenses: ['fullstack'] },
      { name: 'Responsive UI/UX', lenses: ['fullstack', 'mobile-iot'] },
    ],
  },
  {
    id: 'backend-security',
    title: 'Backend & Security',
    subtitle: 'RESTful services, auth & schema-enforced APIs',
    skills: [
      { name: 'Node.js', lenses: ['fullstack', 'support-sdlc'] },
      { name: 'Express.js', lenses: ['fullstack'] },
      { name: 'REST APIs', lenses: ['fullstack', 'mobile-iot', 'support-sdlc'] },
      { name: 'Firebase', lenses: ['mobile-iot', 'fullstack'] },
      { name: 'JWT Auth', lenses: ['fullstack', 'support-sdlc'] },
      { name: 'Zod Validation', lenses: ['fullstack', 'support-sdlc'] },
      { name: 'RBAC', lenses: ['fullstack', 'support-sdlc'] },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational, document & real-time data stores',
    skills: [
      { name: 'PostgreSQL', lenses: ['fullstack', 'data-systems'] },
      { name: 'MySQL / SQL', lenses: ['fullstack', 'data-systems', 'support-sdlc'] },
      { name: 'MongoDB', lenses: ['fullstack'] },
      { name: 'Firebase Realtime DB', lenses: ['mobile-iot'] },
    ],
  },
  {
    id: 'cloud-devops-hardware',
    title: 'Cloud, DevOps & Hardware',
    subtitle: 'Deployment, containers, robotics & embedded systems',
    skills: [
      { name: 'AWS (EC2, S3)', lenses: ['fullstack', 'support-sdlc'] },
      { name: 'Docker', lenses: ['fullstack', 'support-sdlc'] },
      { name: 'Kubernetes', lenses: ['fullstack'] },
      { name: 'Jenkins', lenses: ['support-sdlc', 'fullstack'] },
      { name: 'Git / GitHub', lenses: ['fullstack', 'mobile-iot', 'support-sdlc', 'data-systems'] },
      { name: 'ROS2', lenses: ['mobile-iot'] },
      { name: 'ESP32', lenses: ['mobile-iot'] },
      { name: 'MATLAB', lenses: ['data-systems', 'mobile-iot'] },
    ],
  },
  {
    id: 'sdlc-testing',
    title: 'SDLC, Testing & Delivery',
    subtitle: 'Production support, QA workflows & release reliability',
    skills: [
      { name: 'Agile', lenses: ['support-sdlc', 'fullstack'] },
      { name: 'SRS Documentation', lenses: ['support-sdlc'] },
      { name: 'Manual & API Testing (Postman)', lenses: ['support-sdlc', 'fullstack'] },
      { name: 'Live Troubleshooting', lenses: ['support-sdlc'] },
      { name: 'REST API Integration', lenses: ['fullstack', 'data-systems', 'support-sdlc'] },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'cusat',
    degree: 'B.Tech in Information Technology',
    institution: 'Cochin University of Science and Technology (CUSAT)',
    period: '2023 – 2027',
    score: 'CGPA: 8.75 / 10',
    highlight:
      'Coursework in Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, Software Engineering, and Machine Learning.',
  },
  {
    id: 'isc',
    degree: 'Class 12 (ISC)',
    institution: 'Hari Sri Vidya Nidhi School, Thrissur',
    period: '2023',
    score: '87.6%',
    highlight: '100% / School Topper in Computer Science (Java).',
  },
];

export const CERTIFICATIONS_AND_HONORS: CertificationItem[] = [
  {
    id: 'foss-india-2026',
    title: 'FOSS India 2026 Diversity Scholar',
    issuer: 'FOSS India',
    category: 'Honor',
    detail: 'Selected diversity scholar recognizing open-source engineering and community engagement.',
  },
  {
    id: 'ghci-2027',
    title: 'GHCI 2027 Student Scholar',
    issuer: 'Grace Hopper Celebration India',
    category: 'Honor',
    detail: 'Selected student scholar recognizing technical merit and leadership in computing.',
  },
  {
    id: 'ghci-2025',
    title: 'GHCI 2025 Student Scholar',
    issuer: 'Grace Hopper Celebration India',
    category: 'Honor',
    detail: 'Selected student scholar recognizing academic excellence and engineering potential.',
  },
  {
    id: 'fso',
    title: 'Full Stack Open',
    issuer: 'University of Helsinki',
    category: 'Certification',
    detail: 'Modern React, Node.js, REST APIs, testing, and relational/document backends.',
  },
  {
    id: 'nptel-ds',
    title: 'Data Science & Engineering',
    issuer: 'NPTEL — IIT Madras',
    category: 'Certification',
  },
  {
    id: 'nptel-sc',
    title: 'Soft Computing',
    issuer: 'NPTEL — IIT Kharagpur',
    category: 'Certification',
  },
  {
    id: 'nptel-hrm',
    title: 'Analytics & Systems in HRM',
    issuer: 'NPTEL — IIT Guwahati',
    category: 'Certification',
  },
  {
    id: 'devops',
    title: 'DevOps Workshop',
    issuer: 'CUSAT',
    category: 'Certification',
  },
  {
    id: 'trinity',
    title: 'Grade 3 Keyboard',
    issuer: 'Trinity College London',
    category: 'Honor',
  },
  {
    id: 'captain',
    title: 'Junior School Captain',
    issuer: 'Hari Sri Vidya Nidhi School',
    category: 'Leadership',
  },
];

export const CAMPUS_ROLES: CampusRoleItem[] = [
  {
    id: 'seds',
    role: 'Tech Team Member',
    organization: 'SEDS CUSAT',
    focus: 'Engineering & technical initiatives for space exploration student chapter',
  },
  {
    id: 'tedx',
    role: 'Sponsorship Team Member',
    organization: 'TEDx CUSAT',
    focus: 'Corporate outreach, partner coordination, and event sponsorship',
  },
  {
    id: 'vibhava',
    role: 'Executive Committee',
    organization: 'Vibhava',
    focus: 'Student leadership, operations, and cross-team program execution',
  },
  {
    id: 'hack-europa',
    role: 'Event Organiser',
    organization: 'Hack Europa',
    focus: 'Hackathon logistics, participant support, and technical coordination',
  },
];
