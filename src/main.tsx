import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { inject } from '@vercel/analytics';
import { CodingActivityHeatmap } from './components/CodingActivityHeatmap';

// Initialize Vercel Web Analytics
inject();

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

interface ProjectDetails {
  title: string;
  dateLabel: string;
  techBadges: TechBadge[];
  description: string;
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
    highlights: [
      "Centralizes event timelines, fee tracking, and team task ownership across sprints.",
      "Integrates Firebase real-time sync and Gemini API assistance for planning milestones.",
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
    highlights: [
      "Built typed PostgreSQL + Drizzle ORM schemas for alumni profiles, mentorship requests, and placement drives.",
      "Implemented explainable mentor matching connecting students with alumni by domain and career goals.",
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
    highlights: [
      "Output: Live PWA deployed on Vercel with four working modules.",
      "Learned: Structuring a large framework-free app, offline storage via IndexedDB, and integrating Gemini AI into a real user flow.",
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
    highlights: [
      "Output: Working multi-role web platform with document approval workflows and real-time analytics delivered within the hackathon window.",
      "Learned: Modular Flask Blueprint backend architecture, role-based access control, and team collaboration under deadline.",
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
    highlights: [
      "Output: Working dashboard with live registers, net tax payable, and auto-generated GST reports.",
      "Learned: Translating real GST compliance rules into code and building an end-to-end OCR-to-report pipeline.",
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
    highlights: [
      "Implements RESTful create, read, update, and delete endpoints backed by PostgreSQL.",
      "Connects a React front-end directly to a Node.js + Express backend.",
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
const modalTitle = document.querySelector<HTMLElement>("#modalTitle");
const modalDate = document.querySelector<HTMLElement>("#modalDate");
const modalThumb = document.querySelector<HTMLImageElement>("#modalThumb");
const modalTech = document.querySelector<HTMLElement>("#modalTech");
const modalDesc = document.querySelector<HTMLElement>("#modalDesc");
const modalHighlights = document.querySelector<HTMLElement>("#modalHighlights");
const modalRepoLink = document.querySelector<HTMLAnchorElement>("#modalRepoLink");
const modalLiveLink = document.querySelector<HTMLAnchorElement>("#modalLiveLink");
const closeProjectModalBtn = document.querySelector<HTMLButtonElement>("#closeProjectModal");
const closeProjectSecondaryBtn = document.querySelector<HTMLButtonElement>("#modalCloseSecondary");

const closeProjectModal = (): void => {
  if (projectModal) projectModal.hidden = true;
};

document.querySelectorAll<HTMLButtonElement>(".proj-link-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.project ?? "";
    const project = PROJECTS[key];
    if (!project || !projectModal) return;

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
    if (modalRepoLink) modalRepoLink.href = project.repoUrl;
    if (modalLiveLink) {
      if (project.liveUrl) {
        modalLiveLink.href = project.liveUrl;
        modalLiveLink.hidden = false;
      } else {
        modalLiveLink.hidden = true;
      }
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

    projectModal.hidden = false;
    closeProjectModalBtn?.focus();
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

/* GitHub & LeetCode Coding Activity Heatmap */
const githubContributionsRoot = document.querySelector<HTMLElement>("#githubContributionsRoot");
if (githubContributionsRoot) {
  createRoot(githubContributionsRoot).render(
    <StrictMode>
      <CodingActivityHeatmap />
    </StrictMode>,
  );
}
