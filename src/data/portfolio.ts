import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  Project,
  SkillCategory,
} from "@/types/portfolio";

export const PERSONAL_INFO = {
  name: "Chandru B",
  brand: "CB.",
  availability: "Open to Internship Opportunities",
  roles: ["AI/ML Developer", "Software Developer", "Data Analyst"],
  roleDisplay: "AI/ML Developer  •  Software Developer  •  Data Analyst",
  heroTagline:
    "Building intelligent systems, scalable applications, and data-driven solutions to solve real-world problems.",
  summary:
    "Second-year M.Sc. Artificial Intelligence student with hands-on experience in machine learning, cybersecurity, data analytics, full-stack development, API integration, and intelligent business applications. Passionate about building practical, scalable, and data-driven solutions to real-world problems.",
  location: "Coimbatore, Tamil Nadu, India",
  email: "chandrubpersonal@gmail.com",
  github: "https://github.com/CHANDRUB2023",
  linkedin: "https://linkedin.com/in/chandru-b-353ba8365",
  resumePath: "/resume/Chandru_B_Professional_Resume.pdf",
  atsResumePath: "/resume/Chandru_B_ATS_Resume.pdf",
  portraitPath: "/images/chandru-portrait.webp",
};

export const HERO_ACHIEVEMENTS = [
  {
    id: "accuracy",
    value: "95.42%",
    label: "Deception ML Accuracy",
    icon: "activity",
  },
  {
    id: "pincodes",
    value: "19,586",
    label: "PIN Codes Analysed",
    icon: "map",
  },
  {
    id: "degree",
    value: "M.Sc.",
    label: "Artificial Intelligence",
    icon: "graduation",
  },
] as const;

export const HERO_FLOATING_CARDS = [
  {
    id: "ai-ml",
    label: "AI / Machine Learning",
    shortLabel: "AI / ML",
    icon: "brain",
    position: "left-top",
    hasSparkline: true,
  },
  {
    id: "fullstack",
    label: "Full-Stack Development",
    shortLabel: "Full-Stack Development",
    icon: "code",
    position: "left-mid",
  },
  {
    id: "analytics",
    label: "Data Analytics",
    shortLabel: "Data Analytics",
    icon: "chart",
    position: "left-bottom",
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    shortLabel: "Cybersecurity",
    icon: "shield",
    position: "right-top",
  },
  {
    id: "web-mobile",
    label: "Web & Mobile Applications",
    shortLabel: "Web & Mobile Applications",
    icon: "smartphone",
    position: "right-mid",
  },
  {
    id: "cloud",
    label: "Cloud & Deployment",
    shortLabel: "Cloud & Deployment",
    icon: "cloud",
    position: "right-bottom",
  },
] as const;

export const TECH_STACK_STRIP = [
  { name: "Python", slug: "python", color: "#3776AB" },
  { name: "Java", slug: "openjdk", color: "#EA2D2E" },
  { name: "C++", slug: "cplusplus", color: "#00599C" },
  { name: "JavaScript", slug: "javascript", color: "#F7DF1E" },
  { name: "React", slug: "react", color: "#61DAFB" },
  { name: "Next.js", slug: "nextdotjs", color: "#F8FAFC" },
  { name: "SQL", slug: "postgresql", color: "#4169E1" },
  { name: "Docker", slug: "docker", color: "#2496ED" },
  { name: "GitHub", slug: "github", color: "#F8FAFC" },
] as const;

export const PROJECTS: Project[] = [
  {
    slug: "ai-driven-deception-network",
    title: "AI-Driven Deception Network with Explainable Threat Reasoning",
    shortTitle: "AI-Driven Deception Network",
    badgeCategory: "AI + Cybersecurity",
    categories: ["AI & ML", "Cybersecurity"],
    status: "Completed",
    featured: true,
    thumbnail: "/images/projects/deception-network.webp",
    classification: "Independent Project",
    shortDescription:
      "Honeypot-based threat detection with XAI, MITRE ATT&CK & SOAR.",
    overview:
      "An AI-powered cybersecurity deception system that deploys Cowrie honeypots to capture adversary interactions, extracts behavioral telemetry features, classifies suspicious attack patterns with Random Forest, maps tactics to MITRE ATT&CK, and triggers automated SOAR alerts via Telegram alongside an interactive SOC dashboard.",
    problemStatement:
      "Traditional signature-based intrusion detection systems struggle to detect novel attacker behaviors early and rarely provide analysts with transparent reasoning behind automated threat alerts.",
    objectives: [
      "Capture real-world SSH/Telnet adversary session telemetry using containerized Cowrie honeypots.",
      "Engineer structured session-level features for machine learning threat classification.",
      "Provide Explainable AI (XAI) reasoning and MITRE ATT&CK tactic mapping for every flagged session.",
      "Automate SOAR incident escalation with risk scoring and real-time Telegram alerts.",
    ],
    proposedSolution:
      "Built an end-to-end containerized pipeline combining Cowrie honeypot log ingestion, a 13-feature preprocessing engine, a Random Forest classifier served through FastAPI, SQLite persistence, explainable threat scoring, and a Security Operations Centre dashboard.",
    technologies: [
      "Python",
      "Random Forest",
      "FastAPI",
      "SQLite",
      "Docker",
      "Cowrie",
      "Explainable AI (XAI)",
      "MITRE ATT&CK",
      "SOAR",
    ],
    features: [
      "Automated Cowrie honeypot log collection and JSON telemetry parsing",
      "13-feature behavioral extraction and normalization pipeline",
      "Random Forest threat classification with probability calibration",
      "Explainable threat reasoning per alert and MITRE ATT&CK technique mapping",
      "Dynamic threat scoring and automated SOAR response triggers",
      "Real-time Telegram incident notifications and SOC monitoring dashboard",
    ],
    metrics: [
      { label: "Evaluation Dataset", value: "1,200 Sessions" },
      { label: "Engineered Features", value: "13" },
      { label: "Classification Accuracy", value: "95.42%" },
      { label: "Weighted F1-Score", value: "95.38%" },
    ],
    metricsNote:
      "Metrics recorded from internal project evaluation on 1,200 honeypot session records.",
    challenges: [
      "Noisy, nested JSON honeypot logs with variable session lengths and incomplete commands.",
      "Translating raw tree-ensemble predictions into actionable security analyst context.",
    ],
    solutions: [
      "Designed a deterministic session aggregator extracting 13 behavioral, temporal, and command-frequency features.",
      "Coupled feature-contribution explanations with deterministic MITRE ATT&CK rule mapping inside FastAPI.",
    ],
    futureEnhancements: [
      "Multi-node distributed honeypot sensor federation across cloud regions.",
      "Adaptive LLM-assisted command intent summarization for novel shell payloads.",
    ],
    architecture: {
      description:
        "Honeypot logs flow from Cowrie containers into the preprocessing and 13-feature extraction pipeline, then through the Random Forest + XAI inference API, SQLite audit store, and SOAR alerting / SOC dashboard.",
      nodes: [
        { id: "cowrie", label: "Cowrie Honeypot", sublabel: "Docker Telemetry", layer: "input" },
        { id: "etl", label: "Log Preprocessor", sublabel: "13 Features", layer: "process" },
        { id: "rf", label: "Random Forest + XAI", sublabel: "FastAPI Engine", layer: "ai" },
        { id: "soar", label: "MITRE & SOAR", sublabel: "SOC + Telegram", layer: "output" },
      ],
    },
    relatedSlugs: [
      "social-guard-bot-detection",
      "ai-voice-cloning-detection",
    ],
  },
  {
    slug: "a2c-analytical-dashboard",
    title: "A2C Analytical Dashboard",
    shortTitle: "A2C Analytical Dashboard",
    badgeCategory: "Data Analytics",
    categories: ["Data Analytics", "Geospatial", "Full-Stack"],
    status: "Completed",
    featured: true,
    thumbnail: "/images/projects/a2c-dashboard.webp",
    classification: "Internship Project",
    shortDescription:
      "PIN code analysis, workforce estimation & geographical visualization.",
    overview:
      "A production-grade Next.js geographical analytics and workforce planning dashboard developed during internship work for Book My Venue, enabling state, district, and PIN-code level coverage exploration across India and Tamil Nadu.",
    problemStatement:
      "Coordinating large-scale regional venue operations across thousands of Indian PIN codes required unified spatial visibility, accurate pending-workload tracking, and rapid manpower forecasting.",
    objectives: [
      "Visualize All-India state boundaries and all 38 Tamil Nadu districts interactively.",
      "Provide fast filtering and search across 19,586+ PIN codes and 165,627 master postal records.",
      "Enable dynamic workforce estimation, cut-off analysis, and what-if team size simulation.",
      "Support one-click multi-page PDF, CSV, and Excel management exports.",
    ],
    proposedSolution:
      "Engineered a standalone Next.js dashboard powered by precomputed analytics scripts, Leaflet GeoJSON polygon maps, Recharts operational visualizations, a workforce simulator, and client-side jsPDF/XLSX reporting.",
    technologies: [
      "Next.js",
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Leaflet",
      "Recharts",
      "PapaParse",
      "jsPDF",
      "SheetJS (XLSX)",
    ],
    features: [
      "Interactive India GeoJSON state boundary map with hover tooltips and state-level KPIs",
      "Tamil Nadu 38-district polygon coverage map (Completed vs. Pending PIN codes)",
      "Master dataset explorer with live search, cascading dropdowns, sorting, and pagination",
      "Workforce Analytics & What-If Simulator with burndown and manpower forecasting",
      "One-click PDF, CSV, and Excel operational report generation",
    ],
    metrics: [
      { label: "PIN Codes Analysed", value: "19,586" },
      { label: "Master Postal Records", value: "165,627" },
      { label: "TN Districts Mapped", value: "38" },
      { label: "Export Formats", value: "PDF / CSV / XLSX" },
    ],
    challenges: [
      "Keeping browser interaction smooth while filtering and exporting over 165,000 postal records.",
      "Aligning state and district polygon layers cleanly with postal completion metadata.",
    ],
    solutions: [
      "Added a Node.js prebuild analytics aggregation script (`precompute-analytics.js`) so summary metrics load instantaneously.",
      "Implemented paginated virtualized tables and cached GeoJSON boundary lookups.",
    ],
    futureEnhancements: [
      "Automated live field-agent check-in synchronization via backend API.",
      "Route optimization overlays for multi-PIN district clusters.",
    ],
    architecture: {
      description:
        "Precomputed postal analytics and GeoJSON boundary datasets feed the Next.js App Router UI, Leaflet polygon maps, Recharts simulator, and jsPDF/XLSX exporters.",
      nodes: [
        { id: "csv", label: "Postal & GeoJSON Data", sublabel: "165k+ Records", layer: "input" },
        { id: "pre", label: "Precompute Engine", sublabel: "Node.js Aggregator", layer: "process" },
        { id: "viz", label: "Leaflet + Recharts", sublabel: "What-If Simulator", layer: "ai" },
        { id: "rep", label: "Executive Exports", sublabel: "PDF / CSV / XLSX", layer: "output" },
      ],
    },
    githubUrl: "https://github.com/CHANDRUB2023/bmw_workreport_analysis.a2c",
    liveUrl: "https://bmw-workreport-analysis-a2c.vercel.app",
    relatedSlugs: ["digipin-geocoding", "pincode-workforce-management"],
  },
  {
    slug: "bj-jewellers-ecommerce",
    title: "BJ Jewellers E-Commerce Platform",
    shortTitle: "BJ Jewellers – E-Commerce",
    badgeCategory: "Full-Stack",
    categories: ["Full-Stack"],
    status: "In Progress",
    featured: false,
    thumbnail: "/images/projects/bj-jewellers.webp",
    classification: "Independent Project",
    shortDescription:
      "Jewellery e-commerce platform with authentication, cart & admin panel.",
    overview:
      "A bilingual (Tamil and English) jewellery e-commerce web application built with Next.js, Tailwind CSS, PostgreSQL, Prisma, and Cloudinary, featuring a curated product catalogue, shopping cart, customer authentication with OTP flow, live gold rate display, and an administrative inventory/order dashboard.",
    problemStatement:
      "Regional jewellery businesses need an online storefront that reflects daily bullion rate fluctuations, supports Tamil and English shoppers seamlessly, and streamlines admin inventory tracking.",
    objectives: [
      "Build a responsive luxury storefront with bilingual Tamil & English UI support.",
      "Model jewellery collections, purity variants, carts, and orders using PostgreSQL and Prisma.",
      "Provide customer authentication with OTP verification and an administrative management panel.",
    ],
    proposedSolution:
      "Architected a full-stack Next.js application backed by Prisma ORM and PostgreSQL, Cloudinary media optimization, REST API endpoints for catalogue/cart/orders, and dynamic gold-rate display widgets.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Cloudinary",
      "REST APIs",
    ],
    features: [
      "Categorized jewellery product catalogue with purity and weight metadata",
      "Interactive shopping cart and order summary workflow",
      "Customer authentication with OTP verification flow",
      "Administrative dashboard for inventory and order management",
      "Daily gold rate display banner and Tamil/English language switcher",
    ],
    workingVsPlanned: {
      working: [
        "Product catalogue UI, Prisma/PostgreSQL schema, cart state, and admin inventory views",
        "Cloudinary media pipeline, bilingual Tamil/English labels, and gold rate display",
      ],
      planned: [
        "Production payment gateway settlement & live carrier shipping integration",
        "Automated invoice PDF dispatch and production deployment hardening",
      ],
    },
    challenges: [
      "Maintaining consistent bilingual typography and currency/weight formatting across Tamil and English views.",
      "Designing relational schemas that cleanly track fluctuating gold prices against static making charges.",
    ],
    solutions: [
      "Structured localized dictionary mappings and separated base metal weight from making-charge calculations.",
    ],
    futureEnhancements: [
      "Live bullion API sync shared with the BJ Jewellers Gold Rate Tracking App.",
      "Payment gateway verification and automated GST billing.",
    ],
    architecture: {
      description:
        "Next.js storefront and admin console communicate over REST APIs with Prisma ORM, PostgreSQL relational storage, and Cloudinary image delivery.",
      nodes: [
        { id: "ui", label: "Bilingual Storefront", sublabel: "Next.js + Tailwind", layer: "input" },
        { id: "api", label: "REST API & Auth", sublabel: "OTP + Cart Logic", layer: "process" },
        { id: "db", label: "PostgreSQL + Prisma", sublabel: "Orders & Inventory", layer: "ai" },
        { id: "cdn", label: "Cloudinary & Admin", sublabel: "Media + Dashboard", layer: "output" },
      ],
    },
    relatedSlugs: ["bj-gold-rate-tracker", "gold-business-erp"],
  },
  {
    slug: "digipin-geocoding",
    title: "DigiPIN Geocoding Application",
    shortTitle: "DigiPIN Geocoding Application",
    badgeCategory: "Geospatial",
    categories: ["Geospatial", "Full-Stack"],
    status: "Completed",
    featured: true,
    thumbnail: "/images/projects/digipin-geocoding.webp",
    classification: "Independent Project",
    shortDescription:
      "Address to coordinates & DIGIPIN conversion using geocoding APIs.",
    overview:
      "An India Location Intelligence & Official DIGIPIN web platform built with Next.js and TypeScript that resolves addresses, landmarks, PIN codes, and coordinates into verified postal metadata and deterministic 10-character India Post DIGIPIN codes with ~3.8m × 3.8m grid precision.",
    problemStatement:
      "Conventional Indian addresses and 6-digit PIN codes cover wide regions, making exact doorstep or venue coordinate pinning difficult without standardized digital grid codes.",
    objectives: [
      "Implement the official Department of Posts / IIT Hyderabad 4×4 hierarchical DIGIPIN algorithm locally in TypeScript.",
      "Support address, landmark, PIN code, and latitude/longitude lookup via Nominatim/OpenStreetMap.",
      "Resolve ambiguous place names transparently with multi-candidate confidence scoring.",
    ],
    proposedSolution:
      "Built a local zero-external-dependency DIGIPIN encoder/decoder paired with a rate-limited geocoding provider abstraction, interactive Leaflet map selection, and one-click PDF/Excel export.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Leaflet",
      "React-Leaflet",
      "OpenStreetMap Nominatim",
      "Zod",
      "jsPDF",
      "SheetJS (XLSX)",
    ],
    features: [
      "Offline deterministic 10-character India Post DIGIPIN encoding and decoding (Level 10, ~3.8m × 3.8m)",
      "Geocoding provider abstraction with OpenStreetMap/Nominatim, 1 req/sec rate limiting, and caching",
      "Multi-candidate ambiguity resolution cards with confidence scoring",
      "Interactive Leaflet map pinning and reverse geocoding",
      "Location report export to PDF and Excel",
    ],
    metrics: [
      { label: "Grid Precision", value: "~3.8m × 3.8m" },
      { label: "Code Length", value: "10 Chars" },
      { label: "Coverage Lat/Lon", value: "2.5°–38.5°N" },
    ],
    challenges: [
      "Handling ambiguous Indian venue/landmark queries without silently selecting the wrong district.",
      "Complying with Nominatim rate limits during interactive typing.",
    ],
    solutions: [
      "Implemented candidate disambiguation cards and debounced cached queries with Zod response validation.",
    ],
    futureEnhancements: [
      "Batch CSV address-to-DIGIPIN enrichment pipeline.",
      "Optional Mapbox/Geoapify provider switching for high-volume enterprise quotas.",
    ],
    architecture: {
      description:
        "Search queries flow through a debounced geocoding provider layer into Leaflet map views and the local TypeScript 4×4 grid DIGIPIN encoder.",
      nodes: [
        { id: "query", label: "Address / Coords", sublabel: "Validated Input", layer: "input" },
        { id: "geo", label: "Nominatim Provider", sublabel: "Rate-Limited Cache", layer: "process" },
        { id: "algo", label: "DIGIPIN 4×4 Engine", sublabel: "Level 10 Local TS", layer: "ai" },
        { id: "map", label: "Leaflet & Exports", sublabel: "Map + PDF/XLSX", layer: "output" },
      ],
    },
    githubUrl: "https://github.com/CHANDRUB2023/A2C-DIGINPIN-FINDER",
    liveUrl: "https://mydigipin-pink.vercel.app",
    relatedSlugs: ["a2c-analytical-dashboard", "pincode-workforce-management"],
  },
  {
    slug: "bj-gold-rate-tracker",
    title: "BJ Jewellers — Gold & Silver Rate Tracking Application",
    shortTitle: "BJ Jewellers — Gold & Silver Rate",
    badgeCategory: "Android + Web Service",
    categories: ["Mobile", "Full-Stack", "Data Analytics"],
    status: "Completed",
    featured: true,
    thumbnail: "/images/projects/bj-rate-tracker.webp",
    classification: "Real-World Business Application",
    shortDescription:
      "Real-world Android app & live FastAPI web portal for Coimbatore bullion rates, historical trends, and jewellery utilities.",
    overview:
      "A real-world business-oriented Android application and companion live web service developed for BJ Jewellers (Balamurugan Jewel Manufacturers, Coimbatore). The native Kotlin + Jetpack Compose Android client and the deployed Python/FastAPI web portal (bj-jewellers-gold-rate.onrender.com) deliver live gold and silver market benchmarks, historical price charts, and practical retail jewellery utilities.",
    problemStatement:
      "Jewellery businesses and customers in Coimbatore and across Tamil Nadu needed a reliable, single-source platform tracking daily CJA, Chennai MJDTA, and MCX gold and silver fluctuations without checking fragmented market feeds.",
    objectives: [
      "Build a native Material 3 Android application in Kotlin and Jetpack Compose for fast bullion rate monitoring.",
      "Deploy a resilient Python/FastAPI + PostgreSQL web service and automated rate-update pipeline accessible via HTTPS and WebSocket.",
      "Provide interactive 24-hour and 7-day historical trend charts, touch tooltips, an offline rate calculator, and business utilities.",
    ],
    proposedSolution:
      "Architected a dual-surface system: (1) an Android client (Kotlin, Jetpack Compose, Material 3, APK/AAB release builds with offline calculator and local data fallback) and (2) a containerized FastAPI + PostgreSQL + Docker + Nginx web portal & API backend deployed live at bj-jewellers-gold-rate.onrender.com.",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "REST APIs",
      "WebSocket",
      "Docker",
      "Nginx",
      "Android Studio",
    ],
    features: [
      "Live gold & silver market rates (Coimbatore CJA, Tamil Nadu, major Indian cities, and global bullion benchmarks)",
      "Interactive historical line charts with 24-hour and 7-day price trends and touch-based tooltips",
      "Offline jewellery rate calculator and local fallback data when connectivity drops",
      "Automated backend rate updates over HTTPS REST APIs and real-time WebSocket feeds",
      "Business contact integration, WhatsApp direct support, and MSME certificate viewer",
      "Android release optimization with ProGuard/R8 shrinking and signed APK/AAB builds (distributed directly for business use; not published on Google Play Store)",
    ],
    workingVsPlanned: {
      working: [
        "Deployed Web Service & Portal live at bj-jewellers-gold-rate.onrender.com (FastAPI + automated market rate benchmarks)",
        "Native Android Application (Kotlin, Jetpack Compose, Material 3) with live/offline rate views, historical charts, calculator, WhatsApp & MSME viewer, and APK/AAB release builds",
      ],
      planned: [
        "Optional Google Play Store distribution pending business release decision (not currently claimed as published on Play Store)",
      ],
    },
    metrics: [
      { label: "Live Web Service", value: "Online" },
      { label: "Android UI", value: "Compose M3" },
      { label: "Trend Windows", value: "24h / 7d" },
      { label: "Release Builds", value: "APK / AAB" },
    ],
    challenges: [
      "Distinguishing the native Android client lifecycle and offline fallback cleanly from the cloud-hosted web portal.",
      "Normalizing multi-market bullion intervals (Coimbatore CJA, Chennai MJDTA, MCX) into consistent historical chart points.",
    ],
    solutions: [
      "Separated FastAPI rate ingestion and PostgreSQL persistence behind Nginx/HTTPS so both the Android app and web portal consume unified REST/WebSocket feeds.",
      "Implemented local fallback caching and an offline calculator in Android so store staff can compute estimates without active internet.",
    ],
    futureEnhancements: [
      "Expanded multi-city historical analytics exports and scheduled bullion alert digests.",
      "Direct inventory & rate synchronization with the BJ Jewellers E-Commerce Platform.",
    ],
    architecture: {
      description:
        "Automated Python/FastAPI scrapers store bullion rates in PostgreSQL behind Docker/Nginx, serving both the deployed web portal and the Kotlin/Jetpack Compose Android app via HTTPS REST and WebSocket feeds.",
      nodes: [
        { id: "feed", label: "Bullion Market Feeds", sublabel: "CJA / MJDTA / MCX", layer: "input" },
        { id: "api", label: "FastAPI + PostgreSQL", sublabel: "Docker & Nginx", layer: "process" },
        { id: "web", label: "Deployed Web Service", sublabel: "Live Portal + WS", layer: "ai" },
        { id: "and", label: "Android Application", sublabel: "Kotlin / Compose", layer: "output" },
      ],
    },
    liveUrl: "https://bj-jewellers-gold-rate.onrender.com/",
    relatedSlugs: ["bj-jewellers-ecommerce", "gold-business-erp"],
  },
  {
    slug: "safecapture-android",
    title: "SafeCapture Android Application",
    shortTitle: "SafeCapture Android",
    badgeCategory: "Android",
    categories: ["Mobile"],
    status: "Prototype",
    classification: "Prototype",
    shortDescription:
      "Emergency Android media capture prototype with GPS coordinates and timestamp stamping.",
    overview:
      "An Android utility prototype engineered for rapid emergency photo and video documentation embedded with verifiable GPS coordinates, date/time stamps, and quick media sharing.",
    problemStatement:
      "During urgent field incidents, standard camera apps require multiple steps and do not automatically embed visible location and timestamp evidence for quick sharing.",
    objectives: [
      "Enable fast one-tap photo and video capture on Android.",
      "Attach real-time GPS latitude/longitude and UTC/local timestamps.",
      "Support quick media export and sharing workflows.",
    ],
    proposedSolution:
      "Built an Android application prototype combining Android Camera APIs, Fused Location Provider GPS retrieval, timestamp metadata formatting, and share-intent packaging.",
    technologies: ["Java", "Android SDK", "Camera API", "GPS / Location Services"],
    features: [
      "Photo and video capture workflow",
      "Automatic GPS coordinate retrieval and timestamp stamping",
      "Direct Android share-sheet media export",
    ],
    workingVsPlanned: {
      working: [
        "Camera photo/video capture flow, GPS coordinate retrieval, timestamp formatting, and local media sharing",
      ],
      planned: [
        "Automated background cloud backup and encrypted SOS emergency contact dispatch",
      ],
    },
    challenges: ["Handling Android runtime camera/location permission states reliably across cold starts."],
    solutions: ["Implemented explicit permission state checks with fallback coordinate caching."],
    futureEnhancements: ["SHA-256 media integrity hashing and cloud evidence vault sync."],
    architecture: {
      description: "Android camera capture merges with GPS location and timestamp services before local storage and share export.",
      nodes: [
        { id: "cam", label: "Camera Capture", sublabel: "Photo & Video", layer: "input" },
        { id: "gps", label: "Location & Clock", sublabel: "GPS + Timestamp", layer: "process" },
        { id: "stamp", label: "Metadata Binder", sublabel: "Evidence Frame", layer: "ai" },
        { id: "share", label: "Media Share", sublabel: "Local & Intent", layer: "output" },
      ],
    },
    relatedSlugs: ["digipin-geocoding", "bj-gold-rate-tracker"],
  },
  {
    slug: "social-guard-bot-detection",
    title: "Social Guard – Social Media Bot Detection",
    shortTitle: "Social Guard Bot Detection",
    badgeCategory: "AI & ML",
    categories: ["AI & ML", "Cybersecurity", "Data Analytics"],
    status: "Completed",
    classification: "Independent Project",
    shortDescription:
      "Explainable social media bot detection using Random Forest, Gradient Boosting & SHAP.",
    overview:
      "An interactive machine learning web application (`SocialGuard`) built with Python and Streamlit that classifies automated social media bot accounts vs. genuine human profiles using Random Forest and Gradient Boosting models with SHAP explainability and ROC/confusion-matrix diagnostics.",
    problemStatement:
      "Automated social media bots amplify misinformation and skew engagement metrics, while opaque black-box classifiers make moderation audits difficult.",
    objectives: [
      "Train and compare Random Forest and Gradient Boosting classifiers on behavioral profile features.",
      "Deliver per-prediction explainability with SHAP feature attributions.",
      "Provide an accessible interactive Streamlit dashboard for live account evaluation.",
    ],
    proposedSolution:
      "Packaged trained Random Forest (`rf_model.pkl`), Gradient Boosting (`gb_model.pkl`), and StandardScaler pipelines inside a multi-metric Streamlit interface featuring ROC curves, confusion matrices, and live inference.",
    technologies: [
      "Python",
      "Streamlit",
      "Scikit-learn",
      "Random Forest",
      "Gradient Boosting",
      "XGBoost",
      "SHAP",
      "Pandas",
      "Matplotlib",
      "Seaborn",
    ],
    features: [
      "Dual-model comparison (Random Forest & Gradient Boosting)",
      "Standardized behavioral feature scaling pipeline (`scaler.pkl`)",
      "SHAP-based feature contribution explainability",
      "Interactive ROC-AUC, F1, precision/recall, and confusion matrix visualizations",
    ],
    challenges: ["Balancing precision and recall across deceptive human-like automated accounts."],
    solutions: ["Combined ensemble comparison with standardized feature scaling and threshold inspection."],
    futureEnhancements: ["Live REST API endpoint for real-time social webhook scoring."],
    architecture: {
      description: "Profile features pass through StandardScaler into pre-trained Random Forest & Gradient Boosting models with SHAP explanation plots in Streamlit.",
      nodes: [
        { id: "in", label: "Account Telemetry", sublabel: "Feature Vector", layer: "input" },
        { id: "sc", label: "StandardScaler", sublabel: "Feature Alignment", layer: "process" },
        { id: "ml", label: "RF & GB Models", sublabel: "SHAP Explainer", layer: "ai" },
        { id: "st", label: "Streamlit Dashboard", sublabel: "Bot/Human Score", layer: "output" },
      ],
    },
    githubUrl: "https://github.com/CHANDRUB2023/bot_detection",
    relatedSlugs: ["ai-driven-deception-network", "hba1c-prediction-ml"],
  },
  {
    slug: "on-road-fuel-demand-prediction",
    title: "On-Road Fuel Demand Prediction System",
    shortTitle: "On-Road Fuel Demand Prediction",
    badgeCategory: "Predictive ML",
    categories: ["AI & ML", "Data Analytics"],
    status: "Completed",
    classification: "Independent Project",
    shortDescription:
      "Machine learning regression system forecasting regional on-road fuel consumption trends.",
    overview:
      "A supervised machine learning project analyzing traffic, vehicle volume, and temporal consumption factors to forecast on-road fuel demand for supply planning.",
    problemStatement:
      "Sudden fluctuations in regional road traffic and seasonal travel create fuel inventory imbalances at retail stations.",
    objectives: [
      "Preprocess historical vehicle and fuel consumption datasets.",
      "Train regression models to estimate demand across changing usage patterns.",
    ],
    proposedSolution:
      "Implemented data cleaning, feature engineering, and regression modeling in Python to produce interpretable demand forecasts.",
    technologies: ["Python", "Scikit-learn", "Regression", "Pandas", "Data Visualization"],
    features: [
      "Exploratory data analysis and outlier preprocessing",
      "Multi-feature regression forecasting workflow",
      "Visual demand trend evaluation",
    ],
    challenges: ["Handling missing intervals and seasonal spikes in consumption logs."],
    solutions: ["Applied feature scaling and temporal feature decomposition prior to model fitting."],
    futureEnhancements: ["Live weather and holiday calendar signals for hyper-local station forecasting."],
    architecture: {
      description: "Historical road-traffic and fuel records pass through Python preprocessing into regression modeling and trend plots.",
      nodes: [
        { id: "data", label: "Consumption Logs", sublabel: "Historical Series", layer: "input" },
        { id: "prep", label: "Feature Engineering", sublabel: "Pandas Cleaning", layer: "process" },
        { id: "reg", label: "Regression Model", sublabel: "Scikit-learn", layer: "ai" },
        { id: "out", label: "Demand Forecast", sublabel: "Trend Visuals", layer: "output" },
      ],
    },
    relatedSlugs: ["hba1c-prediction-ml", "movie-recommendation-ai"],
  },
  {
    slug: "movie-recommendation-ai",
    title: "Movie Recommendation System Using AI",
    shortTitle: "AI Movie Recommendation",
    badgeCategory: "AI & ML",
    categories: ["AI & ML"],
    status: "Completed",
    classification: "Independent Project",
    shortDescription:
      "Content and similarity-based movie discovery engine using Python and NLP vectorization.",
    overview:
      "An AI recommendation system that analyzes movie genres, metadata, and viewer preference signals using vector similarity to surface relevant film recommendations.",
    problemStatement:
      "Large media catalogues overwhelm viewers without personalized similarity-based discovery.",
    objectives: [
      "Transform movie metadata into normalized feature vectors.",
      "Rank top-N similar titles instantaneously using cosine similarity.",
    ],
    proposedSolution:
      "Built a Python recommendation pipeline combining metadata preprocessing, TF-IDF / vector similarity scoring, and an interactive title lookup interface.",
    technologies: ["Python", "Scikit-learn", "NLP Vectorization", "Cosine Similarity", "Pandas"],
    features: [
      "Metadata tokenization and feature vectorization",
      "Cosine similarity top-N recommendation ranking",
      "Fast interactive movie search and suggestion display",
    ],
    challenges: ["Maintaining recommendation relevance for niche or multi-genre films."],
    solutions: ["Weighted genre, keyword, and overview tokens together in the similarity matrix."],
    futureEnhancements: ["Hybrid collaborative filtering integration for user watch histories."],
    architecture: {
      description: "Movie metadata corpus is tokenized and vectorized to compute cosine similarity rankings per query title.",
      nodes: [
        { id: "meta", label: "Movie Metadata", sublabel: "Genres & Overview", layer: "input" },
        { id: "vec", label: "Vectorizer", sublabel: "TF-IDF Matrix", layer: "process" },
        { id: "sim", label: "Cosine Similarity", sublabel: "Top-N Ranker", layer: "ai" },
        { id: "rec", label: "Recommendations", sublabel: "Ranked Matches", layer: "output" },
      ],
    },
    relatedSlugs: ["on-road-fuel-demand-prediction", "social-guard-bot-detection"],
  },
  {
    slug: "hba1c-prediction-ml",
    title: "HbA1c Prediction Using ML",
    shortTitle: "HbA1c Prediction Using ML",
    badgeCategory: "Healthcare ML",
    categories: ["AI & ML", "Data Analytics"],
    status: "Completed",
    classification: "Independent Project",
    shortDescription:
      "Predictive machine learning pipeline estimating HbA1c levels from clinical indicators.",
    overview:
      "A healthcare data science project applying supervised machine learning models (such as Random Forest and Support Vector Machines) to clinical features to predict HbA1c risk categories.",
    problemStatement:
      "Early screening of glycemic risk benefits from predictive modeling over routine patient clinical indicators.",
    objectives: [
      "Evaluate clinical feature correlations and handle imbalanced distributions.",
      "Benchmark classification and regression algorithms for HbA1c estimation.",
    ],
    proposedSolution:
      "Constructed a Python preprocessing and model-comparison pipeline evaluating feature importance alongside predictive accuracy.",
    technologies: [
      "Python",
      "Scikit-learn",
      "Random Forest",
      "Support Vector Machine",
      "Feature Engineering",
      "Pandas",
    ],
    features: [
      "Clinical feature correlation analysis and preprocessing",
      "Multi-model benchmarking (Random Forest, SVM)",
      "Interpretable feature importance summary",
    ],
    challenges: ["Preventing overfitting on correlated clinical measurements."],
    solutions: ["Applied cross-validation and feature selection during model tuning."],
    futureEnhancements: ["Explainable SHAP clinical risk breakdowns for practitioner review."],
    architecture: {
      description: "Patient clinical indicators undergo preprocessing and scaling before Random Forest and SVM prediction.",
      nodes: [
        { id: "clin", label: "Clinical Features", sublabel: "Structured Inputs", layer: "input" },
        { id: "norm", label: "Preprocessing", sublabel: "Cleaning & Scaling", layer: "process" },
        { id: "svm", label: "RF & SVM Models", sublabel: "Cross-Validated", layer: "ai" },
        { id: "pred", label: "HbA1c Estimate", sublabel: "Risk Output", layer: "output" },
      ],
    },
    relatedSlugs: ["social-guard-bot-detection", "on-road-fuel-demand-prediction"],
  },
  {
    slug: "pincode-workforce-management",
    title: "PIN Code and Workforce Management",
    shortTitle: "PIN Code & Workforce Module",
    badgeCategory: "Operations Analytics",
    categories: ["Data Analytics", "Geospatial"],
    status: "Module",
    classification: "Related Module",
    shortDescription:
      "Operational PIN-code task allocation and manpower estimation module linked to A2C.",
    overview:
      "A specialized operational planning module supporting the A2C Analytical Dashboard workflow—focused on segmenting 19,586+ PIN codes into serviceable clusters, estimating field manpower capacity, and tracking completion milestones.",
    problemStatement:
      "Large geographic datasets become actionable only when mapped directly to team capacities, cut-off targets, and district-level assignment queues.",
    objectives: [
      "Estimate required workforce hours from remaining pending PIN codes.",
      "Enable district-by-district task allocation and progress monitoring.",
    ],
    proposedSolution:
      "Built modular allocation calculators, productivity cut-off estimators, and state/district filtering views integrated with A2C operations.",
    technologies: ["JavaScript", "React", "Recharts", "Data Preprocessing", "Excel/PDF Reporting"],
    features: [
      "Cut-off productivity analyzer and team output forecasting",
      "District-level pending vs. completed PIN code tracking",
      "Burndown visualization and reporting exports",
    ],
    challenges: ["Balancing uneven rural vs. metro PIN code densities in workforce estimates."],
    solutions: ["Separated metro transit benchmarks from district-level averages in the simulator."],
    futureEnhancements: ["Automated weekly progress snapshots."],
    architecture: {
      description: "Pending PIN code counts combine with team productivity parameters to compute burndown forecasts and district allocations.",
      nodes: [
        { id: "pin", label: "PIN Code Queue", sublabel: "Pending Regions", layer: "input" },
        { id: "cap", label: "Capacity Rules", sublabel: "Team Size & Cutoff", layer: "process" },
        { id: "sim", label: "Forecast Engine", sublabel: "Burndown Math", layer: "ai" },
        { id: "ops", label: "Task Allocation", sublabel: "District Plans", layer: "output" },
      ],
    },
    liveUrl: "https://bmw-workreport-analysis-a2c.vercel.app",
    relatedSlugs: ["a2c-analytical-dashboard", "digipin-geocoding"],
  },
  {
    slug: "gold-business-erp",
    title: "Gold Business ERP Application",
    shortTitle: "Gold Business ERP",
    badgeCategory: "Business Systems",
    categories: ["Full-Stack", "Data Analytics"],
    status: "In Progress",
    classification: "Related Module",
    shortDescription:
      "Integrated inventory, rate valuation, and back-office module extending BJ Jewellers.",
    overview:
      "A business operations module extending the BJ Jewellers ecosystem to unify bullion inventory tracking, daily purity valuation, order ledgers, and operational reporting.",
    problemStatement:
      "Retail jewellery back-offices rely on fragmented spreadsheets for stock weight, purity adjustments, and customer order status.",
    objectives: [
      "Centralize jewellery stock weight and purity records.",
      "Synchronize storefront order activity with back-office inventory ledgers.",
    ],
    proposedSolution:
      "Designing unified Prisma/PostgreSQL ledger models and administrative workflows tied directly into the BJ Jewellers stack.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "REST APIs"],
    features: [
      "Purity-wise stock ledger architecture",
      "Order fulfillment and customer ledger tracking",
      "Shared rate reference integration",
    ],
    workingVsPlanned: {
      working: ["Core inventory and order ledger schemas within the BJ Jewellers admin foundation"],
      planned: ["Full accounting reconciliation, supplier ledger, and automated tax reports"],
    },
    challenges: ["Accounting for weight deductions, stones, and daily bullion revaluation cleanly."],
    solutions: ["Modeled gross weight, net metal weight, and stone weight as distinct audited columns."],
    futureEnhancements: ["Barcode/RFID tag inventory scanning integration."],
    architecture: {
      description: "Admin operations route through Next.js API handlers into audited PostgreSQL stock and order ledgers.",
      nodes: [
        { id: "adm", label: "Admin Console", sublabel: "Stock & Orders", layer: "input" },
        { id: "val", label: "Valuation Logic", sublabel: "Weight & Purity", layer: "process" },
        { id: "pg", label: "PostgreSQL Ledger", sublabel: "Prisma Schema", layer: "ai" },
        { id: "exp", label: "Audit Summary", sublabel: "ERP Views", layer: "output" },
      ],
    },
    relatedSlugs: ["bj-jewellers-ecommerce", "bj-gold-rate-tracker"],
  },
  {
    slug: "ajvik-bilal-streetwear",
    title: "AJVIK / BILAL Streetwear Platform",
    shortTitle: "AJVIK / BILAL Streetwear",
    badgeCategory: "E-Commerce Prototype",
    categories: ["Full-Stack"],
    status: "Prototype",
    classification: "Prototype",
    shortDescription:
      "Modern streetwear storefront prototype focusing on bold editorial UI and responsive catalogue flows.",
    overview:
      "A frontend and e-commerce UI prototype built for modern streetwear branding (`AJVIK / BILAL`), exploring editorial product presentation, responsive lookbook grids, and interactive cart flows.",
    problemStatement:
      "Direct-to-consumer streetwear brands depend on high-impact visual storytelling without sacrificing fast mobile checkout navigation.",
    objectives: [
      "Craft a bold, responsive storefront prototype with variant and sizing selectors.",
      "Validate smooth mobile-first browsing and cart interactions.",
    ],
    proposedSolution:
      "Built interactive storefront components utilizing modern React/Next.js styling and responsive grid layouts.",
    technologies: ["Next.js", "React", "Tailwind CSS", "HTML", "CSS"],
    features: [
      "Editorial hero & lookbook product grid prototype",
      "Size variant selection and cart drawer interactions",
      "Responsive mobile-first layout",
    ],
    workingVsPlanned: {
      working: ["Interactive UI prototype, lookbook layouts, and responsive product views"],
      planned: ["Backend inventory persistence and live checkout integration"],
    },
    challenges: ["Balancing rich imagery with crisp mobile load performance."],
    solutions: ["Used responsive aspect-ratio containers and lightweight component state."],
    futureEnhancements: ["Headless CMS drop-schedule countdowns and live checkout."],
    architecture: {
      description: "Modular React storefront views render editorial collections and client-side cart state.",
      nodes: [
        { id: "cat", label: "Lookbook UI", sublabel: "Product Grid", layer: "input" },
        { id: "var", label: "Variant Selector", sublabel: "Size & Stock", layer: "process" },
        { id: "cart", label: "Cart State", sublabel: "Client Store", layer: "ai" },
        { id: "view", label: "Responsive View", sublabel: "Desktop & Mobile", layer: "output" },
      ],
    },
    relatedSlugs: ["bj-jewellers-ecommerce"],
  },
  {
    slug: "ai-voice-cloning-detection",
    title: "AI-Powered Voice Cloning Impersonation Detection",
    shortTitle: "Voice Cloning Detection",
    badgeCategory: "AI Security Concept",
    categories: ["AI & ML", "Cybersecurity"],
    status: "Concept",
    classification: "Proposed Concept",
    shortDescription:
      "Proposed deepfake audio forensics architecture to detect synthetic voice impersonation.",
    overview:
      "A proposed AI cybersecurity research concept aimed at detecting synthetic voice-cloning impersonation attempts in calls and voice notes using acoustic spectral features and explainable confidence scoring.",
    problemStatement:
      "Rapid improvements in neural voice synthesis enable realistic impersonation scams targeting individuals and organizations.",
    objectives: [
      "Design an acoustic feature extraction pipeline (MFCCs, spectral artifacts, pitch stability).",
      "Classify authentic human speech vs. neural-cloned audio with calibrated risk alerts.",
    ],
    proposedSolution:
      "Proposed multi-stage audio forensics pipeline combining spectrogram analysis, deepfake classification models, and real-time warning indicators.",
    technologies: ["Python", "Audio Signal Processing", "Machine Learning", "Explainable AI"],
    features: [
      "Conceptual spectral & MFCC artifact extraction pipeline",
      "Confidence-calibrated synthetic vs. authentic voice scoring",
      "Planned explainability overlay highlighting anomalous frequency bands",
    ],
    challenges: ["Generalizing across compressed telephony audio codecs and unseen TTS models."],
    solutions: ["Proposed codec-augmented training datasets and multi-band spectral analysis."],
    futureEnhancements: ["Benchmark dataset curation and lightweight FastAPI inference prototype."],
    architecture: {
      description: "Proposed pipeline transforms raw audio streams into acoustic/spectral features for deepfake classification and alert scoring.",
      nodes: [
        { id: "aud", label: "Audio Stream", sublabel: "Proposed Input", layer: "input" },
        { id: "spec", label: "Spectral Features", sublabel: "MFCC & Artifacts", layer: "process" },
        { id: "cls", label: "Deepfake Classifier", sublabel: "Proposed ML", layer: "ai" },
        { id: "alrt", label: "Impersonation Alert", sublabel: "Risk Score", layer: "output" },
      ],
    },
    relatedSlugs: ["ai-driven-deception-network", "social-guard-bot-detection"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "book-my-venue",
    organization: "Book My Venue",
    role: "Intern — Data Analytics & Software Development",
    period: "2026 (Configurable Dates)",
    location: "India",
    type: "Internship",
    configurableNote:
      "Official designation title and exact internship start/end dates are configurable upon final verification.",
    summary:
      "Developed the A2C Analytical Dashboard and operational geospatial workflows supporting national and regional venue coverage analysis across India and Tamil Nadu.",
    responsibilities: [
      "Analytical dashboard development using Next.js, Leaflet GeoJSON maps, and Recharts",
      "Geographical data analysis across All-India states and all 38 Tamil Nadu districts",
      "PIN code management and classification across approximately 19,586 PIN codes",
      "Workforce estimation, productivity cut-off analysis, and what-if team simulation",
      "District-level task allocation and pending workload tracking",
      "Data validation, quality assurance, and progress monitoring",
      "Automated PDF, CSV, and Excel operational reporting",
    ],
    highlights: [
      "19,586+ PIN codes & 165,627 postal records structured for fast exploration",
      "38 Tamil Nadu districts mapped with interactive GeoJSON polygons",
      "One-click management PDF & Excel report generation",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    iconName: "terminal",
    skills: [
      { name: "Python", tag: "Primary" },
      { name: "Java" },
      { name: "C++" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "SQL" },
    ],
  },
  {
    id: "ai-ml",
    title: "Artificial Intelligence & ML",
    iconName: "brain",
    skills: [
      { name: "Machine Learning" },
      { name: "Classification" },
      { name: "Regression" },
      { name: "Random Forest" },
      { name: "Support Vector Machine" },
      { name: "Gradient Boosting" },
      { name: "Explainable AI (SHAP / XAI)" },
      { name: "Feature Engineering" },
      { name: "Predictive Analytics" },
    ],
  },
  {
    id: "development",
    title: "Full-Stack & API Development",
    iconName: "code",
    skills: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "FastAPI" },
      { name: "Streamlit" },
      { name: "Prisma ORM" },
      { name: "REST APIs" },
    ],
  },
  {
    id: "analytics",
    title: "Data Analytics & Geospatial",
    iconName: "chart",
    skills: [
      { name: "Data Preprocessing" },
      { name: "Data Visualization" },
      { name: "Interactive Dashboards" },
      { name: "Geospatial Analytics" },
      { name: "Leaflet / GeoJSON" },
      { name: "Pandas & NumPy" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    iconName: "database",
    skills: [{ name: "PostgreSQL" }, { name: "SQLite" }],
  },
  {
    id: "tools",
    title: "DevOps, Cloud & Tools",
    iconName: "wrench",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "Linux" },
      { name: "WSL2" },
      { name: "Vercel" },
      { name: "Netlify" },
      { name: "Cowrie Honeypot" },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "M.Sc. Artificial Intelligence",
    institution: "Bharathiar University",
    location: "Coimbatore, Tamil Nadu",
    period: "2025 – 2027 (Expected)",
    status: "Second-Year Student",
    highlights: [
      "Focusing on machine learning, explainable AI, cybersecurity intelligence, and predictive analytics.",
      "Building practical full-stack and AI-driven research projects alongside graduate coursework.",
    ],
  },
  {
    degree: "B.Sc. Artificial Intelligence and Machine Learning",
    institution: "Shri Nehru Maha Vidhyalaya College of Arts and Science",
    location: "Coimbatore, Tamil Nadu",
    period: "2022 – 2025",
    status: "Graduated",
    highlights: [
      "Built foundational expertise in Python, Java, C++, SQL, machine learning algorithms, and software engineering.",
      "Participated in undergraduate hackathon initiatives and applied ML projects.",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "nptel-ai",
    title: "AI Concepts and Techniques",
    issuer: "NPTEL",
    category: "Certification",
    year: "Verified Coursework",
    description:
      "Completed NPTEL certification coursework covering core artificial intelligence concepts, search methods, knowledge representation, and problem-solving techniques.",
    assetAvailable: false,
    note: "Official certificate PDF/image asset not yet added to workspace — placeholder preview ready for upload.",
  },
  {
    id: "ug-hackathon",
    title: "Undergraduate Hackathon Participation",
    issuer: "Collegiate Innovation Event",
    category: "Hackathon",
    year: "2022 – 2025",
    description:
      "Collaborated in rapid prototyping under time constraints, applying machine learning and software development skills to practical problem statements.",
    assetAvailable: false,
    note: "Participation certificate scan not yet added to workspace — placeholder preview ready for upload.",
  },
];
