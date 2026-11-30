import campusGabaaJpg from "../assets/images/campus-gabaa.jpg";
import campusGabaaWebp from "../assets/images/campus-gabaa.webp";
import hkhcChatJpg from "../assets/images/hkhc-chat.jpg";
import hkhcChatWebp from "../assets/images/hkhc-chat.webp";
import ychChoirJpg from "../assets/images/ych-choir.jpg";
import ychChoirWebp from "../assets/images/ych-choir.webp";

/**
 * Verified portfolio projects with bundled WebP/JPEG previews, repositories, and live links.
 */
export const projects = [
  {
    id: "campus-gabaa",
    category: "backend",
    title: "Campus Gabaa (GabaaHU)",
    role: "Backend & Full-Stack Developer • INSA Capstone",
    summary:
      "Mobile-first campus price comparison platform helping Haramaya University students compare prices across dorm kiosks and Bate merchants with automated price-freshness tracking.",
    architecture:
      "Decoupled canonical Product records from merchant ShopListing entries to support 1-to-N price comparison, PriceHistory audit trails, and GNU gettext trilingual i18n without duplicating catalog metadata.",
    features: [
      "Normalized 1-to-N Product and ShopListing schema with PriceHistory audit logs",
      "Role-based portals for Students, Shop Owners, and Campus Moderators",
      "Automated Fresh / Expiring / Stale pricing badges and crowd-sourced reporting",
      "Trilingual localization (English, Afaan Oromoo, Amharic) and 18 Django tests"
    ],
    techStack: ["Python", "Django 5.2", "PostgreSQL", "Bootstrap 5", "GNU gettext", "Render"],
    image: campusGabaaJpg,
    imageWebp: campusGabaaWebp,
    liveUrl: "https://campus-gabaa.onrender.com/",
    repoUrl: "https://github.com/danielgelchu0-sketch/campus_gabaa",
    status: "Live Production"
  },
  {
    id: "hkhc-platform",
    category: "backend",
    title: "HKHC Community Discussion Platform",
    role: "Backend & Full-Stack Developer",
    summary:
      "Moderated community Q&A forum giving youth and community members a safe space to post sensitive questions either publicly or anonymously with pastoral moderation oversight.",
    architecture:
      "Modular Django monolith with HTMX partial updates for fast rendering on Ethiopian 3G networks, Bleach HTML sanitization, custom AccountStatusMiddleware, and an immutable moderation AuditLog.",
    features: [
      "Per-post anonymity separating public identity from moderator-restricted author logs",
      "HTMX inline replies, bookmarks, notifications, and search without heavy SPA overhead",
      "Bleach XSS sanitization and automatic session termination for suspended accounts",
      "Verified with 129 automated tests across 11 dedicated test modules"
    ],
    techStack: ["Python", "Django", "HTMX", "Bleach", "PostgreSQL / SQLite", "PythonAnywhere"],
    image: hkhcChatJpg,
    imageWebp: hkhcChatWebp,
    liveUrl: "https://hkhc.pythonanywhere.com/discussions/",
    repoUrl: "https://github.com/danielgelchu0-sketch/KHCHY",
    status: "Live Production"
  },
  {
    id: "yahiwenis-choir-platform",
    category: "fullstack",
    title: "Yahiwenis Choir Website & Member Portal",
    role: "Solo Full-Stack Developer",
    summary:
      "Bilingual community website and authenticated members' portal centralizing choir announcements, events, sheet music, audio media, and leadership archives.",
    architecture:
      "Evolved from an initial Django/SQLite prototype into a Next.js 14 + TypeScript + Prisma + PostgreSQL full-stack application with NextAuth RBAC, next-intl localization, and Telegram webhooks.",
    features: [
      "Admin member approval workflow unlocking voice-part sheet music PDFs and audio",
      "Event RSVP tracking, current/former leader archives, and knowledge-base Q&A",
      "Bilingual English/Amharic switching via next-intl and Turnstile form protection",
      "Automated Telegram webhook notifications for community announcements"
    ],
    techStack: ["Next.js 14", "TypeScript", "React", "Tailwind CSS", "Prisma ORM", "PostgreSQL", "NextAuth"],
    image: ychChoirJpg,
    imageWebp: ychChoirWebp,
    liveUrl: null,
    repoUrl: "https://github.com/danielgelchu0-sketch/real-Yahiwenis-choir-website",
    status: "Completed"
  },
  {
    id: "smartclinic-telehealth",
    category: "fullstack",
    title: "SmartClinic — Appointment & Telehealth API",
    role: "Full-Stack Developer • INSA Project",
    summary:
      "Clinic patient management, appointment scheduling, and virtual telehealth platform connecting a React SPA with a Django REST Framework and Django Channels backend.",
    architecture:
      "Separated React + Vite frontend consuming a DRF + SimpleJWT API, with row-level locking (select_for_update inside transaction.atomic) to prevent double-booking and Channels WebSocket signaling.",
    features: [
      "4-role RBAC (Patient, Doctor, Receptionist, Administrator) secured with SimpleJWT",
      "Atomic slot reservation preventing concurrent double-booking race conditions (HTTP 409)",
      "Real-time WebSocket signaling (VideoCallConsumer) for virtual clinic rooms",
      "Multi-step React BookingWizard and role-specific dashboards"
    ],
    techStack: ["Python", "Django 4.2", "DRF", "SimpleJWT", "Django Channels", "React", "Tailwind CSS"],
    image: null,
    accentLabel: "DRF + JWT + WebSockets",
    liveUrl: null,
    repoUrl: "https://github.com/danielgelchu0-sketch/smartclinic-hospital",
    status: "Completed"
  },
  {
    id: "qr-attendance-tracking",
    category: "backend",
    title: "Smart Sports Attendance System",
    role: "Backend & Full-Stack Developer • INSA Project",
    summary:
      "Rotating QR-code attendance API and mentor dashboard replacing manual morning sports roll-call with automated Present, Late, and Absent classification.",
    architecture:
      "Django + DRF API generating 15-second rotating QR tokens while preserving qr_token_prev for rotation grace-window check-ins, backed by unique (session, student) constraints.",
    features: [
      "15-second rotating QR token generation with grace-window validation during check-in",
      "Automated time-based Present, Late, and Absent classification with manual mentor overrides",
      "Live mentor dashboard counters with select_related query optimization and CSV export",
      "Custom Django management command (mark_absent) for closing attendance sessions"
    ],
    techStack: ["Python", "Django", "DRF", "SQLite", "Vanilla JS"],
    image: null,
    accentLabel: "15s Rotating QR API",
    liveUrl: null,
    repoUrl: "https://github.com/danielgelchu0-sketch/INSA-sport-attendance",
    status: "Completed"
  },
  {
    id: "marketscout-bot",
    category: "backend",
    title: "MarketScout — Lead & Intent Engine",
    role: "Python Backend Developer",
    summary:
      "Local-first Python monitoring engine that aggregates Telegram channels, websites, and RSS feeds to detect and score genuine buyer-intent leads.",
    architecture:
      "Async Telethon reader and web/RSS scraper feeding a weighted keyword + negative-exclusion scoring pipeline with SHA-256 deduplication, SQLite storage, and a local Web GUI.",
    features: [
      "NLP keyword and exclusion scoring separating buyer intent from promotional spam",
      "SHA-256 deduplication and SQLite lead status tracking (NEW -> CONVERTED)",
      "Embedded local Web GUI dashboard and instant Telegram bot alert delivery",
      "Backed by 51 pytest unit tests covering intent, matching, deduplication, and storage"
    ],
    techStack: ["Python", "Telethon", "FastAPI", "SQLite", "Pytest"],
    image: null,
    accentLabel: "51 Pytest Unit Tests",
    liveUrl: null,
    repoUrl: "https://github.com/danielgelchu0-sketch/multi_Functional_BOT",
    status: "Completed"
  }
];
