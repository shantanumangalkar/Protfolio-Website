export interface SocialLink {
  platform: string;
  url: string;
  iconName: string;
}

export interface TechItem {
  name: string;
  slug: string;
}

export interface TechCategory {
  categoryName: string;
  items: TechItem[];
}

export interface WorkExperience {
  company: string;
  logoUrl?: string;
  logoInitials?: string;
  role: string;
  period: string;
  bullets: string[];
  techUsed: string[];
}

export interface Project {
  title: string;
  description: string;
  detailedDescription?: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  imageSlug?: string;
  imageUrl?: string;
}

export interface Education {
  institution: string;
  logoInitials?: string;
  logoUrl?: string;
  degree: string;
  period: string;
  url?: string;
}

export interface ResearchPublication {
  title: string;
  conference: string;
  doi?: string;
  url?: string;
  year: string;
}

export interface PositionOfResponsibility {
  role: string;
  organization: string;
  period: string;
}

export interface Certification {
  title: string;
  issuer: string;
  issueDate?: string;
  credentialUrl: string;
  credentialId?: string;
  skills?: string[];
  logoInitials?: string;
}

export interface PortfolioData {
  name: string;
  tagline: string;
  role: string;
  bio: string;
  location: string;
  email: string;
  githubUsername: string;
  leetcodeUsername?: string;
  socials: SocialLink[];
  techCategories: TechCategory[];
  experience: WorkExperience[];
  projects: Project[];
  education: Education[];
  researchPublications: ResearchPublication[];
  certifications: Certification[];
  achievements: string[];
  positionsOfResponsibility: PositionOfResponsibility[];
  aboutLongBio: string[];
  interests: string[];
  calComUsername?: string;
}

export const portfolioData: PortfolioData = {
  name: "Shantanu Mangalkar",
  role: "Java Backend Developer & Researcher",
  tagline: "21y/o backend-obsessed engineer who loves building and talking about tech.",
  bio: "Java Backend Developer skilled in Spring Boot, REST APIs, and SQL databases, with experience building secure, scalable applications. 3x National-Level Hackathon Winner and IEEE-published researcher focusing on blockchain and GenAI.",
  location: "Nagpur, Maharashtra, India",
  email: "mangalkarshantanu@gmail.com",
  githubUsername: "shantanumangalkar",
  leetcodeUsername: "mangalkarshantanu",
  socials: [
    { platform: "GitHub", url: "https://github.com/shantanumangalkar", iconName: "github" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/shantanu-mangalkar-3825b42a7/", iconName: "linkedin" },
    { platform: "LeetCode", url: "https://leetcode.com/u/mangalkarshantanu", iconName: "code" },
  ],
  techCategories: [
    {
      categoryName: "Languages",
      items: [
        { name: "Java", slug: "openjdk" },
        { name: "Python", slug: "python" },
        { name: "SQL", slug: "sqlite" },
        { name: "JavaScript", slug: "javascript" },
        { name: "TypeScript", slug: "typescript" },
        { name: "HTML/CSS", slug: "html5" },
      ],
    },
    {
      categoryName: "Frameworks & Developer Tools",
      items: [
        { name: "Spring Boot", slug: "springboot" },
        { name: "Spring Security", slug: "springsecurity" },
        { name: "Spring Data JPA", slug: "hibernate" },
        { name: "Hibernate", slug: "hibernate" },
        { name: "REST APIs", slug: "postman" },
        { name: "JUnit / Mockito", slug: "openjdk" },
        { name: "React", slug: "react" },
        { name: "Next.js", slug: "nextdotjs" },
        { name: "Express", slug: "express" },
        { name: "WebSockets", slug: "socketdotio" },
        { name: "JWT", slug: "jsonwebtokens" },
        { name: "Tailwind CSS", slug: "tailwindcss" },
      ],
    },
    {
      categoryName: "Databases, Cloud & DevOps",
      items: [
        { name: "MySQL", slug: "mysql" },
        { name: "PostgreSQL", slug: "postgresql" },
        { name: "PostGIS", slug: "postgresql" },
        { name: "MongoDB", slug: "mongodb" },
        { name: "Docker", slug: "docker" },
        { name: "Kafka", slug: "apachekafka" },
        { name: "AWS", slug: "amazon" },
        { name: "Git", slug: "git" },
        { name: "Postman", slug: "postman" },
        { name: "IntelliJ IDEA", slug: "intellijidea" },
      ],
    },
  ],
  experience: [
    {
      company: "Northern Lights Analytics Pvt. Ltd.",
      logoInitials: "NL",
      role: "Software Engineering Intern",
      period: "Dec 2025 – Jun 2026",
      bullets: [
        "Developed a Camera Mapping System for police using Java, Spring Boot, PostgreSQL, and PostGIS to streamline police investigations through centralized camera management.",
        "Implemented secure user registration, authentication, and authorization, ensuring protected access to sensitive surveillance data.",
        "Built scalable REST APIs and optimized geospatial queries, improving data accessibility by 45% and reducing investigation time."
      ],
      techUsed: ["openjdk", "springboot", "postgresql", "git", "postman"],
    },
  ],
  projects: [
    {
      title: "KisanBandhu RAG Bot",
      description: "AI-powered, multilingual voice & chat agricultural assistant delivering ICAR-grounded farming guidance using Spring AI, Supabase PostgreSQL, and pgvector semantic search.",
      detailedDescription: "An AI-powered, multilingual voice and chat agricultural assistant designed to provide farmers with reliable and easy-to-understand farming guidance. The system uses Retrieval-Augmented Generation (RAG) with agricultural knowledge sourced from ICAR datasets. Farmer queries are converted into embeddings and matched against relevant information stored in a Supabase pgvector database, which is then provided to the LLM for accurate, context-aware responses across crop cultivation, pest/disease management, soil prep, irrigation, and fertilizers.",
      techStack: ["Java", "Spring Boot", "Spring AI", "Supabase", "pgvector", "PostgreSQL", "LLMs", "RAG"],
      liveUrl: "https://kisanbandhu-rag-bot-1.onrender.com",
      githubUrl: "https://github.com/shantanumangalkar",
      featured: true,
      imageSlug: "springboot",
      imageUrl: "/projects/kisanbandhu-rag-bot.png",
    },
    {
      title: "Kisan Bandhu: Contract Farming Platform",
      description: "Full-stack contract farming platform with smart contract matching, RAG model farming guidance, real-time price updates, weather forecasts, and secure payment integrations.",
      detailedDescription: "Developed a full-stack contract farming platform using Java, Spring Boot, React, MySQL, and REST APIs. Implemented a RAG model trained on ICAR datasets to provide personalized farming guidance, smart contract matching, real-time mandi price updates, weather forecasting, and an integrated payment gateway.",
      techStack: ["Java", "Spring Boot", "React", "MySQL", "REST APIs", "JWT", "RAG"],
      liveUrl: "https://kisan-bandhu-4wlq.onrender.com/#",
      githubUrl: "https://github.com/shantanumangalkar",
      featured: true,
      imageSlug: "springboot",
      imageUrl: "/projects/kisan-bandhu.png",
    },
    {
      title: "SurakshaNet",
      description: "A smart CCTV mapping platform for police that enables camera registration, admin verification, and location-based discovery of verified CCTV cameras. Features interactive mapping, camera coverage details, owner management, and a future-ready 3D digital twin for surveillance analysis.",
      detailedDescription: "A smart CCTV mapping platform for police that enables camera registration, admin verification, and location-based discovery of verified CCTV cameras. Features interactive mapping, camera coverage details, owner management, and a future-ready 3D digital twin for surveillance analysis. Built with high-performance geospatial queries using PostGIS, role-based access control, and intuitive surveillance analytics to streamline police investigations.",
      techStack: ["Java", "Spring Boot", "PostgreSQL", "PostGIS", "React", "Geospatial", "REST APIs"],
      liveUrl: "https://cameramapping-web.onrender.com/",
      githubUrl: "https://github.com/shantanumangalkar",
      featured: true,
      imageSlug: "springboot",
      imageUrl: "/projects/surakshanet.jpg",
    },
    {
      title: "ChitChat: Realtime Chat Application",
      description: "Real-time room-based chat application featuring End-to-End Encryption (E2EE), JWT authentication, WebSocket sync, and a room self-destruct feature.",
      detailedDescription: "Developed a real-time room-based chat application using Java, Spring Boot, React, MySQL, WebSocket, and STOMP for secure, low-latency messaging. Implemented End-to-End Encryption (E2EE), JWT authentication, and BCrypt password hashing, including a room self-destruct feature.",
      techStack: ["Java", "Spring Boot", "React", "MySQL", "WebSockets", "STOMP", "JWT"],
      liveUrl: "https://chitchat-application-1.onrender.com",
      githubUrl: "https://github.com/shantanumangalkar",
      featured: true,
      imageSlug: "react",
      imageUrl: "/projects/chitchat.png",
    },
  ],
  education: [
    {
      institution: "St Vincent Pallotti College of Engineering and Technology, Nagpur",
      logoInitials: "VP",
      logoUrl: "/college-logo.png",
      degree: "B.Tech in Information Technology | CGPA: 8.4",
      period: "Aug 2023 – Jun 2027",
    },
  ],
  researchPublications: [
    {
      title: "CNN Based Classification of Lumpy Skin Disease",
      conference: "Presented at the 2025 4th OPJU International Conference (IEEE)",
      doi: "10.1109/OTCON65728.2025.11070341",
      url: "https://doi.org/10.1109/OTCON65728.2025.11070341",
      year: "2025",
    },
    {
      title: "INSPIRO: An AI Driven Institution Auditor",
      conference: "Published at Indian Journal of Computer Science and Technology (INDJCST)",
      doi: "10.59256/indjcst.20250401004",
      url: "https://www.doi.org/10.59256/indjcst.20250401004",
      year: "2025",
    },
    {
      title: "Blockchain Enabled Platform for Transparent Contract Farming in India",
      conference: "Published at the Indian Journal of Computer Science and Technology (INDJCST)",
      doi: "10.59256/indjcst.20260501043",
      url: "https://doi.org/10.59256/indjcst.20260501043",
      year: "2026",
    },
  ],
  certifications: [
    {
      title: "Microsoft Certified: Azure AI Cloud Developer Associate",
      issuer: "Microsoft",
      credentialUrl: "https://learn.microsoft.com/en-gb/users/ShantanuMangalkar-4803/credentials/54D26CF467BAAE54",
      credentialId: "54D26CF467BAAE54",
      skills: ["Azure AI Services", "Generative AI", "Azure OpenAI", "Cloud Solutions", "Vector Search"],
      logoInitials: "MS",
    },
  ],
  achievements: [
    "3x National-Level Hackathon Winner, demonstrating excellence in software development, innovation, and problem-solving.",
    "Secured top positions in Idea Pitching and a National Level Conference.",
    "Open Source Contributor — GirlScript Summer of Code (GSSOC) 2026.",
    "Currently learning Generative AI and LLM application development workflows.",
  ],
  positionsOfResponsibility: [
    {
      role: "President",
      organization: "Computer Society of India (CSI) Student Chapter SVPECT",
      period: "2025 - Present",
    },
    {
      role: "Member",
      organization: "TECHNEX'25 (National Level Annual fest) Website Development Team",
      period: "2025",
    },
  ],
  aboutLongBio: [
    'It all started with a simple question: "How does this actually work?" That curiosity pulled me into backend development, and I\'ve been obsessed with building things ever since.',
    "These days, you'll usually find me shipping projects with Java, Spring Boot, React, MySQL, and WebSockets turning random ideas into products people can actually use. I'm all about writing clean code, solving real problems, and making systems that don't break under pressure.",
    "Along the way, I've won hackathons, published research, led tech communities, and spent countless nights debugging bugs that somehow disappeared the moment I opened Stack Overflow. 😭",
    "For me, every project is a chance to learn something new. Whether it's scalable backend architecture, AI, blockchain, or cloud, I'm always down to explore the next challenge.",
    'Still learning. Still building. Still chasing that "this is actually pretty cool" feeling. 🚀'
  ],
  interests: [
    "🌿 Nature Exploration",
    "🥾 Trekking",
    "✈️ Traveling",
    "✏️ Sketching",
    "🎬 Watching Movies",
  ]
};
