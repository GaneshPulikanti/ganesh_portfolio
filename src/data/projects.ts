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
    status: "v0.1.5 • Live Release",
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
      "Instant pairing via QR code or 6-digit Pair Code (works on Wi-Fi or mobile data)",
      "Zero-cloud local Wi-Fi sync with automatic failover to a zero-knowledge AES-256-GCM encrypted relay",
      "Live SMS, 1-click OTP copy, Contacts, Dual-SIM calling, Notifications with quick replies & synced music player",
      "High-speed LAN file & photo/video streaming (drag & drop, pinch-zoom, HTTP 206 seeking) + two-way remote Mac folder browser",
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
      release: "https://github.com/GaneshPulikanti/DroidLink/releases/tag/v0.1.5",
      macDmgUrl: "https://github.com/GaneshPulikanti/DroidLink/releases/download/v0.1.5/DroidLink-0.1.0-arm64.dmg",
      androidApkUrl: "https://github.com/GaneshPulikanti/DroidLink/releases/download/v0.1.5/DroidLink-0.1.5.apk",
    },
    accentColor: "#C43859",
  },
  {
    id: "maya",
    number: "02",
    title: "MAYA",
    subtitle: "AI Conversational Assistant & Real-time Web Canvas",
    category: "ARTIFICIAL INTELLIGENCE / NLP & VOICE",
    year: "2024",
    role: "Lead AI Engineer & System Architect",
    description:
      "A multimodal conversational intelligence platform featuring sub-100ms streaming voice synthesis, dynamic web canvas rendering, and zero-latency vector context memory.",
    longDescription:
      "MAYA was engineered to blur the line between human dialogue and computer execution. Powered by a custom LLM orchestration pipeline with RAG vector search, MAYA renders dynamic UI widgets, executes code live on canvas, and delivers ultra-natural voice interactions. Production release APK Android package included.",
    techStack: ["PyTorch", "FastAPI", "Next.js", "WebSockets", "Pinecone", "Capacitor 6", "GSAP"],
    metrics: ["< 90ms Voice Latency", "10K+ Active Sessions", "4.9/5 User Rating"],
    links: {
      github: "https://github.com/GaneshPulikanti/Maya-",
      live: "https://maya-companian.vercel.app",
      apkUrl: "/apks/maya-ai-release.apk",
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
    role: "Mobile Architect & UI/UX Specialist",
    description:
      "A modern music streaming application built with React 18, Vite, Tailwind CSS, Zustand, Dexie IndexedDB, and Capacitor 6 Native Android background audio playback.",
    longDescription:
      "DOLCE (Italian for 'Sweet') brings a sweet, hyper-responsive listening experience across Web and Mobile. Features real-time LRCLIB synchronized lyrics, Dexie IndexedDB offline track downloads, adaptive ambient glow color extraction from cover art, and Android MediaSession background playback. Native release APK v1.0.5 available for immediate Android download.",
    techStack: ["React 18", "Vite", "Tailwind CSS", "Zustand", "Dexie.js", "Capacitor 6", "MediaSession"],
    metrics: ["60+ FPS Fluid GPU UI", "Native Android Lock-screen Controls", "Dexie IndexedDB Offline Engine"],
    links: {
      github: "https://github.com/GaneshPulikanti/DOLCE",
      live: "https://dolce-musicplayer.vercel.app",
      apkUrl: "/apks/dolce-v1.0.5-release.apk",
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
    role: "Full-Stack AI Developer",
    description:
      "An AI-powered agricultural decision-support platform for crop guidance, weather micro-climate telemetry, MobileNet leaf-scan disease diagnosis, and farmer voice support.",
    longDescription:
      "Built for low-bandwidth rural conditions, Smart Kisan Mitra combines lightweight MobileNet models for offline leaf-scan disease identification with live satellite micro-climate telemetry. It translates complex agronomical insights into 8 local languages using voice synthesis.",
    techStack: ["TensorFlow Lite", "Python", "FastAPI", "OpenCV", "React", "PostgreSQL"],
    metrics: ["15,000+ Farmers Onboarded", "94.8% Disease Detection Accuracy", "National Hackathon Winner"],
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
    subtitle: "Generative AI Culinary & Nutrition Intelligence",
    category: "GENERATIVE AI / FULL-STACK",
    year: "2024",
    role: "Lead AI Developer & Backend Architect",
    description:
      "An intelligent culinary platform that transforms available kitchen ingredients into personalized gourmet recipes with real-time macro-nutrition analysis and step-by-step voice guidance.",
    longDescription:
      "RECIPE GPT uses fine-tuned LLM prompts and computer vision ingredient scanning to eliminate food waste. Features automated meal planning, caloric macro-breakdowns, dietary constraint filtering, and interactive voice cooking assistance.",
    techStack: ["OpenAI GPT-4", "FastAPI", "React", "Python", "Tailwind CSS", "PostgreSQL"],
    metrics: ["500+ Daily Custom Recipes", "Zero Food Waste Focus", "Sub-1s Recipe Generation"],
    links: {
      github: "https://github.com/GaneshPulikanti/Recipe",
      live: "https://recipe-gpt-frontend.vercel.app",
    },
    accentColor: "#C43859",
  },
];
