export interface Project {
  id: string;
  title: string;
  subtitle: string;
  type: string;
  role: string;
  github?: string;
  accent: string;
  badgeColor: string;
  summary: string;
  highlights: string[];
  architecture: string[];
  tech: string[];
}

export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  level: string;
}

export const PROFILE = {
  name: 'Nguyen Khanh Duy',
  shortName: 'Khanh Duy',
  handle: 'kzuy.online',
  role: 'Full-Stack Web Developer Intern',
  subRole: 'Web • Mobile • .NET Systems',
  location: 'Ho Chi Minh City, Vietnam',
  email: 'kzuy2805@gmail.com',
  phone: '0965 252 099',
  github: 'https://github.com/kzuy2805',
  linkedin: 'https://www.linkedin.com/in/kzuy2805/',
  university: 'Ho Chi Minh City University of Industry and Trade (HUIT)',
  major: 'Information Technology',
  period: '2023 – 2027 (Expected)',
  availability: 'Available Full-Time (up to 6 days/week)',
  bio: 'Information Technology student passionate about building responsive web interfaces, scalable RESTful APIs, and automated relational database systems. Fast self-learner ready to ship real-world products.',
};

export const TYPEWRITER_ROLES = [
  'Full-Stack Web Apps',
  'RESTful APIs & Auth',
  'ASP.NET MVC & .NET 8',
  'React Native Mobile Apps',
  'SQL Server Automation',
];

export const SKILLS: SkillItem[] = [
  { name: 'C# / .NET 8', category: 'Backend', level: 'Core' },
  { name: 'ASP.NET MVC', category: 'Backend', level: 'Core' },
  { name: 'TypeScript', category: 'Frontend', level: 'Core' },
  { name: 'JavaScript (ES6+)', category: 'Frontend', level: 'Core' },
  { name: 'React / React Native', category: 'Frontend', level: 'Core' },
  { name: 'HTML5 & CSS3', category: 'Frontend', level: 'Core' },
  { name: 'Bootstrap & jQuery', category: 'Frontend', level: 'Proficient' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 'Proficient' },
  { name: 'EF Core 9', category: 'Backend', level: 'Core' },
  { name: 'RESTful APIs & JWT', category: 'Backend', level: 'Core' },
  { name: 'Swagger / OpenAPI', category: 'Backend', level: 'Proficient' },
  { name: 'VNPay / MoMo API', category: 'Backend', level: 'Integrated' },
  { name: 'SQL Server (Triggers/SP)', category: 'Database', level: 'Core' },
  { name: 'MySQL', category: 'Database', level: 'Proficient' },
  { name: 'Neo4j', category: 'Database', level: 'Familiar' },
  { name: 'Git (Branching/Staging)', category: 'Tools', level: 'Core' },
  { name: 'Docker', category: 'Tools', level: 'Proficient' },
  { name: 'Postman', category: 'Tools', level: 'Core' },
  { name: 'C++ (Essentia)', category: 'Backend', level: 'Integrated' },
  { name: 'PHP', category: 'Backend', level: 'Familiar' },
];

export const PROJECTS: Project[] = [
  {
    id: 'moodify',
    title: 'Moodify',
    subtitle: 'Cross-Platform Music Streaming',
    type: 'Graduation Thesis • Team Project',
    role: 'End-User Features & Client Integration',
    github: 'https://github.com/dreayrt/Moodify',
    accent: 'from-cyan-500 to-blue-600',
    badgeColor: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    summary:
      'Cross-platform Web & Mobile (React Native) music streaming system sharing a unified RESTful API, powered by C++ acoustic feature extraction for mood-based recommendations.',
    highlights: [
      'Built core end-user features and flows across the music streaming platform: playback controls, playlists, search, and mood-based browsing.',
      'Integrated user-facing screens with a unified RESTful API and a C++ Essentia acoustic analysis service (HPCP, RhythmExtractor2013, DFA).',
      'Synchronized state and audio metadata cleanly across mobile and web clients.',
    ],
    architecture: [
      'React Native / Web Client  -->  Unified RESTful API',
      'Audio Upload / Stream  -->  C++ Essentia Feature Extractor',
      'Mood Classifier (Valence / Energy)  -->  Personalized Playlists',
    ],
    tech: ['React Native', 'C++', 'Essentia', 'RESTful API', 'Cross-platform'],
  },
  {
    id: 'ministore',
    title: 'MiniStore (MiniShop)',
    subtitle: 'Retail & Inventory Management System',
    type: 'Personal Project • Full Ownership',
    role: 'Sole Developer (UI, Logic & Database)',
    github: 'https://github.com/kzuy2805/MiniStore',
    accent: 'from-teal-500 to-emerald-600',
    badgeColor: 'bg-teal-50 text-teal-700 border-teal-200',
    summary:
      'End-to-end .NET 8 WinForms convenience store management application with RBAC, real-time webcam barcode scanning, QuestPDF invoicing, and SQL Server automation.',
    highlights: [
      'Developed a .NET 8 WinForms store management app with modular single-window UI, RBAC (Admin / Staff / Customer), and infinite-scroll catalog.',
      'Integrated real-time webcam barcode scanning (AForge + ZXing.Net), QuestPDF invoice export, LibVLC background video, and Gmail SMTP OTP recovery.',
      'Automated inventory, supplier debt, and shelf sync on SQL Server via 14 tables, persisted computed columns, triggers, views, and stored procedures (EF Core 9).',
    ],
    architecture: [
      'WinForms UI (Guna.UI2)  -->  EF Core 9 (Database-First)',
      'Webcam Stream (AForge)  -->  ZXing.Net Decoder  -->  POS Cart',
      'SQL Server (14 Tables)  -->  Triggers & SPs Auto-Sync Stock/Debt',
    ],
    tech: ['C#', '.NET 8', 'EF Core 9', 'SQL Server', 'ZXing.Net', 'QuestPDF', 'LibVLC'],
  },
  {
    id: 'mobilestore',
    title: 'MobileStore',
    subtitle: 'E-Commerce Web Platform',
    type: 'Academic Team Project',
    role: 'Frontend UI/UX & Payment Flow Integration',
    github: 'https://github.com/kzuy2805/WebBanDienThoai',
    accent: 'from-indigo-500 to-violet-600',
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    summary:
      'Full-stack phone retail web platform built with ASP.NET MVC featuring responsive shopping flows, promo/student discounts, OTP recovery, and VNPay/MoMo payment gateways.',
    highlights: [
      'Designed and implemented the frontend UI/UX for product catalog, filtering, shopping cart, product reviews, and checkout pages using Bootstrap and jQuery.',
      'Collaborated with backend team to connect user interfaces with promo/student offer codes, email OTP password recovery, and VNPay / MoMo payment flows.',
      'Supported role-based admin views for warehouse stock-in receipts, inventory tracking, and revenue statistics.',
    ],
    architecture: [
      'Responsive UI (Bootstrap + jQuery)  -->  ASP.NET MVC Controllers',
      'Checkout Flow  -->  VNPay / MoMo Payment Gateway Callbacks',
      'SQL Server  -->  Order, Inventory & Revenue Reporting',
    ],
    tech: ['HTML5', 'CSS3', 'Bootstrap', 'jQuery', 'C#', 'ASP.NET MVC', 'SQL Server'],
  },
];
