import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { inject } from '@vercel/analytics';
import { CodingActivityHeatmap } from './components/CodingActivityHeatmap';

// Initialize Vercel Web Analytics
inject({
  mode: import.meta.env.MODE === 'development' ? 'development' : 'production',
});

type TechTone =
  | "ts"
  | "react"
  | "js"
  | "backend"
  | "python"
  | "db"
  | "firebase"
  | "ai"
  | "payment"
  | "event";

interface TechBadge {
  label: string;
  tone: TechTone;
}

interface ArchComponent {
  layer: string;
  detail: string;
}

interface ProjectDetails {
  title: string;
  dateLabel: string;
  techBadges: TechBadge[];
  description: string;
  caseStudy: {
    challenge: string;
    solution: string;
    outcome: string;
  };
  architecture: {
    overview: string;
    components: ArchComponent[];
  };
  highlights: string[];
  repoUrl: string;
  liveUrl?: string;
}

const PROJECTS: Record<string, ProjectDetails> = {
  crewtrack: {
    title: "CrewTrack One",
    dateLabel: "2026",
    techBadges: [
      { label: "TypeScript", tone: "ts" },
      { label: "React", tone: "react" },
      { label: "Express", tone: "backend" },
      { label: "Firebase", tone: "firebase" },
      { label: "Gemini API", tone: "ai" },
    ],
    description:
      "Unified team workspace for organizing hackathons, internships, deadlines, registration fees, teammate roles, and project milestones in one collaborative hub.",
    caseStudy: {
      challenge:
        "Student teams juggling hackathons and internship applications often lose deadlines, fee splits, and task ownership across scattered chat threads and spreadsheets.",
      solution:
        "Built a shared workspace tracking submission timelines, registration fees, teammate roles, and AI-assisted milestone breakdowns in one dashboard.",
      outcome:
        "Gives teams a single source of truth from registration through final demo submission with real-time synchronization.",
    },
    architecture: {
      overview:
        "A typed React SPA communicates with an Express API layer for Gemini AI milestone planning and Firebase Firestore/Auth for real-time multi-member workspace state.",
      components: [
        { layer: "Frontend", detail: "TypeScript + React modular views for timelines, roles, and fee ledgers." },
        { layer: "Real-Time Data", detail: "Firebase Auth & Firestore listeners keep teammate updates synced live." },
        { layer: "API Proxy", detail: "Express routes wrap Gemini API calls server-side without exposing keys." },
        { layer: "Planning AI", detail: "Structured Gemini prompts convert hackathon briefs into sprint tasks." },
      ],
    },
    highlights: [
      "Centralizes event timelines, fee tracking, and team task ownership across sprints.",
      "Separates client workspace UI from server-side Gemini API orchestration.",
    ],
    repoUrl: "https://github.com/Rajendra-Madival/Crew-Track-One",
  },
  partha: {
    title: "PARTHA — KLS VDIT",
    dateLabel: "Mini Project",
    techBadges: [
      { label: "TypeScript", tone: "ts" },
      { label: "React", tone: "react" },
      { label: "PostgreSQL", tone: "db" },
      { label: "Drizzle ORM", tone: "db" },
      { label: "Express", tone: "backend" },
    ],
    description:
      "Full-stack alumni mentorship and career platform for KLS VDIT with role-based portals, explainable mentor match scoring, and Placement Cell management tools.",
    caseStudy: {
      challenge:
        "Connecting students with relevant alumni mentors at campus scale is slow when career histories and mentorship availability live in disconnected directories.",
      solution:
        "Designed separate role-based portals for students, alumni, and Placement Cell coordinators powered by an explainable domain-and-goal matching flow.",
      outcome:
        "Replaced manual outreach with transparent mentor recommendations and structured campus career preparation tracking.",
    },
    architecture: {
      overview:
        "Full-stack TypeScript monorepo pairing a React portal interface with an Express REST API and relational PostgreSQL database managed via Drizzle ORM.",
      components: [
        { layer: "Frontend", detail: "Role-aware React dashboards for Students, Alumni, and Placement Cell." },
        { layer: "Backend API", detail: "Express route handlers enforcing role permissions and mentorship workflows." },
        { layer: "Database", detail: "PostgreSQL schemas with Drizzle ORM for typed queries and migrations." },
        { layer: "Matching Logic", detail: "Explainable scoring weights shared domains, skills, and career tracks." },
      ],
    },
    highlights: [
      "Built typed PostgreSQL + Drizzle ORM schemas for alumni profiles, mentorship requests, and placement drives.",
      "Surfaces clear match reasons alongside each recommended alumni mentor.",
    ],
    repoUrl: "https://github.com/Rajendra-Madival/PARTHA---MINI-PROJECT",
  },
  scopepay: {
    title: "ScopePay",
    dateLabel: "PayPal AI Hackathon",
    techBadges: [
      { label: "TypeScript", tone: "ts" },
      { label: "React", tone: "react" },
      { label: "Express", tone: "backend" },
      { label: "PostgreSQL", tone: "db" },
      { label: "Prisma", tone: "db" },
      { label: "PayPal", tone: "payment" },
      { label: "Hackathon", tone: "event" },
    ],
    description:
      "Hackathon-built freelance project and scope-change platform managing client approvals, milestone escrow tracking, session/CSRF auth, and PayPal checkout.",
    caseStudy: {
      challenge:
        "Freelance builds routinely suffer from unpriced scope creep, informal client sign-offs, and delayed milestone payouts.",
      solution:
        "Created a structured change-request workflow where scope additions generate explicit cost deltas, require client approval, and settle via PayPal.",
      outcome:
        "Delivered an end-to-end milestone and scope-change prototype with verified checkout during the PayPal AI Hackathon.",
    },
    architecture: {
      overview:
        "React client backed by a session-authenticated Express server with CSRF protection, Prisma ORM over PostgreSQL, and PayPal order/capture APIs.",
      components: [
        { layer: "Frontend", detail: "React client portal for milestone tracking and scope-change diff approvals." },
        { layer: "Auth & Security", detail: "Express cookie sessions paired with CSRF token validation on mutations." },
        { layer: "Data Layer", detail: "PostgreSQL + Prisma models linking projects, milestones, and change logs." },
        { layer: "Payments", detail: "PayPal SDK checkout flow for funding approved milestones and add-ons." },
      ],
    },
    highlights: [
      "Formalizes scope-change requests with transparent pricing deltas and client sign-off before work proceeds.",
      "Backed by PostgreSQL via Prisma ORM, CSRF-protected Express sessions, and PayPal payment integration.",
    ],
    repoUrl: "https://github.com/Rajendra-Madival/ScopePay",
  },
  gymkhanna: {
    title: "GymKhanna",
    dateLabel: "2026",
    techBadges: [
      { label: "JavaScript", tone: "js" },
      { label: "Express", tone: "backend" },
      { label: "Firebase", tone: "firebase" },
      { label: "Gemini API", tone: "ai" },
      { label: "IndexedDB", tone: "db" },
    ],
    description:
      "An installable fitness-tracking PWA combining workout logging, AI coaching, nutrition tracking, and analytics with a custom program builder, barcode food scanner, and cross-device Firebase sync.",
    caseStudy: {
      challenge:
        "Gym trackers either lock progressive-overload analytics behind paywalls or break inside low-connectivity gym environments.",
      solution:
        "Engineered an offline-first installable PWA with local IndexedDB persistence, Canvas workout analytics, barcode nutrition lookup, and Gemini coaching.",
      outcome:
        "Shipped live on Vercel with four integrated modules and cross-device cloud sync.",
    },
    architecture: {
      overview:
        "Offline-capable vanilla JS PWA storing sessions locally in IndexedDB, syncing across devices via Firebase, and routing Gemini AI coaching through Express.",
      components: [
        { layer: "PWA Client", detail: "Modular vanilla JS + Service Worker + HTML5 Canvas charts." },
        { layer: "Offline Store", detail: "IndexedDB persists workout logs and nutrition entries without network." },
        { layer: "Cloud Sync", detail: "Firebase Auth & Firestore synchronize programs and logs across devices." },
        { layer: "AI Coaching", detail: "Express endpoint proxies Gemini API for training and macro guidance." },
      ],
    },
    highlights: [
      "Live installable PWA deployed on Vercel with four working modules.",
      "Combines offline-first IndexedDB storage with background Firebase synchronization.",
    ],
    repoUrl: "https://github.com/Rajendra-Madival/GYM_KHANNA",
    liveUrl: "https://gym-khanna.vercel.app",
  },
  paperzero: {
    title: "PaperZero",
    dateLabel: "HackFusion 2.0",
    techBadges: [
      { label: "Python", tone: "python" },
      { label: "Flask", tone: "python" },
      { label: "SQLAlchemy", tone: "db" },
      { label: "Flask-Login", tone: "db" },
      { label: "Hack Fusion", tone: "event" },
    ],
    description:
      "A paper-reduction college ERP built with a four-member team during Hack Fusion at KLS VDIT, offering role-based interfaces for students, teachers, and management.",
    caseStudy: {
      challenge:
        "Campus leave requests, circulars, and academic approvals rely heavily on printed forms passed across departments.",
      solution:
        "Built a multi-role digital ERP during HackFusion 2.0 to digitize student submissions, faculty approvals, and management oversight.",
      outcome:
        "Delivered a working role-scoped portal with live document status tracking within the 24-hour hackathon sprint.",
    },
    architecture: {
      overview:
        "Modular Python Flask application organized with Blueprints, session authentication via Flask-Login, and relational workflows persisted through SQLAlchemy.",
      components: [
        { layer: "Web Layer", detail: "Flask server-rendered templates split across Student, Faculty, and Admin views." },
        { layer: "Auth & RBAC", detail: "Flask-Login session handling with route-level role decorators." },
        { layer: "Data Models", detail: "SQLAlchemy ORM tracking requests, approval states, and audit timestamps." },
        { layer: "Modularity", detail: "Flask Blueprints kept four-person hackathon feature branches cleanly isolated." },
      ],
    },
    highlights: [
      "Working multi-role web platform with document approval workflows delivered inside the hackathon window.",
      "Clean Flask Blueprint separation for concurrent 4-member team development.",
    ],
    repoUrl: "https://github.com/Rajendra-Madival/PaperZero",
  },
  finflow: {
    title: "FINFLOW",
    dateLabel: "Wave 3.0",
    techBadges: [
      { label: "Python", tone: "python" },
      { label: "Streamlit", tone: "python" },
      { label: "Pytesseract OCR", tone: "python" },
      { label: "Pandas", tone: "python" },
      { label: "PyMuPDF", tone: "python" },
      { label: "Wave Hackathon", tone: "event" },
    ],
    description:
      "An automated GST sales and purchase register built with a four-member team at Wave Hackathon. Scans invoices with OCR, validates GSTINs & tax charges, and generates GSTR-1, GSTR-3B, and GSTR-2A reports.",
    caseStudy: {
      challenge:
        "Small businesses spend hours manually keying PDF/scanned invoices into spreadsheets and reconciling GSTIN tax splits.",
      solution:
        "Built an OCR-to-ledger pipeline that parses invoice PDFs/images, validates GSTIN checksums and tax rates, and compiles GSTR summary sheets.",
      outcome:
        "Demonstrated live invoice extraction, net tax payable calculation, and exportable GSTR-1, GSTR-3B, and GSTR-2A registers at Wave 3.0.",
    },
    architecture: {
      overview:
        "Python Streamlit dashboard driving a PyMuPDF + Pytesseract extraction stage followed by Pandas validation and GST return report aggregation.",
      components: [
        { layer: "Ingestion", detail: "PyMuPDF rasterizes PDF pages and Pytesseract OCR extracts line items." },
        { layer: "Validation", detail: "Regex and checksum rules verify GSTIN format, CGST/SGST/IGST totals." },
        { layer: "Data Engine", detail: "Pandas transforms parsed invoices into sales/purchase registers." },
        { layer: "Dashboard", detail: "Streamlit renders live tax payable metrics and downloadable GSTR sheets." },
      ],
    },
    highlights: [
      "Automates end-to-end invoice OCR extraction through GSTR report generation.",
      "Translates real Indian GST validation rules into deterministic Python checks.",
    ],
    repoUrl: "https://github.com/Rajendra-Madival/FINFLOW-FINAL",
  },
  namma: {
    title: "Namma Kannada",
    dateLabel: "Kannada Innovation Hackathon 2026",
    techBadges: [
      { label: "JavaScript", tone: "js" },
      { label: "Anime.js", tone: "react" },
      { label: "Motion", tone: "react" },
      { label: "Vercel", tone: "backend" },
      { label: "Hackathon", tone: "event" },
    ],
    description:
      "Hackathon-built interactive Kannada language web platform deployed on Vercel to explore regional Kannada expressions, dialect variations, and everyday vocabulary.",
    caseStudy: {
      challenge:
        "Newcomers to Karnataka often struggle to bridge textbook Kannada with everyday spoken phrases and regional dialect nuances.",
      solution:
        "Created an interactive web experience pairing curated Kannada vocabulary and regional expressions with expressive motion micro-interactions.",
      outcome:
        "Deployed live on Vercel for the Kannada Innovation Hackathon 2026 with responsive mobile-first navigation.",
    },
    architecture: {
      overview:
        "Lightweight static-first JavaScript web application hosted on Vercel edge CDN, combining Anime.js and Motion choreography with structured phrase datasets.",
      components: [
        { layer: "UI & Motion", detail: "Anime.js and Motion power smooth card transitions and phrase reveals." },
        { layer: "Content Model", detail: "Structured client dataset mapping everyday phrases and dialect variations." },
        { layer: "Typography", detail: "Responsive Kannada script rendering tuned for desktop and mobile viewports." },
        { layer: "Hosting", detail: "Zero-config Vercel deployment for instant static asset delivery." },
      ],
    },
    highlights: [
      "Deployed live on Vercel with fluid Anime.js & Motion animations and responsive typography.",
      "Built during a hackathon sprint to make regional Kannada phrases approachable for learners.",
    ],
    repoUrl: "https://github.com/Rajendra-Madival/Namma-Kannada",
    liveUrl: "https://namma-kannada-three.vercel.app",
  },
  pern: {
    title: "Todo using PERN",
    dateLabel: "Assignment",
    techBadges: [
      { label: "PostgreSQL", tone: "db" },
      { label: "Express", tone: "backend" },
      { label: "React", tone: "react" },
      { label: "Node.js", tone: "backend" },
    ],
    description:
      "A full-stack Todo application built with the PERN stack featuring persistent PostgreSQL storage, Express REST endpoints, and full CRUD task workflows.",
    caseStudy: {
      challenge:
        "Needed a clean, end-to-end relational CRUD reference connecting a React client to a persistent SQL database without shortcuts.",
      solution:
        "Implemented a full PERN stack task manager supporting task creation, inline editing, completion state, and deletion backed by PostgreSQL.",
      outcome:
        "Delivered a dependable full-stack assignment demonstrating REST API design and relational persistence.",
    },
    architecture: {
      overview:
        "Classic decoupled client-server PERN architecture: a React SPA communicates over JSON REST endpoints with an Express + Node.js API querying PostgreSQL.",
      components: [
        { layer: "Frontend", detail: "React components managing optimistic task updates and form state." },
        { layer: "REST API", detail: "Express routes implementing GET, POST, PUT, and DELETE task handlers." },
        { layer: "Runtime", detail: "Node.js server handling JSON parsing, CORS, and SQL connection pooling." },
        { layer: "Database", detail: "PostgreSQL table schema persisting tasks reliably across sessions." },
      ],
    },
    highlights: [
      "Implements RESTful create, read, update, and delete endpoints backed by PostgreSQL.",
      "Connects a React front-end cleanly to a Node.js + Express backend.",
    ],
    repoUrl: "https://github.com/Rajendra-Madival/Todo-using-PERN",
  },
};

/* Typing Animation for Hero Tagline */
const typedTaglineEl = document.querySelector<HTMLElement>("#typedTagline");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const TAGLINE_PHRASES = [
  "CSE Student | Web Developer | Problem Solver",
  "CSE Student at KLS VDIT",
  "Full-Stack Web Developer",
  "Problem Solver & Hackathon Builder",
];

if (typedTaglineEl && !prefersReducedMotion.matches) {
  let phraseIdx = 0;
  let charIdx = TAGLINE_PHRASES[0].length;
  let isDeleting = true;

  const stepTyping = (): void => {
    const current = TAGLINE_PHRASES[phraseIdx];
    if (isDeleting) {
      charIdx = Math.max(0, charIdx - 1);
      typedTaglineEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % TAGLINE_PHRASES.length;
        window.setTimeout(stepTyping, 320);
        return;
      }
      window.setTimeout(stepTyping, 28);
    } else {
      charIdx = Math.min(current.length, charIdx + 1);
      typedTaglineEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        isDeleting = true;
        window.setTimeout(stepTyping, 2100);
        return;
      }
      window.setTimeout(stepTyping, 52);
    }
  };

  window.setTimeout(stepTyping, 2000);
}

/* Theme Toggle */
const themeButton = document.querySelector<HTMLButtonElement>("#theme");
const rootEl = document.documentElement;

const applyTheme = (isDark: boolean): void => {
  rootEl.classList.toggle("dark", isDark);
  if (themeButton) {
    themeButton.textContent = isDark ? "☀️" : "🌙";
    themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }
};

try {
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark") {
    applyTheme(true);
  }
} catch {
  // Ignore storage restrictions
}

themeButton?.addEventListener("click", () => {
  const nextDark = !rootEl.classList.contains("dark");
  applyTheme(nextDark);
  try {
    localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
  } catch {
    // Ignore storage restrictions
  }
});

/* Mobile Navigation Drawer */
const menuToggle = document.querySelector<HTMLButtonElement>("#menuToggle");
const mobileNav = document.querySelector<HTMLElement>("#mobileNav");

const closeMobileNav = (): void => {
  if (!mobileNav || !menuToggle) return;
  mobileNav.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
};

menuToggle?.addEventListener("click", () => {
  if (!mobileNav) return;
  const isOpen = !mobileNav.hidden;
  mobileNav.hidden = isOpen;
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
});

mobileNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileNav);
});

/* Interactive 3D Flip GitFut Card */
const gitfutCard = document.querySelector<HTMLElement>("#gitfutCard");
const gitfutExtLink = gitfutCard?.querySelector<HTMLAnchorElement>(".gitfut-ext-link") ?? null;
const gitfutFlipBackBtn = gitfutCard?.querySelector<HTMLButtonElement>(".gitfut-flip-back-btn") ?? null;

const toggleCardFlip = (): void => {
  if (!gitfutCard) return;
  const isFlipped = gitfutCard.classList.toggle("is-flipped");
  gitfutCard.setAttribute("aria-pressed", String(isFlipped));
  gitfutCard.style.transform = "";
};

gitfutExtLink?.addEventListener("click", (event) => {
  event.stopPropagation();
});

gitfutFlipBackBtn?.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleCardFlip();
});

gitfutCard?.addEventListener("click", () => {
  toggleCardFlip();
});

gitfutCard?.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    if (document.activeElement === gitfutExtLink) return;
    event.preventDefault();
    toggleCardFlip();
  }
});

gitfutCard?.addEventListener("pointermove", (event) => {
  if (!gitfutCard || prefersReducedMotion.matches || gitfutCard.classList.contains("is-flipped")) {
    return;
  }
  const rect = gitfutCard.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  const rotateY = (x * 10).toFixed(2);
  const rotateX = (-y * 8).toFixed(2);
  gitfutCard.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

gitfutCard?.addEventListener("pointerleave", () => {
  if (!gitfutCard) return;
  gitfutCard.style.transform = "";
});

/* Copy Email Buttons */
const primaryEmail = document.querySelector<HTMLElement>(".email");
const copyButtons = document.querySelectorAll<HTMLButtonElement>(".copyEmail");

copyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const emailText = primaryEmail?.innerText.trim() || "rajendramadival7@gmail.com";
    navigator.clipboard?.writeText(emailText).catch(() => {});
    button.innerText = "Copied!";
    window.setTimeout(() => {
      button.innerText = "Copy";
    }, 2000);
  });
});

/* Technical Skills Category Filter */
const skillsGrid = document.querySelector<HTMLElement>("#skillsGrid");
const skillFilterButtons = document.querySelectorAll<HTMLButtonElement>(".skill-filters .filter-btn");
const skillCards = Array.from(document.querySelectorAll<HTMLElement>("#skillsGrid .skills"));

skillFilterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.dataset.skillFilter ?? "all";
    skillFilterButtons.forEach((other) => {
      const active = other === btn;
      other.classList.toggle("is-active", active);
      other.setAttribute("aria-selected", String(active));
    });

    skillCards.forEach((card) => {
      const category = card.dataset.skillCategory ?? "";
      card.hidden = selected !== "all" && category !== selected;
    });

    skillsGrid?.classList.toggle("is-filtered", selected !== "all");
  });
});

/* Project Carousel, Search & Category Filter */
const projectTrack = document.querySelector<HTMLElement>("#projectGrid");
const filterButtons = document.querySelectorAll<HTMLButtonElement>(".project-filters .filter-btn");
const projectCards = Array.from(document.querySelectorAll<HTMLElement>("#projectGrid .proj"));
const projectSearchInput = document.querySelector<HTMLInputElement>("#projectSearch");
const clearProjectSearchBtn = document.querySelector<HTMLButtonElement>("#clearProjectSearch");
const projectEmptyState = document.querySelector<HTMLElement>("#projectEmptyState");
const resetProjectSearchBtn = document.querySelector<HTMLButtonElement>("#resetProjectSearch");
const projectCarouselControls = document.querySelector<HTMLElement>("#projectCarouselControls");
const carouselPrev = document.querySelector<HTMLButtonElement>("#carouselPrev");
const carouselNext = document.querySelector<HTMLButtonElement>("#carouselNext");
const carouselDots = document.querySelector<HTMLElement>("#carouselDots");

const getVisibleCards = (): HTMLElement[] => projectCards.filter((card) => !card.hidden);

const getStepWidth = (): number => {
  const visible = getVisibleCards();
  if (visible.length === 0 || !projectTrack) return 320;
  const firstCard = visible[0];
  const gap = Number.parseFloat(getComputedStyle(projectTrack).columnGap || getComputedStyle(projectTrack).gap || "24") || 24;
  return firstCard.getBoundingClientRect().width + gap;
};

const syncCarouselUI = (): void => {
  if (!projectTrack) return;
  const visible = getVisibleCards();
  const maxScroll = Math.max(0, projectTrack.scrollWidth - projectTrack.clientWidth);
  const currentScroll = projectTrack.scrollLeft;

  if (carouselPrev) {
    carouselPrev.disabled = currentScroll <= 4;
  }
  if (carouselNext) {
    carouselNext.disabled = maxScroll <= 4 || currentScroll >= maxScroll - 4;
  }

  if (!carouselDots || visible.length === 0) return;
  const step = getStepWidth();
  let activeIndex = Math.round(currentScroll / Math.max(1, step));
  if (currentScroll >= maxScroll - 4 && maxScroll > 4) {
    activeIndex = visible.length - 1;
  }
  activeIndex = Math.max(0, Math.min(visible.length - 1, activeIndex));

  const dots = carouselDots.querySelectorAll<HTMLButtonElement>(".carousel-dot");
  dots.forEach((dot, idx) => {
    const isActive = idx === activeIndex;
    dot.classList.toggle("is-active", isActive);
    dot.setAttribute("aria-selected", String(isActive));
  });
};

const buildCarouselDots = (): void => {
  if (!carouselDots || !projectTrack) return;
  const visible = getVisibleCards();
  carouselDots.replaceChildren(
    ...visible.map((card, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      const title = card.querySelector("h3")?.textContent?.trim() || `Project ${idx + 1}`;
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Go to ${title}`);
      dot.setAttribute("aria-selected", idx === 0 ? "true" : "false");
      dot.addEventListener("click", () => {
        const targetLeft = idx === visible.length - 1
          ? Math.max(0, projectTrack.scrollWidth - projectTrack.clientWidth)
          : idx * getStepWidth();
        projectTrack.scrollTo({
          left: targetLeft,
          behavior: prefersReducedMotion.matches ? "auto" : "smooth",
        });
      });
      return dot;
    }),
  );
  syncCarouselUI();
};

carouselPrev?.addEventListener("click", () => {
  if (!projectTrack) return;
  projectTrack.scrollBy({
    left: -getStepWidth(),
    behavior: prefersReducedMotion.matches ? "auto" : "smooth",
  });
});

carouselNext?.addEventListener("click", () => {
  if (!projectTrack) return;
  projectTrack.scrollBy({
    left: getStepWidth(),
    behavior: prefersReducedMotion.matches ? "auto" : "smooth",
  });
});

projectTrack?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    projectTrack.scrollBy({
      left: -getStepWidth(),
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    projectTrack.scrollBy({
      left: getStepWidth(),
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
  }
});

let scrollRaf = 0;
projectTrack?.addEventListener("scroll", () => {
  if (scrollRaf) return;
  scrollRaf = window.requestAnimationFrame(() => {
    scrollRaf = 0;
    syncCarouselUI();
  });
});

window.addEventListener("resize", () => {
  syncCarouselUI();
});

/* Desktop Mouse Drag-to-Scroll on Carousel */
let isPointerDown = false;
let dragMoved = false;
let dragStartX = 0;
let dragStartScrollLeft = 0;

projectTrack?.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "mouse" || event.button !== 0) return;
  const target = event.target as HTMLElement | null;
  if (target?.closest("button, a")) return;
  isPointerDown = true;
  dragMoved = false;
  dragStartX = event.clientX;
  dragStartScrollLeft = projectTrack.scrollLeft;
  projectTrack.classList.add("is-dragging");
});

window.addEventListener("pointermove", (event) => {
  if (!isPointerDown || !projectTrack) return;
  const deltaX = event.clientX - dragStartX;
  if (Math.abs(deltaX) > 5) dragMoved = true;
  projectTrack.scrollLeft = dragStartScrollLeft - deltaX;
});

const endCarouselDrag = (): void => {
  if (!isPointerDown || !projectTrack) return;
  isPointerDown = false;
  projectTrack.classList.remove("is-dragging");
  syncCarouselUI();
};

window.addEventListener("pointerup", endCarouselDrag);
window.addEventListener("pointercancel", endCarouselDrag);

projectTrack?.addEventListener(
  "click",
  (event) => {
    if (dragMoved) {
      event.preventDefault();
      event.stopPropagation();
      dragMoved = false;
    }
  },
  true,
);

let activeCategoryFilter = "all";

const getCardSearchText = (card: HTMLElement): string => {
  const key = card.querySelector<HTMLButtonElement>(".proj-link-btn")?.dataset.project ?? "";
  const title = card.querySelector("h3")?.textContent ?? "";
  const dateLabel = card.querySelector(".proj-date")?.textContent ?? "";
  const summary = card.querySelector(".proj-content > p")?.textContent ?? "";
  const badges = Array.from(card.querySelectorAll(".tech-badge"))
    .map((badge) => badge.textContent ?? "")
    .join(" ");
  const projectData = PROJECTS[key];
  const extraBadges = projectData ? projectData.techBadges.map((b) => b.label).join(" ") : "";
  return `${title} ${dateLabel} ${summary} ${badges} ${extraBadges}`.toLowerCase();
};

const applyProjectFilters = (): void => {
  const rawQuery = projectSearchInput?.value ?? "";
  const tokens = rawQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);

  if (clearProjectSearchBtn) {
    clearProjectSearchBtn.hidden = rawQuery.length === 0;
  }

  let visibleCount = 0;
  projectCards.forEach((card) => {
    const categories = (card.dataset.category ?? "").split(/\s+/).filter(Boolean);
    const matchesCategory = activeCategoryFilter === "all" || categories.includes(activeCategoryFilter);
    const searchable = getCardSearchText(card);
    const matchesSearch = tokens.length === 0 || tokens.every((token) => searchable.includes(token));
    const visible = matchesCategory && matchesSearch;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  if (projectEmptyState) {
    projectEmptyState.hidden = visibleCount > 0;
  }
  if (projectCarouselControls) {
    projectCarouselControls.hidden = visibleCount === 0;
  }

  if (projectTrack) {
    projectTrack.scrollTo({ left: 0, behavior: "auto" });
  }
  buildCarouselDots();
  revealVisibleCarouselCards(true);
};

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategoryFilter = btn.dataset.filter ?? "all";
    filterButtons.forEach((other) => {
      const active = other === btn;
      other.classList.toggle("is-active", active);
      other.setAttribute("aria-selected", String(active));
    });
    applyProjectFilters();
  });
});

projectSearchInput?.addEventListener("input", () => {
  applyProjectFilters();
});

projectSearchInput?.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && projectSearchInput.value.length > 0) {
    event.preventDefault();
    event.stopPropagation();
    projectSearchInput.value = "";
    applyProjectFilters();
  }
});

clearProjectSearchBtn?.addEventListener("click", () => {
  if (!projectSearchInput) return;
  projectSearchInput.value = "";
  applyProjectFilters();
  projectSearchInput.focus();
});

resetProjectSearchBtn?.addEventListener("click", () => {
  activeCategoryFilter = "all";
  filterButtons.forEach((btn) => {
    const isAll = (btn.dataset.filter ?? "all") === "all";
    btn.classList.toggle("is-active", isAll);
    btn.setAttribute("aria-selected", String(isAll));
  });
  if (projectSearchInput) {
    projectSearchInput.value = "";
  }
  applyProjectFilters();
  projectSearchInput?.focus();
});

buildCarouselDots();

/* Project Detail Modal */
const projectModal = document.querySelector<HTMLElement>("#projectModal");
const projectModalCard = projectModal?.querySelector<HTMLElement>(".modal-card") ?? null;
const modalTitle = document.querySelector<HTMLElement>("#modalTitle");
const modalDate = document.querySelector<HTMLElement>("#modalDate");
const modalThumb = document.querySelector<HTMLImageElement>("#modalThumb");
const modalTech = document.querySelector<HTMLElement>("#modalTech");
const modalDesc = document.querySelector<HTMLElement>("#modalDesc");
const modalProblem = document.querySelector<HTMLElement>("#modalProblem");
const modalSolution = document.querySelector<HTMLElement>("#modalSolution");
const modalOutcome = document.querySelector<HTMLElement>("#modalOutcome");
const modalArchOverview = document.querySelector<HTMLElement>("#modalArchOverview");
const modalArchList = document.querySelector<HTMLElement>("#modalArchList");
const modalHighlights = document.querySelector<HTMLElement>("#modalHighlights");
const modalDemoNote = document.querySelector<HTMLElement>("#modalDemoNote");
const modalRepoLink = document.querySelector<HTMLAnchorElement>("#modalRepoLink");
const modalLiveLink = document.querySelector<HTMLAnchorElement>("#modalLiveLink");
const closeProjectModalBtn = document.querySelector<HTMLButtonElement>("#closeProjectModal");
const closeProjectSecondaryBtn = document.querySelector<HTMLButtonElement>("#modalCloseSecondary");

let lastFocusedProjectTrigger: HTMLElement | null = null;

const closeProjectModal = (): void => {
  if (!projectModal || projectModal.hidden) return;
  projectModal.hidden = true;
  document.body.style.overflow = "";
  lastFocusedProjectTrigger?.focus();
  lastFocusedProjectTrigger = null;
};

const openProjectModal = (key: string, triggerEl?: HTMLElement | null): void => {
  const project = PROJECTS[key];
  if (!project || !projectModal) return;

  lastFocusedProjectTrigger = triggerEl ?? null;

  if (modalTitle) modalTitle.textContent = project.title;
  if (modalDate) modalDate.textContent = project.dateLabel;
  if (modalThumb) {
    modalThumb.removeAttribute("src");
    modalThumb.alt = "";
    modalThumb.hidden = true;
  }
  if (modalTech) {
    modalTech.replaceChildren(
      ...project.techBadges.map((badge) => {
        const span = document.createElement("span");
        span.className = "tech-badge";
        span.dataset.tone = badge.tone;
        span.textContent = badge.label;
        return span;
      }),
    );
  }
  if (modalDesc) modalDesc.textContent = project.description;
  if (modalProblem) modalProblem.textContent = project.caseStudy.challenge;
  if (modalSolution) modalSolution.textContent = project.caseStudy.solution;
  if (modalOutcome) modalOutcome.textContent = project.caseStudy.outcome;
  if (modalArchOverview) modalArchOverview.textContent = project.architecture.overview;

  if (modalArchList) {
    modalArchList.replaceChildren(
      ...project.architecture.components.map((item) => {
        const li = document.createElement("li");
        li.className = "modal-arch-item";
        const layerEl = document.createElement("span");
        layerEl.className = "modal-arch-layer";
        layerEl.textContent = item.layer;
        const detailEl = document.createElement("span");
        detailEl.className = "modal-arch-detail";
        detailEl.textContent = item.detail;
        li.append(layerEl, detailEl);
        return li;
      }),
    );
  }

  if (modalHighlights) {
    modalHighlights.replaceChildren(
      ...project.highlights.map((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
      }),
    );
  }

  if (modalRepoLink) {
    modalRepoLink.href = project.repoUrl;
    modalRepoLink.classList.toggle("btn-primary", !project.liveUrl);
    modalRepoLink.classList.toggle("btn-secondary", Boolean(project.liveUrl));
  }

  if (modalLiveLink) {
    if (project.liveUrl) {
      modalLiveLink.href = project.liveUrl;
      modalLiveLink.hidden = false;
    } else {
      modalLiveLink.hidden = true;
    }
  }

  if (modalDemoNote) {
    if (project.liveUrl) {
      modalDemoNote.textContent = "";
      modalDemoNote.hidden = true;
    } else {
      modalDemoNote.textContent = "No public live deployment — full source code and setup details are available in the GitHub repository.";
      modalDemoNote.hidden = false;
    }
  }

  if (projectModalCard) {
    projectModalCard.scrollTop = 0;
  }

  projectModal.hidden = false;
  document.body.style.overflow = "hidden";
  closeProjectModalBtn?.focus();
};

document.querySelectorAll<HTMLButtonElement>(".proj-link-btn").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const key = button.dataset.project ?? "";
    openProjectModal(key, button);
  });
});

projectCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    if (dragMoved) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest("a, button")) return;
    const detailBtn = card.querySelector<HTMLButtonElement>(".proj-link-btn");
    const key = detailBtn?.dataset.project ?? "";
    if (key) {
      openProjectModal(key, detailBtn);
    }
  });
});

closeProjectModalBtn?.addEventListener("click", closeProjectModal);
closeProjectSecondaryBtn?.addEventListener("click", closeProjectModal);
projectModal?.addEventListener("click", (event) => {
  if (event.target === projectModal) closeProjectModal();
});

/* Resume Modal with PDF + Structured Tabs */
const resumeModal = document.querySelector<HTMLElement>("#resumeModal");
const openResumeBtn = document.querySelector<HTMLButtonElement>("#openResumeBtn");
const closeResumeModalBtn = document.querySelector<HTMLButtonElement>("#closeResumeModal");
const closeResumeSecondaryBtn = document.querySelector<HTMLButtonElement>("#closeResumeSecondary");
const resumeTabPdf = document.querySelector<HTMLButtonElement>("#resumeTabPdf");
const resumeTabSummary = document.querySelector<HTMLButtonElement>("#resumeTabSummary");
const resumePdfPane = document.querySelector<HTMLElement>("#resumePdfPane");
const resumeSummaryPane = document.querySelector<HTMLElement>("#resumeSummaryPane");

const setResumeTab = (mode: "pdf" | "summary"): void => {
  const showPdf = mode === "pdf";
  if (resumePdfPane) resumePdfPane.hidden = !showPdf;
  if (resumeSummaryPane) resumeSummaryPane.hidden = showPdf;
  resumeTabPdf?.classList.toggle("is-active", showPdf);
  resumeTabPdf?.setAttribute("aria-selected", String(showPdf));
  resumeTabSummary?.classList.toggle("is-active", !showPdf);
  resumeTabSummary?.setAttribute("aria-selected", String(!showPdf));
};

resumeTabPdf?.addEventListener("click", () => setResumeTab("pdf"));
resumeTabSummary?.addEventListener("click", () => setResumeTab("summary"));

const closeResumeModal = (): void => {
  if (resumeModal) resumeModal.hidden = true;
};

openResumeBtn?.addEventListener("click", () => {
  if (!resumeModal) return;
  resumeModal.hidden = false;
  closeResumeModalBtn?.focus();
});

closeResumeModalBtn?.addEventListener("click", closeResumeModal);
closeResumeSecondaryBtn?.addEventListener("click", closeResumeModal);
resumeModal?.addEventListener("click", (event) => {
  if (event.target === resumeModal) closeResumeModal();
});

/* Escape closes active overlays */
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMobileNav();
    closeProjectModal();
    closeResumeModal();
  }
});

/* Working Contact Form backed by POST /api/contact */
const contactForm = document.querySelector<HTMLFormElement>("#contactForm");
const nameInput = document.querySelector<HTMLInputElement>("#namem");
const emailInput = document.querySelector<HTMLInputElement>("#mail");
const subjectInput = document.querySelector<HTMLInputElement>("#subject");
const messageInput = document.querySelector<HTMLTextAreaElement>("#message");
const submitButton = document.querySelector<HTMLButtonElement>("#submit");
const formStatus = document.querySelector<HTMLElement>("#formStatus");

contactForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!formStatus || !submitButton) return;

  const name = nameInput?.value.trim() ?? "";
  const email = emailInput?.value.trim() ?? "";
  const subject = subjectInput?.value.trim() ?? "";
  const message = messageInput?.value.trim() ?? "";

  if (!name) {
    formStatus.textContent = "Please enter your name.";
    formStatus.classList.add("is-error");
    nameInput?.focus();
    return;
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formStatus.textContent = "Please enter a valid email address.";
    formStatus.classList.add("is-error");
    emailInput?.focus();
    return;
  }

  if (!subject) {
    formStatus.textContent = "Please enter a subject.";
    formStatus.classList.add("is-error");
    subjectInput?.focus();
    return;
  }

  if (!message) {
    formStatus.textContent = "Please write a message before sending.";
    formStatus.classList.add("is-error");
    messageInput?.focus();
    return;
  }

  submitButton.disabled = true;
  const originalLabel = submitButton.textContent ?? "Send Message";
  submitButton.textContent = "Sending...";
  formStatus.classList.remove("is-error");
  formStatus.textContent = "";

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, subject, message }),
    });

    const contentType = response.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        throw new Error(payload.error || "Unable to send message right now.");
      }
      formStatus.textContent = payload.message || `Thanks ${name}! Your message has been sent.`;
      contactForm.reset();
      return;
    }

    // Fallback for static deployments without /api/contact backend
    const fallbackRes = await fetch("https://formsubmit.co/ajax/rajendramadival7@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        _subject: `[Portfolio] ${subject}`,
        message,
        _replyto: email,
      }),
    });

    const fallbackJson = await fallbackRes.json().catch(() => null);
    if (!fallbackRes.ok) {
      throw new Error(fallbackJson?.message || "Unable to send message right now.");
    }

    formStatus.textContent = `Thanks ${name}! Your message has been sent.`;
    contactForm.reset();
  } catch (err) {
    formStatus.classList.add("is-error");
    formStatus.textContent = err instanceof Error ? err.message : "Something went wrong. Please email rajendramadival7@gmail.com directly.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = originalLabel;
  }
});

/* Back to Top */
const backToTopButton = document.querySelector<HTMLButtonElement>("#backToTop");

backToTopButton?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
});

/* Scroll-Reveal Animations via IntersectionObserver */
const revealElement = (el: HTMLElement, delayMs = 0): void => {
  if (!el.classList.contains("scroll-reveal") || el.classList.contains("is-revealed")) {
    return;
  }
  el.style.setProperty("--reveal-delay", `${delayMs}ms`);
  el.classList.add("is-revealed");

  let cleaned = false;
  const cleanup = (): void => {
    if (cleaned) return;
    cleaned = true;
    el.classList.remove("scroll-reveal", "is-revealed");
    el.style.removeProperty("--reveal-delay");
  };

  const onTransitionEnd = (event: TransitionEvent): void => {
    if (event.target === el && event.propertyName === "opacity") {
      el.removeEventListener("transitionend", onTransitionEnd);
      cleanup();
    }
  };
  el.addEventListener("transitionend", onTransitionEnd);
  window.setTimeout(cleanup, delayMs + 750);
};

let projectsSectionEntered = false;

function revealVisibleCarouselCards(stagger = false): void {
  if (!projectTrack || !projectsSectionEntered) return;
  const trackRect = projectTrack.getBoundingClientRect();
  let slotIndex = 0;

  projectCards.forEach((card) => {
    if (card.hidden || !card.classList.contains("scroll-reveal") || card.classList.contains("is-revealed")) {
      return;
    }
    const cardRect = card.getBoundingClientRect();
    const inHorizontalView = cardRect.right > trackRect.left + 8 && cardRect.left < trackRect.right - 8;
    if (inHorizontalView) {
      const delay = stagger ? Math.min(slotIndex, 3) * 80 : 0;
      slotIndex += 1;
      window.requestAnimationFrame(() => revealElement(card, delay));
    }
  });
}

if (!prefersReducedMotion.matches && "IntersectionObserver" in window) {
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  const sectionsToReveal = Array.from(document.querySelectorAll<HTMLElement>("main > .section"));
  const projectsSectionEl = document.querySelector<HTMLElement>("#projects");

  const sectionObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          const target = entry.target as HTMLElement;
          observer.unobserve(target);
          revealElement(target, 0);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -48px 0px" },
  );

  sectionsToReveal.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top > viewportHeight * 0.92) {
      section.classList.add("scroll-reveal");
      sectionObserver.observe(section);
    }
  });

  if (projectTrack && projectsSectionEl) {
    const projectsAboveOrInView = projectsSectionEl.getBoundingClientRect().top <= viewportHeight * 0.92;

    if (projectsAboveOrInView) {
      projectsSectionEntered = true;
    } else {
      projectCards.forEach((card) => {
        card.classList.add("scroll-reveal");
      });

      const gridViewportObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
              projectsSectionEntered = true;
              observer.unobserve(entry.target);
              revealVisibleCarouselCards(true);
            }
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px -40px 0px" },
      );
      gridViewportObserver.observe(projectTrack);
    }

    const carouselCardObserver = new IntersectionObserver(
      (entries) => {
        if (!projectsSectionEntered) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const card = entry.target as HTMLElement;
            if (!card.hidden && card.classList.contains("scroll-reveal")) {
              revealElement(card, 0);
            }
          }
        });
      },
      { root: projectTrack, threshold: 0.12, rootMargin: "0px 16px 0px 16px" },
    );

    projectCards.forEach((card) => {
      if (card.classList.contains("scroll-reveal")) {
        carouselCardObserver.observe(card);
      }
    });
  }
}

/* GitHub & LeetCode Coding Activity Heatmap */
const githubContributionsRoot = document.querySelector<HTMLElement>("#githubContributionsRoot");
if (githubContributionsRoot) {
  createRoot(githubContributionsRoot).render(
    <StrictMode>
      <CodingActivityHeatmap />
    </StrictMode>,
  );
}
