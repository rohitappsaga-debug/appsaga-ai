export type ProductFeatureGroup = {
  title: string;
  bullets: string[];
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status?: "live" | "coming_soon";
  liveUrl?: string;
  highlights: string[];
  featureGroups: ProductFeatureGroup[];
  techStack: {
    backend: string;
    frontend: string;
    database: string;
    aiIntegration: string;
    auth: string;
  };
};

export const products: Product[] = [
  {
    slug: "leadsaga",
    name: "LeadSaga",
    tagline: "AppSaga Sales & Lead Management CRM",
    status: "live",
    liveUrl: "https://lead.appsaga.io/",
    description:
      "An advanced lead management system and sales CRM for tracking prospects, managing pipelines, and analyzing sales performance. Built as a real-time business terminal to empower sales teams.",
    highlights: [
      "Interactive Kanban pipeline board for visual deal tracking",
      "AI-powered lead scoring and customer profiling",
      "Real-time activity log and contact timeline",
      "Advanced analytics dashboard with performance reports",
    ],
    featureGroups: [
      {
        title: "Lead & Pipeline Management",
        bullets: [
          "Interactive pipeline stages with drag-and-drop lead sorting",
          "Detailed lead profiles with contact info, deal value, and source tracking",
          "Notes, tasks, and interaction history logging for each prospect",
          "Automated status updates and stage transition triggers",
        ],
      },
      {
        title: "Business Terminal UI",
        bullets: [
          "Modern glassmorphic dashboard design with optimized layout",
          "Smooth light/dark mode transitions with instant preference persistence",
          "Responsive desktop & mobile views for sales reps on the go",
          "Real-time notifications and toasts for system actions",
        ],
      },
      {
        title: "AI-Powered Insights",
        bullets: [
          "Automated lead scoring based on company size, industry, and activity",
          "AI draft generator for personalized follow-up emails",
          "Smart summary of client interactions and touchpoints",
        ],
      },
      {
        title: "Analytics & Reports",
        bullets: [
          "Visual charts showing lead conversion rates and revenue pipeline",
          "Filterable reports by date range, owner, and source",
          "Exportable data formats for deep offline analysis",
        ],
      },
    ],
    techStack: {
      backend: "Laravel 11",
      frontend: "Laravel Livewire 3 + Alpine.js + Tailwind CSS",
      database: "PostgreSQL",
      aiIntegration: "Google Gemini 2.5 Flash API (optional)",
      auth: "Laravel built-in authentication",
    },
  },
  {
    slug: "snapai",
    name: "SnapFlow AI",
    tagline: "Live Event Photo Delivery & Client Selection Platform",
    status: "live",
    liveUrl: "https://snapai.appsaga.io",
    description:
      "A live photo sharing and gallery management platform for wedding and event photographers. Supports instant camera FTP uploads, QR-code based guest access, and automated client selection exports.",
    highlights: [
      "Instant camera FTP & drag-and-drop live uploading",
      "QR-code based instant guest photo sharing",
      "AI-powered face search and photo metadata tagging",
      "Client favorites, comments, and selection ZIP exporter",
    ],
    featureGroups: [
      {
        title: "Live Gallery Delivery",
        bullets: [
          "QR codes for guests to instantly open mobile-friendly galleries",
          "Real-time WebSocket updates adding photos without page reloads",
          "Custom branded gallery layouts tailored to each event",
          "Optimized CDN caching for fast loading of high-res images",
        ],
      },
      {
        title: "Ingestion & Upload Workflows",
        bullets: [
          "Camera FTP integration for direct wireless upload during events",
          "Batch drag-and-drop web uploader with auto-retry",
          "Background metadata scanning and image processing pipeline",
        ],
      },
      {
        title: "AI & Smart Search",
        bullets: [
          "Face matching search to help guests find their photos in seconds",
          "Gemini-powered image tagging for automatic category filters",
          "Smart duplicate detection and blur filtering",
        ],
      },
      {
        title: "Collaboration & Selection",
        bullets: [
          "Dedicated client review mode with favorites and comments",
          "ZIP export tool for final photo selections and feedback",
          "Custom download permission levels for hosts and guests",
        ],
      },
    ],
    techStack: {
      backend: "Laravel 11",
      frontend: "Laravel Flux UI + Tailwind CSS",
      database: "MySQL",
      aiIntegration: "Google Gemini 2.5 Flash + Face Search API",
      auth: "Laravel built-in authentication",
    },
  },
  {
    slug: "clinicsaga",
    name: "ClinicSaga",
    tagline: "Clinic Queue & Patient Flow Management System",
    status: "live",
    liveUrl: "https://healthcare.appsaga.io/",
    description:
      "A real-time clinic queue and patient flow management system. Streamlines reception check-ins, doctor queues, and digital token displays so patients wait smarter and staff move faster.",
    highlights: [
      "Real-time digital token display and live status updates",
      "Doctor dashboard for managing active consultations",
      "Reception terminal for swift patient check-in and triage",
      "Optimized for lobby screen displays and tablet interfaces",
    ],
    featureGroups: [
      {
        title: "Live Queue Management",
        bullets: [
          "Dynamic token generation with patient category classification",
          "Live status displays showing active numbers in real-time",
          "Customizable call-out notifications for the next patient",
          "Multi-doctor and multi-department queue routing support",
        ],
      },
      {
        title: "Reception & Admin Terminal",
        bullets: [
          "Quick patient registration and basic triage forms",
          "Appointment validation and check-in synchronization",
          "Staff dashboard for tracking patient wait times and clinic bottlenecks",
        ],
      },
      {
        title: "Doctor Consulting Dashboard",
        bullets: [
          "Single-click button to call next patient in line",
          "Patient history outline and session consultation status tracking",
          "Integrated notes log for recording clinical assessments",
        ],
      },
      {
        title: "System & Livewire UI",
        bullets: [
          "Clean, modern clinic-optimized UI layout using Tailwind CSS",
          "Optimized for tablet, desktop, and public lobby screen views",
          "Real-time websocket connection for zero-latency queue changes",
        ],
      },
    ],
    techStack: {
      backend: "Laravel 11",
      frontend: "Laravel Livewire 3 + Alpine.js + Tailwind CSS",
      database: "PostgreSQL",
      aiIntegration: "None",
      auth: "Laravel built-in authentication",
    },
  },
  {
    slug: "testcreator",
    name: "TestCreator",
    tagline: "AppSaga Intern Practical Test Application",
    status: "coming_soon",
    description:
      "A comprehensive web application built with Laravel 12 for managing technical practical tests for interns. Includes a secure admin panel, timed tests for interns, and an AI-powered scoring system.",
    highlights: [
      "Secure admin panel with full test/question management",
      "Timed intern tests with auto-block on expiry",
      "File uploads for .txt submissions",
      "AI-powered scoring + feedback (Gemini 2.5 Flash)",
    ],
    featureGroups: [
      {
        title: "Authentication & Authorization",
        bullets: [
          "Admin role: create/edit/delete tests and questions; view and score submissions",
          "Intern role: view assigned tests, take timed tests, and submit work",
          "Role-based access control with middleware protection",
        ],
      },
      {
        title: "Admin Panel",
        bullets: [
          "Dashboard: overview of active tests, pending submissions, and recent activity",
          "Test management: full CRUD for practical tests",
          "Question management: create and manage questions per test",
          "Submission review: view submitted files and trigger AI scoring",
        ],
      },
      {
        title: "Intern Interface",
        bullets: [
          "Test list: view available tests with details",
          "Real-time countdown timer during test",
          "Clear question display",
          "File upload for .txt submissions",
          "Automatic submission blocking when time expires",
        ],
      },
      {
        title: "AI Scoring System",
        bullets: [
          "Gemini 2.5 Flash integration for automated code evaluation",
          "Intelligent scoring comparing submitted code with expected answers",
          "Detailed feedback with correctness assessment",
          "Structured JSON response parsing with numerical score + explanations",
        ],
      },
    ],
    techStack: {
      backend: "Laravel 12",
      frontend: "Laravel Blade + Tailwind CSS",
      database: "SQLite (configurable for MySQL/PostgreSQL)",
      aiIntegration: "Google Gemini 2.5 Flash API",
      auth: "Laravel built-in authentication",
    },
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}


