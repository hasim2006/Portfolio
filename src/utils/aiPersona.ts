import { config } from "../config";

interface PersonaResponse {
  keywords: string[];
  patterns?: RegExp[];
  responses: string[];
}

const KNOWLEDGE_BASE: PersonaResponse[] = [
  {
    keywords: ["hi", "hello", "hey", "greetings", "namaste", "hola", "sup"],
    patterns: [/^(hi|hello|hey|hola|namaste|hlo|helo)(\s+.*)?$/i],
    responses: [
      "Hello! Great to meet you! 👋 I'm Mohammad Hasim. Feel free to ask me anything about my AI & Cybersecurity projects, technical skills, or experience!",
      "Hey there! 👋 Thanks for stopping by my portfolio. What would you like to know about my work or background?",
      "Hi! I'm Mohammad Hasim 👋 How can I help you today? Ask me about PhantomGrid, AI/ML, cybersecurity, or chess!"
    ]
  },
  {
    keywords: ["who are you", "introduce", "about you", "yourself", "tell me about yourself", "who is hasim"],
    patterns: [/(who are you|introduce yourself|tell me about (yourself|you)|what do you do)/i],
    responses: [
      `I am Mohammad Hasim, a B.Tech Engineering student at JAIN (Deemed-to-be University) in Bengaluru, specializing in AI, Cybersecurity, and Full-Stack Systems. I build predictive cyber defense world models (PhantomGrid), deep intrusion detectors (Threatora), elliptic-curve auth backends (TORUS Verifier), YOLOv8+OCR vision pipelines (VisionExtract), and 3D full-stack web apps. 🚀`,
      `I'm Mohammad Hasim — an AI & Full-Stack Developer based in Bengaluru, focusing on PyTorch world models, computer vision, cybersecurity, and scalable web applications. Feel free to explore my work! ✨`
    ]
  },
  {
    keywords: ["phantomgrid", "phantom grid", "cyber defense", "sih", "hackathon"],
    patterns: [/(phantomgrid|phantom grid|hackathon|smart india)/i],
    responses: [
      `PhantomGrid is one of my flagship projects! 🛡️ It is a World Model-Driven Predictive Cyber Defense System developed for Smart India Hackathon (problem statement 26153). It uses autoregressive K-step forward rollouts to forecast attacker trajectories before compromise completion, with MITRE ATT&CK mapping and an air-gapped Streamlit dashboard.`,
      `In PhantomGrid, I engineered an open-source predictive cyber-defense platform that models temporal network-state transitions instead of relying only on static intrusion classification. It features explainable AI (XAI) and autonomous defense mechanisms! 🔒`
    ]
  },
  {
    keywords: ["project", "projects", "work", "portfolio", "built", "apps"],
    patterns: [/(what projects|your projects|tell me about your projects|show me projects)/i],
    responses: [
      `Here are some of my flagship GitHub projects:\n\n1. 🛡️ **PhantomGrid (SIH 26153)** — Predictive Cyber Defense World Model (PyTorch)\n2. 🧠 **Threatora** — Hybrid CapsNet + GNN + XGBoost Intrusion Detection\n3. 🔐 **TORUS Verifier** — Ring-Learning Cryptographic Auth FastAPI Backend\n4. 👁️ **VisionExtract** — Real-Time YOLOv8 + EasyOCR Multimodal Pipeline\n5. 📍 **LockPoint & GeoFlux** — Spatial 3D Alignment & Route Animation`,
      `I've built open-source systems spanning Cybersecurity (**PhantomGrid**, **Threatora**, **IntrusionX**, **TORUS Verifier**), Computer Vision (**VisionExtract**), and Full-Stack Engineering (**LockPoint**, **GeoFlux**, **SmartCV Screening**). Which one would you like to hear more about? 😊`
    ]
  },
  {
    keywords: ["chess", "elo", "play chess", "game"],
    patterns: [/(chess|elo|rating)/i],
    responses: [
      `I enjoy algorithmic strategy games like chess! You can play an interactive match right here in the Play Arena powered by an embedded WASM engine.`,
      `Chess is a great sandbox for search heuristics and evaluation functions. Try a match on the interactive board next to us! 😉`
    ]
  },
  {
    keywords: ["skills", "tech stack", "technologies", "languages", "programming", "tools", "python", "react"],
    patterns: [/(skills|tech stack|technologies|what do you know|what languages|tools)/i],
    responses: [
      `My technical skills include:\n\n• **Languages:** Python, Java, C/C++, JavaScript, TypeScript, SQL\n• **AI / ML:** PyTorch, Machine Learning, Deep Learning, Graph Neural Networks, Transformers, XAI\n• **Cybersecurity:** Network Security, Intrusion Detection, Threat Modeling, MITRE ATT&CK\n• **Web & Tools:** React, Node.js, Streamlit, Linux, Docker, Git, VS Code`,
      `I specialize in Python and AI/ML (PyTorch, GNNs) along with full-stack development (React, Node.js, TypeScript) and modern cybersecurity tools. Check out the Tech Stack section on the home page! 💻`
    ]
  },
  {
    keywords: ["education", "college", "university", "study", "degree", "jain"],
    patterns: [/(education|college|university|where (did|do) you study|degree|btech)/i],
    responses: [
      `I am pursuing my Bachelor's Degree in Engineering at **JAIN (Deemed-to-be University)** in Bengaluru (2025 - Present). My coursework focuses on Operating Systems, Computer Networks, Data Structures, Algorithms, AI/ML, and Cybersecurity. 🎓`,
      `I'm an engineering student at JAIN (Deemed-to-be University), studying core computer science, AI, and cybersecurity fundamentals.`
    ]
  },
  {
    keywords: ["contact", "email", "phone", "hire", "reach", "linkedin", "github", "connect"],
    patterns: [/(contact|email|phone|hire|how to reach|call|message|social)/i],
    responses: [
      `You can reach out to me anytime via:\n\n📧 **Email:** ${config.contact.email}\n🐙 **GitHub:** [github.com/hasim2006](${config.contact.github})\n💼 **LinkedIn:** [Mohammad Hasim](${config.contact.linkedin})\n📍 **Location:** ${config.social.location}, India\n\nI'm always open to discussing new opportunities and collaborations! 🤝`,
      `Feel free to email me at **${config.contact.email}** or connect with me on LinkedIn at [linkedin.com/in/mohammad-hasim-9992423a0](${config.contact.linkedin})! 😊`
    ]
  },
  {
    keywords: ["resume", "cv"],
    patterns: [/(resume|cv|download resume)/i],
    responses: [
      `You can view and download my full resume by clicking the **RESUME** button on the floating sidebar or directly opening [resume.pdf](/resume.pdf)! 📄`,
      `My resume is available at [/resume.pdf](/resume.pdf). It covers all my academic background, technical skills, projects like PhantomGrid, and achievements.`
    ]
  },
  {
    keywords: ["cybersecurity", "security", "threat", "mitre", "intrusion"],
    patterns: [/(cybersecurity|network security|intrusion detection|malware|threat)/i],
    responses: [
      `Cybersecurity is one of my core focus areas! 🔐 I work on temporal network intrusion detection, predictive threat modeling using autoregressive rollouts, MITRE ATT&CK mapping, and explainable AI for security operations.`,
      `I'm deeply interested in predictive defense and AI-driven security automation — creating systems that anticipate attacker actions before compromise happens.`
    ]
  },
  {
    keywords: ["machine learning", "ml", "ai", "deep learning", "nlp", "llm", "neural"],
    patterns: [/(machine learning|ai|deep learning|nlp|llm|neural network|pytorch)/i],
    responses: [
      `In AI & ML, I specialize in PyTorch, Graph Neural Networks (GNNs), Transformers, and time-series rollouts. I love building models for real-world tasks like threat detection and conversational agents! 🧠`,
      `AI is my passion! I build LLM-based assistants, predictive neural networks, and computer vision systems. "Code is poetry, AI is the canvas." 🎨`
    ]
  }
];

export function generatePersonaResponse(userMessage: string): string {
  const cleanInput = userMessage.toLowerCase().trim();

  // 1. Check direct pattern matches
  for (const item of KNOWLEDGE_BASE) {
    if (item.patterns) {
      for (const pattern of item.patterns) {
        if (pattern.test(cleanInput)) {
          const randomIndex = Math.floor(Math.random() * item.responses.length);
          return item.responses[randomIndex];
        }
      }
    }
  }

  // 2. Score by matching keywords
  let bestScore = 0;
  let bestItem: PersonaResponse | null = null;

  for (const item of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of item.keywords) {
      if (cleanInput.includes(kw)) {
        score += kw.length; // weight longer keyword matches higher
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestItem = item;
    }
  }

  if (bestItem && bestScore >= 3) {
    const randomIndex = Math.floor(Math.random() * bestItem.responses.length);
    return bestItem.responses[randomIndex];
  }

  // 3. Contextual fallbacks
  const defaultReplies = [
    `Thanks for asking! As an AI & Cybersecurity Developer, I'm passionate about building intelligent systems like PhantomGrid and full-stack solutions. You can also ask me about my projects, skills, college, or chess engine! 😊`,
    `Interesting question! Feel free to ask more about my work with Machine Learning, Cybersecurity (like UNSW-NB15 and PhantomGrid), or connect with me directly at ${config.contact.email}. 🚀`,
    `That sounds great! I'm Mohammad Hasim — let me know if you want to know more about my experience, education at JAIN University, or see my projects in action. ✨`
  ];

  return defaultReplies[Math.floor(Math.random() * defaultReplies.length)];
}
