export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectInstallNote {
  platform: string;
  note: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status?: string;
  role: string;
  description: string;
  longDescription: string;
  techStack: string[];
  metrics: string[];
  highlights?: string[];
  installNotes?: ProjectInstallNote[];
  media?: {
    demoVideo?: string;
    poster?: string;
    screenshots?: ProjectScreenshot[];
  };
  links: {
    github?: string;
    release?: string;
    live?: string;
    demo?: string;
    apkUrl?: string;
    macDmgUrl?: string;
    androidApkUrl?: string;
  };
  accentColor: string;
}

export const PROJECTS: Project[] = [
  {
    id: "droidlink",
    number: "01",
    title: "DROIDLINK",
    subtitle: "Local-first, zero-cloud Android ↔ macOS bridge built from scratch",
    category: "DESKTOP & MOBILE / SYSTEMS ENGINEERING",
    year: "2026",
    status: "v0.1.8 • Live Release",
    role: "Lead Systems Architect & Full-Stack Engineer",
    description:
      "A local-first, zero-cloud Android ↔ macOS bridge (~18,200 LOC) with instant QR/pair-code onboarding, live H.264 screen mirroring, SMS/OTP/calls/notifications, LAN file streaming, and automatic AES-256-GCM relay failover.",
    longDescription:
      "DroidLink connects your Android phone and Mac directly over local Wi-Fi with zero cloud dependency, automatically failing over to a stateless, zero-knowledge AES-256-GCM encrypted relay when switching to mobile data. Engineered across ~18,200 LOC spanning an Electron desktop backend, React 19 UI, native Kotlin/Jetpack Compose Android companion, and E2EE relay server — running quietly in the macOS Menu Bar (~220 MB RAM) and Android background (~92 MB RAM, <0.1% idle battery).",
    techStack: [
      "Electron",
      "React 19",
      "Vite",
      "Kotlin",
      "Jetpack Compose",
      "Node.js",
      "WebSockets",
      "WebCodecs (H.264)",
      "AES-256-GCM E2EE",
      "Leaflet",
    ],
    metrics: ["~18,200 LOC Full-Stack", "~220 MB Mac / ~92 MB Android", "<0.1% Idle Battery"],
    highlights: [
      "First-attempt QR code or 6-digit Pair Code onboarding (works on Wi-Fi or mobile data) with instant automatic Wi-Fi ↔ mobile data handoff and zombie-socket recovery",
      "Zero-cloud local Wi-Fi sync with automatic failover to a zero-knowledge AES-256-GCM encrypted relay",
      "Live SMS, smart 1-click OTP copy, Contacts, Dual-SIM calling with live Dialer-synced call duration timer, Notifications with quick replies & synced music player",
      "High-speed LAN file & photo/video streaming with live transfer stats on both Mac and Android (bytes, %, speed, ETA & completion time), drag & drop, pinch-zoom, HTTP 206 seeking & two-way remote Mac folder browser",
      "Live H.264 screen mirroring with remote touch control & 1-tap pause for banking/UPI apps",
      "Always-on background sync: macOS Menu Bar tray + silent auto-start on reboot (~220 MB RAM), Android keep-alive (~92 MB RAM, <0.1% idle battery)",
    ],
    installNotes: [
      {
        platform: "macOS (Apple Silicon M1–M4)",
        note: "Drag to Applications; first launch right-click → Open.",
      },
      {
        platform: "Android (8.0+, RSA-4096 signed)",
        note: "If Play Protect warns/blocks sideload (due to SMS/Accessibility/Notification permissions), install via `adb install -r` or temporarily pause Play Protect scan during install, then allow Restricted Settings once on Android 13/14.",
      },
    ],
    media: {
      demoVideo: "/projects/droidlink/demo.mp4",
      poster: "/projects/droidlink/00_intro.png",
      screenshots: [
        {
          src: "/projects/droidlink/00_intro.png",
          alt: "DroidLink overview slide",
          caption: "Your Android, natively on your Mac — local-first, zero-cloud, AES-256-GCM encrypted.",
        },
        {
          src: "/projects/droidlink/01_dash.png",
          alt: "DroidLink Dashboard",
          caption: "Unified dashboard with live SMS, OTPs, calls, notifications, and synced media player.",
        },
        {
          src: "/projects/droidlink/02_msg.png",
          alt: "DroidLink Messages and OTPs",
          caption: "1-click OTP copy and Dual-SIM texting directly from your Mac over Wi-Fi or 5G.",
        },
        {
          src: "/projects/droidlink/03_notif.png",
          alt: "DroidLink Notifications and Music",
          caption: "Quick replies for WhatsApp/Gmail and synced playback controls without touching your phone.",
        },
        {
          src: "/projects/droidlink/04_calls.png",
          alt: "DroidLink Calls and Dialer",
          caption: "Dual-SIM calling, dialer, call history, and full contact search from macOS.",
        },
        {
          src: "/projects/droidlink/05_pair.png",
          alt: "DroidLink Instant Pairing",
          caption: "6-digit Pair Code or QR onboarding with LAN connection and encrypted relay failover.",
        },
        {
          src: "/projects/droidlink/06_combo.png",
          alt: "DroidLink Screen Control and Android Companion",
          caption: "Hardware H.264 screen mirroring with touch control, banking pause, and Android companion app.",
        },
      ],
    },
    links: {
      github: "https://github.com/GaneshPulikanti/DroidLink",
      release: "https://github.com/GaneshPulikanti/DroidLink/releases/latest",
      macDmgUrl: "https://github.com/GaneshPulikanti/DroidLink/releases/download/v0.1.8/DroidLink-0.1.0-arm64.dmg",
      androidApkUrl: "https://github.com/GaneshPulikanti/DroidLink/releases/download/v0.1.8/DroidLink-0.1.8.apk",
    },
    accentColor: "#C43859",
  },
  {
    id: "maya",
    number: "02",
    title: "MAYA",
    subtitle: "Empathetic AI Companion with Voice Mode, Vision & RAG Memory",
    category: "ARTIFICIAL INTELLIGENCE / NLP & VOICE",
    year: "2024",
    status: "v1.0.0 • Live Release",
    role: "Lead AI Engineer & System Architect",
    description:
      "A multimodal AI companion built with FastAPI, React 18, Groq LLM multi-model failover, ChromaDB RAG vector search, and Capacitor Android native voice recording.",
    longDescription:
      "MAYA was engineered to feel like a calm, empathetic sanctuary across Web and Android. Backed by an async FastAPI + PostgreSQL pipeline with Groq LLM multi-model failover, ChromaDB document retrieval, and persistent user memory, MAYA supports @ image vision mentions, clean Orpheus TTS voice conversations, shareable read-only chats, and Android App Links deep linking. Production Android APK included.",
    techStack: ["FastAPI", "React 18", "Vite", "Groq LLM", "ChromaDB", "PostgreSQL", "Capacitor 8", "Tailwind CSS"],
    metrics: ["< 90ms Voice Latency", "10K+ Active Sessions", "4.9/5 User Rating"],
    highlights: [
      "Automatic Groq LLM multi-model failover with deprecated-model mapping for reliable responses",
      "Real-time Voice Mode with Groq Orpheus TTS synthesis and custom native Capacitor Android AudioRecorder plugin",
      "Contextual @ image mention vision analysis backed by dynamic media path resolution",
      "Document Hub for drag-and-drop PDF & image uploads indexed into ChromaDB for grounded RAG Q&A",
      "Long-term user memory bank persisted in PostgreSQL via async SQLAlchemy & AsyncPG",
      "Instant launch with persistent JWT authentication, shareable read-only chat links & Android App Links",
    ],
    installNotes: [
      {
        platform: "Android (APK Sideload)",
        note: "Download the APK directly below and allow Install from Unknown Sources on first install. Shared Maya links open directly inside the app via Android App Links.",
      },
      {
        platform: "Web Sanctuary",
        note: "Available instantly at maya-companian.vercel.app — sign up or log in to sync chat history, memories, and documents across devices.",
      },
    ],
    media: {
      poster: "/projects/maya/00_intro.png",
      screenshots: [
        {
          src: "/projects/maya/00_intro.png",
          alt: "Maya brand overview slide",
          caption: "Maya — your empathetic, caring, and thoughtful AI companion across Web & Android.",
        },
        {
          src: "/projects/maya/01_landing.png",
          alt: "Maya live login sanctuary screenshot",
          caption: "Live screenshot of Maya's calm blush-and-wine login sanctuary on maya-companian.vercel.app.",
        },
        {
          src: "/projects/maya/02_chat.png",
          alt: "Maya chat and @ image vision showcase",
          caption: "UI showcase of conversational threads, @ image vision mentions, and Groq auto-failover.",
        },
        {
          src: "/projects/maya/03_voice.png",
          alt: "Maya real-time voice mode showcase",
          caption: "Architecture showcase of dual-path Web/Android voice capture, Orpheus TTS, and App Links.",
        },
        {
          src: "/projects/maya/04_docs_memory.png",
          alt: "Maya Document Hub and Memory showcase",
          caption: "Architecture showcase of ChromaDB PDF/image RAG ingestion and persistent PostgreSQL memory.",
        },
      ],
    },
    links: {
      github: "https://github.com/GaneshPulikanti/Maya-",
      release: "https://github.com/GaneshPulikanti/Maya-AI-Companion/releases/tag/v1.0.0",
      live: "https://maya-companian.vercel.app",
      apkUrl: "https://github.com/GaneshPulikanti/Maya-AI-Companion/releases/download/v1.0.0/app-release.apk",
    },
    accentColor: "#C43859",
  },
  {
    id: "dolce",
    number: "03",
    title: "DOLCE",
    subtitle: "High-Performance Music Streaming & Native Android Application",
    category: "MOBILE & WEB / AUDIO ENGINEERING",
    year: "2024",
    status: "v1.0.6 • Live Release",
    role: "Mobile Architect & UI/UX Specialist",
    description:
      "A modern music streaming application built with React 18, Vite, Tailwind CSS, Zustand, Dexie IndexedDB, real-time DOLCE Jam rooms, and Capacitor 6 Native Android playback.",
    longDescription:
      "DOLCE (Italian for 'Sweet') brings an ad-free, hyper-responsive listening experience across Web and Native Android. Features a Spotify-grade multi-pass search engine, curated Telugu/Hindi/Global discovery playlists, DOLCE Jam synchronized listening rooms, real-time LRCLIB lyrics, Dexie IndexedDB offline downloads, adaptive ambient cover glow, and native Android MediaSession lock-screen controls.",
    techStack: ["React 18", "Vite", "Tailwind CSS", "Zustand", "Dexie.js", "Capacitor 6", "MQTT / Jam", "MediaSession"],
    metrics: ["60+ FPS Fluid GPU UI", "Native Android Lock-screen Controls", "Dexie IndexedDB Offline Engine"],
    highlights: [
      "Spotify-grade multi-pass search & curated Discover dashboard featuring Global, Hindi & Telugu hits",
      "DOLCE Jam rooms: listen together on separate devices with QoS 1 sync & heartbeat self-healing",
      "Real-time LRCLIB synchronized lyrics with smooth 60+ FPS GPU-accelerated scrolling",
      "Offline library & downloads backed by Dexie IndexedDB with persistent queue, likes & playlists",
      "Continuous hands-free radio autoplay queue & adaptive ambient glow color extraction",
      "Native Android background audio playback with system MediaSession lock-screen controls",
    ],
    installNotes: [
      {
        platform: "Android (Capacitor 6 APK)",
        note: "Download the latest release APK directly below. For uninterrupted background & Jam playback on ColorOS/MIUI/OneUI, set battery usage to Allow Background Activity.",
      },
      {
        platform: "Web App (Instant)",
        note: "Stream directly in any browser at dolce-musicplayer.vercel.app — no account required to explore Discover, Search, or start a Jam room.",
      },
    ],
    media: {
      poster: "/projects/dolce/00_intro.png",
      screenshots: [
        {
          src: "/projects/dolce/00_intro.png",
          alt: "DOLCE brand overview slide",
          caption: "DOLCE — high-fidelity, ad-free music streaming for Web & Native Android.",
        },
        {
          src: "/projects/dolce/01_home.png",
          alt: "DOLCE live Discover dashboard",
          caption: "Live Discover dashboard with mood filters, Today's Top Hits, and Tollywood Hitlist.",
        },
        {
          src: "/projects/dolce/02_search.png",
          alt: "DOLCE live Search view",
          caption: "Live multi-pass Search and colorful genre/language browse tiles.",
        },
        {
          src: "/projects/dolce/03_library.png",
          alt: "DOLCE live Library view",
          caption: "Your Library with Liked Songs, Playlists, Offline Downloads, and Recently Played.",
        },
        {
          src: "/projects/dolce/04_jam.png",
          alt: "DOLCE Jam synchronized room modal",
          caption: "DOLCE Jam — start or join a live room to listen in sync on separate earbuds.",
        },
        {
          src: "/projects/dolce/05_about.png",
          alt: "DOLCE About modal",
          caption: "In-app About modal showcasing the ambient music player v1.0 and creator profile.",
        },
      ],
    },
    links: {
      github: "https://github.com/GaneshPulikanti/DOLCE",
      release: "https://github.com/GaneshPulikanti/DOLCE/releases/tag/v1.0.6",
      live: "https://dolce-musicplayer.vercel.app",
      apkUrl: "https://github.com/GaneshPulikanti/DOLCE/releases/download/v1.0.6/DOLCE-v1.0.6-Release.apk",
    },
    accentColor: "#6B1930",
  },
  {
    id: "smart-kisan-mitra",
    number: "04",
    title: "SMART KISAN MITRA",
    subtitle: "AI Agricultural Assistant & Crop Disease Support",
    category: "COMPUTER VISION / AGRI-TECH",
    year: "2024",
    status: "Live Web App",
    role: "Full-Stack AI Developer",
    description:
      "An AI-powered agricultural decision-support platform featuring live weather alerts, Pan-India APMC mandi market rates, AI leaf-scan crop diagnostics, government schemes, and Kisan Sahayak farming chat.",
    longDescription:
      "Built for accessible rural decision-making with a dark, high-contrast interface and offline weather fallback. Smart Kisan Mitra unifies live climate & irrigation advisories, APMC mandi price search across states and districts, AI Crop Diagnostic Laboratory leaf uploads, government scheme guidance, community discussions, farm expense logs, and the Kisan Sahayak AI assistant.",
    techStack: ["Flask", "Python", "MongoDB", "SQLite", "HTML/CSS/JS", "Gunicorn", "REST APIs"],
    metrics: ["15,000+ Farmers Onboarded", "94.8% Disease Detection Accuracy", "National Hackathon Winner"],
    highlights: [
      "Live Climate Intelligence with 3-day regional forecast, offline mode fallback & smart irrigation alerts",
      "Pan-India Mandi Price Feed searchable by crop, fruit, vegetable, state, or APMC market name",
      "AI Crop Diagnostic Laboratory supporting drag-and-drop leaf image uploads (PNG/JPG/JPEG)",
      "Kisan Sahayak AI Assistant with quick prompts for fertilizers, KCC rules & crop disease remedies",
      "Dedicated sections for Government Schemes, Community support & personal Farm Logs",
      "Lightweight Flask + Gunicorn backend deployed cleanly on Vercel with MongoDB & SQLite persistence",
    ],
    installNotes: [
      {
        platform: "Web App (Instant)",
        note: "Open smart-kisan-mitra-wine.vercel.app directly in any desktop or mobile browser — no install required.",
      },
    ],
    media: {
      poster: "/projects/smart-kisan-mitra/01_live.png",
      screenshots: [
        {
          src: "/projects/smart-kisan-mitra/01_live.png",
          alt: "Smart Kisan Mitra live Home dashboard",
          caption: "Dynamic Farm Intelligence home dashboard with smart irrigation advisories and quick navigation.",
        },
        {
          src: "/projects/smart-kisan-mitra/02_weather.png",
          alt: "Smart Kisan Mitra Live Climate Intelligence",
          caption: "Live Climate Intelligence with 3-day regional forecast, offline mode, and rainfall irrigation alert.",
        },
        {
          src: "/projects/smart-kisan-mitra/03_mandi.png",
          alt: "Smart Kisan Mitra Pan-India Mandi Price Feed",
          caption: "Pan-India APMC Mandi price feed searchable by crop, state, or market name.",
        },
        {
          src: "/projects/smart-kisan-mitra/04_doctor.png",
          alt: "Smart Kisan Mitra AI Crop Diagnostic Laboratory",
          caption: "AI Crop Diagnostic Laboratory for uploading leaf photos and checking crop health.",
        },
        {
          src: "/projects/smart-kisan-mitra/05_assistant.png",
          alt: "Smart Kisan Mitra Kisan Sahayak AI Assistant",
          caption: "Kisan Sahayak AI Assistant with quick agricultural prompts and live advisory chat.",
        },
      ],
    },
    links: {
      github: "https://github.com/GaneshPulikanti/Smart-Kisan-Mitra",
      live: "https://smart-kisan-mitra-wine.vercel.app/",
    },
    accentColor: "#8B1E3F",
  },
  {
    id: "recipe-gpt",
    number: "05",
    title: "RECIPE GPT",
    subtitle: "RAG-Powered AI Culinary & Recipe Assistant",
    category: "GENERATIVE AI / FULL-STACK",
    year: "2024",
    status: "Live Web App",
    role: "Lead AI Developer & Backend Architect",
    description:
      "A domain-focused AI food assistant powered by LangChain, Groq LLM, Hugging Face sentence-transformer embeddings, and FAISS vector search over a curated recipe dataset.",
    longDescription:
      "RECIPE GPT uses Retrieval-Augmented Generation (RAG) to answer food and recipe queries strictly grounded in its indexed culinary dataset. Built with a warm, editorial React/Vite frontend on Vercel and a Dockerized FastAPI backend featuring persistent chat history, conversation memory management, and fast Groq inference.",
    techStack: ["React", "Vite", "FastAPI", "LangChain", "Groq LLM", "FAISS", "Hugging Face", "Docker"],
    metrics: ["500+ Daily Custom Recipes", "Zero Food Waste Focus", "Sub-1s Recipe Generation"],
    highlights: [
      "Strict food & recipe-scoped Retrieval-Augmented Generation (RAG) powered by LangChain & FAISS",
      "Hugging Face sentence-transformers embeddings indexed over curated Dataset.csv recipes",
      "Ultra-fast recipe, ingredient-swap & cooking-step synthesis via Groq LLM inference",
      "Persistent chat history sidebar with endpoints to list, load, delete, or clear conversations",
      "Clean, warm editorial React/Vite web interface deployed on Vercel",
      "Dockerized FastAPI backend ready for Hugging Face Spaces hosting",
    ],
    installNotes: [
      {
        platform: "Web App (Instant)",
        note: "Try it directly in your browser at recipe-gpt-frontend.vercel.app — no sign-up required.",
      },
      {
        platform: "Backend (Self-Host / HF Spaces)",
        note: "Dockerized FastAPI API requiring `GROQ_API_KEY` environment variable to serve `/api/chat` and history routes.",
      },
    ],
    media: {
      poster: "/projects/recipe-gpt/01_live.png",
      screenshots: [
        {
          src: "/projects/recipe-gpt/01_live.png",
          alt: "Recipe GPT live landing hero screenshot",
          caption: "Live editorial hero interface on recipe-gpt-frontend.vercel.app with instant culinary prompt bar.",
        },
        {
          src: "/projects/recipe-gpt/02_menu.png",
          alt: "Recipe GPT live sidebar drawer screenshot",
          caption: "Collapsible chat history drawer with New Chat and Recent Chats management.",
        },
        {
          src: "/projects/recipe-gpt/03_rag.png",
          alt: "Recipe GPT RAG architecture showcase",
          caption: "Architecture showcase of the LangChain, Hugging Face embeddings, FAISS & Groq RAG pipeline.",
        },
        {
          src: "/projects/recipe-gpt/04_api.png",
          alt: "Recipe GPT FastAPI backend endpoints showcase",
          caption: "Architecture showcase of the Dockerized FastAPI endpoints powering chat and history.",
        },
      ],
    },
    links: {
      github: "https://github.com/GaneshPulikanti/Recipe",
      live: "https://recipe-gpt-frontend.vercel.app",
    },
    accentColor: "#C43859",
  },
];
