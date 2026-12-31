export type Lang = 'en' | 'vi';

export interface LocalizedProject {
  id: string;
  number: string;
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

export const STATIC_INFO = {
  nameEn: 'Nguyen Khanh Duy',
  nameVi: 'Nguyễn Khánh Duy',
  shortNameEn: 'Khanh Duy',
  shortNameVi: 'Khánh Duy',
  handle: 'kzuy.online',
  email: 'kzuy2805@gmail.com',
  phone: '0965 252 099',
  dob: '28/05/2005',
  github: 'https://github.com/kzuy2805',
  linkedin: 'https://www.linkedin.com/in/kzuy2805/',
};

export const CONTENT: Record<
  Lang,
  {
    nav: {
      about: string;
      skills: string;
      projects: string;
      contact: string;
      cmdHint: string;
    };
    hero: {
      badge: string;
      greeting: string;
      iBuild: string;
      bio: string;
      ctaProjects: string;
      copyEmail: string;
      copied: string;
      typewriter: string[];
    };
    about: {
      badge: string;
      title: string;
      intro: string;
      portraitRole: string;
      portraitLocation: string;
      infoItems: Array<{ label: string; value: string; iconKey: 'user' | 'cake' | 'map' | 'edu' | 'code' | 'lang' }>;
      focusCards: Array<{ title: string; desc: string; tags: string[] }>;
      thesisLabel: string;
      thesisText: string;
    };
    skills: {
      badge: string;
      title: string;
      tabs: {
        All: string;
        Frontend: string;
        Backend: string;
        Database: string;
        Tools: string;
      };
      corePracticesLabel: string;
      corePractices: string[];
    };
    projectsSection: {
      badge: string;
      title: string;
      hint: string;
      inspectBtn: string;
      myRoleLabel: string;
      keyContribLabel: string;
      archLabel: string;
      viewSourceBtn: string;
    };
    projects: LocalizedProject[];
    contact: {
      badge: string;
      title: string;
      desc: string;
      location: string;
    };
    terminal: {
      welcome: string;
      placeholder: string;
      notFound: string;
      commands: Record<string, string[]>;
    };
    cmdPalette: {
      placeholder: string;
      navigation: string;
      actions: string;
      switchLang: string;
      copyEmail: string;
      openGithub: string;
      openLinkedin: string;
      noResults: string;
    };
    footer: string;
  }
> = {
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
      cmdHint: 'Quick Menu',
    },
    hero: {
      badge: 'Full-Stack Web Developer • Ho Chi Minh City',
      greeting: "Hello, I'm",
      iBuild: 'I specialize in',
      bio: 'Information Technology student at HUIT specializing in Full-Stack Web, Mobile, and .NET applications. Focused on clean interfaces, reliable RESTful APIs, and well-structured relational databases.',
      ctaProjects: 'View Projects',
      copyEmail: 'Copy Email',
      copied: 'Copied!',
      typewriter: [
        'Full-Stack Web Apps',
        'RESTful APIs & JWT Auth',
        'ASP.NET MVC & .NET 8',
        'React Native Mobile Apps',
        'Database Architecture',
      ],
    },
    about: {
      badge: 'Profile',
      title: 'About Me',
      intro:
        'I enjoy taking products from UI design all the way to backend APIs and database design. Always eager to learn modern engineering workflows, write maintainable code, and ship real-world features.',
      portraitRole: 'Full-Stack Web Developer',
      portraitLocation: 'Ho Chi Minh City, Vietnam',
      infoItems: [
        { label: 'Full Name', value: 'Nguyen Khanh Duy', iconKey: 'user' },
        { label: 'Date of Birth', value: STATIC_INFO.dob, iconKey: 'cake' },
        { label: 'Hometown', value: 'Ho Chi Minh City, Vietnam', iconKey: 'map' },
        { label: 'University', value: 'HUIT (2023 – 2027)', iconKey: 'edu' },
        { label: 'Major', value: 'Information Technology', iconKey: 'code' },
        { label: 'Languages', value: 'Vietnamese • English', iconKey: 'lang' },
      ],
      focusCards: [
        {
          title: 'Full-Stack Web & Mobile',
          desc: 'Building responsive client experiences with TypeScript, React, React Native, Bootstrap, and ASP.NET MVC connected to unified REST APIs.',
          tags: ['TypeScript', 'React Native', 'ASP.NET MVC'],
        },
        {
          title: '.NET & Relational Databases',
          desc: 'Designing structured SQL Server schemas with EF Core 9, automated triggers, stored procedures, and clean role-based access control.',
          tags: ['C# / .NET 8', 'EF Core 9', 'SQL Server'],
        },
      ],
      thesisLabel: 'Graduation Thesis:',
      thesisText:
        'Moodify — Cross-platform Web & Mobile Music Streaming System with C++ Acoustic Feature Extraction.',
    },
    skills: {
      badge: 'Tech Stack',
      title: 'Technologies & Tools',
      tabs: {
        All: 'All',
        Frontend: 'Frontend & Mobile',
        Backend: 'Backend & API',
        Database: 'Databases',
        Tools: 'DevOps & Tools',
      },
      corePracticesLabel: 'Core Engineering Practices',
      corePractices: [
        'OOP & Clean Architecture',
        'RESTful API & JWT Auth',
        'Role-Based Access Control (RBAC)',
        'Git Branching & Staging',
        'SQL Triggers & Stored Procedures',
      ],
    },
    projectsSection: {
      badge: 'Selected Work',
      title: 'Featured Projects',
      hint: 'Click any project to inspect architecture & my role',
      inspectBtn: 'Inspect Architecture',
      myRoleLabel: 'My Role',
      keyContribLabel: 'Key Contributions',
      archLabel: 'System Architecture Flow',
      viewSourceBtn: 'View Source on GitHub',
    },
    projects: [
      {
        id: 'moodify',
        number: '01',
        title: 'Moodify',
        subtitle: 'Cross-Platform Music Streaming',
        type: 'Graduation Thesis • Team',
        role: 'End-User Features & Client Integration',
        github: 'https://github.com/dreayrt/Moodify',
        accent: 'from-cyan-500 to-blue-600',
        badgeColor: 'bg-cyan-50 text-cyan-700 border-cyan-200',
        summary:
          'Cross-platform Web & Mobile (React Native) music streaming system sharing a unified RESTful API, powered by C++ acoustic analysis for mood-based recommendations.',
        highlights: [
          'Built core end-user features and flows across the platform: playback controls, playlists, search, and mood-based browsing.',
          'Integrated user-facing screens with a unified RESTful API and a C++ Essentia acoustic analysis service (HPCP, RhythmExtractor2013, DFA).',
          'Maintained smooth playback state synchronization and responsive UX across clients.',
        ],
        architecture: [
          'React Native / Web Client  -->  Unified RESTful API',
          'Audio Stream / Track  -->  C++ Essentia Acoustic Extractor',
          'Mood Classifier (Valence / Energy)  -->  Smart Playlists',
        ],
        tech: ['React Native', 'C++', 'Essentia', 'RESTful API'],
      },
      {
        id: 'ministore',
        number: '02',
        title: 'MiniStore (MiniShop)',
        subtitle: 'Retail & Inventory Management App',
        type: 'Personal Project • Full Ownership',
        role: 'Sole Developer (UI, Logic & Database)',
        github: 'https://github.com/kzuy2805/MiniStore',
        accent: 'from-teal-500 to-emerald-600',
        badgeColor: 'bg-teal-50 text-teal-700 border-teal-200',
        summary:
          'End-to-end .NET 8 WinForms retail management application with RBAC, real-time webcam barcode scanning, QuestPDF invoice generation, and automated SQL Server logic.',
        highlights: [
          'Developed a .NET 8 WinForms store management app with a modular single-window UI, RBAC (Admin / Staff / Customer), and infinite-scroll product catalog.',
          'Integrated real-time webcam barcode scanning (AForge + ZXing.Net), QuestPDF invoice export, LibVLC background video, and Gmail SMTP OTP recovery.',
          'Automated inventory, supplier debt, and shelf synchronization in SQL Server using triggers, computed columns, views, and stored procedures (EF Core 9).',
        ],
        architecture: [
          'WinForms UI (Guna.UI2)  -->  EF Core 9 (Database-First)',
          'Webcam (AForge)  -->  ZXing.Net Decoder  -->  POS Cart',
          'SQL Server  -->  Triggers & SPs Auto-Sync Stock & Debt',
        ],
        tech: ['C#', '.NET 8', 'EF Core 9', 'SQL Server', 'ZXing.Net', 'QuestPDF'],
      },
      {
        id: 'mobilestore',
        number: '03',
        title: 'MobileStore',
        subtitle: 'E-Commerce Web Platform',
        type: 'Academic Team Project',
        role: 'Frontend UI/UX & Checkout Integration',
        github: 'https://github.com/kzuy2805/WebBanDienThoai',
        accent: 'from-indigo-500 to-violet-600',
        badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
        summary:
          'Full-stack phone retail web platform built with ASP.NET MVC featuring responsive shopping flows, promo/student discounts, OTP recovery, and online payment integration.',
        highlights: [
          'Designed and implemented responsive frontend UI/UX for product catalog, filtering, shopping cart, reviews, and checkout pages using Bootstrap and jQuery.',
          'Collaborated with backend team to connect user interfaces with promo/student offer codes, email OTP recovery, and VNPay / MoMo payment callbacks.',
          'Supported role-based admin screens for warehouse stock-in receipts, inventory tracking, and revenue statistics.',
        ],
        architecture: [
          'Responsive UI (Bootstrap + jQuery)  -->  ASP.NET MVC Controllers',
          'Checkout Flow  -->  VNPay / MoMo Gateway Callbacks',
          'SQL Server  -->  Order, Inventory & Revenue Reporting',
        ],
        tech: ['HTML5', 'CSS3', 'Bootstrap', 'jQuery', 'ASP.NET MVC', 'SQL Server'],
      },
    ],
    contact: {
      badge: 'Get in Touch',
      title: "Let's Build Something Great",
      desc: "Open to Software Engineering / Full-Stack Web opportunities in Ho Chi Minh City. Feel free to reach out via Email, GitHub, or LinkedIn.",
      location: 'Ho Chi Minh City, Vietnam',
    },
    terminal: {
      welcome: 'Welcome to kzuy.online CLI! Click a pill above or type "help".',
      placeholder: 'Type a command (e.g. skills)...',
      notFound: 'Command not found. Type "help" to see available commands.',
      commands: {
        help: ['Available commands: whoami, skills, projects, contact, clear'],
        whoami: [
          '> Nguyen Khanh Duy (kzuy.online)',
          '> DOB  : 28/05/2005',
          '> Role : Full-Stack Web Developer',
          '> Edu  : HUIT (2023 – 2027 Expected)',
          '> Loc  : Ho Chi Minh City, Vietnam',
        ],
        skills: [
          '> Frontend : TypeScript, React, React Native, Tailwind, Bootstrap',
          '> Backend  : C#, ASP.NET MVC, .NET 8, EF Core 9, REST API, JWT',
          '> Database : SQL Server, MySQL, Neo4j',
          '> Tools    : Git, Docker, Postman, Visual Studio, VS Code',
        ],
        projects: [
          '01. Moodify     — Cross-platform Music Streaming (React Native + C++)',
          '02. MiniStore   — .NET 8 Retail App (ZXing Barcode + QuestPDF + SQL)',
          '03. MobileStore — E-Commerce Web (ASP.NET MVC + VNPay/MoMo)',
        ],
        contact: [
          'Email    : kzuy2805@gmail.com',
          'Phone    : 0965 252 099',
          'GitHub   : github.com/kzuy2805',
          'LinkedIn : linkedin.com/in/kzuy2805',
        ],
      },
    },
    cmdPalette: {
      placeholder: 'Type a command or search sections...',
      navigation: 'Navigation',
      actions: 'Quick Actions',
      switchLang: 'Switch Language to Vietnamese (VI)',
      copyEmail: 'Copy Email (kzuy2805@gmail.com)',
      openGithub: 'Open GitHub Profile',
      openLinkedin: 'Open LinkedIn Profile',
      noResults: 'No matching commands found.',
    },
    footer: 'Built with React, TypeScript, Three.js, Tailwind CSS & Framer Motion',
  },

  vi: {
    nav: {
      about: 'Giới thiệu',
      skills: 'Công nghệ',
      projects: 'Dự án',
      contact: 'Liên hệ',
      cmdHint: 'Tìm nhanh',
    },
    hero: {
      badge: 'Full-Stack Web Developer • TP. Hồ Chí Minh',
      greeting: 'Xin chào, tôi là',
      iBuild: 'Tôi chuyên làm',
      bio: 'Sinh viên ngành Công nghệ Thông tin tại HUIT, định hướng Full-Stack Web & .NET. Tôi tập trung xây dựng giao diện rõ ràng, RESTful API ổn định và thiết kế cơ sở dữ liệu tối ưu cho sản phẩm thực tế.',
      ctaProjects: 'Xem dự án',
      copyEmail: 'Copy Email',
      copied: 'Đã copy!',
      typewriter: [
        'Web App Full-Stack',
        'RESTful API & JWT Auth',
        'ASP.NET MVC & .NET 8',
        'App Mobile React Native',
        'Kiến trúc Database SQL',
      ],
    },
    about: {
      badge: 'Hồ sơ cá nhân',
      title: 'Giới thiệu bản thân',
      intro:
        'Tôi thích tự tay xây dựng trọn vẹn một sản phẩm từ giao diện người dùng đến API và cơ sở dữ liệu. Luôn chủ động cập nhật công nghệ mới, chú trọng code sạch và phối hợp tốt khi làm việc nhóm.',
      portraitRole: 'Full-Stack Web Developer',
      portraitLocation: 'TP. Hồ Chí Minh, Việt Nam',
      infoItems: [
        { label: 'Họ và tên', value: 'Nguyễn Khánh Duy', iconKey: 'user' },
        { label: 'Ngày sinh', value: STATIC_INFO.dob, iconKey: 'cake' },
        { label: 'Quê quán', value: 'TP. Hồ Chí Minh, Việt Nam', iconKey: 'map' },
        { label: 'Trường học', value: 'ĐH Công Thương (HUIT)', iconKey: 'edu' },
        { label: 'Chuyên ngành', value: 'Công nghệ Thông tin', iconKey: 'code' },
        { label: 'Ngôn ngữ', value: 'Tiếng Việt • Tiếng Anh', iconKey: 'lang' },
      ],
      focusCards: [
        {
          title: 'Full-Stack Web & Mobile',
          desc: 'Phát triển giao diện responsive với TypeScript, React, React Native, Bootstrap và ASP.NET MVC kết nối đồng bộ qua RESTful API.',
          tags: ['TypeScript', 'React Native', 'ASP.NET MVC'],
        },
        {
          title: '.NET & Cơ sở dữ liệu',
          desc: 'Xây dựng hệ thống C#/.NET 8 với EF Core 9, phân quyền RBAC và tự động hóa nghiệp vụ bằng Trigger, View, Stored Procedure trên SQL Server.',
          tags: ['C# / .NET 8', 'EF Core 9', 'SQL Server'],
        },
      ],
      thesisLabel: 'Đồ án tốt nghiệp:',
      thesisText:
        'Moodify — Ứng dụng nghe nhạc đa nền tảng Web & Mobile tích hợp C++ phân tích âm thanh gợi ý nhạc theo tâm trạng.',
    },
    skills: {
      badge: 'Tech Stack',
      title: 'Công nghệ & Công cụ',
      tabs: {
        All: 'Tất cả',
        Frontend: 'Frontend & Mobile',
        Backend: 'Backend & API',
        Database: 'Database',
        Tools: 'DevOps & Tools',
      },
      corePracticesLabel: 'Nền tảng & Quy trình làm việc',
      corePractices: [
        'OOP & Kiến trúc MVC',
        'RESTful API & JWT Auth',
        'Phân quyền RBAC',
        'Git Branching & Staging',
        'SQL Triggers & Stored Procedures',
      ],
    },
    projectsSection: {
      badge: 'Dự án tiêu biểu',
      title: 'Các dự án đã thực hiện',
      hint: 'Chọn từng dự án để xem luồng kiến trúc và phần tôi trực tiếp đảm nhận',
      inspectBtn: 'Xem chi tiết & Kiến trúc',
      myRoleLabel: 'Vai trò đảm nhận',
      keyContribLabel: 'Phần việc đã thực hiện',
      archLabel: 'Luồng kiến trúc hệ thống',
      viewSourceBtn: 'Xem mã nguồn trên GitHub',
    },
    projects: [
      {
        id: 'moodify',
        number: '01',
        title: 'Moodify',
        subtitle: 'App Nghe nhạc Đa nền tảng (Web & Mobile)',
        type: 'Đồ án tốt nghiệp • Nhóm',
        role: 'Toàn bộ chức năng phía User & kết nối API',
        github: 'https://github.com/dreayrt/Moodify',
        accent: 'from-cyan-500 to-blue-600',
        badgeColor: 'bg-cyan-50 text-cyan-700 border-cyan-200',
        summary:
          'Ứng dụng nghe nhạc Web & Mobile (React Native) dùng chung RESTful API, kết hợp service C++ (Essentia) phân tích âm thanh để gợi ý nhạc theo tâm trạng.',
        highlights: [
          'Phát triển toàn bộ chức năng chính phía người dùng (User role): trình phát nhạc, tạo/quản lý playlist, tìm kiếm và lọc nhạc theo cảm xúc.',
          'Kết nối các màn hình client với RESTful API chung và service phân tích âm thanh C++ Essentia (HPCP, RhythmExtractor2013, DFA).',
          'Đồng bộ trạng thái phát nhạc mượt mà giữa các màn hình trên ứng dụng.',
        ],
        architecture: [
          'React Native / Web Client  -->  RESTful API dùng chung',
          'Luồng nhạc  -->  Service C++ Essentia phân tích âm thanh',
          'Phân loại Mood (Valence / Energy)  -->  Gợi ý Playlist tự động',
        ],
        tech: ['React Native', 'C++', 'Essentia', 'RESTful API'],
      },
      {
        id: 'ministore',
        number: '02',
        title: 'MiniStore (MiniShop)',
        subtitle: 'Phần mềm Quản lý Cửa hàng Tiện lợi',
        type: 'Dự án cá nhân • Toàn bộ hệ thống',
        role: 'Tự thiết kế & lập trình từ UI, nghiệp vụ đến Database',
        github: 'https://github.com/kzuy2805/MiniStore',
        accent: 'from-teal-500 to-emerald-600',
        badgeColor: 'bg-teal-50 text-teal-700 border-teal-200',
        summary:
          'Ứng dụng .NET 8 WinForms quản lý bán hàng trọn gói: phân quyền RBAC, quét mã vạch qua webcam, xuất hóa đơn PDF và tự động hóa nghiệp vụ kho dưới SQL Server.',
        highlights: [
          'Xây dựng giao diện single-window trên .NET 8 WinForms, phân quyền 3 vai trò (Admin / Nhân viên / Khách hàng) và danh mục cuộn vô hạn.',
          'Tích hợp quét barcode trực tiếp bằng webcam (AForge + ZXing.Net), xuất hóa đơn PDF (QuestPDF), video nền LibVLC và gửi OTP qua Gmail SMTP.',
          'Tự động hóa cập nhật tồn kho, kệ trưng bày và công nợ bằng Trigger, cột tính toán, View và Stored Procedure trên SQL Server (EF Core 9).',
        ],
        architecture: [
          'WinForms UI (Guna.UI2)  -->  EF Core 9 (Database-First)',
          'Webcam (AForge)  -->  ZXing.Net giải mã  -->  Giỏ hàng POS',
          'SQL Server  -->  Trigger & SP tự động đồng bộ kho & công nợ',
        ],
        tech: ['C#', '.NET 8', 'EF Core 9', 'SQL Server', 'ZXing.Net', 'QuestPDF'],
      },
      {
        id: 'mobilestore',
        number: '03',
        title: 'MobileStore',
        subtitle: 'Website Thương mại Điện tử Bán Điện thoại',
        type: 'Đồ án môn học • Nhóm',
        role: 'Phụ trách chính phần Giao diện (Frontend UI/UX)',
        github: 'https://github.com/kzuy2805/WebBanDienThoai',
        accent: 'from-indigo-500 to-violet-600',
        badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
        summary:
          'Website bán điện thoại xây dựng bằng ASP.NET MVC với đầy đủ giỏ hàng, đánh giá sản phẩm, mã giảm giá sinh viên, khôi phục OTP và thanh toán trực tuyến.',
        highlights: [
          'Thiết kế và lập trình giao diện Frontend cho trang danh sách sản phẩm, bộ lọc, giỏ hàng, đánh giá và trang thanh toán bằng Bootstrap & jQuery.',
          'Phối hợp với team Backend ghép giao diện vào các luồng áp mã khuyến mãi, khôi phục mật khẩu OTP và thanh toán VNPay / MoMo.',
          'Hỗ trợ hoàn thiện giao diện quản trị nhập kho, theo dõi tồn kho và thống kê doanh thu.',
        ],
        architecture: [
          'Giao diện Responsive (Bootstrap + jQuery)  -->  ASP.NET MVC',
          'Luồng Checkout  -->  Callback cổng thanh toán VNPay / MoMo',
          'SQL Server  -->  Quản lý đơn hàng, tồn kho & doanh thu',
        ],
        tech: ['HTML5', 'CSS3', 'Bootstrap', 'jQuery', 'ASP.NET MVC', 'SQL Server'],
      },
    ],
    contact: {
      badge: 'Liên hệ',
      title: 'Kết nối & Trao đổi công việc',
      desc: 'Tôi hiện đang ở TP. Hồ Chí Minh và sẵn sàng trao đổi về các cơ hội Full-Stack Web / .NET. Liên hệ với tôi qua Email, GitHub hoặc LinkedIn nhé.',
      location: 'TP. Hồ Chí Minh, Việt Nam',
    },
    terminal: {
      welcome: 'Chào mừng đến với kzuy.online CLI! Bấm các nút phía trên hoặc gõ "help".',
      placeholder: 'Gõ lệnh (vd: skills, projects)...',
      notFound: 'Không có lệnh này. Gõ "help" để xem danh sách lệnh.',
      commands: {
        help: ['Các lệnh hỗ trợ: whoami, skills, projects, contact, clear'],
        whoami: [
          '> Nguyễn Khánh Duy (kzuy.online)',
          '> Ngày sinh : 28/05/2005',
          '> Vị trí    : Full-Stack Web Developer',
          '> Trường    : ĐH Công Thương TP.HCM (HUIT)',
          '> Quê quán  : TP. Hồ Chí Minh, Việt Nam',
        ],
        skills: [
          '> Frontend : TypeScript, React, React Native, Tailwind, Bootstrap',
          '> Backend  : C#, ASP.NET MVC, .NET 8, EF Core 9, REST API, JWT',
          '> Database : SQL Server, MySQL, Neo4j',
          '> Tools    : Git, Docker, Postman, Visual Studio, VS Code',
        ],
        projects: [
          '01. Moodify     — App nghe nhạc Web & Mobile (React Native + C++)',
          '02. MiniStore   — App quản lý cửa hàng .NET 8 (Barcode + PDF + SQL)',
          '03. MobileStore — Website bán điện thoại (ASP.NET MVC + VNPay/MoMo)',
        ],
        contact: [
          'Email    : kzuy2805@gmail.com',
          'SĐT      : 0965 252 099',
          'GitHub   : github.com/kzuy2805',
          'LinkedIn : linkedin.com/in/kzuy2805',
        ],
      },
    },
    cmdPalette: {
      placeholder: 'Gõ lệnh hoặc tìm nhanh mục cần xem...',
      navigation: 'Đi tới mục',
      actions: 'Thao tác nhanh',
      switchLang: 'Đổi sang Tiếng Anh (EN)',
      copyEmail: 'Copy Email (kzuy2805@gmail.com)',
      openGithub: 'Mở GitHub',
      openLinkedin: 'Mở LinkedIn',
      noResults: 'Không tìm thấy kết quả phù hợp.',
    },
    footer: 'Phát triển bằng React, TypeScript, Three.js, Tailwind CSS & Framer Motion',
  },
};
