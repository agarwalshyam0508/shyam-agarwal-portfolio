export interface Project {
  id: string;
  title: string;
  category: 'agents' | 'rag' | 'vision' | 'nlp';
  categoryLabel: string;
  problem: string;
  solution: string;
  keyOutcome: string;
  techStack: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  architectureDetails: string[];
  featured: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  workType: string;
  startDate: string;
  endDate: string;
  bullets: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  grade?: string;
  highlight?: string;
  relevantModules: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  credentialUrl?: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    headline: string;
    valueProposition: string;
    summary: string;
    targetRoles: string[];
    location: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    resumePdfUrl: string;
    avatarUrl: string;
    quickStats: {
      label: string;
      value: string;
      sublabel: string;
    }[];
  };
  experiences: ExperienceItem[];
  projects: Project[];
  skills: SkillCategory[];
  education: EducationItem[];
  research: {
    title: string;
    status: string;
    coAuthors: string;
    targetVenue: string;
    description: string;
  };
  certifications: Certification[];
  community: {
    role: string;
    organization: string;
    description: string;
  }[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Shyam Agarwal",
    headline: "AI Engineer | LLMs, RAG, AI Agents",
    valueProposition:
      "Engineering production-grade LLM applications, citation-grounded RAG pipelines, and autonomous multi-agent systems with measurable precision and low hallucinations.",
    summary:
      "I am an AI Engineer and MSc Artificial Intelligence student at Heriot-Watt University, Edinburgh, with 2 years of industry experience designing and deploying production-grade AI systems. At Lorvensoft Tech, I architected 15+ LLM applications, custom RAG pipelines, and autonomous agents orchestrated via LangChain and LangGraph. I also mentor undergraduate researchers at BITS Pilani and co-author research on agentic systems for workflow automation. I turn complex AI architectures into reliable, low-latency, and observable systems for enterprise needs.",
    targetRoles: ["AI Engineer", "LLM Application Engineer", "Agentic AI Specialist", "Applied AI Researcher"],
    location: "Edinburgh, UK",
    email: "agarwalshyam050802@gmail.com",
    phone: "+44 7344818623",
    github: "https://github.com/agarwalshyam0508",
    linkedin: "https://www.linkedin.com/in/shyam-agarwal-6779b2457",
    resumePdfUrl: "/resume.pdf",
    avatarUrl: "/images/PPWAI.png",
    quickStats: [
      {
        value: "15+",
        label: "LLM Applications",
        sublabel: "POC to production systems"
      },
      {
        value: "2",
        label: "Years Experience",
        sublabel: "End-to-end AI deployment"
      },
      {
        value: "95%",
        label: "Diagnostic Accuracy",
        sublabel: "ResNet capstone (Grade O)"
      },
      {
        value: "1",
        label: "Research Paper",
        sublabel: "Agentic AI automation (in preparation for submission)"
      }
    ]
  },

  experiences: [
    {
      id: "lorvensoft",
      role: "AI Engineer",
      company: "Lorvensoft Tech Pvt. Ltd.",
      location: "Hyderabad, India",
      workType: "Hybrid",
      startDate: "Aug 2024",
      endDate: "Sep 2026",
      bullets: [
        "Designed and developed 15+ proof-of-concept LLM-powered applications using OpenAI GPT-4, Anthropic Claude 3.5, and Google Gemini, spanning conversational AI with persistent memory, Retrieval-Augmented Generation systems, and multi-step autonomous AI agents orchestrated via LangChain and LangGraph.",
        "Architected end-to-end RAG pipelines processing PDFs, SQL databases, and unstructured text using embedding-based semantic retrieval and custom LangChain retrievers, delivering citation-aware, grounded responses with reduced hallucination rates through structured prompt optimisation and evaluation frameworks.",
        "Implemented LLM evaluation workflows using LangSmith to assess response quality, relevance, and factual accuracy, iterating on prompts and retrieval strategies based on quantitative metrics.",
        "Participated in client-facing requirements gathering, stakeholder presentations, and cross-functional team collaboration, developing the ability to translate complex technical concepts into accessible, actionable insights."
      ],
      technologies: [
        "OpenAI GPT-4",
        "Claude 3.5",
        "Google Gemini",
        "LangChain",
        "LangGraph",
        "LangSmith",
        "RAG",
        "Vector Embeddings",
        "Python"
      ]
    },
    {
      id: "bits-pilani",
      role: "Volunteer AI Research Mentor",
      company: "BITS Pilani, Hyderabad Campus",
      location: "Hyderabad, India",
      workType: "Voluntary (15 hrs/week)",
      startDate: "Feb 2026",
      endDate: "Sep 2026",
      bullets: [
        "Mentored two undergraduate researchers (15 hrs/week) on the design and development of an Agentic AI Reimbursement System, providing technical guidance on system architecture, LLM integration, RAG pipeline design, and production deployment strategies.",
        "Co-authoring a research paper on Agentic AI systems for organisational workflow automation, currently in preparation for submission to a peer-reviewed AI/ML conference — gaining direct experience in academic research writing, problem framing, and literature review."
      ],
      technologies: [
        "Agentic AI",
        "LangGraph",
        "RAG Architecture",
        "System Design",
        "Academic Research",
        "Evaluation Frameworks"
      ]
    },
    {
      id: "unified-mentor",
      role: "Data Science Intern",
      company: "Unified Mentor",
      location: "Remote",
      workType: "Internship",
      startDate: "May 2024",
      endDate: "Jun 2024",
      bullets: [
        "Completed end-to-end data science workflows covering data cleaning, exploratory data analysis, feature engineering, and predictive model development using TensorFlow and Pandas on real-world datasets."
      ],
      technologies: [
        "Python",
        "TensorFlow",
        "Pandas",
        "Data Cleaning",
        "Exploratory Data Analysis"
      ]
    }
  ],

  projects: [
    {
      id: "rag-assistant",
      title: "LLM-Powered Conversational RAG Assistant",
      category: "rag",
      categoryLabel: "RAG & Vector Retrieval",
      problem:
        "Querying dense internal PDF documentation and relational SQL tables with generic LLMs suffered from frequent hallucinations, absence of verifiable citations, and loss of conversational context across multi-step technical inquiries.",
      solution:
        "Architected an end-to-end conversational RAG pipeline featuring embedding-based semantic retrieval, custom LangChain hybrid retrievers, sliding-window conversational memory, and source verification guardrails.",
      keyOutcome:
        "Delivered citation-grounded answers with precise line/page source attribution, high factual accuracy, and reliable follow-up synthesis across complex technical queries.",
      techStack: ["Python", "LangChain", "LangGraph", "OpenAI GPT-4", "Vector Embeddings"],
      githubUrl: "",
      liveDemoUrl: "",
      featured: true,
      architectureDetails: [
        "Semantic document chunking with metadata preservation (file source, section, page headers).",
        "Embedding-based vector retrieval combined with custom hybrid reranking.",
        "LangGraph conversational state machine maintaining short-term context and clarifying ambiguous queries.",
        "Structured output validation prompting that enforces source citation before generating synthesizing text."
      ]
    },
    {
      id: "agentic-automation",
      title: "Agentic AI System for Database & Tool Automation",
      category: "agents",
      categoryLabel: "AI Agents & Orchestration",
      problem:
        "Cross-functional teams lose hours translating ad-hoc analytical questions into SQL queries, extracting records, transforming raw tabular data, and writing summary reports manually.",
      solution:
        "Developed a fully autonomous, multi-step AI agent using LangGraph for dynamic tool selection, automatic SQL schema discovery, query generation, safety verification, and structured data transformation.",
      keyOutcome:
        "Engineered strict execution guardrails, structured output schemas, and auditable logging pipelines ensuring reliable, deterministic agent actions with minimal human intervention.",
      techStack: ["Python", "LangGraph", "LangChain", "SQL", "Pydantic"],
      githubUrl: "",
      liveDemoUrl: "",
      featured: true,
      architectureDetails: [
        "LangGraph cyclical state graph with conditional routing between database inspection, SQL drafting, and safety validation.",
        "Read-only SQL permission sandbox preventing destructive data mutations and unauthorized table access.",
        "Pydantic schemas for deterministic tool calling and structured response payload generation.",
        "Service wrapper with comprehensive transaction logging and error recovery loops."
      ]
    },
    {
      id: "anemianet",
      title: "AnemiaNet – Deep Learning Medical Diagnostic System",
      category: "vision",
      categoryLabel: "Deep Learning & Computer Vision",
      problem:
        "Resource-constrained and rural clinics face severe delays in early anemia diagnosis due to reliance on invasive, expensive venipuncture laboratory infrastructure.",
      solution:
        "Led a cross-functional team of 4 to design, train, and deploy a non-invasive CNN-based diagnostic system using ResNet architecture and transfer learning on Kaggle clinical imaging datasets.",
      keyOutcome:
        "Achieved 95% diagnostic accuracy on medical image validation data; delivered a full-stack web application with React.js frontend and Firebase backend; awarded Outstanding (O) Grade — the highest possible capstone evaluation.",
      techStack: ["Python", "TensorFlow", "ResNet", "React.js", "Firebase"],
      githubUrl: "",
      liveDemoUrl: "",
      featured: true,
      architectureDetails: [
        "Technical leadership of 4 engineers spanning dataset curation, preprocessing, model architecture, and UI.",
        "ResNet deep convolutional network fine-tuned with data augmentation (rotations, brightness, color jitter).",
        "React.js single-page client providing instant image upload, diagnostic confidence gauge, and history tracking.",
        "Firebase backend for user authentication, diagnostic logging, and cloud data persistence."
      ]
    },
    {
      id: "text-intelligence",
      title: "Text Intelligence Micro-Apps Suite",
      category: "nlp",
      categoryLabel: "NLP & LLM Applications",
      problem:
        "Enterprises run fragmented NLP workflows (sentiment classification, review extraction, stylistic tone transfer, multi-doc summaries) without unified evaluation or prompt standardization.",
      solution:
        "Designed and implemented a modular suite of focused LLM applications with standardized prompt templates, evaluation rubrics, and structured logging.",
      keyOutcome:
        "Standardized prompt engineering patterns across 5 micro-apps, enabling systematic benchmarking of model behavior, output quality, and latency across varied prompt configurations.",
      techStack: ["Python", "LangChain", "OpenAI API", "Streamlit", "Pandas"],
      githubUrl: "",
      liveDemoUrl: "",
      featured: false,
      architectureDetails: [
        "5 specialized micro-apps: Sentiment Analysis, Review Entity Extraction, Slang-to-Formal Conversion, Automated Blog Generation, Multi-Document Summarization.",
        "Streamlit interactive dashboard enabling instant parameter adjustments (temperature, model version, system prompts).",
        "Structured output schemas converting unstructured text into clean JSON tabular outputs."
      ]
    },
    {
      id: "clinical-trial-matching-agent",
      title: "Clinical Trial Matching Agent",
      category: "agents",
      categoryLabel: "AI Agents & Healthcare ML",
      problem:
        "Matching patients to suitable clinical trials means searching large, criteria-heavy trial registries where keyword search alone misses relevant studies and eligibility details.",
      solution:
        "Building a LangGraph agent that matches patients to ClinicalTrials.gov trials, with a BM25 baseline and dense/hybrid retrieval evaluated on the TREC Clinical Trials 2021/2022 collections.",
      keyOutcome:
        "In development (2026): retrieval approach benchmarked against established TREC collections rather than asserted, with eligibility criteria kept explicit in the matching flow.",
      techStack: ["Python", "LangGraph", "LangChain", "BM25", "Hybrid Retrieval", "LLM Evaluation"],
      githubUrl: "https://github.com/agarwalshyam0508/trial-matcher",
      liveDemoUrl: "",
      featured: true,
      architectureDetails: [
        "LangGraph agent flow over ClinicalTrials.gov trial records and eligibility criteria.",
        "BM25 baseline compared with dense and hybrid retrieval on TREC Clinical Trials 2021/2022.",
        "Evaluation-first design: retrieval quality measured before agent behaviour is layered on top."
      ]
    },
    {
      id: "brain-tumour-segmentation",
      title: "Brain Tumour Segmentation and Classification",
      category: "vision",
      categoryLabel: "Deep Learning & Medical Imaging",
      problem:
        "Segmenting and classifying brain tumours from MRI, alongside linked text reports, needs a pipeline that handles multimodal clinical data carefully and evaluates honestly.",
      solution:
        "MSc team project (F21DL, in progress): leading a team of five on BraTS MRI segmentation and classification with linked text reports, owning pipeline architecture and model evaluation.",
      keyOutcome:
        "In progress — pipeline and evaluation design under way; no results claimed yet.",
      techStack: ["Python", "PyTorch", "Medical Imaging", "BraTS", "Model Evaluation"],
      githubUrl: "",
      liveDemoUrl: "",
      featured: false,
      architectureDetails: [
        "Team lead of five; pipeline architecture and model evaluation responsibilities.",
        "BraTS MRI data combined with linked text reports.",
        "No performance claims until evaluation is complete."
      ]
    },
    {
      id: "neural-network-inverse-kinematics",
      title: "Neural Network Inverse Kinematics",
      category: "vision",
      categoryLabel: "Robotics & Machine Learning",
      problem:
        "Inverse kinematics for robot arms is typically solved analytically or iteratively; a learned model needs to show it can reach target positions accurately across different arm geometries.",
      solution:
        "MSc team project (F21RO): led a team of four building a shared MLP (2x256 ReLU, Adam) for Niryo Ned and Epson SCARA arms simulated in Webots.",
      keyOutcome:
        "Mean TCP error of approximately 2.6-8.4 mm across the two simulated arms.",
      techStack: ["Python", "PyTorch", "MLP", "Webots", "Robotics"],
      githubUrl: "https://github.com/yvn2000/IntelligentRobotics_IKNN",
      liveDemoUrl: "",
      featured: false,
      architectureDetails: [
        "Shared MLP architecture (2x256 ReLU, Adam optimiser) across two arm geometries.",
        "Niryo Ned and Epson SCARA arms simulated in Webots.",
        "Evaluated on mean tool-centre-point (TCP) positioning error."
      ]
    }
  ],

  skills: [
    {
      category: "Generative AI & LLMs",
      description: "Foundation models, prompting strategies, and customization",
      skills: [
        "OpenAI GPT-4 / GPT-3.5",
        "Anthropic Claude 3.5",
        "Google Gemini Pro",
        "Prompt Engineering",
        "LLM Evaluation",
        "Structured Output Parsing",
        "Hallucination Mitigation"
      ]
    },
    {
      category: "RAG & Vector Databases",
      description: "Knowledge grounding, retrieval topologies, and semantic search",
      skills: [
        "Semantic Search & Embeddings",
        "Custom LangChain Retrievers",
        "Hybrid Search Strategies",
        "Citation-Aware Grounding",
        "Document Chunking",
        "Vector Database Design"
      ]
    },
    {
      category: "AI Agents & Orchestration",
      description: "Autonomous multi-step workflows, tool execution, and state machines",
      skills: [
        "LangGraph State Machines",
        "LangChain Orchestration",
        "LangSmith Evaluation & Tracing",
        "Autonomous Agent Design",
        "Dynamic Tool Calling",
        "Safety Guardrails & Logging",
        "Multi-Turn Memory"
      ]
    },
    {
      category: "Programming Languages",
      description: "Primary engineering and data querying languages",
      skills: [
        "Python (Advanced)",
        "SQL (Advanced Querying)",
        "JavaScript (ES6+)",
        "HTML5 / CSS3"
      ]
    },
    {
      category: "Machine Learning & Deep Learning",
      description: "Statistical modeling, neural architectures, and computer vision",
      skills: [
        "TensorFlow",
        "PyTorch",
        "Keras",
        "CNNs (ResNet Architecture)",
        "RNNs",
        "Transformers",
        "NumPy & Pandas",
        "Matplotlib"
      ]
    },
    {
      category: "Tools & Platforms",
      description: "Development tools, app frameworks, and data platforms",
      skills: [
        "Streamlit",
        "Git & GitHub",
        "React.js",
        "Firebase",
        "MongoDB",
        "Power BI",
        "Agile / Scrum"
      ]
    }
  ],

  education: [
    {
      id: "heriot-watt",
      degree: "Master of Science (MSc)",
      field: "Artificial Intelligence",
      institution: "Heriot-Watt University",
      location: "Edinburgh, Scotland, UK",
      startDate: "Sep 2026",
      endDate: "Sep 2027",
      highlight: "Postgraduate study in artificial intelligence, intelligent agents, robotics, and machine learning; completing September 2027.",
      relevantModules: [
        "Artificial Intelligence and Intelligent Agents (F29AI)",
        "Intelligent Robotics (F21RO)",
        "Data Mining and Machine Learning (F21DL)",
        "Biologically Inspired Computation (F21BC)"
      ]
    },
    {
      id: "kmit",
      degree: "Bachelor of Technology (B.Tech)",
      field: "Information Technology",
      institution: "Keshav Memorial Institute of Technology",
      location: "Hyderabad, India",
      startDate: "Dec 2020",
      endDate: "May 2024",
      highlight: "Technical Lead for 4-engineer capstone project 'AnemiaNet'; awarded highest possible grade 'Outstanding (O)'.",
      relevantModules: [
        "Machine Learning",
        "Deep Learning",
        "Natural Language Processing",
        "Database Management Systems",
        "Data Structures & Algorithms",
        "Software Engineering",
        "Statistical Analysis"
      ]
    }
  ],

  research: {
    title: "Agentic AI Systems for Organisational Workflow Automation",
    status: "In preparation for submission",
    coAuthors: "Co-authored with BITS Pilani researchers",
    targetVenue: "Targeting peer-reviewed AI/ML conference",
    description:
      "Investigating multi-agent collaboration topologies, tool-calling safety boundaries, and autonomous task decomposition for enterprise operational workflows, including automated expense and reimbursement governance."
  },

  certifications: [
    {
      title: "Generative AI Bootcamp",
      issuer: "Udemy",
      credentialUrl: "https://www.linkedin.com/in/shyam-agarwal-6779b2457"
    },
    {
      title: "AI Engineering Core Track",
      issuer: "Udemy",
      credentialUrl: "https://www.linkedin.com/in/shyam-agarwal-6779b2457"
    },
    {
      title: "Supervised Machine Learning",
      issuer: "DeepLearning.AI / Coursera (Andrew Ng)",
      credentialUrl: "https://www.linkedin.com/in/shyam-agarwal-6779b2457"
    },
    {
      title: "Machine Learning with Python",
      issuer: "IBM",
      credentialUrl: "https://www.linkedin.com/in/shyam-agarwal-6779b2457"
    }
  ],

  community: [
    {
      role: "Active Member",
      organization: "Google Developer Student Club (GDSC)",
      description: "Participated in technical workshops, hackathons, and local AI/ML community bootcamps."
    }
  ]
};
