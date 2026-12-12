export type Lang = 'en' | 'vi';

export interface ExperienceItem {
  id: string;
  iconType: 'university' | 'edtech' | 'backend' | 'fullstack';
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  details: Record<Lang, string>;
  linkLabel: Record<Lang, string>;
}

export interface ProjectLink {
  label: Record<Lang, string>;
  url: string;
}

export interface ProjectItem {
  id: string;
  badge: Record<Lang, string>;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  architecture?: Record<Lang, string>;
  highlights?: Record<Lang, string[]>;
  techStack: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  extraLinks?: ProjectLink[];
}

export const START_YEAR = 2022;
export const getExperienceYears = () => Math.max(1, new Date().getFullYear() - START_YEAR);

export const portfolioData = {
  navLinks: [
    { key: 'home', href: '#home', label: { en: 'Home', vi: 'Trang chủ' } },
    { key: 'about', href: '#about', label: { en: 'About', vi: 'Giới thiệu' } },
    { key: 'lab', href: '#lab', label: { en: 'Projects', vi: 'Dự án' } },
  ],
  hero: {
    greeting: { en: 'Hello! I Am', vi: 'Xin chào! Mình là' },
    name: 'John',
    eyebrow: { en: 'A Software Engineer who', vi: 'Một Kỹ sư Phần mềm' },
    headlineBefore: { en: 'Builds systems', vi: 'Xây dựng hệ thống' },
    headlineAfter: { en: 'that', vi: 'vận hành' },
    headlineHighlight: { en: 'scale', vi: 'bền bỉ' },
    subNote: {
      en: 'Because reliable architecture powers every great experience.',
      vi: 'Bởi kiến trúc vững chắc là nền tảng của mọi trải nghiệm tốt.',
    },
    avatar: 'assets/avatar.png',
  },
  about: {
    typingRoles: {
      en: [
        "I'm a Software Engineer.",
        "I'm a Back-end Developer.",
        'I build EduTech platforms.',
      ],
      vi: [
        'Mình là Software Engineer.',
        'Mình là Back-end Developer.',
        'Phát triển phần mềm giáo dục.',
      ],
    },
    currentCompanyPrefix: {
      en: "Currently, I'm a Software Engineer at",
      vi: 'Hiện tại, mình là Software Engineer tại',
    },
    currentCompany: 'AvePoint',
    currentCompanyUrl: 'https://www.avepoint.com/',
    bio: {
      en: `Back-end Developer with ${getExperienceYears()}+ years of experience specializing in educational software management systems. Key contributor to enterprise academic and lifelong learning platforms for NUS Singapore (L3AP).`,
      vi: `Back-end Developer với ${getExperienceYears()}+ năm kinh nghiệm trong lĩnh vực phần mềm quản lý giáo dục. Tham gia phát triển các nền tảng quản trị học thuật quy mô lớn cho Đại học Quốc gia Singapore (NUS L3AP).`,
    },
  },
  experienceSectionTitle: {
    en: 'Work Experience',
    vi: 'Kinh nghiệm làm việc',
  },
  experiences: [
    {
      id: 'exp-1',
      iconType: 'university',
      title: { en: 'NUS L3AP Platform', vi: 'Hệ thống NUS L3AP' },
      description: {
        en: 'Engineered core backend services for the NUS Lifelong Learning & Academic Platform.',
        vi: 'Phát triển các dịch vụ back-end cốt lõi cho nền tảng học tập & quản lý tại NUS.',
      },
      details: {
        en: 'Built and maintained mission-critical backend modules for NUS L3AP (l3ap.nus.edu.sg)—handling high-volume academic workflows, role-based access control, and reliable data pipelines.',
        vi: 'Xây dựng và vận hành các module back-end trọng yếu cho hệ thống NUS L3AP (l3ap.nus.edu.sg), xử lý quy trình học vụ quy mô lớn, phân quyền chặt chẽ và dữ liệu ổn định.',
      },
      linkLabel: { en: 'LEARN MORE', vi: 'XEM CHI TIẾT' },
    },
    {
      id: 'exp-2',
      iconType: 'edtech',
      title: { en: 'AvePoint EduTech', vi: 'AvePoint EduTech' },
      description: {
        en: 'Developing scalable educational management software using C# & .NET.',
        vi: 'Phát triển phần mềm quản lý giáo dục quy mô lớn với C# & .NET.',
      },
      details: {
        en: `Software Engineer at AvePoint with ${getExperienceYears()}+ years of experience, focused on back-end architecture, Clean Architecture services, and enterprise SaaS reliability for educational institutions.`,
        vi: `Software Engineer tại AvePoint với ${getExperienceYears()}+ năm kinh nghiệm, tập trung vào kiến trúc back-end, Clean Architecture và độ ổn định cho hệ thống SaaS giáo dục doanh nghiệp.`,
      },
      linkLabel: { en: 'LEARN MORE', vi: 'XEM CHI TIẾT' },
    },
    {
      id: 'exp-3',
      iconType: 'backend',
      title: { en: 'Backend & Databases', vi: 'Back-end & Cơ sở dữ liệu' },
      description: {
        en: 'Designing high-throughput REST APIs, PostgreSQL schemas, and domain services.',
        vi: 'Thiết kế REST API hiệu năng cao, tối ưu PostgreSQL và domain services.',
      },
      details: {
        en: 'Strong focus on C#, .NET, PostgreSQL query tuning, FluentValidation, Domain Events, caching strategies, and resilient transactional workflows.',
        vi: 'Chuyên sâu C#, .NET, tối ưu truy vấn PostgreSQL, FluentValidation, Domain Events, caching và xử lý giao dịch dữ liệu an toàn.',
      },
      linkLabel: { en: 'LEARN MORE', vi: 'XEM CHI TIẾT' },
    },
    {
      id: 'exp-4',
      iconType: 'fullstack',
      title: { en: 'Full-Stack Delivery', vi: 'Tích hợp Full-Stack' },
      description: {
        en: 'Connecting React & JavaScript frontends with resilient backend microservices.',
        vi: 'Kết nối giao diện React & JavaScript mượt mà với hệ thống back-end.',
      },
      details: {
        en: 'Collaborating end-to-end across React, TypeScript/JavaScript frontends and .NET APIs to deliver fast, intuitive user experiences on top of solid backend foundations.',
        vi: 'Phối hợp xuyên suốt từ React, JavaScript/TypeScript phía client đến API .NET phía server để mang lại trải nghiệm nhanh, trực quan và ổn định.',
      },
      linkLabel: { en: 'LEARN MORE', vi: 'XEM CHI TIẾT' },
    },
  ] satisfies ExperienceItem[],
  skills: {
    headlinePrefix: {
      en: 'Technologies I work with to build',
      vi: 'Những công nghệ mình sử dụng để xây dựng',
    },
    headlineHighlight: {
      en: 'reliable backend',
      vi: 'hệ thống back-end',
    },
    headlineSuffix: {
      en: 'systems',
      vi: 'ổn định',
    },
    subtitle: {
      en: 'Focused on C#, .NET, PostgreSQL, React, JavaScript & modern cloud architecture',
      vi: 'Tập trung vào C#, .NET, PostgreSQL, React, JavaScript và kiến trúc hiện đại',
    },
    items: [
      { name: 'C#', color: '#9B4F96' },
      { name: '.NET', color: '#512BD4' },
      { name: 'PostgreSQL', color: '#336791' },
      { name: 'React', color: '#61DAFB' },
      { name: 'JavaScript', color: '#F7DF1E' },
      { name: 'TypeScript', color: '#3178C6' },
      { name: 'MQTT / IoT', color: '#10B981' },
      { name: 'Docker', color: '#2496ED' },
      { name: 'Redis', color: '#DC382D' },
      { name: 'Git', color: '#F05032' },
    ],
    capabilitiesTitle: {
      en: 'Architecture & Engineering Focus',
      vi: 'Kiến trúc & Trọng tâm kỹ thuật',
    },
    capabilities: [
      {
        title: { en: 'Distributed Systems & Messaging', vi: 'Hệ thống phân tán & Messaging' },
        items: 'Event-Driven • Outbox Pattern • Idempotency • Retry/DLQ • RabbitMQ / MQTT',
      },
      {
        title: { en: 'Database & Performance', vi: 'Cơ sở dữ liệu & Hiệu năng' },
        items: 'PostgreSQL Tuning • Execution Plans • Indexing • Caching Strategies • Transactions',
      },
      {
        title: { en: 'Cloud, CI/CD & Containers', vi: 'Cloud, CI/CD & Container' },
        items: 'Docker • Nginx • GitHub Actions • Cloud-ready SaaS Deployment',
      },
      {
        title: { en: 'Observability & Reliability', vi: 'Giám sát & Độ tin cậy' },
        items: 'Structured Logging • Health Checks • OpenTelemetry • Resilience Patterns',
      },
      {
        title: { en: 'Testing & Quality', vi: 'Kiểm thử & Chất lượng code' },
        items: 'Clean Architecture • FluentValidation • Unit & Integration Testing',
      },
      {
        title: { en: 'Auth & Security', vi: 'Xác thực & Bảo mật' },
        items: 'RBAC • OAuth 2.0 / OIDC • JWT • OWASP Best Practices',
      },
    ],
  },
  projects: [
    {
      id: 'mstore',
      badge: { en: 'Featured Project', vi: 'Dự án nổi bật' },
      title: { en: 'MStore — Retail & POS System', vi: 'MStore — Hệ thống Bán hàng & Kho' },
      description: {
        en: 'Full-stack retail & POS inventory management platform built with C# .NET Clean Architecture, FluentValidation, Domain Events, PostgreSQL, and React. Supports SKU/barcode generation, batch & expiry tracking, pricing history, and real-time stock control.',
        vi: 'Hệ thống quản lý bán hàng POS & tồn kho toàn diện xây dựng bằng C# .NET Clean Architecture, FluentValidation, Domain Events, PostgreSQL và React. Hỗ trợ quản lý SKU/mã vạch, theo dõi lô & hạn sử dụng, lịch sử giá và kiểm soát tồn kho thời gian thực.',
      },
      architecture: {
        en: 'React/TS SPA → .NET Clean Architecture API → Domain Events & Validators → PostgreSQL',
        vi: 'React/TS SPA → .NET Clean Architecture API → Domain Events & Validators → PostgreSQL',
      },
      highlights: {
        en: [
          'Separated Domain, Application, Infrastructure, and API layers to keep business rules testable and decoupled.',
          'Used Domain Events + transactional updates to keep inventory stock, batch expiry, and price history consistent.',
          'Added FluentValidation pipelines for deterministic input checking and clean API error responses.',
        ],
        vi: [
          'Tách bạch 4 tầng Domain, Application, Infrastructure, API giúp logic nghiệp vụ độc lập và dễ kiểm thử.',
          'Áp dụng Domain Events kết hợp transaction để đảm bảo đồng bộ tồn kho, lô/hạn dùng và lịch sử giá.',
          'Chuẩn hóa kiểm tra dữ liệu đầu vào bằng FluentValidation và phản hồi lỗi API nhất quán.',
        ],
      },
      techStack: ['C#', '.NET', 'PostgreSQL', 'React', 'TypeScript'],
      image: 'assets/mstore-preview.svg',
      liveUrl: 'https://huyhieu19.github.io/mstore-landing/',
      githubUrl: 'https://github.com/huyhieu19',
      extraLinks: [
        {
          label: { en: 'Product Landing Page', vi: 'Trang giới thiệu MStore' },
          url: 'https://huyhieu19.github.io/mstore-landing/',
        },
        {
          label: { en: 'GitHub Profile', vi: 'GitHub Profile' },
          url: 'https://github.com/huyhieu19',
        },
      ],
    },
    {
      id: 'nus-l3ap',
      badge: { en: 'Enterprise EduTech', vi: 'Dự án Doanh nghiệp' },
      title: { en: 'NUS L3AP — Academic Portal', vi: 'NUS L3AP — Cổng Quản lý Giáo dục' },
      description: {
        en: 'Enterprise educational software management platform developed at AvePoint for the National University of Singapore (l3ap.nus.edu.sg). Powers scalable academic workflows, role-based access, and high-availability backend services.',
        vi: 'Nền tảng phần mềm quản lý giáo dục quy mô doanh nghiệp phát triển tại AvePoint cho Đại học Quốc gia Singapore (l3ap.nus.edu.sg). Đảm nhiệm các quy trình học thuật quy mô lớn, phân quyền đa tầng và dịch vụ back-end có độ sẵn sàng cao.',
      },
      architecture: {
        en: 'Web Client → .NET REST Services & RBAC → Redis Cache / PostgreSQL',
        vi: 'Web Client → .NET REST Services & RBAC → Redis Cache / PostgreSQL',
      },
      highlights: {
        en: [
          'Designed and maintained core academic workflow APIs and strict multi-role access control (RBAC).',
          'Optimized PostgreSQL queries and transactional paths for high-volume institutional operations.',
          'Focused on backward-compatible API contracts and reliable SaaS production maintenance.',
        ],
        vi: [
          'Phát triển và duy trì các API quy trình học vụ cốt lõi cùng cơ chế phân quyền đa tầng (RBAC).',
          'Tối ưu truy vấn PostgreSQL và luồng giao dịch phục vụ vận hành giáo dục quy mô lớn.',
          'Đảm bảo tương thích ngược cho API và độ ổn định khi vận hành trên môi trường SaaS doanh nghiệp.',
        ],
      },
      techStack: ['C#', '.NET', 'PostgreSQL', 'REST API', 'JavaScript'],
      image: 'assets/nus-l3ap-preview.svg',
      liveUrl: 'https://l3ap.nus.edu.sg/',
      githubUrl: 'https://www.avepoint.com/',
      extraLinks: [
        {
          label: { en: 'Live Portal', vi: 'Cổng thông tin' },
          url: 'https://l3ap.nus.edu.sg/',
        },
        {
          label: { en: 'AvePoint', vi: 'AvePoint' },
          url: 'https://www.avepoint.com/',
        },
      ],
    },
    {
      id: 'agri-iot',
      badge: { en: 'IoT & Automation', vi: 'Hệ thống IoT & Tự động hóa' },
      title: {
        en: 'Smart Agriculture & IoT Automation',
        vi: 'Hệ thống Quản lý & Tự động hóa IoT',
      },
      description: {
        en: 'End-to-end device management and automation platform for Smart Agriculture (extensible to Smart Home). Combines a C# .NET backend with MQTT messaging and background job scheduling, a cross-platform mobile app, and custom IoT hardware nodes.',
        vi: 'Hệ thống quản lý thiết bị và tự động hóa toàn diện cho Nông nghiệp thông minh (dễ dàng mở rộng sang Smart Home). Kết hợp Back-end C# .NET xử lý MQTT & Job tự động hóa, Mobile App điều khiển từ xa và phần cứng IoT tùy biến.',
      },
      architecture: {
        en: 'IoT Nodes ↔ MQTT Broker ↔ .NET API & Scheduler ↔ SQL Server ↔ Mobile App',
        vi: 'IoT Nodes ↔ MQTT Broker ↔ .NET API & Scheduler ↔ SQL Server ↔ Mobile App',
      },
      highlights: {
        en: [
          'Decoupled device telemetry and command execution using MQTT pub/sub messaging.',
          'Implemented background job scheduling for automated irrigation and threshold-based alerts.',
          'Split backend, mobile app, and firmware into dedicated repositories with clear protocol contracts.',
        ],
        vi: [
          'Tách rời luồng dữ liệu cảm biến và lệnh điều khiển bằng cơ chế pub/sub qua MQTT.',
          'Xây dựng job lập lịch chạy nền cho tự động hóa tưới tiêu và cảnh báo theo ngưỡng.',
          'Phân tách rõ 3 repo (Backend, Mobile App, IoT Firmware) với giao thức giao tiếp thống nhất.',
        ],
      },
      techStack: ['C# .NET', 'MQTT', 'SQL Server', 'Mobile App', 'IoT'],
      image: 'assets/agri-iot-preview.svg',
      liveUrl: 'https://github.com/huyhieu19/AgriculturalManagement',
      githubUrl: 'https://github.com/huyhieu19/AgriculturalManagement',
      extraLinks: [
        {
          label: { en: 'Backend', vi: 'Backend' },
          url: 'https://github.com/huyhieu19/AgriculturalManagement',
        },
        {
          label: { en: 'Mobile App', vi: 'Mobile App' },
          url: 'https://github.com/huyhieu19/AgriculturalManagement-MobileApp',
        },
        {
          label: { en: 'IoT Firmware', vi: 'IoT' },
          url: 'https://github.com/huyhieu19/AgriculturalManagerment_IoT',
        },
      ],
    },
  ] satisfies ProjectItem[],
  contact: {
    title: { en: 'Contact', vi: 'Liên hệ' },
    description: {
      en: `Back-end Software Engineer with ${getExperienceYears()}+ years of experience in C#, PostgreSQL, React, and educational software platforms. Have a project or opportunity in mind? Let's connect.`,
      vi: `Back-end Software Engineer với ${getExperienceYears()}+ năm kinh nghiệm chuyên sâu C#, PostgreSQL, React và phần mềm giáo dục. Bạn có dự án hoặc cơ hội hợp tác? Hãy kết nối với mình nhé.`,
    },
    email: 'huyhieuit.work@gmail.com',
    copyLabel: { en: 'Copy', vi: 'Sao chép' },
    copiedLabel: { en: 'Copied!', vi: 'Đã sao chép!' },
    socials: [
      { name: 'GitHub', href: 'https://github.com/huyhieu19' },
      { name: 'LinkedIn', href: 'https://linkedin.com' },
      { name: 'Email', href: 'mailto:huyhieuit.work@gmail.com' },
    ],
  },
};
