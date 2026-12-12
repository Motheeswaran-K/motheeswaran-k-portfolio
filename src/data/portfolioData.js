// ============================================================================
// MOTHEESWARAN K — PORTFOLIO CONFIGURATION & DATA
// ============================================================================

export const portfolioData = {
  profile: {
    name: "Motheeswaran K",
    mainHeadline: "Engineering intelligent AI systems and scalable software solutions.",
    supportingHeadline:
      "AI & Data Science graduate exploring AI engineering, data engineering, analytics, and practical technology solutions.",
    shortIntro:
      "I’m Motheeswaran K — an Artificial Intelligence and Data Science graduate interested in building AI-powered applications, reliable data pipelines, and meaningful analytics experiences.",
    interestedAreas: [
      "AI / GenAI Engineer",
      "Data Engineer",
      "Data Analyst",
      "Project Manager",
    ],
    // Replace `/assets/project-placeholder.jpg` with your profile photo path in `public/assets/`
    photoUrl: "/assets/profile.jpg",
    photoAlt: "Motheeswaran K",
    socials: {
      github: "https://github.com/Motheeswaran-K",
      linkedin: "https://linkedin.com/in/motheeswaran-k",
      instagram: "https://www.instagram.com/mothees.k.official?dmpr=MWFxbzNoODN3azBseg==",
      email: "motheeswarank.contact@gmail.com",
    },
  },

  resume: {
    headline: "A concise view of my journey.",
    description:
      "Explore my resume for a summary of my education, experience, skills, projects, certifications, and achievements.",
    // To update your resume: replace `public/assets/Motheeswaran_K_Resume.pdf` with your latest PDF
    fileUrl: "/assets/Motheeswaran_K_Resume.pdf",
    downloadFileName: "Motheeswaran_K_Resume.pdf",
  },

  about: {
    sectionTitle: "ABOUT ME",
    headline: "Curious by nature. Driven to build.",
    paragraphs: [
      "My journey in Artificial Intelligence and Data Science has shaped my interest in solving real-world problems with technology. I have explored AI/ML, data analysis, backend/API concepts, and project coordination through internships, academic work, and collaborative projects.",
      "I value clear communication, structured problem-solving, continuous learning, and teamwork. I’m now focused on strengthening my hands-on portfolio and contributing to teams working on AI, data, and technology-driven products.",
    ],
  },

    education: [
    {
      degree: "B.Tech — Artificial Intelligence and Data Science",
      institution: "Kongu Engineering College",
      location: "Perundurai, Erode",
      period: "2022 – 2026",
      score: "CGPA: 7.51 / 10",
      highlights: [
        "Focused on Artificial Intelligence, Machine Learning, Data Engineering, and Analytics.",
        "Active in technical projects, innovation hub activities, and NCC Air Wing.",
      ],
    },
  ],


  projects: [
    {
      id: "knowledgepilot",
      number: "01",
      title: "KnowledgePilot",
      subtitle: "AI Document Intelligence Platform",
      status: "In Progress",
      oneLineSummary:
        "Ask questions about documents and receive grounded answers with source references.",
      description:
        "KnowledgePilot is designed to help users extract information from documents and query their content through a retrieval-augmented generation (RAG) workflow. The system aims to show evidence for responses and communicate when the source material does not provide enough information.",
      stack: ["Python", "FastAPI", "RAG", "pgvector / FAISS", "Streamlit", "Docker"],
      features: [
        "Document upload and extraction",
        "Semantic retrieval",
        "Source-grounded responses and citations",
        "“Insufficient evidence” handling",
        "Evaluation set and answer-quality metrics",
      ],
      image: "/assets/project-placeholder.jpg",
      links: {
        github: "https://github.com/Motheeswaran-K",
        demo: "",
        caseStudy: "",
      },
    },
    {
      id: "insight360",
      number: "02",
      title: "Insight360",
      subtitle: "Business Analytics Platform",
      status: "In Progress",
      oneLineSummary:
        "Turn business datasets into clear KPIs, trends, and actionable insights.",
      description:
        "Insight360 is designed to analyze sales, customer, and financial data using a reproducible data-cleaning workflow and interactive dashboards.",
      stack: ["Python", "Pandas", "PostgreSQL", "Power BI", "DAX", "Excel"],
      features: [
        "Data quality and preprocessing",
        "KPI definitions and SQL analysis",
        "Interactive Power BI dashboard",
        "Customer segmentation",
        "Optional forecasting and A/B test analysis",
      ],
      image: "/assets/project-placeholder.jpg",
      links: {
        github: "https://github.com/Motheeswaran-K",
        demo: "",
        caseStudy: "",
      },
    },
    {
      id: "streamforge",
      number: "03",
      title: "StreamForge",
      subtitle: "End-to-End Data Engineering Platform",
      status: "In Progress",
      oneLineSummary:
        "Build a reliable pipeline from raw data to analytics-ready datasets.",
      description:
        "StreamForge is designed to ingest, transform, validate, and organize data into Bronze, Silver, and Gold layers for downstream analysis.",
      stack: ["Python", "PostgreSQL", "Apache Airflow", "PySpark", "Parquet", "Docker"],
      features: [
        "Orchestrated ETL/ELT workflows",
        "Layered data architecture (Bronze / Silver / Gold)",
        "Data quality checks",
        "Retry and failure handling",
        "Pipeline logs and documentation",
      ],
      image: "/assets/project-placeholder.jpg",
      links: {
        github: "https://github.com/Motheeswaran-K",
        demo: "",
        caseStudy: "",
      },
    },
    {
      id: "churnbeacon",
      number: "04",
      title: "ChurnBeacon",
      subtitle: "Customer Churn Prediction & ML Insights",
      status: "In Progress",
      oneLineSummary:
        "Identify customers who may be at risk of leaving and explain the model’s signals.",
      description:
        "ChurnBeacon is designed to train and evaluate classification models on customer data and present predictions alongside interpretable insights.",
      stack: ["Python", "Pandas", "Scikit-learn", "FastAPI", "Explainability"],
      features: [
        "Reproducible preprocessing",
        "Baseline and candidate model comparison",
        "Precision, recall, F1, ROC-AUC and confusion matrix",
        "Model explainability",
        "Prediction API",
      ],
      image: "/assets/project-placeholder.jpg",
      links: {
        github: "https://github.com/Motheeswaran-K",
        demo: "",
        caseStudy: "",
      },
    },
    {
      id: "taskharbor",
      number: "05",
      title: "TaskHarbor",
      subtitle: "Workflow & Issue Management API",
      status: "In Progress",
      oneLineSummary:
        "A well-structured API for managing work items, teams, and workflow status.",
      description:
        "TaskHarbor is designed to demonstrate practical Python backend engineering through a validated API, persistence, access control, and automated tests.",
      stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "pytest"],
      features: [
        "Authentication and authorization",
        "CRUD and workflow transitions",
        "Input validation and consistent errors",
        "Database migrations",
        "API documentation and automated tests",
      ],
      image: "/assets/project-placeholder.jpg",
      links: {
        github: "https://github.com/Motheeswaran-K",
        demo: "",
        caseStudy: "",
      },
    },
    {
      id: "projectflow",
      number: "06",
      title: "ProjectFlow",
      subtitle: "Project & Business Operations Toolkit",
      status: "In Progress",
      oneLineSummary:
        "Structured project documentation and tracking for teams delivering technology initiatives.",
      description:
        "ProjectFlow is a documentation-focused portfolio case study demonstrating project planning, stakeholder communication, delivery tracking, and risk management.",
      stack: ["Excel", "Jira", "Power BI", "diagrams.net", "Markdown"],
      features: [
        "Project charter and BRD/PRD",
        "Work Breakdown Structure (WBS)",
        "Sprint plan and timeline",
        "RAID log (Risks, Assumptions, Issues, Dependencies)",
        "Stakeholder communication plan & KPI dashboard",
      ],
      image: "/assets/project-placeholder.jpg",
      links: {
        github: "https://github.com/Motheeswaran-K",
        demo: "",
        caseStudy: "",
      },
    },
  ],

  skillCategories: [
    {
      title: "AI & Machine Learning",
      skills: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "Machine Learning fundamentals",
        "NLP",
        "Generative AI concepts",
        "RAG concepts",
        "Model evaluation",
      ],
    },
    {
      title: "Data & Analytics",
      skills: [
        "SQL",
        "PostgreSQL",
        "Data Cleaning",
        "Exploratory Data Analysis (EDA)",
        "Power BI",
        "Power Query",
        "DAX",
        "Excel",
        "Data Visualization",
      ],
    },
    {
      title: "Backend & Engineering",
      skills: [
        "FastAPI",
        "REST APIs",
        "Git",
        "GitHub",
        "Docker",
        "JSON",
        "API testing",
        "Software testing fundamentals",
      ],
    },
    {
      title: "Cloud & Platforms",
      skills: [
        "Microsoft Azure AI services",
        "Azure fundamentals",
        "Oracle Cloud Infrastructure AI Foundations",
      ],
    },
    {
      title: "Project & Collaboration",
      skills: [
        "Requirements gathering",
        "Project planning",
        "Documentation",
        "Milestone tracking",
        "Stakeholder communication",
        "Teamwork",
        "Agile fundamentals",
      ],
    },
  ],

  experience: [
    {
      role: "Product Development — AI",
      company: "DevOpsLabs India Pvt. Ltd.",
      period: "September 2026 – October 2026",
      highlights: [
        "Gained exposure to product development workflows and application architecture.",
        "Worked around backend technologies, REST APIs, databases, and AI/ML integration concepts.",
        "Developed understanding of collaborative development and technical problem-solving.",
      ],
    },
    {
      role: "Data Analyst",
      company: "UpToSkills",
      period: "December 2025 – March 2026",
      highlights: [
        "Worked on data cleaning, validation, preprocessing, and exploratory data analysis.",
        "Explored data visualization and Power BI dashboard development.",
        "Supported the process of translating datasets into understandable insights.",
      ],
    },
    {
      role: "Project Manager — G-Vision AI-Based Glaucoma Detection",
      company: "Glucotrack Pvt. Ltd.",
      period: "July 2025 – October 2025",
      highlights: [
        "Supported project planning, requirements, milestone tracking, and documentation.",
        "Coordinated team activities and communication.",
        "Project received a ₹10,00,000 grant at Titan NEST Bootcamp, IIM Calcutta.",
      ],
    },
  ],

  achievements: [
    {
      title: "NCC Air Wing — IGC 2024",
      badge: "Overall Runner-Up",
      year: "2024",
      description:
        "Awarded Overall Runner-Up representing NCC Air Wing at the Inter-Group Competition (IGC) 2024.",
      image: "",
    },
    {
      title: "NCC Air Wing — CATC 2025",
      badge: "Overall Runner-Up",
      year: "2025",
      description:
        "Awarded Overall Runner-Up at the Combined Annual Training Camp (CATC) 2025.",
      image: "",
    },
    {
      title: "ATTi Innovation Hub",
      badge: "Student Mentor",
      year: "Academic Leadership",
      description:
        "Supported student mentoring and innovation/hackathon-related activities.",
      image: "",
    },
  ],

  certifications: [
    {
      title: "Microsoft Certified: Azure AI Engineer Associate",
      issuer: "Microsoft",
      description:
        "Demonstrates knowledge of designing and implementing AI solutions with Microsoft Azure services.",
      credentialUrl:
        "https://learn.microsoft.com/api/credentials/share/en-us/MOTHEESWARANK-6284/B6A4900FF8FA1D85?sharingId=66071108D8373E76",
      buttonLabel: "View Credential",
    },
    {
      title: "Oracle Cloud Infrastructure 2024 Certified AI Foundations Associate",
      issuer: "Oracle",
      description:
        "Recognizes foundational knowledge of AI concepts and Oracle Cloud Infrastructure AI services.",
      credentialUrl:
        "https://drive.google.com/file/d/1XyBpah_aKinKUcSUKhZLM1meGeV1LRTc/view?usp=sharing",
      buttonLabel: "View Certificate",
    },
  ],

  publications: [
    {
      title: "Enhancing Named Entity Recognition using Deep Learning Approaches",
      venue: "ResearchGate",
      abstract:
        "Explores deep learning architectures and sequence labeling techniques to improve entity extraction performance across unstructured text datasets.",
      url: "https://www.researchgate.net/publication/384586173_Enhancing_Named_Entity_Recognition_using_Deep_Learning_Approaches",
    },
    {
      title:
        "Political Multiclass Sentiment Analysis using Machine Learning and Neural Network",
      venue: "ACL Anthology (DravidianLangTech 2025)",
      abstract:
        "Investigates machine learning and neural network approaches for classifying multiclass political sentiment in regional language social media text.",
      url: "https://aclanthology.org/2025.dravidianlangtech-1.23/",
    },
  ],
};
