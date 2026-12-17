// ─── Personal Info ────────────────────────────────────────────────────────────
export const personalInfo = {
  name: "Sameera T",
  tagline: "Building Intelligent Systems, One Line at a Time",
  roles: [
    "AI & Data Science Student",
    "Full Stack Developer",
    "Problem Solver",
    "MERN Stack Developer",
    "Open Source Enthusiast",
  ],
  bio: "I'm a B.Tech student specialising in Artificial Intelligence & Data Science at Sri Eshwar College of Engineering. I enjoy building real-world solutions — from driver safety systems powered by computer vision to full-stack web platforms — and I'm always looking for the next problem worth solving.",
  location: "Coimbatore, Tamil Nadu, India",
  email: "sameera.t2024aids@sece.ac.in",
  phone: "+91 8925124588",
  github: "https://github.com/Sameera-20072005",
  linkedin: "http://www.linkedin.com/in/sameera-t-18b695337",
  resume: "/resume.pdf",
  avatar: "/profile.png",
};

// ─── About ────────────────────────────────────────────────────────────────────
export const aboutContent = {
  intro:
    "I'm Sameera T, a B.Tech student specialising in Artificial Intelligence & Data Science at Sri Eshwar College of Engineering, Coimbatore (2024–2028), with a CGPA of 8.51.",
  passion:
    "I'm passionate about building intelligent, real-world solutions at the intersection of AI and full-stack development. From real-time computer vision systems to AI-powered disaster response platforms and peer-to-peer web applications, I enjoy turning complex problems into clean, impactful software.",
  competitive:
    "Beyond academics, I actively participate in competitive programming across platforms like LeetCode, HackerRank, SkillRack, and CodeChef, having solved 1,800+ problems in total. I also participated in ICPC AlgoQueen – The Girls Programming Cup 2026, securing All India Rank 286 in the College Category, which reflects my consistent problem-solving practice and passion for algorithmic challenges. Additionally, I enjoy participating in hackathons, having reached the finals of Dr. Kalam Awards 2025, Hackverse 2026, and Technovation at Kurukshetra (Anna University).",
  objective:
    "My goal is to leverage AI and full-stack development skills to build products that solve meaningful problems for real people — and to keep growing as an engineer through every project I ship.",
  highlights: [
    { label: "CGPA", value: "8.51" },
    { label: "Problems Solved", value: "1800+" },
    { label: "Hackathon Finals", value: "4" },
    { label: "Certifications", value: "20" },
  ],
};

// ─── Skills ───────────────────────────────────────────────────────────────────
export const skills = {
  "Programming Languages": ["C", "C++", "Python", "Java"],
  "Web Technologies": ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Express.js"],
  "Databases": ["MySQL", "MongoDB"],
  "AI & Data Science": ["Pandas", "NumPy", "Machine Learning", "Computer Vision", "NLP", "LangGraph"],
  "Tools & Platforms": [
    "VS Code",
    "GitHub",
    "Figma",
    "Canva",
    "Jupyter Notebook",
    "MySQL Workbench",
    "Excel",
    "MATLAB",
  ],
  "Core Concepts": ["Data Structures & Algorithms", "OOP", "DBMS", "REST APIs", "SDLC"],
};

// ─── Projects ─────────────────────────────────────────────────────────────────
export const projects = [
  // ── Project 1 ──────────────────────────────────────────────────────────────

{
  id: 1,
  title: "AutoClean AI: Smart Multimodal Data Cleaning System",
  description:
    "An intelligent data cleaning system that uses machine learning to detect, repair, and validate defects in tabular and image datasets.",
  longDescription:
    "AutoClean AI automates dataset quality improvement through three core algorithms: ADDA (Adaptive Data Defect Detection Algorithm), ADRA (Adaptive Data Repair Algorithm), and ARVA (Adaptive Repair Validation Algorithm). It identifies issues such as missing values, outliers, duplicates, inconsistent entries, and supported image defects, applies suitable repair techniques, and validates the cleaned output.",
  category: "AI/ML",
  tech: [
    "Python",
    "Scikit-learn",
    "Pandas",
    "NumPy",
    "Extra Trees Classifier",
    "React",
    "FastAPI"
  ],
  image: "/autoclean.jpeg",
  github: "https://github.com/Sameera-20072005/AutoClean_AI.git",
  live: "https://auto-clean-ai-4uqj-self.vercel.app/",
  featured: true,
  placeholder: false,
  problem:
    "Real-world datasets often contain missing values, outliers, duplicates, inconsistent entries, and poor-quality images. Traditional cleaning methods require manual effort or rely on fixed rules, making it difficult to handle different defect types and validate repaired data through a unified workflow.",
  features: [
    "Multimodal dataset support for tabular and image data",
    "ADDA-based automatic defect detection",
    "ADRA-based adaptive data repair",
    "ARVA-based repair validation",
    "Dataset statistics and defect analysis",
    "Cleaned dataset and quality report generation"
  ],
  challenges:
    "Developing a unified cleaning workflow for two different data modalities, identifying suitable features for defect classification, handling different defect types, and ensuring that repaired data preserves its original structure and integrity.",
  results:
    "Achieved 99.5% accuracy for the tabular Extra Trees model on the UCI Breast Cancer Wisconsin Diagnostic dataset and 94.25% accuracy for the image Extra Trees model on CIFAR-10. The tabular model also achieved 100% missing-value detection recall and approximately 77.14% outlier detection recall in controlled experiments.",
  architecture:
    "React + Vite frontend with a Python FastAPI backend. Pandas and NumPy handle data preprocessing, while Scikit-learn Extra Trees models support defect classification. ADDA performs defect detection, ADRA applies suitable repair strategies, and ARVA validates the repaired output.",
  futureScope:
    "Integrate advanced image restoration models such as CNNs and autoencoders, improve defect detection across diverse real-world datasets, enhance missing-image recovery, support additional file formats, and introduce explainable repair recommendations."
},
// ── Project 2 ──────────────────────────────────────────────────────────────
  {
    id: 2,
    title: "BlinkSense: Driver Drowsiness Detection",
    description:
      "A real-time driver safety system that uses eye-metric analysis to detect drowsiness and trigger instant alerts to prevent road accidents.",
    longDescription:
      "BlinkSense monitors a driver's blink patterns and Eye Aspect Ratio (EAR) through a live camera feed. When fatigue is detected, the system immediately triggers an audio-visual alert, giving the driver time to react and avoid an accident.",
    category: "AI/ML",
    tech: ["Python", "OpenCV", "dlib", "EAR Algorithm", "NumPy"],
    image: "/blinksense.jpeg",
    github: "https://github.com/Sameera-20072005/Blinksense.git",
    live: "#",
    featured: true,
    placeholder: false,
    problem:
      "Driver drowsiness is a leading cause of road accidents worldwide, yet most vehicles lack affordable real-time fatigue detection.",
    features: [
      "Real-time eye-metric analysis",
      "Eye Aspect Ratio (EAR) computation",
      "Instant audio-visual alert system",
      "Live camera feed processing",
    ],
    challenges:
      "Achieving accurate EAR thresholds that work reliably across different lighting conditions and face orientations.",
    results:
      "Successfully detects drowsiness in real time with low false-positive rates under varied lighting conditions.",
    architecture:
      "Python + OpenCV pipeline with dlib facial landmark detection and EAR-based fatigue classification.",
    futureScope:
      "Integrate head-pose estimation and yawning detection for multi-modal fatigue analysis.",
  },
  // ── Project 3 ──────────────────────────────────────────────────────────────
  {
    id: 3,
    title: "SkillSwap: Peer-to-Peer Skill Exchange Platform",
    description:
      "A full-stack peer-to-peer platform where users can list skills they offer, discover skills they need, and schedule learning sessions with smart match suggestions.",
    longDescription:
      "SkillSwap removes financial barriers to learning by enabling direct skill exchange between peers. Users authenticate, list their skills, browse a marketplace, get AI-powered match suggestions, and track their sessions — all in one place.",
    category: "Web Development",
    tech: ["React.js", "Vite", "Node.js", "Express.js", "MongoDB", "JavaScript"],
    image: "/skillswap.webp",
    github: "https://github.com/Sameera-20072005/Skillswap.git",
    live: "https://skillswap-zclk.vercel.app",
    featured: true,
    placeholder: false,
    problem:
      "Quality skill-learning is expensive and inaccessible for many students and early-career professionals.",
    features: [
      "User authentication & profiles",
      "Skill marketplace listing",
      "Smart match suggestions",
      "Session scheduling & tracking",
    ],
    challenges:
      "Designing a fair and intuitive matching algorithm that balances skill supply and demand across diverse categories.",
    results:
      "Fully functional MERN stack application with end-to-end user flows from registration to session completion.",
    architecture:
      "React + Vite frontend, Express.js REST API, MongoDB Atlas database, JWT-based authentication.",
    futureScope:
      "Add real-time chat, video sessions, and a reputation/rating system for skill providers.",
  },
  
  // ── Project 4 ──────────────────────────────────────────────────────────────
   {
    id: 4,
    title: "ResearchMind AI",
    description:
      "A production-ready Agentic Multi-Agent Research Intelligence Platform for scientific literature synthesis and intelligent question answering.",
    longDescription:
      "ResearchMind AI uses autonomous LangGraph agents to parse multiple PDFs simultaneously, extract research methodologies, cluster similar themes, discover research gaps, detect conflicting claims, measure novelty, and generate evidence-backed synthesis reports with React Flow visualizations.",
    category: "AI/ML",
    tech: ["Python", "LangGraph", "LLM", "NLP", "React.js", "React Flow", "PDF Parsing", "Multi-Agent AI"],
    image: "/researchmindai.jpeg",
    github: "https://github.com/Sameera-20072005/ResearchMindAI_GenAI_Internship.git",
    live: "https://research-mind-ai-gen-ai-internship.vercel.app/",
    featured: false,
    placeholder: false,
    problem:
      "Researchers spend enormous time manually reviewing and synthesising large volumes of scientific literature.",
    features: [
      "Simultaneous multi-PDF parsing",
      "Research methodology extraction",
      "Theme clustering & research gap discovery",
      "Conflicting claims detection",
      "Novelty measurement",
      "Evidence-backed synthesis report generation",
      "React Flow paper relationship visualisation",
    ],
    challenges:
      "Coordinating multiple autonomous LangGraph agents to produce coherent, evidence-backed synthesis without hallucination.",
    results:
      "A production-ready platform that dramatically reduces literature review time through intelligent multi-agent automation.",
    architecture:
      "LangGraph multi-agent orchestration + LLM reasoning layer + React.js frontend with React Flow visualisation.",
    futureScope:
      "Add citation graph analysis, real-time paper ingestion from arXiv, and collaborative annotation features.",
  },
 // ── Project 5 ──────────────────────────────────────────────────────────────
  {
    id: 5,
    title: "Disaster Preparedness – Community Health Inventory",
    description:
      "An AI-powered disaster and public health platform with real-time risk prediction, outbreak detection, and a multilingual LLM assistant.",
    longDescription:
      "Built to improve emergency response and community resilience, this platform aggregates health and environmental data to predict disaster risks, detect disease outbreaks early, and provide multilingual guidance through an LLM-powered assistant.",
    category: "AI/ML",
    tech: ["Python", "Machine Learning", "LLM", "NLP", "React.js", "Node.js"],
    image: "/disaster-platform.jpg",
    github: "https://github.com/Sameera-20072005/Disaster_Preparedness_Dashboard.git",
    live: "https://disaster-preparedness-dashboard-75t.vercel.app",
    featured: false,
    placeholder: false,
    problem:
      "Communities in disaster-prone areas lack accessible, real-time tools for health risk assessment and emergency guidance.",
    features: [
      "Real-time disaster risk prediction",
      "Disease outbreak detection",
      "Multilingual LLM assistant",
      "Community health inventory dashboard",
    ],
    challenges:
      "Integrating multilingual LLM responses with real-time risk data while keeping latency low for emergency use cases.",
    results:
      "Finalist at Dr. Kalam Awards 2025 and Top 10 at Hackverse Hackathon 2026 with this project.",
    architecture:
      "ML risk models feeding a React dashboard, backed by a Node.js API and an LLM assistant layer for multilingual Q&A.",
    futureScope:
      "Add IoT sensor integration for real-time environmental data and offline-capable mobile app.",
  },
 // ── Project 6 ──────────────────────────────────────────────────────────────
  {
    id: 6,
    title: "Bella Boutique",
    description:
      "A full-stack e-commerce web application built using the MERN stack that delivers a seamless online shopping experience through a modern, responsive interface.",
    longDescription:
      "Bella Boutique is a production-ready MERN stack e-commerce platform featuring secure backend APIs, dynamic product browsing, efficient client-server communication, and a fully responsive UI. The frontend is deployed on Vercel and the backend on Render.",
    category: "Web Development",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "Vercel", "Render"],
    image: "/boutique.jpg",
    github: "https://github.com/Sameera-20072005/MERN_TCSS.git",
    live: "https://mern-tcss-ynkw.vercel.app/",
    featured: false,
    placeholder: false,
    problem:
      "Small boutique businesses need an affordable, modern e-commerce presence without complex setup.",
    features: [
      "Secure backend REST APIs",
      "Dynamic product browsing & filtering",
      "User authentication & session management",
      "Responsive modern UI",
      "Frontend on Vercel, Backend on Render",
    ],
    challenges:
      "Ensuring seamless client-server communication and production deployment across two separate hosting platforms.",
    results:
      "Fully deployed full-stack e-commerce application with end-to-end shopping flows.",
    architecture:
      "React.js frontend (Vercel) + Express.js/Node.js REST API (Render) + MongoDB Atlas database.",
    futureScope:
      "Add payment gateway integration, order tracking, and an admin dashboard.",
  },
  // ── Project 7 ──────────────────────────────────────────────────────────────
  {
    id: 7,
    title: "Smart Tourist Safety Monitoring & Incident Response",
    description:
      "An AI-powered web application that enhances tourist safety through real-time location tracking, geo-fencing, and blockchain-based digital identity.",
    longDescription:
      "This system detects risks in real time, provides instant SOS alerts, and connects tourists with nearby authorities and emergency services for faster incident response. Blockchain-based digital identity ensures secure and verifiable tourist credentials.",
    category: "AI/ML",
    tech: ["Python", "AI/ML", "Blockchain", "React.js", "Node.js", "Geo-fencing", "REST APIs"],
    image: "/tourist.jpeg",
    github: "https://github.com/Sameera-20072005/Smart-Tourist-Monitoring-System.git",
    live: "#",
    featured: false,
    placeholder: false,
    problem:
      "Tourists in unfamiliar locations face safety risks with limited access to real-time emergency assistance.",
    features: [
      "Real-time location tracking & geo-fencing",
      "Blockchain-based digital identity",
      "Instant SOS alert system",
      "Connection to nearby authorities & emergency services",
      "AI-powered risk detection",
    ],
    challenges:
      "Integrating blockchain identity with real-time geo-fencing and emergency response systems at low latency.",
    results:
      "A comprehensive tourist safety platform enabling faster emergency response and secure identity verification.",
    architecture:
      "React.js frontend + Node.js API + AI risk detection layer + blockchain identity module.",
    futureScope:
      "Add multilingual support, offline SOS capability, and integration with national emergency databases.",
  },
];

// ─── Experience / Internship ──────────────────────────────────────────────────
export const experience = [
  {
    id: 1,
    role: "MERN Stack Intern",
    company: "Better Tomorrow Institute",
    duration: "December 2025",
    location: "Coimbatore, India",
    description:
      "Completed a focused MERN stack internship, gaining hands-on experience building full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
    achievements: [
      "Built and deployed full-stack MERN applications",
      "Implemented RESTful APIs with Express.js and Node.js",
      "Worked with MongoDB for data modelling and querying",
      "Developed responsive React.js frontends",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JavaScript"],
    type: "internship",
  },
];

// ─── Education ────────────────────────────────────────────────────────────────
export const education = [
  {
    institution: "Sri Eshwar College of Engineering",
    degree: "B.Tech – Artificial Intelligence & Data Science",
    duration: "2024 – 2028",
    grade: "CGPA: 8.51 (up to 4th Semester)",
    description:
      "Pursuing a specialisation in AI & Data Science with coursework covering machine learning, data structures, databases, web technologies, and software engineering.",
    achievements: [
      "CGPA: 8.52 (up to 4th Semester)",
      "Finalist – Dr. Kalam Awards 2025",
      "Top 10 – Hackverse Hackathon 2026",
      "Finalist – Technovation, Kurukshetra 2026 (Anna University)",
    ],
  },
  {
    institution: "Excel Central School (ISC)",
    degree: "HSC – Science Stream",
    duration: "2021 – 2023",
    grade: "Percentage: 82.8%",
    description:
      "Completed Higher Secondary Certificate under the ISC board with a focus on Physics, Chemistry, Mathematics, and Biology.",
    achievements: ["Percentage: 82.8%"],
  },
  {
    institution: "Excel Central School (ICSE)",
    degree: "SSLC",
    duration: "2020 – 2021",
    grade: "Percentage: 90.1%",
    description:
      "Completed Secondary School Leaving Certificate under the ICSE board.",
    achievements: ["Percentage: 90.1%"],
  },
];

// ─── Achievements (animated counters) ────────────────────────────────────────
export const achievements = [
  { label: "Problems Solved", value: 1800, suffix: "+", icon: "Brain" },
  { label: "LeetCode Problems", value: 300, suffix: "+", icon: "Code2" },
  { label: "HackerRank Problems", value: 100, suffix: "", icon: "Trophy" },
  { label: "Certifications", value: 20, suffix: "", icon: "Award" },
  { label: "Hackathon Finals", value: 4, suffix: "", icon: "Zap" },
  { label: "SkillRack Medals", value: 457, suffix: "", icon: "Medal" },
];

// ─── Achievement Gallery ──────────────────────────────────────────────────────
// Two categories: Hackathons (6 images) and Certificates (10 images)
// Place images in: public/achievements/hackathons/ and public/achievements/certificates/
export const hackathonImages = [
  { id: 1, image: "/achievements/hackathons/hackathon1.jpeg" },
  { id: 2, image: "/achievements/hackathons/hackathon2.jpeg" },
  { id: 3, image: "/achievements/hackathons/hackathon3.jpeg" },
  { id: 4, image: "/achievements/hackathons/hackathon4.jpeg" },
  { id: 5, image: "/achievements/hackathons/hackathon5.jpeg" },
  { id: 6, image: "/achievements/hackathons/hackathon6.jpeg" },
  { id: 7, image: "/achievements/hackathons/AlgoQueen.png" },
];

export const certificateImages = [
  { id: 1, image: "/achievements/certificates/certificate1.png" },
  { id: 2, image: "/achievements/certificates/certificate2.png" },
  { id: 3, image: "/achievements/certificates/certificate3.png" },
  { id: 4, image: "/achievements/certificates/certificate4.png" },
  { id: 5, image: "/achievements/certificates/certificate5.png" },
  { id: 6, image: "/achievements/certificates/certificate6.png" },
  { id: 7, image: "/achievements/certificates/certificate7.jpg" },
  { id: 8, image: "/achievements/certificates/certificate8.jpeg" },
  { id: 9, image: "/achievements/certificates/certificate9.jpeg" },
  { id: 10, image: "/achievements/certificates/certificate10.jpeg" },
  { id: 11, image: "/achievements/certificates/certificate11.png" },
  { id: 12, image: "/achievements/certificates/certificate12.jpg" },
  { id: 13, image: "/achievements/certificates/certificate13.png" },
  { id: 14, image: "/achievements/certificates/certificate14.jpeg" },
  { id: 15, image: "/achievements/certificates/certificate15.jpeg" },
  { id: 16, image: "/achievements/certificates/certificate16.png" },
  { id: 17, image: "/achievements/certificates/certificate17.png" },
  { id: 18, image: "/achievements/certificates/certificate18.png" },
  { id: 19, image: "/achievements/certificates/certificate19.png" },
  { id: 20, image: "/achievements/certificates/certificate20.png" },
];

// ─── Coding Platforms ─────────────────────────────────────────────────────────
export const codingPlatforms = [
  {
    name: "GitHub",
    color: "from-gray-700 to-gray-900",
    borderColor: "border-gray-500/30",
    link: "https://github.com/Sameera-20072005",
    username: "Sameera-20072005",
    stats: [{ label: "Profile", value: "Sameera-20072005" }],
    badges: ["Open Source"],
  },
  {
    name: "LeetCode",
    color: "from-yellow-500 to-orange-500",
    borderColor: "border-yellow-500/30",
    link: "https://leetcode.com/u/Sameera_T_2007/",
    username: "Sameera_T_2007",
    stats: [
      { label: "Problems Solved", value: "300+" },
      { label: "Contest Rating", value: "1813" },
    ],
    badges: ["300+ Solved", "Rating: 1813"],
  },
  {
    name: "HackerRank",
    color: "from-green-600 to-emerald-500",
    borderColor: "border-green-500/30",
    link: "https://www.hackerrank.com/profile/sameera_t2024ai1",
    username: "sameera_t2024ai1",
    stats: [
      { label: "Problems Solved", value: "100+" },
      { label: "C++ Stars", value: "2★" },
      { label: "C Stars", value: "2★" },
    ],
    badges: ["2★ C++", "2★ C", "100+ Solved"],
  },
  {
    name: "SkillRack",
    color: "from-violet-600 to-purple-600",
    borderColor: "border-violet-500/30",
    link: "http://www.skillrack.com/profile/514524/2c66f42f34d06bdc2bba90138445a3416ea565e8",
    username: "SAMEERA_T",
    stats: [
      { label: "Problems Solved", value: "1500+" },
      { label: "Bronze Medals", value: "457" },
      { label: "Certificates", value: "23" },
      { label: "Rank", value: "7662" },
    ],
    badges: ["1500+ Solved", "457 Medals", "23 Certificates"],
  },
  {
    name: "CodeChef",
    color: "from-amber-600 to-yellow-700",
    borderColor: "border-amber-500/30",
    link: "https://www.codechef.com/users/sameera_t_2005",
    username: "sameera_t_2005",
    stats: [
      { label: "Problems Solved", value: "190+" },
      { label: "Rating", value: "1181" },
    ],
    badges: ["190+ Solved", "Rating: 1181"],
  },
  {
    name: "LinkedIn",
    color: "from-blue-600 to-blue-800",
    borderColor: "border-blue-500/30",
    link: "http://www.linkedin.com/in/sameera-t-18b695337",
    username: "sameera-t-18b695337",
    stats: [{ label: "Profile", value: "sameera-t" }],
    badges: ["Connect with me"],
  },
];

// ─── Certifications ───────────────────────────────────────────────────────────
export const certifications = [
  {
    name: "Social Networks",
    issuer: "NPTEL",
    date: "November 2026",
    category: "Netwroking",
    verified: true,
  },
  {
    name: "Responsible and Safe AI Systems",
    issuer: "NPTEL",
    date: "November 2026",
    category: "AI",
    verified: true,
  },
  {
    name: "Linguaskill Business",
    issuer: "Cambridge University",
    date: "June 2026",
    category: "Language",
    verified: true,
  },
  {
    name: "Design Thinking – A Primer (Elite – Silver Badge)",
    issuer: "NPTEL",
    date: "Apr 2026",
    category: "Other",
    verified: true,
  },
  {
    name: "Database Management System",
    issuer: "NPTEL",
    date: "Sep 2025",
    category: "Data",
    verified: true,
  },
  {
    name: "Mastering Data Structures & Algorithms using C and C++",
    issuer: "Udemy",
    date: "May 2025",
    category: "DSA",
    verified: true,
  },
  {
    name: "C Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    date: "Apr 2025",
    category: "Programming",
    verified: true,
  },
  {
    name: "C for Beginners",
    issuer: "Great Learning",
    date: "Apr 2025",
    category: "Programming",
    verified: true,
  },
  {
    name: "The Complete Guide to Mastering Python",
    issuer: "Udemy",
    date: "Dec 2024",
    category: "Programming",
    verified: true,
  },
  {
    name: "MATLAB OnRamp",
    issuer: "MathWorks",
    date: "Dec 2024",
    category: "Tools",
    verified: true,
  },
  {
    name: "CPP Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    date: "Dec 2024",
    category: "Programming",
    verified: true,
  },
];

// ─── Nav Links (10 sections) ──────────────────────────────────────────────────
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Coding", href: "#coding" },
  { label: "Projects", href: "#projects" },
  { label: "Internship", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];
