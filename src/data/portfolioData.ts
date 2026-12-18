export const SITE_URL = 'https://shivam-nangare-pf-portfolio.vercel.app';

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  type: string;
  category: 'Full-Stack' | 'AI / Machine Learning' | 'Web Application';
  isFeatured?: boolean;
  githubUrl?: string;
  liveUrl?: string;
  liveTooltip?: string;
  image: string;
  imageWebp?: string;
  tags: string[];
  summary: string;
  bullets: string[];
  architectureBreakdown?: {
    roles: string[];
    securityTitle: string;
    securityDetail: string;
    workflowTitle: string;
    workflowDetail: string;
    metrics: string[];
  };
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  bullets: string[];
  badge?: string;
}

export interface Achievement {
  id: string;
  title: string;
  metric: string;
  subtitle: string;
  description: string;
  category: 'Coding' | 'Hackathon' | 'Leadership' | 'Sports';
  proofUrl?: string;
}

export interface Skill {
  name: string;
  label?: string;
  description?: string;
  highlight?: boolean;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface SchoolingEntry {
  level: string;
  institution?: string;
  board: string;
  year: string;
  score: string;
}

export interface JourneyEntry {
  year: string;
  title: string;
  institution?: string;
  board?: string;
  score?: string;
  scoreLabel?: string;
  tag?: string;
  summary: string;
  facts: [string, string, string];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
  image: string;
  verifyUrl: string;
  description: string;
  covers: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: 'INTERNSHIP' | 'ACHIEVEMENT' | 'AVAILABILITY' | 'LEADERSHIP';
  dates: string;
  bullets: string[];
  tech: string[];
}

export interface EditorialPillar {
  title: string;
  descriptions: string[];
}

export const portfolioConfig = {
  personal: {
    name: 'Shivam Nangare',
    roleTagline: 'Aspiring Software Developer',
    location: 'Pune, Maharashtra, India',
    email: 'shivam6102006@gmail.com',
    phone: '+91 7517592351',
    summary:
      'Computer Technology undergraduate at Ratan Tata Maharashtra State Skills University (2025–2028) and Computer Science Diploma graduate (78.60%) from JSPM. Former Web Development Intern at ProAzure Software Solutions and 1st-place Hackathon Winner. Passionate about building practical full-stack applications and sharpening problem-solving skills in C++, Java, and modern web technologies.',
    pitch:
      'Computer Technology student and aspiring Software Developer building practical full-stack applications, multi-tenant SaaS, and ML-powered tools with C++, Java, React, and Python.',
    statusBadge: 'OPEN TO OPPORTUNITIES +',
    metaHeadline: 'SOFTWARE DEVELOPER / PUNE, INDIA',
    fixedRole: 'ASPIRING SOFTWARE DEVELOPER',
    typewriterRoles: [
      'ASPIRING SOFTWARE DEVELOPER',
      'FULL-STACK WEB BUILDER',
      'C++ & DSA PRACTITIONER',
      'REACT & FASTAPI DEVELOPER',
      '1ST PLACE HACKATHON WINNER',
      'PROBLEM SOLVER'
    ],
    photo: {
      src: '/assets/shivam-cutout.png',
      alt: 'Sketch portrait of Shivam Nangare'
    }
  },

  urls: {
    github: 'https://github.com/Shivam-Nangare-9999',
    linkedin: 'https://www.linkedin.com/in/shivam-nangare',
    leetcode: 'https://leetcode.com/u/shivam_nangare_01/',
    codechef: 'https://www.codechef.com/users/stn_coder01',
    instagram: 'https://www.instagram.com/shivam_nangare_patil',
    resumePdf: '/Shivam_Nangare_Resume.pdf',
    vastraTrackGithub: 'https://github.com/shivam-nangare-9999/VASTRA-TRACK-S',
    vastraTrackLive: 'https://vastra-track-s.vercel.app/',
    rentPilotLive: 'https://rent-pilot-frontend.vercel.app/',
    aiDetectorGithub: 'https://github.com/shivam-nangare-9999/Plagiarism-Detection',
    carPriceGithub: 'https://github.com/shivam-nangare-9999/car-price-prediction',
    agriGuruGithub: 'https://github.com/shivam-nangare-9999/Agriguru'
  },

  editorialPillars: [
    {
      title: 'FULL-STACK WEB APPS',
      descriptions: [
        'Multi-brand SaaS built with React, Tailwind & Supabase',
        'Mobile-first PWAs backed by FastAPI and PostgreSQL',
        'End-to-end workflows from responsive UI to database'
      ]
    },
    {
      title: 'C++ DSA & CORE LOGIC',
      descriptions: [
        '173 problems solved on CodeChef (Silver League)',
        'Consistent C++, Java & LeetCode algorithmic practice',
        'Strong foundations in OOP, SQL & structured debugging'
      ]
    },
    {
      title: 'PRACTICAL EXECUTION',
      descriptions: [
        '1st Place Hackathon Winner at RT-MSSU',
        'Web Development Internship at ProAzure Software Solutions',
        'Turning real-world ideas into shipped software'
      ]
    }
  ] as EditorialPillar[],

  projects: [
    {
      id: 'vastra-track',
      number: '01',
      title: 'Vastra Track',
      tagline: 'Multi-Brand Tailor Management SaaS with Role-Based Access & Data Isolation',
      type: 'Full-Stack SaaS · Tailor Operations',
      category: 'Full-Stack',
      isFeatured: true,
      githubUrl: 'https://github.com/shivam-nangare-9999/VASTRA-TRACK-S',
      liveUrl: 'https://vastra-track-s.vercel.app/',
      image: '/assets/projects/vastra-track.svg',
      tags: ['React', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'TypeScript', 'Twilio', 'Vite'],
      summary:
        'Multi-brand tailoring and shop-management SaaS platform bringing customer records, measurements, order tracking, worker assignment, billing, and inventory into one unified workspace with strict brand-wise data isolation.',
      bullets: [
        'Role-Based Access & Isolation: Implemented Supabase Auth and PostgreSQL Row-Level Security (RLS) so shop owners and workers only access their own shop data.',
        'End-to-End Shop Operations: Unified customer profiles, garment measurements, order status tracking, payment management, worker assignment, and inventory.',
        'Twilio SMS & Multilingual UI: Integrated automated Twilio SMS order notifications alongside a responsive, dark-mode multilingual interface deployed on Vercel.'
      ],
      architectureBreakdown: {
        roles: ['Shop Owner (Billing, Analytics & Staff)', 'Tailor / Worker (Orders & Measurements)'],
        securityTitle: 'Supabase Auth & Row-Level Security (RLS)',
        securityDetail: 'PostgreSQL RLS policies enforce strict brand-wise and shop-level tenant isolation across every query and mutation.',
        workflowTitle: 'Order Pipeline & Twilio SMS Automation',
        workflowDetail: 'Tracks measurements, worker assignments, and payment balances while triggering Twilio SMS status updates for customers.',
        metrics: ['Brand-Wise RLS Isolation', 'Multilingual Dark UI', 'Twilio SMS Alerts']
      }
    },
    {
      id: 'rent-pilot',
      number: '02',
      title: 'RentPilot',
      tagline: 'Mobile-First Property & Tenant Management Progressive Web App',
      type: 'Property Management · Progressive Web App',
      category: 'Full-Stack',
      isFeatured: false,
      liveUrl: 'https://rent-pilot-frontend.vercel.app/',
      image: '/assets/projects/rent-pilot.svg',
      tags: ['React', 'FastAPI', 'PostgreSQL', 'Tailwind CSS', 'PWA'],
      summary:
        'Mobile-first Progressive Web App for independent landlords that digitizes tenant onboarding, lease histories, monthly dues, automated sub-meter electricity billing, and digital rent receipts.',
      bullets: [
        'FastAPI & PostgreSQL Backend: Built secure REST APIs to structure property units, tenant onboarding, lease records, and payment histories.',
        'Automated Utility & Rent Billing: Calculates sub-meter electricity charges automatically and generates monthly invoices, UPI details, and digital rent receipts.',
        'One-Click Tenant Reminders: Supports payment deadline tracking and one-click WhatsApp payment reminders for faster rent collection.'
      ]
    },
    {
      id: 'ai-submission-detector',
      number: '03',
      title: 'AI Submission Detector',
      tagline: 'Plagiarism Check, AI-Pattern Analysis & Writing-Style Evaluator',
      type: 'AI · Plagiarism & Document Analysis',
      category: 'AI / Machine Learning',
      isFeatured: false,
      githubUrl: 'https://github.com/shivam-nangare-9999/Plagiarism-Detection',
      image: '/assets/projects/ai-submission-detector.svg',
      tags: ['Python', 'Flask', 'Google Gemini', 'PyPDF2', 'python-docx'],
      summary:
        'Document authenticity analyzer combining plagiarism checks, rule-based AI-pattern detection, and Google Gemini writing-style insights across raw text and uploaded documents.',
      bullets: [
        'Multi-Format Document Parsing: Accepts direct text input and extracts content cleanly from TXT, PDF (PyPDF2), and DOCX (python-docx) submissions.',
        'Hybrid Detection Engine: Pairs rule-based AI-pattern heuristics and plagiarism checks with Google Gemini semantic writing-style insights.'
      ]
    },
    {
      id: 'car-price-prediction',
      number: '04',
      title: 'Car Price Prediction',
      tagline: 'Used-Car Resale Valuation Pipeline with Flask & Scikit-learn',
      type: 'Machine Learning · Price Estimation',
      category: 'AI / Machine Learning',
      isFeatured: false,
      githubUrl: 'https://github.com/shivam-nangare-9999/car-price-prediction',
      image: '/assets/projects/car-price-prediction.svg',
      tags: ['Python', 'Flask', 'Pandas', 'Scikit-learn', 'NumPy'],
      summary:
        'Machine learning valuation tool that estimates used-car resale prices from vehicle specifications, pairing a Python Scikit-learn prediction backend with a dedicated web frontend.',
      bullets: [
        'End-to-End ML Workflow: Preprocesses vehicle attributes with Pandas and NumPy and runs regression inference via Scikit-learn.',
        'Web Inference Interface: Serves real-time price predictions through a lightweight Flask backend connected to a clean web UI.'
      ]
    },
    {
      id: 'agriguru',
      number: '05',
      title: 'AgriGuru · Maharashtra Krushi Darshan',
      tagline: 'Regional Agriculture Resource & Seasonal Crop Guide for Maharashtra Farmers',
      type: 'Agriculture · Web Platform',
      category: 'Web Application',
      isFeatured: false,
      githubUrl: 'https://github.com/shivam-nangare-9999/Agriguru',
      image: '/assets/projects/agriguru.svg',
      tags: ['HTML', 'Tailwind CSS', 'JavaScript'],
      summary:
        'Web platform tailored for farmers across Maharashtra, presenting seasonal crop and seed guidance, agricultural heritage, production trends, and district-level farming data.',
      bullets: [
        'Seasonal & District Insights: Organizes Kharif/Rabi crop and seed recommendations alongside district-wise data and production trends.',
        'Accessible Farmer Hub: Combines Maharashtra agriculture history and practical farmer resources in a clean, responsive Tailwind CSS interface.'
      ]
    }
  ] as Project[],

  education: {
    institution: 'Ratan Tata Maharashtra State Skills University',
    degree: 'B.Tech in Computer Technology',
    period: 'Jul 2025 – Jul 2028',
    cgpa: 'Diploma 78.60%',
    summary:
      'Currently pursuing B.Tech in Computer Technology after completing a Computer Science Diploma at JSPM (78.60%). Strong foundations in C++, Java, DSA, and full-stack web development.',
    schooling: [
      {
        level: 'Computer Science Diploma',
        institution: "JSPM's Bhivrabai Sawant Polytechnic, Wagholi, Pune",
        board: 'MSBTE / JSPM University',
        year: '2022 – 2025',
        score: '78.60%'
      },
      {
        level: 'Schooling (Semi-English Medium)',
        institution: 'S.M.V, Kharadi, Pune',
        board: 'Maharashtra State Board',
        year: '2011 – 2022',
        score: 'Completed'
      }
    ] as SchoolingEntry[]
  },

  skillGroups: [
    {
      category: 'LANGUAGES',
      skills: [
        { name: 'C++', label: 'C++', description: 'Primary language for Data Structures, Algorithms, and competitive programming.' },
        { name: 'Java', label: 'Java', description: 'Object-oriented programming and backend fundamentals.' },
        { name: 'Python', label: 'Python', description: 'Used across FastAPI, Flask, ML pipelines, and Gemini integrations.' },
        { name: 'JavaScript', label: 'JS', description: 'Interactive frontend logic and full-stack web applications.' },
        { name: 'TypeScript', label: 'TS', description: 'Type-safe React and SaaS application development.' },
        { name: 'HTML5', label: 'HTML5', description: 'Semantic, accessible web markup.' },
        { name: 'CSS3', label: 'CSS3', description: 'Responsive layouts and custom UI animations.' },
        { name: 'SQL', label: 'SQL', description: 'Relational queries, schema design, and RLS policies.' }
      ]
    },
    {
      category: 'FRONTEND',
      skills: [
        { name: 'React', label: 'React', description: 'Component-driven UIs for Vastra Track and RentPilot.' },
        { name: 'Tailwind CSS', label: 'Tailwind', description: 'Rapid, responsive utility-first styling.' },
        { name: 'Vite', label: 'Vite', description: 'Fast modern frontend build tooling.' },
        { name: 'PWA', label: 'PWA', description: 'Installable, mobile-first Progressive Web App workflows in RentPilot.' }
      ]
    },
    {
      category: 'BACKEND & DB',
      skills: [
        { name: 'FastAPI', label: 'FastAPI', description: 'High-performance Python REST APIs powering RentPilot.' },
        { name: 'Flask', label: 'Flask', description: 'Lightweight Python web backends for ML & AI tools.' },
        { name: 'Supabase', label: 'Supabase', description: 'Authentication, database, and Row-Level Security in Vastra Track.' },
        { name: 'PostgreSQL', label: 'Postgres', description: 'Structured relational data storage across full-stack projects.' },
        { name: 'REST APIs', label: 'REST', description: 'Clean endpoint design and client-server integration.' }
      ]
    },
    {
      category: 'AI / ML',
      skills: [
        { name: 'Google Gemini', label: 'Gemini', description: 'Writing-style analysis in AI Submission Detector.' },
        { name: 'Scikit-learn', label: 'Sklearn', description: 'Regression modeling for Car Price Prediction.' },
        { name: 'Pandas', label: 'Pandas', description: 'Data cleaning and tabular preprocessing.' },
        { name: 'NumPy', label: 'NumPy', description: 'Numerical computing for ML workflows.' }
      ]
    },
    {
      category: 'CS CORE',
      skills: [
        { name: 'DSA', label: 'DSA', description: '173 problems on CodeChef (Silver League) and active LeetCode practice.' },
        { name: 'OOP', label: 'OOP', description: 'Object-oriented design in C++ and Java.' },
        { name: 'Problem Solving', label: 'Logic', description: 'Algorithmic thinking and debugging across real-world projects.' }
      ]
    },
    {
      category: 'TOOLS',
      skills: [
        { name: 'Git', label: 'Git', description: 'Version control across personal and internship projects.' },
        { name: 'GitHub', label: 'GitHub', description: 'Open-source repositories and project collaboration.' },
        { name: 'VS Code', label: 'VS Code', description: 'Primary development environment.' },
        { name: 'Figma', label: 'Figma', description: 'UI wireframing and interface design.' },
        { name: 'Vercel', label: 'Vercel', description: 'Frontend and portfolio production deployments.' }
      ]
    }
  ] as SkillCategory[],

  statTiles: [
    {
      value: 173,
      suffix: '+',
      label: 'CODECHEF PROBLEMS (SILVER LEAGUE)',
      isDecimal: false
    },
    {
      value: 78.6,
      suffix: '%',
      label: 'CS DIPLOMA SCORE, JSPM',
      isDecimal: true
    },
    {
      value: 5,
      suffix: '',
      label: 'PROJECTS SHIPPED',
      isDecimal: false
    },
    {
      value: 1,
      suffix: 'ST',
      label: 'PLACE HACKATHON WINNER',
      isDecimal: false
    }
  ],

  achievements: [
    {
      id: 'hackathon',
      title: '1st Place — Hackathon Winner',
      metric: '1st Place',
      subtitle: 'Ratan Tata Maharashtra State Skills University',
      description: 'Secured first place in the university hackathon by building and pitching a working software solution.',
      category: 'Hackathon'
    },
    {
      id: 'codechef',
      title: 'CodeChef Silver League',
      metric: '173+',
      subtitle: 'Problems Solved (@stn_coder01)',
      description: 'Consistent C++ and competitive programming problem solving in the CodeChef Silver League.',
      category: 'Coding',
      proofUrl: 'https://www.codechef.com/users/stn_coder01'
    },
    {
      id: 'leetcode',
      title: 'LeetCode Practice',
      metric: 'Active',
      subtitle: 'DSA Practice (@shivam_nangare_01)',
      description: 'Building algorithmic consistency across arrays, strings, recursion, and core data structures.',
      category: 'Coding',
      proofUrl: 'https://leetcode.com/u/shivam_nangare_01/'
    }
  ] as Achievement[],

  quote: {
    text: 'Learning. Building. Growing. Turning practical ideas into software that solves real-world problems.',
    author: 'Shivam Nangare',
    callout: 'LET’S BUILD SOMETHING GREAT TOGETHER +'
  },

  aiBuddyKnowledge: {
    systemPrompt: `You are Shivam Nangare's portfolio assistant. Answer questions strictly and factually based on Shivam Nangare's verified portfolio data. Shivam is a B.Tech Computer Technology student at Ratan Tata Maharashtra State Skills University (2025–2028) in Pune, India, and completed his Computer Science Diploma (78.60%) at JSPM's Bhivrabai Sawant Polytechnic. He interned as a Web Development Intern at ProAzure Software Solutions Pvt. Ltd. (June–July 2024, 6 weeks, E-commerce project) and won 1st Place in a Hackathon at RT-MSSU. His 5 projects are Vastra Track (multi-brand tailor SaaS with React, Tailwind, Supabase RLS, Twilio), RentPilot (mobile-first property & tenant PWA with React, FastAPI, PostgreSQL), AI Submission Detector (Python, Flask, Google Gemini), Car Price Prediction (Python, Flask, Scikit-learn), and AgriGuru (HTML, Tailwind CSS, JavaScript). He practices DSA in C++ and Java (173 problems solved on CodeChef Silver League, active on LeetCode). Keep answers concise, confident, and helpful.`,
    suggestedQuestions: [
      'Tell me about Vastra Track',
      'What is RentPilot?',
      'Tell me about your internship & hackathon win',
      'How can I contact Shivam?'
    ]
  },

  journey: [
    {
      year: '2011–22',
      title: 'Schooling Completed',
      institution: 'S.M.V, Kharadi, Pune',
      board: 'Semi-English Medium',
      summary: 'Completed schooling at S.M.V, Kharadi, Pune in semi-English medium, building a balanced command over English and regional languages.',
      facts: [
        'Studied at S.M.V, Kharadi, Pune (2011 – 2022).',
        'Completed education in semi-English medium.',
        'Developed early curiosity for technology and problem solving.'
      ]
    },
    {
      year: '2022–25',
      title: 'Computer Science Diploma',
      institution: "JSPM's Bhivrabai Sawant Polytechnic, Wagholi, Pune",
      board: 'JSPM University',
      score: '78.60%',
      scoreLabel: 'Diploma Percentage',
      summary: 'Completed Diploma in Computer Engineering / Computer Science (July 2022 – July 2025) with 78.60%, building core programming and web skills.',
      facts: [
        "JSPM's Bhivrabai Sawant Polytechnic, Wagholi, Pune.",
        'Graduated with 78.60% in July 2025.',
        'Built strong foundations in C++, Java, SQL, and web development.'
      ]
    },
    {
      year: '2024',
      title: 'Web Development Intern',
      institution: 'ProAzure Software Solutions Pvt. Ltd.',
      tag: 'JUN – JUL 2024 · 6 WEEKS',
      summary: 'Completed a 6-week Web Development student internship in Pune, contributing to an E-commerce project in a real-world workflow.',
      facts: [
        '6-week Web Development Internship at ProAzure Software Solutions.',
        'Worked on a real-world E-commerce web project.',
        'Strengthened frontend implementation and practical project workflows.'
      ]
    },
    {
      year: '2025',
      title: 'B.Tech & 1st Place Hackathon Win',
      institution: 'Ratan Tata Maharashtra State Skills University',
      tag: '1ST PLACE WINNER',
      summary: 'Started B.Tech in Computer Technology in July 2025 and won 1st Place in the university hackathon.',
      facts: [
        'Enrolled in B.Tech in Computer Technology at RT-MSSU, Pune.',
        'Secured 1st Place Hackathon Winner recognition at RT-MSSU.',
        'Started shipping full-stack SaaS and PWA projects like Vastra Track & RentPilot.'
      ]
    },
    {
      year: '2028',
      title: 'B.Tech Graduation',
      institution: 'Ratan Tata Maharashtra State Skills University, Pune',
      score: '173+',
      scoreLabel: 'CodeChef Solved',
      tag: 'EXPECTED JULY 2028',
      summary: 'Pursuing B.Tech in Computer Technology (2025–2028) while sharpening C++ DSA, Java backend, and full-stack software engineering.',
      facts: [
        'Expected graduation in July 2028.',
        '173+ problems solved on CodeChef (Silver League) & active on LeetCode.',
        'Open to Software Development & Full-Stack opportunities.'
      ]
    }
  ] as JourneyEntry[],

  certificates: [
    {
      id: 'hackathon-winner',
      title: '1st Place — Hackathon Winner',
      issuer: 'Ratan Tata Maharashtra State Skills University',
      date: '2025',
      category: 'ACHIEVEMENT',
      image: '/assets/certificates/hackathon-winner.svg',
      verifyUrl: '',
      description:
        'Secured First Place at the Hackathon hosted by Ratan Tata Maharashtra State Skills University, recognized for practical problem solving and full-stack execution.',
      covers: ['1st Place', 'Hackathon Winner', 'RT-MSSU']
    },
    {
      id: 'infosys-ai',
      title: 'Introduction to Artificial Intelligence',
      issuer: 'Infosys',
      date: 'Certification',
      category: 'CERTIFICATION',
      image: '/assets/certificates/infosys-ai.svg',
      verifyUrl: '',
      description:
        'Completed the Introduction to Artificial Intelligence certification offered by Infosys, covering foundational AI principles and applied intelligent systems.',
      covers: ['Artificial Intelligence', 'Infosys']
    },
    {
      id: 'uniathena-python',
      title: 'Basics of Python',
      issuer: 'UniAthena',
      date: 'Certification',
      category: 'CERTIFICATION',
      image: '/assets/certificates/uniathena-python.svg',
      verifyUrl: '',
      description:
        'Completed the Basics of Python certification by UniAthena, establishing core Python programming skills applied later in Flask, FastAPI, and ML projects.',
      covers: ['Python', 'Programming', 'UniAthena']
    },
    {
      id: 'simplilearn-java',
      title: 'Java Programming for Beginners',
      issuer: 'Simplilearn | Skillup',
      date: 'Certification',
      category: 'CERTIFICATION',
      image: '/assets/certificates/simplilearn-java.svg',
      verifyUrl: '',
      description:
        'Completed Java Programming for Beginners via Simplilearn | Skillup, reinforcing object-oriented programming and backend fundamentals.',
      covers: ['Java', 'OOP', 'Simplilearn']
    }
  ] as Certificate[],

  experience: [
    {
      id: 'open-to-opportunities',
      role: 'Aspiring Software Developer',
      company: 'Freelance & Full-Time Opportunities',
      type: 'AVAILABILITY',
      dates: 'Present',
      bullets: [
        'Actively seeking Software Developer, Frontend, and Full-Stack opportunities to contribute and grow.',
        'Building real-world products with React, FastAPI, Supabase, PostgreSQL, C++, and Java.'
      ],
      tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'C++']
    },
    {
      id: 'rtmssu-hackathon',
      role: '1st Place — Hackathon Winner',
      company: 'Ratan Tata Maharashtra State Skills University',
      type: 'ACHIEVEMENT',
      dates: '2025',
      bullets: [
        'Won First Place in the hackathon at Ratan Tata Maharashtra State Skills University.',
        'Designed and delivered a working full-stack software prototype under competitive time constraints.'
      ],
      tech: ['Full-Stack', 'Problem Solving', 'Rapid Prototyping']
    },
    {
      id: 'proazure',
      role: 'Web Development Intern',
      company: 'ProAzure Software Solutions Pvt. Ltd.',
      type: 'INTERNSHIP',
      dates: 'Jun 2024 – Jul 2024',
      bullets: [
        'Completed a 6-week Web Development student internship in Pune, contributing to a real-world E-commerce project.',
        'Strengthened practical frontend development, UI implementation, and collaborative engineering workflows.'
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'E-commerce']
    }
  ] as ExperienceItem[],

  contact: {
    email: 'shivam6102006@gmail.com',
    formspreeId: 'mbdvqepz',
    resumeUrl: '/Shivam_Nangare_Resume.pdf',
    socials: [
      {
        label: 'Email',
        value: 'shivam6102006@gmail.com',
        href: 'https://mail.google.com/mail/?view=cm&fs=1&to=shivam6102006%40gmail.com',
        external: true
      },
      {
        label: 'LinkedIn',
        value: 'linkedin.com/in/shivam-nangare',
        href: 'https://www.linkedin.com/in/shivam-nangare',
        external: true
      },
      {
        label: 'GitHub',
        value: 'github.com/Shivam-Nangare-9999',
        href: 'https://github.com/Shivam-Nangare-9999',
        external: true
      },
      {
        label: 'LeetCode',
        value: 'leetcode.com/u/shivam_nangare_01',
        href: 'https://leetcode.com/u/shivam_nangare_01/',
        external: true
      },
      {
        label: 'CodeChef',
        value: 'codechef.com/users/stn_coder01',
        href: 'https://www.codechef.com/users/stn_coder01',
        external: true
      }
    ]
  },

  closing: {
    name: 'Shivam Nangare',
    headline: 'Learning. Building. Growing.',
    subline: 'Aspiring Software Developer · Pune, India',
    instagram: 'https://www.instagram.com/shivam_nangare_patil'
  }
};

export const skillCategories = portfolioConfig.skillGroups.map((group) => ({
  name: group.category,
  skills: group.skills.map((skill) => ({
    name: skill.name,
    label: skill.label || skill.name.split(' ')[0].slice(0, 9),
    desc: skill.description || `${skill.name} development and engineering workflows.`
  }))
}));
