export const CATEGORIES = ["AI", "Web", "Desktop", "ML"] as const;

export type Category = (typeof CATEGORIES)[number];

/**
 * Card layout:
 * feature - two columns, landscape cover on top
 * wide    - two columns, vertical cover on the left
 * media / compact - small one-column card
 */
export type Variant = "feature" | "media" | "wide" | "compact";

export interface Project {
  /** URL segment: /projects/<slug> */
  slug: string;
  title: string;
  /** One sentence for the detail page header and search results. */
  summary: string;
  /** Full text shown on the card and the detail page. */
  description: string;
  categories: Category[];
  tech: string[];
  /** Cover image in /public/projects/. Falls back to a gradient + icon if missing. */
  image?: string;
  /** Material Symbols name used when there is no cover image. */
  icon: string;
  variant: Variant;
  featured?: boolean;
  link?: { href: string; label: string };
  /** Result highlights, shown on the card and the detail page. */
  stats?: { value: string; label: string }[];

  // Optional detail-page sections. Each renders only when filled in.
  /** What you personally did. */
  role?: string;
  /** Context such as an internship or practice project. */
  background?: string;
  /** The problem the project solves. */
  problem?: string;
  highlights?: string[];
  /** Extra images in /public/projects/. */
  screenshots?: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: "bristol-mayer-biotech",
    variant: "feature",
    title: "Bristol Mayer Biotech Website & Admin CMS",
    summary: "Company website with a custom admin CMS, built in framework-free PHP and MySQL.",
    description:
      "Company website for Bristol Mayer Biotech (Pvt) Ltd. with a custom admin CMS for products, portfolio divisions, enquiries, careers, reviews, pages and settings. Built in framework-free PHP 8.2 and MySQL with role-based access, CSRF protection, an activity log, SMTP email and automated staging deploys via GitHub Actions.",
    categories: ["Web"],
    tech: ["PHP 8.2", "MySQL", "Bootstrap 5", "JavaScript", "Docker", "GitHub Actions"],
    image: "/projects/bristol-mayer-biotech.jpg",
    icon: "business",
    featured: true,
    link: { href: "https://staging.bmbpakistan.com/", label: "Visit Live Site" },
    stats: [
      { value: "15", label: "Admin modules" },
      { value: "19", label: "Database tables" },
      { value: "3", label: "Access roles" },
    ],
    highlights: [
      "Product catalogue with categories, search, pagination, reviews and Q&A",
      "Super Admin, Admin and Staff roles with per-page access control",
      "Contact enquiries, job openings and applications with secure CV download",
      "Site settings for branding, maintenance mode, security and email",
      "Staging deployment to Hostinger on every push through GitHub Actions",
    ],
  },
  {
    slug: "whatsapp-restaurant-assistant",
    variant: "media",
    title: "WhatsApp Restaurant Assistant",
    summary: "Automated restaurant order management over WhatsApp using n8n and Gemini AI.",
    description:
      "Automated order management system integrating n8n workflow automation with Gemini AI for natural language processing and seamless customer interactions.",
    categories: ["AI"],
    tech: ["n8n", "Gemini AI"],
    image: "/projects/whatsapp-restaurant-assistant.jpg",
    icon: "restaurant",
  },
  {
    slug: "bristol-erp",
    variant: "feature",
    title: "Bristol ERP: Doctors, Orders & Field Teams",
    summary: "Doctors, Orders and My Team modules on Bristol's in-house company ERP.",
    description:
      "Ongoing development on the in-house ERP that runs company operations at Bristol. I built and contribute to three modules: Doctors (directory, list approvals, portal invites, reports), Orders (order entry, detail register, MR performance, quotations) and My Team (team members, teamwise doctors, day and monthly field planning with approvals).",
    categories: ["Web"],
    tech: ["Core PHP", "MySQL", "Bootstrap", "jQuery"],
    image: "/projects/bristol-erp.jpg",
    icon: "dashboard",
    link: { href: "https://bristol.pk/dashboard.php?act=&sid=", label: "Visit Live Site" },
    role: "Developer on the ERP. I built and contribute to the Doctors, Orders and My Team modules.",
    highlights: [
      "Doctors: directory, doctor list approval, portal invites, reports, product and speciality views, top doctors by value",
      "Orders: new order, order detail register, MR order performance, quotations and quotation letters",
      "My Team: team members, teamwise doctors, field planning, day plans with approvals and monthly plans",
    ],
  },
  {
    slug: "ai-medical-booking-system",
    variant: "media",
    title: "AI Medical Booking System",
    summary: "Voice-based medical booking using ElevenLabs speech and VAPI orchestration.",
    description:
      "A sophisticated voice-based booking solution utilizing ElevenLabs for natural speech synthesis and VAPI for robust conversational orchestration.",
    categories: ["AI"],
    tech: ["ElevenLabs", "VAPI"],
    image: "/projects/ai-medical-booking-system.jpg",
    icon: "medical_services",
  },
  {
    slug: "rs-motors",
    variant: "feature",
    title: "RS Motors: Car Dealership Website & CMS",
    summary: "Car dealership website and admin control centre with inventory, bookings and leads.",
    description:
      "Car dealership website and admin control centre for RS Motors. Visitors search inventory, calculate finance, book test drives, reserve cars, request trade-in valuations and compare vehicles; the CMS manages inventory, leads, content, staff access, email logs and settings. Framework-free PHP 8.2 and MySQL, deployed to Hostinger via GitHub Actions.",
    categories: ["Web"],
    tech: ["PHP 8.2", "MySQL", "Bootstrap 5", "JavaScript", "Docker", "GitHub Actions"],
    image: "/projects/rs-motors.jpg",
    icon: "directions_car",
    link: { href: "https://rsmotors.pk/", label: "Visit Live Site" },
    role: "Developer. I built the website.",
    highlights: [
      "Inventory with advanced search, vehicle detail pages, wishlist and compare",
      "Finance calculator, test-drive booking, reservations and trade-in valuations",
      "Admin CMS for inventory, brands, banners, FAQs, reviews, leads and subscribers",
      "Staff access control, email logs, maintenance mode and site settings",
    ],
  },
  {
    slug: "ai-customer-support",
    variant: "compact",
    title: "AI Customer Support",
    summary: "Voiceflow assistant that answers routine product questions on its own.",
    description:
      "Intelligent FAQ resolution system built via Voiceflow integration, designed to handle routine product inquiries autonomously.",
    categories: ["AI"],
    tech: ["Voiceflow", "Automation"],
    image: "/projects/ai-customer-support.jpg",
    icon: "support_agent",
  },
  {
    slug: "dairy-shop-pos",
    variant: "wide",
    title: "Dairy Shop POS & Inventory",
    summary: "Offline-first Windows desktop POS, billing and inventory app for dairy shops.",
    description:
      "Offline-first Windows desktop app for dairy and milk shops, covering point of sale, billing and inventory management. Built with Electron, React, TypeScript and SQLite.",
    categories: ["Desktop"],
    tech: ["Electron", "React", "TypeScript", "SQLite"],
    image: "/projects/dairy-shop-pos.jpg",
    icon: "storefront",
  },
  {
    slug: "facebook-lead-scraper",
    variant: "compact",
    title: "Facebook Lead Scraper",
    summary: "Automated tool that gathers and structures lead information.",
    description:
      "Automated data extraction tool utilizing Selenium and BeautifulSoup to gather and structure lead information efficiently.",
    categories: ["Web"],
    tech: ["Selenium", "BeautifulSoup"],
    image: "/projects/facebook-lead-scraper.jpg",
    icon: "search",
  },
  {
    slug: "ai-product-chatbot-api",
    variant: "compact",
    title: "AI Product Chatbot API",
    summary: "REST API with a modular agent architecture for querying product datasets.",
    description:
      "Developed a production-ready REST API with modular agent architecture for product datasets. Implemented a serverless backend via Vercel for scalable interaction and intelligent dataset querying.",
    categories: ["AI", "Web"],
    tech: ["Python", "FastAPI", "Vercel"],
    image: "/projects/ai-product-chatbot-api.jpg",
    icon: "api",
    link: { href: "https://github.com/Umer-206/chatbot-api", label: "View on GitHub" },
  },
  {
    slug: "pdf-rag",
    variant: "compact",
    title: "PDF RAG — Ask Questions from a PDF",
    summary: "Upload a PDF and ask questions about it, answered by local LLMs.",
    description:
      "A Streamlit RAG app: upload a PDF and ask questions about its content. LangChain for the retrieval pipeline, FAISS for vector search, and local LLMs via Ollama for grounded answers.",
    categories: ["AI"],
    tech: ["LangChain", "FAISS", "Ollama"],
    image: "/projects/pdf-rag.jpg",
    icon: "picture_as_pdf",
    link: {
      href: "https://github.com/Umer-206/RAG-App-Ask-Questions-from-PDF",
      label: "View on GitHub",
    },
  },
  {
    slug: "bristol-cosmetics",
    variant: "wide",
    title: "Bristol Cosmetics E-Commerce Platform",
    summary: "Storefront and admin dashboard built solo and shipped to production.",
    description:
      "End to end ecommerce platform for Bristol Cosmetics, built and shipped to production solo. Next.js 14 + FastAPI + MySQL: customer storefront (cart, wishlist, guest checkout, order tracking, reviews) plus a full admin dashboard for products, inventory, orders, returns, review moderation and a Cloudinary image pipeline.",
    categories: ["Web"],
    tech: ["Next.js 14", "FastAPI", "MySQL", "TypeScript", "Cloudinary"],
    image: "/projects/bristol-cosmetics.jpg",
    icon: "shopping_bag",
    link: { href: "https://bristolcosmetics.com/", label: "Visit Live Site" },
    role: "Solo developer. I designed, built and deployed the platform end to end.",
    highlights: [
      "Storefront with cart, wishlist, guest checkout, order tracking and reviews",
      "Admin dashboard for products, inventory, orders, returns and review moderation",
      "Cloudinary image pipeline",
      "Self-hosted on a Hostinger VPS",
    ],
  },
  {
    slug: "ai-resume-job-coach",
    variant: "compact",
    title: "AI Resume & Job Coach",
    summary: "Resume, cover letter and mock interview assistant powered by a local LLM.",
    description:
      "An AI-powered resume and job-coaching web app built with Streamlit and LangChain: resume generation, CV analysis, cover-letter writing, LinkedIn summary generation, and a mock-interview chatbot powered by a local Ollama LLM.",
    categories: ["AI"],
    tech: ["Streamlit", "LangChain", "Ollama"],
    image: "/projects/ai-resume-job-coach.jpg",
    icon: "description",
    link: {
      href: "https://github.com/Umer-206/-AI-Resume-Builder-Job-Coach",
      label: "View on GitHub",
    },
  },
  {
    slug: "fuel-station-audit",
    variant: "wide",
    title: "Fuel Station Audit System Shell",
    summary: "Real-time computer vision monitoring of fuel station CCTV.",
    description:
      "Self-practice computer-vision project that monitors fuel-station CCTV in real time: YOLOv8 detection with ByteTrack IDs for vehicle counting and service-time tracking, plus staff uniform-compliance checks (shirt, pants, cap, shoes) and action recognition (greeting, engine-oil offer), streamed to a live Flask dashboard.",
    categories: ["AI", "ML"],
    tech: ["YOLOv8", "ByteTrack", "OpenCV", "PyTorch", "Flask"],
    image: "/projects/shell-fuel-audit.jpg",
    icon: "local_gas_station",
    link: {
      href: "https://github.com/Umer-206/Shell-ComputerVesion/tree/main",
      label: "View on GitHub",
    },
    background: "Self-practice computer-vision project.",
    highlights: [
      "Vehicle counting and service-time tracking",
      "Staff uniform checks: shirt, pants, cap and shoes",
      "Action recognition for greeting and engine-oil offer",
      "Live Flask dashboard",
    ],
  },
  {
    slug: "youtube-video-summarizer",
    variant: "compact",
    title: "YouTube Video Summarizer",
    summary: "Streamlit app that summarizes long videos from their transcripts.",
    description:
      "Streamlit application designed for rapid transcript parsing and intelligent summarization of long-form video content.",
    categories: ["AI"],
    tech: ["Streamlit", "NLP"],
    image: "/projects/youtube-video-summarizer.jpg",
    icon: "movie",
    link: {
      href: "https://github.com/Umer-206/YouTube-Video-Summarizer-Agent",
      label: "View on GitHub",
    },
  },
  {
    slug: "multi-agent-task-force",
    variant: "wide",
    title: "Multi-Agent Task Force",
    summary: "Multi-agent system that extracts and analyzes sustainability insights.",
    description:
      "Engineered a complex multi-agent system designed to extract and analyze sustainability insights. Built on advanced language models to coordinate discrete tasks across specialized AI nodes.",
    categories: ["AI"],
    tech: ["LangChain", "Multi-Agent", "Python"],
    image: "/projects/multi-agent-task-force.jpg",
    icon: "hub",
    link: { href: "https://github.com/Umer-206/Multi-Agent-Task-Force", label: "Explore Architecture" },
  },
  {
    slug: "reordering-assistant",
    variant: "compact",
    title: "Reordering Assistant",
    summary: "Recommends reorders and product bundles from purchase data.",
    description:
      "AI recommendation system from the Team Next Internship: Collaborative Filtering (SVD) for personalised reorder suggestions, plus Apriori association rules for smart product bundles (pairs & triplets).",
    categories: ["ML"],
    tech: ["SVD", "Apriori", "Scikit-learn"],
    image: "/projects/reordering-assistant.jpg",
    icon: "shopping_cart",
    link: {
      href: "https://github.com/Umer-206/Reordering-Assistant/tree/main",
      label: "View on GitHub",
    },
    stats: [
      { value: "16 / 16", label: "Assoc. rules valid" },
      { value: "0", label: "Failed rules" },
      { value: "Top-10", label: "Recs / user" },
    ],
    background: "Team Next internship project.",
  },
  {
    slug: "titanic-survival-prediction",
    variant: "compact",
    title: "Titanic Survival Prediction",
    summary: "End-to-end ML practice project comparing five classifiers.",
    description:
      "Practice ML project on the Kaggle Titanic dataset — the full workflow from cleaning and EDA through feature engineering to benchmarking five classifiers (Logistic Regression, Decision Tree, Random Forest, SVM, KNN). Random Forest won at 82.1% accuracy.",
    categories: ["ML"],
    tech: ["Python", "Pandas", "Scikit-learn"],
    image: "/projects/titanic-survival-prediction.jpg",
    icon: "directions_boat",
    link: { href: "https://github.com/Umer-206/Titanic-ML-Project", label: "View on GitHub" },
    stats: [
      { value: "82.1%", label: "Best acc. (Random Forest)" },
      { value: "5", label: "Models compared" },
      { value: "7", label: "Features used" },
    ],
    background: "Practice project on the Kaggle Titanic dataset.",
  },
  {
    slug: "iris-flower-classification",
    variant: "compact",
    title: "Iris Flower Classification",
    summary: "Classification pipeline deployed as an interactive Streamlit app.",
    description:
      "CodeAlpha Data Science internship task — an end-to-end pipeline on the classic Iris dataset: EDA, StandardScaler preprocessing, benchmarking Logistic Regression / Decision Tree / Random Forest, then deploying the best model as an interactive Streamlit app.",
    categories: ["ML"],
    tech: ["Python", "Scikit-learn", "Streamlit"],
    image: "/projects/iris-flower-classification.jpg",
    icon: "local_florist",
    link: {
      href: "https://github.com/Umer-206/CodeAlpha-Iris-Flower-Classification",
      label: "View on GitHub",
    },
    stats: [
      { value: "93.3%", label: "Best acc. (LogReg)" },
      { value: "3", label: "Models compared" },
      { value: "4", label: "Features" },
    ],
    background: "CodeAlpha Data Science internship task.",
  },
];
