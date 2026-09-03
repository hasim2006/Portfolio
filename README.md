# 🌌 Mohammad Hasim — Futuristic 3D Interactive Portfolio

<div align="center">

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Portfolio-6366F1?style=for-the-badge&logo=vercel&logoColor=white)](https://portfolio-website-main-livid-theta.vercel.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hasim2006/Portfolio)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://github.com/hasim2006/Portfolio/blob/main/LICENSE)

<br/>

[![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript_5-007ACC?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite_5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-black?style=flat-square&logo=three.js&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP_3-88CE02?style=flat-square&logo=greensock&logoColor=white)](https://greensock.com/gsap/)
[![Lenis](https://img.shields.io/badge/Lenis-Smooth_Scroll-000000?style=flat-square)](https://lenis.darkroom.engineering/)
[![Groq](https://img.shields.io/badge/AI_Powered-Groq_Cloud-F55036?style=flat-square)](https://groq.com/)

<p align="center">
  A state-of-the-art, cyberpunk-inspired 3D developer portfolio engineered with <b>React 18</b>, <b>TypeScript</b>, <b>Three.js</b>, and <b>GSAP</b>. Features real-time 3D character interactions, bone-driven mouse tracking, interactive in-browser AI chess arena, physics simulations, and smooth momentum scrolling.
</p>

🔗 **Live Website:** [https://portfolio-website-main-livid-theta.vercel.app/](https://portfolio-website-main-livid-theta.vercel.app/)

</div>

---

## 🌟 Highlights & Key Features

### 🤖 1. Interactive 3D Cyberpunk Character
- **Real-Time Bone Manipulation & Inverse Kinematics:** The 3D character dynamically tracks user cursor movements across the screen with smooth head and torso rotations.
- **Draco Compression & HDR Lighting:** Ultra-fast 3D model delivery utilizing Google's Draco decoder (`draco_decoder.wasm`) and photorealistic image-based HDR environment lighting (`char_enviorment.hdr`).
- **Encrypted Model Decryption (`decrypt.ts`):** Custom client-side model decryption and cyber-mesh wireframe initialization shaders.

### ♟️ 2. Play Arena (`/play`) — AI Chess & Physics Sandbox
- **In-Browser AI Chess:** Challenge the embedded **RedxChess / Stockfish Engine** rated at **3640 ELO** with WebAssembly (`redoxchess.wasm`) move calculation directly inside the browser.
- **AI Persona Assistant:** Interactive conversational companion powered by Groq LLM API (`llama-3.3-70b-versatile`) with context-aware responses and offline persona fallbacks.
- **3D Physics Playground:** Dynamic rigid-body physics powered by `@react-three/rapier` and `@react-three/cannon`.

### 🎬 3. Cinematic Motion & Scroll Architecture
- **Smooth Momentum Scrolling:** Implemented with **Lenis Scroll** for butter-smooth 60+ FPS navigation across all devices.
- **GSAP ScrollTrigger Timelines:** Custom character-by-character split-text reveal effects, section fade-ins, magnetic buttons, and parallax image transitions.
- **Dynamic Magnetic Cursor:** Interactive custom cursor with fluid velocity scaling and context-aware hover animations.

### ⚡ 4. Full-Stack Serverless Edge Functions
- **Vercel Edge API (`/api/chat.js`):** Lightweight streaming chat endpoint communicating with high-performance Groq Cloud LLaMA 3.3 models.
- **Vercel Analytics & Speed Insights:** Built-in real-time Core Web Vitals and user telemetry tracking.

---

## 🚀 Featured Projects Showcase

| Project | Category | Tech Stack | Description |
| :--- | :--- | :--- | :--- |
| **Drishti** | AI / LLM | Python, PyTorch, Transformers, FastAPI, React, MongoDB | Intelligent conversational AI chatbot powered by a custom LLM with Hindi & multilingual support. |
| **VoteChain** | Blockchain / Web3 | Solidity, Web3.js, React, Ethereum, IPFS, MetaMask | Decentralized, tamper-proof voting system with real-time on-chain tally verification. |
| **RedxChess** | AI / Game Engine | Python, C++, Neural Networks, Bitboards, UCI Protocol | Super-grandmaster level chess engine rated **3640 ELO** with bitboard optimizations. |
| **EIE (Earthquake Estimator)** | IoT / Hardware | Arduino, C++, Seismic Sensors, Python, ML, React | Hardware-integrated IoT early warning system that predicts seismic waves before impact. |
| **GameKroy** | Full Stack | React, Node.js, Express, MongoDB, Stripe, TailwindCSS | High-performance gaming e-commerce platform with secure checkout and admin dashboard. |
| **Floodhub** | AI / Climate | Python, TensorFlow, Pandas, FastAPI, React, GIS | Hydrological machine learning model predicting river floods using real-time weather data. |
| **Phoenix** | AI Assistant | Python, Speech Recognition, PyAutoGUI, OpenAI API | JARVIS-style voice-activated desktop assistant automating OS tasks and workflows. |
| **HekTools** | Cybersecurity | Kotlin, Android SDK, Firebase, Python, Encryption | Android device telemetry and security research toolkit for penetration testing. |

---

## 🛠️ Technology Stack

```
Frontend Architecture       : React 18, TypeScript, Vite 5, React Router DOM 7
3D Graphics & WebGL         : Three.js, @react-three/fiber, @react-three/drei, Draco
Physics Engine              : @react-three/rapier, @react-three/cannon
Animation & Interaction     : GSAP 3, ScrollTrigger, Lenis, Custom SVG Splitters
Chess & AI Computation      : Stockfish.js, Redoxchess WASM, Groq Cloud API (LLaMA 3.3)
Icons & Typography          : React Icons, Google Fonts (Cinzel, Space Grotesk)
Styling                     : Modular CSS3, Modern Glassmorphism, Responsive Grid
Bundling & Optimization     : Terser minification, Rollup manual chunking, WebP
Deployment & Cloud          : Vercel Serverless Functions, Edge Rewrites
```

---

## 📂 Project Architecture

```plaintext
portfolio-website-main/
├── api/
│   └── chat.js                   # Vercel serverless AI chat endpoint (Groq LLaMA 3.3)
├── public/
│   ├── draco/                    # Google Draco decoder (WASM + JS)
│   ├── images/                   # Optimized WebP assets and project thumbnails
│   ├── models/                   # 3D GLTF/GLB models, HDR environment maps
│   ├── redoxchess.wasm           # High-performance chess engine binary
│   └── resume.pdf                # Downloadable resume
├── src/
│   ├── components/
│   │   ├── Character/            # 3D Character canvas, lighting, bone rigging & decrypt logic
│   │   ├── styles/               # Modular CSS for UI components
│   │   ├── utils/                # GSAP scroll animations, text splitters, cursor math
│   │   ├── About.tsx             # Developer biography & background
│   │   ├── Career.tsx            # Career milestones & timeline
│   │   ├── Contact.tsx           # Interactive contact form & direct reach-out
│   │   ├── Cursor.tsx            # Magnetic fluid custom cursor
│   │   ├── Landing.tsx           # Hero section with 3D character integration
│   │   ├── Navbar.tsx            # Floating glassmorphic navigation bar
│   │   ├── SocialIcons.tsx       # Interactive social media docks
│   │   ├── TechStackNew.tsx      # Categorized skill badges & marquee
│   │   ├── WhatIDo.tsx           # Core competencies breakdown
│   │   └── Work.tsx              # Projects grid & dynamic modal previews
│   ├── context/
│   │   └── LoadingProvider.tsx   # Preloading & 3D asset initialization context
│   ├── pages/
│   │   ├── MyWorks.tsx           # Full projects catalog page
│   │   └── Play.tsx              # Interactive Chess vs AI & 3D Physics sandbox
│   ├── utils/
│   │   ├── aiPersona.ts          # Persona instructions & offline responses
│   │   └── redoxchessEngine.ts   # Web worker bridge for chess calculation
│   ├── App.tsx                   # Main route configuration & Vercel analytics
│   ├── config.ts                 # Central data file (projects, experience, bio, socials)
│   └── main.tsx                  # React DOM root entry
├── .env.example                  # Environment variable reference
├── eslint.config.js              # ESLint configuration
├── index.html                    # HTML5 template with SEO meta tags
├── package.json                  # Dependencies & scripts
├── tsconfig.json                 # TypeScript configuration
├── vercel.json                   # Edge routing, rewrites, and security headers
└── vite.config.ts                # Rollup code-splitting chunks & Terser compression
```

---

## ⚡ Getting Started & Local Development

Follow these instructions to set up the project locally on your machine.

### 1. Prerequisites
- **Node.js**: `v18.0.0` or higher ([Download Node.js](https://nodejs.org/))
- **npm**: `v9.0.0` or higher (comes with Node.js)
- **Git**: Installed and configured

### 2. Clone the Repository
```bash
git clone https://github.com/hasim2006/Portfolio.git
cd Portfolio
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment Variables
Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

Add your optional Groq API key (for live AI conversational responses in `/play`):
```env
GROQ_API_KEY=your_groq_api_key_here
```
*(Note: If no API key is provided, the AI assistant automatically uses local fallback responses).*

### 5. Start Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

---

## 🏗️ Building for Production

To create an optimized production build:

```bash
npm run build
```

This compiles TypeScript, bundles modules via Vite with manual code-splitting (`three`, `react-three`, `gsap`, `vendor`), and outputs production-ready assets to the `dist/` directory.

To test the production build locally:
```bash
npm run preview
```

---

## 🌐 Deployment to Vercel

This repository is optimized for deployment on [Vercel](https://vercel.com/):

1. Push your changes to GitHub.
2. Import your repository into Vercel.
3. Configure the Build & Development Settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add the Environment Variable `GROQ_API_KEY` (optional).
5. Click **Deploy**.

The custom `vercel.json` ensures:
- Single-page application (SPA) client-side routing fallback to `/index.html`.
- Serverless API route handling for `/api/chat`.
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`, `Referrer-Policy`).

---

## 👨‍💻 About Mohammad Hasim

**Mohammad Hasim** is an AI Engineer and Full-Stack Developer based in Madhya Pradesh, India. Specializing in intelligent systems, machine learning, autonomous agents, and next-generation interactive web experiences.

- 🌐 **Live Portfolio:** [portfolio-website-main-livid-theta.vercel.app](https://portfolio-website-main-livid-theta.vercel.app/)
- 💻 **GitHub:** [@hasim2006](https://github.com/hasim2006)
- 💼 **LinkedIn:** [Mohammad Hasim](https://www.linkedin.com/in/mohammad-hasim-9992423a0)
- 🐦 **X (Twitter):** [@red_1_ul](https://x.com/red_1_ul)
- 📧 **Email:** [hasimsaudagar3@gmail.com](mailto:hasimsaudagar3@gmail.com)

---

## 📜 License

This project is licensed under the [MIT License](https://github.com/hasim2006/Portfolio/blob/main/LICENSE) — see the LICENSE file for details.

<div align="center">
  <sub>Designed & Developed with 💜 by <b>Mohammad Hasim</b></sub>
</div>
