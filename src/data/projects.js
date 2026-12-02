export const projects = [
  {
    id: 1,
    name: "DataPull",
    description:
      "Scalable AI-Powered B2B/B2C Lead Intelligence & Data Enrichment Platform",

    longDescription:
      "DataPull is a cloud-native intelligent prospecting platform capable of extracting, cleaning, enriching, and analyzing over 2 million business leads per day. Built on a distributed microservices architecture and a real-time search engine, it combines advanced ETL pipelines, machine-driven enrichment, geospatial exploration, lead scoring, and dynamic data visualization to deliver actionable business insights at scale.",

    tech: [
      "Spring Boot (Microservices)",
      "React + TailwindCSS",
      "AWS (EC2, S3, CloudWatch)",
      "Elasticsearch (Full-Text Search & Aggregations)",
      "PostgreSQL + JSONB",
      "Docker & Docker Compose",
      "Keycloak (IAM, SSO, RBAC)",
      "Celery + Python ETL",
      "Selenium / BeautifulSoup",
    ],

    highlights: [
      "Distributed architecture with 4 autonomous and horizontally scalable microservices",
      "1,000+ requests/min under real workload with load balancing & optimized caching",
      "Big-Data ETL pipeline processing 500K+ records/day with intelligent enrichment",
      "Sub-150ms real-time search powered by Elasticsearch (full-text & aggregations)",
      "Automated scraping + API integrations (INSEE, INPI, DataSoft)",
      "Email enrichment engine (MX validation, pattern discovery, scoring)",
      "Advanced security: Keycloak RBAC, JWT tokens, refresh flows, SSO",
      "Full observability: Centralized logs, AWS CloudWatch dashboards & alerts",
      "Dockerized deployment + S3 storage for large-scale datasets",
      "Modern React UI with smart filters, interactive maps, analytics dashboards",
      "Resilient pipeline with retry strategies, background workers & Redis queues",
      "End-to-end data lifecycle: ingestion → cleaning → enrichment → indexing",
    ],
    media: [
      { type: "image", src: "/images/datapull-1.jpg" },
      { type: "image", src: "/images/datapull-2.jpg" },
    ],

    githubUrl: "https://github.com/ALOUAN01/datapull",
    liveUrl: "https://datapull.demo.com",

    category: "Full-Stack / Data Engineering / Cloud",
    featured: true,
    date: "2025-08",
  },
  {
    id: 2,
    name: "Leave Management System",
    description:
      "Enterprise-grade leave management platform with automated workflows and multi-level approval",

    longDescription:
      "The Leave Management System is a full-stack enterprise application developed for the Court of Appeal of Marrakech to digitalize and automate the entire leave-management process for more than 200 employees. The platform provides end-to-end request handling, multi-level approval workflows, secure authentication, real-time notifications, advanced role management, and analytics dashboards to streamline HR operations and eliminate manual processing.",

    tech: [
      "Spring Boot (REST APIs)",
      "Angular (Reactive UI)",
      "PostgreSQL",
      "JWT Authentication",
      "Spring Security",
      "Bootstrap / Tailwind",
    ],

    highlights: [
      "Automated approval workflows with multi-role validation (employee → responsible → manager)",
      "Used daily by 200+ employees at the Court of Appeal of Marrakech",
      "60% reduction in leave processing time after deployment",
      "Full elimination of manual errors and paper-based processes",
      "Role-Based Access Control (RBAC) with granular permissions",
      "Real-time email/SMS notifications for approvals and updates",
      "Dynamic reporting: leave balance, annual statistics, pending validations",
      "Calendar visualization of all employee leaves (per user and per department)",
      "Secure JWT-based authentication with session timeout & refresh strategy",
    ],

    media: [
      { type: "image", src: "/images/leaveManage.jpg" },
      { type: "image", src: "/images/leaveManage1.jpg" },
      { type: "image", src: "/images/leaveManage2.jpg" },
      { type: "image", src: "/images/leaveManage3.jpg" },
    ],

    githubUrl: "https://github.com/ALOUAN01/leave-management",
    liveUrl: null,

    category: "Full-Stack / Enterprise Application",
    featured: true,
    date: "2024-09",
  },
  {
    id: 3,
    name: "School Management System",
    description:
      "Full-stack school administration platform for student, teacher, class and academic data management",

    longDescription:
      "The School Management System is a complete full-stack web application developed for EKBlocks to digitalize and optimize the daily administrative operations of educational institutions. It centralizes student information, teacher records, class structures, modules, grades and attendance, while offering a modern and intuitive interface built with React. The backend, powered by Django and Django REST Framework, ensures clean data modeling, secure APIs and scalable academic management workflows.",

    tech: [
      "Django",
      "Django REST Framework",
      "React",
      "PostgreSQL / SQLite",
      "REST API",
      "Bootstrap / Custom CSS",
    ],

    highlights: [
      "End-to-end student lifecycle: registration, editing, academic tracking",
      "Teacher management with role assignment and module allocation",
      "Classroom management: enrollment, module assignment, dynamic updates",
      "Real-time statistics dashboard for academic and administrative insights",
      "Grade and attendance tracking for all modules and levels",
      "Clean REST API architecture using Django REST Framework",
      "SPA interface with reusable React components and optimized UI/UX",
      "Secure CRUD operations with fully modeled entities (Students, Teachers, Modules, Grades, Absences)",
      "Modular design allowing future extensions (parent portal, messaging, scheduling)",
    ],

       cover: "/images/school-dashboard.png", // card image only

    media: [
      
      { type: "image", src: "/images/school-home.png" },
      { type: "image", src: "/images/school-students.png" },
      { type: "image", src: "/images/school-student-profile.png" },
      { type: "image", src: "/images/school-classrooms.png" },
      { type: "image", src: "/images/school-class-detail.png" },
    ],
    githubUrl: "https://github.com/ALOUAN01/school-management",
    liveUrl: null,

    category: "Full-Stack / Academic Systems",
    featured: false,
    date: "2023-09",
  },
 {
    id: 4,
    name: "AI Design Pattern Detector (DPD)",
    description:
      "Local-AI tool that finds design flaws in Java, C#, Python, PHP, Go, Kotlin, TypeScript and JavaScript code and proposes, explains and applies the right design pattern",

    longDescription:
      "DPD (Design Pattern Detector) analyzes a GitHub repository or a .zip project — in Java, C#, Python, PHP, Go, Kotlin, TypeScript or JavaScript, even mixed in the same repository — and detects recurring design problems: tight coupling, duplicated code, hard-coded behaviour and god classes. For each problem it recommends the design pattern that fixes it (Singleton, Factory Method, Abstract Factory, Strategy, Observer, Adapter, Decorator, Template Method, Dependency Injection, Facade) with an explainable confidence score and the expected impact, then generates the refactored code. It is built around a hybrid approach designed for reliability with small models: tree-sitter grammars translate every language into one common code model, deterministic weighted rules compute every score, and each language's idioms are recognized (Kotlin object, C# events, Python __new__, Go implicit interfaces and sync.Once…). A local LLM running on Ollama (qwen2.5-coder 3B on a 4 GB GPU) only writes the explanations and the refactored code in the file's own language; that code is re-parsed with the matching grammar and retried until it is syntactically valid. Everything runs offline in Docker: the analyzed code never leaves the machine.",

    tech: [
      "Python · Flask (REST API, blueprints)",
      "tree-sitter (8 grammars: Java, C#, Python, PHP, Go, Kotlin, TS, JS)",
      "Ollama · local LLM (qwen2.5-coder:3b, nomic-embed-text)",
      "Angular 22 (standalone, signals)",
      "PostgreSQL (JSONB, Alembic migrations)",
      "Redis + RQ (background jobs)",
      "JWT (access + httpOnly refresh, roles)",
      "Docker Compose · nginx · gunicorn",
    ],

    highlights: [
      "Multi-language: Java, C#, Python, PHP, Go, Kotlin, TypeScript and JavaScript, including polyglot repositories",
      "One common code model for all languages: the same rules and scores everywhere, plus each language's own idioms (Kotlin object, C# events, Go implicit interfaces…)",
      "Hybrid AI: deterministic rules compute every % (explainable, reproducible), the LLM only explains and refactors",
      "Detects 4 design problems and recommends 10 GoF / DI patterns with expected impact per file",
      "Refactored code generated by a local LLM in the file's language, streamed live, re-parsed with the right grammar and retried until valid — before/after and line-by-line diff views",
      "100% offline: Ollama on the host GPU (4 GB VRAM), strict JSON outputs, one LLM request at a time, hash-based cache",
      "In-app model management: detect installed models, install with progress bar & cancel, test speed, choose the active model",
      "Background analysis worker (RQ) with live progress via Server-Sent Events, cancellation and in-app notifications",
      "Reports: language badges and filters, history, comparison of two analyses, PDF / Markdown / JSON export, revocable share links",
      "Secure auth: JWT rotation & revocation, argon2 passwords, lockout, rate limiting, ADMIN / USER / VIEWER roles checked server-side",
      "One-command Docker deployment (nginx + Flask + worker + PostgreSQL + Redis), Windows scripts, 233 backend + 25 frontend tests",
    ],

    cover: "/images/dpd-cover.png", // card image only

    media: [
      { type: "image", src: "/images/dpd-cover.png" },
      { type: "video", src: "/videos/dpd-demo.mp4", poster: "/images/dpd-demo-poster.png" },
      { type: "image", src: "/images/dpd-multilang-report.png" },
      { type: "image", src: "/images/dpd-multilang-filter.png" },
      { type: "image", src: "/images/dpd-multilang-detect.png" },
      { type: "image", src: "/images/dpd-multilang-idioms.png" },
      { type: "image", src: "/images/dpd-multilang-dashboard.png" },
      { type: "image", src: "/images/dpd-multilang-analyze.png" },
      { type: "image", src: "/images/dpd-dashboard.png" },
      { type: "image", src: "/images/dpd-analyze.png" },
      { type: "image", src: "/images/dpd-results.png" },
      { type: "image", src: "/images/dpd-refactor.png" },
      { type: "image", src: "/images/dpd-diff.png" },
      { type: "image", src: "/images/dpd-manual.png" },
      { type: "image", src: "/images/dpd-compare.png" },
      { type: "image", src: "/images/dpd-reports.png" },
      { type: "image", src: "/images/dpd-patterns.png" },
      { type: "image", src: "/images/dpd-pattern-strategy.png" },
      { type: "image", src: "/images/dpd-models-catalog.png" },
      { type: "image", src: "/images/dpd-users.png" },
      { type: "image", src: "/images/dpd-audit.png" },
      { type: "image", src: "/images/dpd-login.png" },
      { type: "image", src: "/images/dpd-arch.png" },
      { type: "image", src: "/images/dpd-dark.png" },
      { type: "image", src: "/images/dpd-mobile.png" },
    ],
    githubUrl: "https://github.com/ALOUAN01/DPD",
    liveUrl: null,

    category: "AI / Full-Stack / Software Engineering Tools",
    featured: true,
    date: "2026-12",
  },
  {
    id: 5,
    name: "ScanerCard – Moroccan ID OCR System",
    description:
      "AI-powered OCR platform for automatic extraction of personal information from Moroccan ID cards",

    longDescription:
      "ScanerCard is an advanced multi-service OCR platform designed to automatically extract structured information from Moroccan national ID cards using computer vision, deep OCR technologies, and modern web architecture. The system integrates Spring Boot (Tesseract OCR), Django (Google Vision API + OpenCV), and a fully interactive Angular frontend to provide real-time scanning, automatic cropping, ROI detection, data validation, and secure processing of sensitive identity information.",

    tech: [
      "Spring Boot (Tess4J OCR)",
      "Django REST Framework (Google Vision API)",
      "OpenCV",
      "Angular",
      "MySQL",
      "JWT Authentication",
      "Docker & Docker Compose",
    ],

    highlights: [
      "Hybrid OCR engine: Tesseract (Java) + Google Vision (Python) for high accuracy",
      "Automatic ID card cropping and contour detection with OpenCV",
      "Region of Interest (ROI) detection for precise extraction (name, CIN, birthdate, etc.)",
      "Real-time camera capture and in-browser scanning (Angular)",
      "Interactive dashboard showing extracted text and structured fields",
      "Secure JWT authentication with full role-based access",
      "REST microservices integrating Spring Boot, Django & MySQL",
      "Automated cleanup of temporary files and secure data handling (GDPR-ready)",
      "Fully containerized multi-service deployment with Docker Compose",
    ],

       cover: "/images/scanercard-cover.png", // card image only

    media: [
      { type: "image", src: "/images/scanercard-cover.png" },
      { type: "video", src: "/videos/scanercard-demo.mp4", poster: "/images/scanercard-scan.png" },
      { type: "image", src: "/images/scanercard-results.png" },
      { type: "image", src: "/images/scanercard-history.png" },
      { type: "image", src: "/images/scanercard-api.png" },
      { type: "image", src: "/images/scanercard-login.png" },
    ],

    githubUrl: "https://github.com/PFAProject01/", // dépôt indiqué dans ton rapport
    liveUrl: null,

    category: "AI / OCR / Full-Stack",
    featured: true,
    date: "2024-06",
  },
  {
  id: 6,
  name: "TaskFlow – Task & Project Management App",
  description:
    "Cross-platform mobile productivity application with Spring Boot backend, secure authentication and real-time task tracking.",

  longDescription:
    "TaskFlow is a fully integrated task and project management platform built with Flutter for the mobile interface and Spring Boot for the backend services. The application enables users to create, prioritize and manage tasks within projects, collaborate through comments, and track progress in real-time. The backend provides secure authentication with JWT, role-based access, CRUD APIs for projects and tasks, user management, and persistent storage. The Flutter client offers a modern, animated and intuitive experience with dynamic dashboards, live system indicators (battery, network, time), and smooth multi-screen navigation.",

  tech: [
    "Flutter",
    "Dart",
    "Spring Boot",
    "Spring Security (JWT)",
    "MySQL",
    "REST API",
    "Provider / State Management",
    "Material Design"
  ],

  highlights: [
    "Mobile-first architecture built with Flutter and connected to a Spring Boot backend",
    "Secure authentication using JWT tokens and Spring Security",
    "REST APIs for users, projects, tasks, comments and status updates",
    "Dynamic dashboard with project status categories (Ongoing, In Process, Completed, Cancelled)",
    "Task creation with deadline, priority, description and assigned members",
    "Real-time task updates synchronized via backend APIs",
    "Interactive Task Details screen with edit modal and status management",
    "Beautiful Flutter UI with live system indicators (battery, connectivity, current time)",
    "Local validation + API validation for reliable data consistency",
    "Scalable backend structure: Controllers, Services, Repositories following clean architecture"
  ],

  media: [
      { type: "image", src: "/images/taskapp1.jpg", },
      { type: "image", src: "/images/taskapp2.jpg", },
      { type: "image", src: "/images/taskapp3.jpg", },
      { type: "image", src: "/images/taskapp4.jpg", },
      { type: "image", src: "/images/taskapp5.jpg", },
      { type: "image", src: "/images/taskapp6.jpg", },
      { type: "image", src: "/images/taskapp7.jpg", },
      { type: "image", src: "/images/taskapp8.jpg", },
      { type: "image", src: "/images/taskapp9.jpg", },
      { type: "image", src: "/images/taskapp10.jpg", },
      { type: "image", src: "/images/taskapp11.jpg", },
    ],

  githubUrl: "https://github.com/ALOUAN01/task-management",
  liveUrl: null,

  category: "Mobile / Full-Stack / Productivity",
  featured: false,
  date: "2023-06"
},
  {
    id: 7,
    name: "ETL Platform – DataPull",
    description:
      "Scalable ETL platform that extracts, cleans, enriches and loads large business and customer datasets",

    longDescription:
      "The ETL Platform is the data processing engine of DataPull. It ingests data from public APIs, databases and files (CSV, JSON, Excel up to 5 GB), cleans and enriches it, then loads it into MongoDB, SQL databases and Elasticsearch. Jobs run asynchronously on Celery workers with Redis as broker and Celery Beat for scheduled runs, and a Flask web interface lets users upload files, configure jobs and follow their progress in real time. The stack was chosen after benchmarking Apache Airflow, Apache NiFi, AWS Glue and Celery + Flask.",

    tech: [
      "Python",
      "Flask (REST API + Web UI)",
      "Celery + Celery Beat",
      "Redis",
      "MongoDB",
      "PostgreSQL / SQLAlchemy",
      "Elasticsearch",
      "Pandas",
      "RapidFuzz",
      "Docker & Docker Compose",
      "Gunicorn",
      "Flower",
      "PyTest",
    ],

    highlights: [
      "Modular Extract → Transform → Load pipeline (APIs, databases, CSV, JSON, Excel)",
      "Handles files up to 5 GB, split into memory-bounded segments (2 GB limit per worker)",
      "Asynchronous jobs on Celery workers with Redis broker and scheduled runs with Celery Beat",
      "Standard and segmented queues chosen automatically by file size",
      "Contact standardisation with RapidFuzz fuzzy matching (cities, countries, missing geo data)",
      "Professional email discovery with 4 methods (WHOIS lookup, website extraction) and validation",
      "Geographic enrichment with French department and region from the city",
      "Sensitive fields encrypted with Fernet (cryptography)",
      "Polyglot storage: MongoDB, SQL databases and Elasticsearch",
      "Batch loading with transactions and idempotent operations",
      "Real-time monitoring: dashboard, job management, API testing page and Flower",
      "Dockerised, scaling horizontally and vertically with Docker Compose",
    ],

    media: [
      { type: "image", src: "/images/etl-dashboard.jpg" },
      { type: "image", src: "/images/etl-architecture.jpg" },
      { type: "image", src: "/images/etl-jobs.jpg" },
      { type: "image", src: "/images/etl-recent-data.jpg" },
      { type: "image", src: "/images/etl-api-test.jpg" },
    ],

    githubUrl: null, // add your repository link here if it is public
    liveUrl: null,

    category: "Data Engineering / ETL",
    featured: true,
    date: "2025-07",
  },
    {
    id: 8,
    name: "PatternHunter – Design Pattern Detection with ML",
    description:
      "Machine learning models that detect which design pattern a Java code snippet implements",

    longDescription:
      "PatternHunter predicts which of 8 design patterns (Singleton, Abstract Factory, Factory Method, Strategy, Observer, Adapter, Decorator, Facade) a Java snippet implements. Three approaches are trained on the same 4,000-sample dataset and compared: a classic TF-IDF + SVM pipeline, a full fine-tuning of CodeBERT, and a LoRA fine-tuning (PEFT) that trains less than 1% of the weights. All three reach 100% on the synthetic test set; tests on hand-written code show where they still fail, which guides the next step: training on real-world code.",

    tech: [
      "Python",
      "PyTorch",
      "Hugging Face Transformers",
      "CodeBERT",
      "LoRA (PEFT)",
      "scikit-learn",
      "Pandas",
      "Seaborn / Matplotlib",
      "Google Colab (GPU T4)",
    ],

    highlights: [
      "Classifies Java code into 8 design patterns with top-3 confidence scores",
      "Dataset of 4,000 Java samples (500 per pattern), stratified 80 / 10 / 10 split",
      "Code preprocessing to remove synthetic artefacts so models learn structure, not names",
      "TF-IDF + SVM baseline: 1–3-gram code tokens, calibrated LinearSVC, trains in under 1 minute without GPU",
      "CodeBERT full fine-tuning (125M parameters) with FP16, cosine scheduler and early stopping",
      "LoRA fine-tuning on attention layers: only 1.19M parameters trained (0.94%), ~10 MB adapters",
      "100% accuracy and F1 on the 400-sample test set for all 3 approaches",
      "Tested on hand-written code to measure generalisation beyond the synthetic data",
      "Decision guide comparing accuracy, speed, VRAM, model size and interpretability",
    ],

    media: [
      { type: "image", src: "/images/patternhunter-pipeline.png" },
      { type: "image", src: "/images/patternhunter-comparison.png" },
      { type: "image", src: "/images/patternhunter-confusion.png" },
      { type: "image", src: "/images/patternhunter-real-tests.png" },
    ],

    githubUrl: "https://github.com/ALOUAN01/PatternHunter",
    liveUrl: null,

    category: "AI / Machine Learning",
    featured: true,
    date: "2026-03",
  },
    {
    id: 9,
    name: "JobHunter – AI Job Search Assistant",
    description:
      "Local AI-powered job search platform: offer matching, tailored cover letters, CV coaching and application tracking",

    longDescription:
      "JobHunter is a free, privacy-first job search platform powered by local AI agents running on the user's own GPU through Ollama. From a plain-language description of the desired role, it collects offers from several sources (JSearch, Adzuna, France Travail and Moroccan job boards), ranks them against the user's CVs with semantic embeddings, and lets specialized agents analyze each match, write tailored cover letters and emails live, adapt the CV to a specific offer, and prepare interviews. A full application tracker, an analytics dashboard and a conversational assistant that knows the user's profile, CVs and applications complete the workflow, all launched with a single click through Docker.",

    tech: [
      "FastAPI (Python)",
      "Ollama (Qwen 2.5, nomic-embed-text)",
      "SQLite",
      "JavaScript, HTML & CSS",
      "JSearch, Adzuna & France Travail APIs",
      "APScheduler",
      "Docker & Docker Compose",
      "Pytest",
    ],

    highlights: [
      "11 local AI agents (offer analysis, cover letters, emails, CV adaptation, interview prep, follow-ups) with no paid API",
      "Free-text job search turned into structured criteria, aggregating offers from Morocco, France and international sources",
      "Semantic CV/offer matching with embeddings, then detailed AI scoring (strengths, gaps, missing keywords)",
      "Live-streamed cover letters and CV versions written word by word, with a strict no-fabrication rule",
      "CV workspace: instant quality diagnostic, AI profile, keyword coverage per offer and Word export",
      "Application tracker with pipeline, Kanban, follow-up reminders and the CV used for each application",
      "Analytics dashboard: response rates, funnel, activity calendar, performance by source, CV and city",
      "Chat assistant grounded in the user's profile, CVs, applications and statistics",
      "GPU-accelerated local models (AMD/NVIDIA), light/dark themes and one-click launch scripts",
    ],

    cover: "/images/jobhunter-cover.png", // card image only

        media: [
      { type: "image", src: "/images/jobhunter-cover.png" },
      { type: "video", src: "/videos/jobhunter-demo.mp4", poster: "/images/jobhunter-search.png" },
      { type: "image", src: "/images/jobhunter-search.png" },
      { type: "image", src: "/images/jobhunter-letter.png" },
      { type: "image", src: "/images/jobhunter-applications.png" },
      { type: "image", src: "/images/jobhunter-dashboard.png" },
      { type: "image", src: "/images/jobhunter-cv.png" },
      { type: "image", src: "/images/jobhunter-assistant.png" },
      { type: "image", src: "/images/jobhunter-dark.png" },
      { type: "image", src: "/images/jobhunter-arch.png" },
    ],
    githubUrl: "https://github.com/ALOUAN01/JobHunter", // remplace par ton vrai dépôt si le nom est différent
    liveUrl: null,

    category: "AI / Full-Stack / Productivity Tools",
    featured: true,
    date: "2026-11",
  },

];

// Fonction pour obtenir tous les projets
export const getAllProjects = () => {
  return projects;
};

// Fonction pour obtenir les projets en vedette
export const getFeaturedProjects = () => {
  return projects.filter((project) => project.featured);
};

// Fonction pour obtenir un projet par ID
export const getProjectById = (id) => {
  return projects.find((project) => project.id === id);
};

export const getProjectImpo = () => {
  const importantIds = [9 ,1 ,2, 4 ,7]; // IDs des projets importants
  return projects.filter((project) => importantIds.includes(project.id));
};

// Fonction pour obtenir les projets par catégorie
export const getProjectsByCategory = (category) => {
  return projects.filter((project) => project.category === category);
};

// Fonction pour obtenir les catégories uniques
export const getCategories = () => {
  return [...new Set(projects.map((project) => project.category))];
};
