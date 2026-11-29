/**
 * Featured engineering projects with verified repositories, stacks, and live deployments.
 */

export const projects = [
  {
    id: "campus-gabaa",
    title: "Campus Gabaa (GabaaHU)",
    role: "Backend & Full-Stack Developer (INSA Capstone)",
    summary:
      "Mobile-first campus price comparison platform helping Haramaya University students compare prices across dorm kiosks and Bate merchants with automated price-freshness tracking.",
    features: [
      "Decoupled canonical Product catalog from ShopListing entries for 1-to-N merchant price comparison and PriceHistory audit logs",
      "Role-based access control for Students, Shop Owners, and Moderators with crowd-sourced discrepancy reporting",
      "Automated Fresh / Expiring / Stale pricing states, trilingual GNU gettext localization (EN / OM / AM), and 18 automated Django tests"
    ],
    techStack: ["Python", "Django 5.2", "PostgreSQL", "Bootstrap 5", "GNU gettext", "Render"],
    liveUrl: "https://campus-gabaa.onrender.com/",
    repoUrl: "https://github.com/danielgelchu0-sketch/campus_gabaa",
    status: "Live"
  },
  {
    id: "hkhc-platform",
    title: "HKHC Community Discussion Platform",
    role: "Backend & Full-Stack Developer",
    summary:
      "Moderated community Q&A forum giving youth and community members a safe space to post sensitive questions either publicly or anonymously with pastoral moderation oversight.",
    features: [
      "Per-post anonymity separating public presentation from moderator-restricted internal author tracking and immutable AuditLog",
      "HTMX partial updates for replies, bookmarks, and notifications alongside Bleach HTML XSS sanitization",
      "Custom session-termination middleware for suspended accounts and 129 automated tests across 11 test modules"
    ],
    techStack: ["Python", "Django", "HTMX", "Bleach", "PostgreSQL / SQLite", "PythonAnywhere"],
    liveUrl: "https://hkhc.pythonanywhere.com/discussions/",
    repoUrl: "https://github.com/danielgelchu0-sketch/KHCHY",
    status: "Live"
  },
  {
    id: "smartclinic-telehealth",
    title: "SmartClinic — Appointment & Telehealth API",
    role: "Full-Stack Developer (INSA Project)",
    summary:
      "Clinic patient management, appointment scheduling, and virtual telehealth platform connecting a React SPA with a Django REST Framework and Django Channels backend.",
    features: [
      "4-role RBAC (Patient, Doctor, Receptionist, Administrator) secured with SimpleJWT authentication",
      "Atomic appointment booking service using transaction.atomic() and select_for_update() to prevent double-booking",
      "Real-time WebSocket signaling via Django Channels (VideoCallConsumer) for online consultations"
    ],
    techStack: ["Python", "Django 4.2", "DRF", "SimpleJWT", "Django Channels", "React", "Tailwind CSS"],
    liveUrl: null,
    repoUrl: "https://github.com/danielgelchu0-sketch/smartclinic-hospital",
    status: "Completed"
  },
  {
    id: "yahiwenis-choir-platform",
    title: "Yahiwenis Choir Website & Member Portal",
    role: "Solo Full-Stack Developer",
    summary:
      "Bilingual community website and authenticated members' portal centralizing choir announcements, events, sheet music, audio media, and leadership archives.",
    features: [
      "Admin member approval workflow (PENDING / APPROVED / REJECTED) unlocking voice-part sheet music PDFs and audio previews",
      "Event RSVP tracking, current/former leader archives, bilingual i18n (next-intl), and Telegram webhook notifications",
      "Evolved from an initial Django/SQLite prototype into a full-stack TypeScript Next.js + Prisma application"
    ],
    techStack: ["Next.js 14", "TypeScript", "React", "Tailwind CSS", "Prisma ORM", "PostgreSQL", "NextAuth"],
    liveUrl: null,
    repoUrl: "https://github.com/danielgelchu0-sketch/real-Yahiwenis-choir-website",
    status: "Completed"
  },
  {
    id: "qr-attendance-tracking",
    title: "Smart Sports Attendance System",
    role: "Backend & Full-Stack Developer (INSA Project)",
    summary:
      "Rotating QR-code attendance API and mentor dashboard replacing manual morning sports roll-call with automated Present, Late, and Absent classification.",
    features: [
      "15-second rotating QR token generation with previous-token grace-window validation during check-in",
      "Automated time-based status evaluation, mentor manual override endpoints, and CSV attendance exports",
      "Custom Django management command (mark_absent) for closing sessions cleanly"
    ],
    techStack: ["Python", "Django", "DRF", "SQLite", "Vanilla JS"],
    liveUrl: null,
    repoUrl: "https://github.com/danielgelchu0-sketch/INSA-sport-attendance",
    status: "Completed"
  },
  {
    id: "marketscout-bot",
    title: "MarketScout — Lead & Intent Engine",
    role: "Python Backend Developer",
    summary:
      "Local-first Python monitoring engine that aggregates Telegram channels, websites, and RSS feeds to detect and score buyer-intent leads.",
    features: [
      "Keyword and exclusion-rule scoring separating genuine buyer inquiries from promotional seller posts",
      "SHA-256 deduplication, SQLite storage, local Web GUI dashboard, and instant Telegram alert notifications",
      "Verified with 51 automated pytest unit tests covering matching, intent, deduplication, and storage"
    ],
    techStack: ["Python", "Telethon", "FastAPI", "SQLite", "Pytest"],
    liveUrl: null,
    repoUrl: "https://github.com/danielgelchu0-sketch/multi_Functional_BOT",
    status: "Completed"
  }
];
