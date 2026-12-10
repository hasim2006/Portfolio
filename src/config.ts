export const config = {
    developer: {
        name: "Hasim",
        fullName: "Mohammad Hasim",
        title: "AI & Cybersecurity Developer",
        description: "Engineering student building predictive cyber defense world models, deep computer vision pipelines, cryptographic authentication backends, and interactive full-stack web apps."
    },
    social: {
        github: "https://github.com/hasim2006",
        email: "hasimsaudagar3@gmail.com",
        location: "Bengaluru, India"
    },
    about: {
        title: "About Me",
        description: "I am Mohammad Hasim, a B.Tech Engineering student at JAIN (Deemed-to-be University), Bengaluru, specializing in AI, Cybersecurity, and Full-Stack Systems. My open-source work spans PyTorch temporal world modeling (PhantomGrid), hybrid CapsNet+GNN intrusion detection (Threatora), elliptic-curve ring authentication (TORUS Verifier), YOLOv8+OCR spatial pipelines (VisionExtract), and TypeScript/Next.js full-stack engineering (LockPoint, GeoFlux)."
    },
    experiences: [
        {
            position: "AI & Cybersecurity Systems",
            company: "Open-Source & Research (JAIN University)",
            period: "2025 - Present",
            location: "Bengaluru, India",
            description: "Architecting predictive cyber-defense world models, hybrid CapsNet/Transformer intrusion detectors, and explainable ML pipelines for network security.",
            responsibilities: [
                "Built PhantomGrid (SIH 26153) PyTorch LSTM world model for K-step threat rollout and MITRE ATT&CK mapping",
                "Engineered Threatora hybrid autoencoder + capsule network + XGBoost IDS with SHAP explainability",
                "Built TORUS Verifier asymmetric ECC challenge-response FastAPI microservice with Redis replay protection"
            ],
            technologies: ["Python", "PyTorch", "FastAPI", "SHAP", "Scikit-learn", "Redis"]
        },
        {
            position: "Computer Vision & Autonomous Simulation",
            company: "Applied ML Projects",
            period: "2024 - Present",
            location: "Bengaluru, India",
            description: "Developing real-time vision, tracking, OCR, and reinforcement-learning control pipelines with deterministic test harnesses.",
            responsibilities: [
                "Created VisionExtract combining Ultralytics YOLOv8 detection, ByteTrack/IoU tracking, and EasyOCR/PaddleOCR fusion over FastAPI WebSockets",
                "Engineered JEVDrive autonomous highway tactical policy and pygame simulation environment",
                "Built LockPoint (RoomTrace) 3D spatial change tracking using Umeyama + RANSAC alignment"
            ],
            technologies: ["YOLOv8", "OpenCV", "FastAPI", "WebSockets", "Three.js", "TypeScript"]
        },
        {
            position: "Full-Stack Web & Security Engineering",
            company: "Independent Projects",
            period: "2024 - 2025",
            location: "Bengaluru, India",
            description: "Building production-ready TypeScript, Next.js, Django REST, and React applications with server-side RBAC, Zod/Pydantic validation, and CI/CD gates.",
            responsibilities: [
                "Developed GeoFlux 3D route animation and SmartCV Screening ATS platform with Vite + React + Express",
                "Implemented Django + React analytics backend with CSRF/session rotation, magic-byte upload guards, and Docker Compose",
                "Set up automated GitHub Actions CI workflows across Python and TypeScript repositories"
            ],
            technologies: ["React", "Next.js", "TypeScript", "Node.js", "Django", "PostgreSQL", "Docker"]
        },
        {
            position: "Software & Algorithms Foundations",
            company: "JAIN University & Self-Study",
            period: "2023 - 2024",
            location: "Bengaluru, India",
            description: "Mastered data structures, algorithms, linear algebra, object-oriented design, and UI engineering across Python, TypeScript, and C/C++.",
            responsibilities: [
                "Implemented procedural stereogram synthesis, WebGL canvas visuals, and interactive mini-games",
                "Practiced systems programming, Linux tooling, and automated testing with pytest and Vitest"
            ],
            technologies: ["Python", "TypeScript", "C/C++", "Git", "Linux", "pytest"]
        }
    ],
    projects: [
        {
            id: 1,
            title: "PhantomGrid (SIH 26153)",
            category: "AI / Cyber Defense",
            technologies: "Python, PyTorch, LSTM World Model, MITRE ATT&CK, Plotly, Streamlit",
            image: "/images/project-1.webp",
            description: "World Model-driven predictive cyber defense platform using K-step autoregressive rollouts and gradient input saliency to forecast attacker trajectories before compromise."
        },
        {
            id: 2,
            title: "Threatora",
            category: "Deep Learning / IDS",
            technologies: "Python, PyTorch, CapsNet, Graph Transformer, XGBoost, SHAP",
            image: "/images/project-2.webp",
            description: "Hybrid network intrusion detection framework unifying autoencoder anomaly scoring, capsule feature extraction, and gradient-boosted classification with SHAP explanations."
        },
        {
            id: 3,
            title: "TORUS Verifier",
            category: "Security / FastAPI",
            technologies: "Python, FastAPI, Elliptic Curves, Redis, SQLAlchemy, Prometheus",
            image: "/images/project-3.webp",
            description: "Ring-evolution cryptographic verifier backend featuring timing-safe verification, Redis replay prevention, rate limiting, and OpenTelemetry instrumentation."
        },
        {
            id: 4,
            title: "VisionExtract",
            category: "Computer Vision / OCR",
            technologies: "Python, YOLOv8, EasyOCR, OpenCV, FastAPI, WebSockets",
            image: "/images/project-4.webp",
            description: "Real-time multimodal vision pipeline fusing object detection, persistent multi-object tracking, and spatial OCR extraction over low-latency WebSockets."
        },
        {
            id: 5,
            title: "LockPoint (RoomTrace)",
            category: "Spatial 3D / Full Stack",
            technologies: "TypeScript, Next.js 15, Fastify, Umeyama RANSAC, JWT RBAC",
            image: "/images/project-5.webp",
            description: "Indoor 3D spatial change tracking monorepo aligning scanned scenes via RANSAC/Umeyama transforms with multi-tenant JWT authentication."
        },
        {
            id: 6,
            title: "GeoFlux",
            category: "3D WebGL / Maps",
            technologies: "JavaScript, Vite, WebGL Canvas, Google Maps API, Playwright",
            image: "/images/placeholder.webp",
            description: "Interactive geographic route animation and camera choreography studio exporting synchronized video timelines for urban mobility visualizations."
        },
        {
            id: 7,
            title: "IntrusionX",
            category: "XAI / Network Security",
            technologies: "Python, PyTorch (CNN, LSTM, Transformer), Scapy, SHAP, LIME",
            image: "/images/project-1.webp",
            description: "Comparative deep learning NSL-KDD intrusion detection suite pairing safetensors/weights-only PyTorch checkpoints with Wireshark-style telemetry inspection."
        },
        {
            id: 8,
            title: "SmartCV Screening AI",
            category: "Full Stack / NLP",
            technologies: "React 19, TypeScript, Vite 6, Express, Zod, Google Gemini API",
            image: "/images/project-2.webp",
            description: "Automated resume evaluation and rubric-based talent intelligence workspace with multi-factor matching, analytics charts, and Zod-validated persistence."
        }
    ],
    contact: {
        email: "hasimsaudagar3@gmail.com",
        github: "https://github.com/hasim2006",
        linkedin: "https://www.linkedin.com/in/mohammad-hasim-9992423a0",
        twitter: "",
        facebook: "",
        instagram: ""
    },
    skills: {
        develop: {
            title: "AI & SECURITY",
            description: "Predictive models, computer vision & defense systems",
            details: "Engineering PyTorch sequence world models, CNN/LSTM/Transformer intrusion detectors, YOLOv8+OCR vision pipelines, SHAP explainability, and ECC APIs.",
            tools: ["Python", "PyTorch", "YOLOv8", "OpenCV", "Scikit-learn", "FastAPI", "SHAP", "MITRE ATT&CK", "Redis", "Docker"]
        },
        design: {
            title: "FULL-STACK WEB",
            description: "Type-safe apps, 3D WebGL & resilient backends",
            details: "Building production-grade React, Next.js, TypeScript, Django REST, and Fastify platforms with Zod/Pydantic validation, RBAC auth, and automated CI.",
            tools: ["TypeScript", "React", "Next.js", "Node.js", "Django", "PostgreSQL", "Prisma", "TailwindCSS", "Three.js", "Git"]
        }
    }
};
