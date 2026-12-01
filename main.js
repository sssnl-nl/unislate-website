// ==========================================================================
// UNISLATE — UNIFIED CLIENT-SIDE ENGINE (main.js)
// All site scripts unified into a single performant, consolidated module:
//   - Site Animation Loader (Framer style with instant 0ms FOUC guard)
//   - Fluted Glass Liquid Chrome WebGL Engine
//   - Blog Listing Controller (Category tabs, search, dynamic card generation)
//   - Blog Detail Controller (Related posts, social shares, clipboard copy)
//   - Global Navigation, Technical Frame Rays, Footer SVG & Interactive Systems
// ==========================================================================
import { isValidPhoneNumber } from 'libphonenumber-js';
import { initStorytellingScroll } from './storytelling.js';
import { initInteractiveGridPattern } from './interactive-grid.js';
import { initHeroCurvedCarousel } from './hero-curved-carousel.js';
import { showcaseProductsData } from './product-showcase-data.js';
export { showcaseProductsData };
// =============================================================================
// SECTION: Blog CMS Data Repository & Query Utilities
// =============================================================================
export const BLOG_CATEGORIES = ['All', 'Automation', 'AI Agent', 'Workflow'];

export const BLOG_POSTS = [
  {
    slug: 'how-to-design-scalable-multi-step-workflows-across-your-organization',
    title: 'How to Design Scalable Multi-Step Workflows Across Your Organization',
    category: 'Automation',
    description: 'Multi-step workflows become bottlenecks without scalable architecture.',
    author: 'Adelaide de Saint',
    authorRole: 'Product Operations',
    date: 'October 10, 2026',
    readTime: '5 min read',
    image: '/assets/blogs/blog-workflows.png',
    bodyImage: '/assets/blogs/blog-workflow-body.png',
    sections: [
      {
        heading: 'Start with the handoffs, not the tools',
        body: "Most multi-step workflows slow down at the handoffs: an approval waiting in someone's inbox, a spreadsheet passed between teams, a status nobody updates. Before automating anything, map where work changes hands and where it waits. Those points, not the individual tasks, decide how fast the whole process can move as volume grows."
      },
      {
        heading: 'Build each step to stand on its own',
        body: 'A workflow scales when every step has a clear input, a clear output and an owner. If a step can be retried without side effects, it can also be automated safely. Keep business rules such as thresholds, routing and approval limits in one place, so changing a policy means editing one rule rather than ten flows.'
      },
      {
        heading: 'Let AI handle the routine, keep people on exceptions',
        body: 'AI agents are well suited to the repetitive middle of a workflow: reading documents, matching records and drafting summaries. Anything that falls outside the rules should go to a person with the context attached, so the exception is resolved in minutes instead of rediscovered days later.'
      },
      {
        heading: 'Measure the flow, not just the output',
        body: 'Track how long items wait between steps, how often they are sent back, and which rules trigger most. Those numbers show where the next bottleneck will appear, long before the team feels it.'
      }
    ]
  },
  {
    slug: 'complex-workflows-need-structure-to-remain-fast',
    title: 'Complex workflows need structure to remain fast.',
    category: 'AI Agent',
    description: 'How to Build Efficient Multi-Step Workflows for Growing Organizations',
    author: 'Adelaide de Saint',
    authorRole: 'Product Operations',
    date: 'October 08, 2026',
    readTime: '6 min read',
    image: '/assets/blogs/blog-ai-agent-1.png',
    bodyImage: '/assets/blogs/blog-workflow-body.png',
    sections: [
      {
        heading: 'Establish clear operational ownership',
        body: 'When workflows cross department lines, accountability often blurs. Ensure every stage of the pipeline has a single accountable owner who understands both the operational inputs and downstream dependencies.'
      },
      {
        heading: 'Decouple logic from execution channels',
        body: 'Hardcoding notification logic or approvals directly into tools makes maintenance unsustainable. Centralize workflow parameters so business rules can adapt without rewriting core execution logic.'
      },
      {
        heading: 'Use automated checkpoints for validation',
        body: 'Integrate proactive status checks and validation gates at transition points. Catching anomalies early prevents cascading delays across interrelated operational streams.'
      },
      {
        heading: 'Continual pipeline refactoring',
        body: 'Treat workflows as dynamic assets. Regular inspection of throughput velocities highlights compounding friction points before they impact delivery timelines.'
      }
    ]
  },
  {
    slug: 'connected-processes-become-difficult-without-clear-systems',
    title: 'Connected processes become difficult without clear systems.',
    category: 'Workflow',
    description: 'How to Optimize Connected Workflows Across Your Entire Organization',
    author: 'Adelaide de Saint',
    authorRole: 'Product Operations',
    date: 'October 05, 2026',
    readTime: '4 min read',
    image: '/assets/blogs/blog-connected-systems.png',
    bodyImage: '/assets/blogs/blog-workflow-body.png',
    sections: [
      {
        heading: 'Map the interconnected data layer',
        body: 'Connected workflows depend on consistent data contracts. When disparate tools define records differently, handoffs degrade into manual reconciliation.'
      },
      {
        heading: 'Eliminate invisible side channels',
        body: 'Side-channel communications like direct messages and ad-hoc spreadsheets conceal workflow status. Standardize tracking in a single source of truth.'
      },
      {
        heading: 'Establish automated escalation paths',
        body: 'Define clear escalation thresholds for stalled processes so bottlenecks trigger automated notifications before deadlines are breached.'
      },
      {
        heading: 'Review systemic throughput quarterly',
        body: 'Evaluate cross-functional process health systematically to prune redundant reviews and accelerate organizational momentum.'
      }
    ]
  },
  {
    slug: 'smart-automation-keeps-every-process-simple-and-scalable',
    title: 'Smart automation keeps every process simple and scalable.',
    category: 'Automation',
    description: 'How to Streamline Complex Workflows Without Slowing Your Team',
    author: 'Milo Vance',
    authorRole: 'Head of Automation',
    date: 'October 10, 2026',
    readTime: '5 min read',
    image: '/assets/blogs/blog-smart-automation.png',
    bodyImage: '/assets/blogs/blog-smart-automation-body.png',
    sections: [
      {
        heading: 'Automation should remove steps, not add them',
        body: 'Poorly planned automation often creates new work: alerts nobody reads, exceptions nobody owns, scripts only one engineer understands. Smart automation starts from the opposite goal, which is fewer steps, fewer handoffs and less to remember.'
      },
      {
        heading: 'Start with the highest-volume task',
        body: 'Pick the task your team repeats most often, such as matching transactions, routing invoices or compiling a weekly report. Automating one high-volume task usually returns more time than automating five rare ones, and it builds confidence for the next project.'
      },
      {
        heading: 'Use no-code flows with clear rules',
        body: 'Visual workflows built from triggers, conditions and actions are easy to read and easy to change. Keep conditions explicit, such as amounts above a limit or vendors not seen before, so everyone can see why an item was approved automatically or sent for review.'
      },
      {
        heading: 'Review the results every month',
        body: 'Check what share of items now completes automatically and which rules send the most work to people. Small adjustments to those rules keep the process simple as volumes and policies change.'
      }
    ]
  },
  {
    slug: 'growing-teams-need-workflows-built-for-flexibility',
    title: 'Growing teams need workflows built for flexibility.',
    category: 'AI Agent',
    description: 'How to Create Reliable Workflows That Scale With Demand',
    author: 'Adelaide de Saint',
    authorRole: 'Product Operations',
    date: 'September 22, 2026',
    readTime: '6 min read',
    image: '/assets/blogs/blog-growing-teams.png',
    bodyImage: '/assets/blogs/blog-workflow-body.png',
    sections: [
      {
        heading: 'Design for elastic throughput',
        body: 'Growth exposes rigid processes. Workflows must adapt seamlessly whether handling ten transactions a week or ten thousand a day.'
      },
      {
        heading: 'Standardize input schemas early',
        body: 'Inconsistent inputs are the primary cause of pipeline failures during expansion. Enforce strict, validated schemas at every ingest point.'
      },
      {
        heading: 'Delegate contextual tasks to AI agents',
        body: 'Leverage intelligent agents for document extraction, sentiment tagging, and routing categorization to maintain rapid response times.'
      },
      {
        heading: 'Cultivate a culture of continuous improvement',
        body: 'Empower process owners to iterate on operational steps as team size and operational scope expand.'
      }
    ]
  },
  {
    slug: 'better-systems-reduce-delays-across-daily-operations',
    title: 'Better systems reduce delays across daily operations.',
    category: 'Workflow',
    description: 'How to Structure Automated Workflows for Better Team Operations',
    author: 'Adelaide de Saint',
    authorRole: 'Product Operations',
    date: 'September 18, 2026',
    readTime: '4 min read',
    image: '/assets/blogs/blog-better-systems.png',
    bodyImage: '/assets/blogs/blog-workflow-body.png',
    sections: [
      {
        heading: 'Diagnose hidden operational drag',
        body: 'Delays rarely stem from individual speed; they accumulate in communication voids and asynchronous waiting periods.'
      },
      {
        heading: 'Implement transparent state visibility',
        body: 'Provide real-time visibility into process stages so stakeholders immediately understand where deliverables stand.'
      },
      {
        heading: 'Streamline handoff protocols',
        body: 'Replace messy document attachments with direct database links and unified state dashboards.'
      },
      {
        heading: 'Benchmark against velocity targets',
        body: 'Track cycle times across departments to identify recurring operational hurdles and prioritize tooling investments.'
      }
    ]
  },
  {
    slug: 'unified-workflows-help-teams-move-faster-together',
    title: 'Unified workflows help teams move faster together.',
    category: 'Automation',
    description: 'How to Improve Workflow Performance Across Multiple Teams',
    author: 'Adelaide de Saint',
    authorRole: 'Product Operations',
    date: 'September 12, 2026',
    readTime: '5 min read',
    image: '/assets/blogs/blog-unified-workflows.png',
    bodyImage: '/assets/blogs/blog-workflow-body.png',
    sections: [
      {
        heading: 'Break down cross-department silos',
        body: 'Shared workflows foster shared accountability. Connect finance, operations, and leadership within a cohesive ecosystem.'
      },
      {
        heading: 'Centralize audit and compliance logs',
        body: 'Ensure every approval, transaction, and state change is automatically recorded with verifiable lineage.'
      },
      {
        heading: 'Synchronize updates in real time',
        body: 'Eliminate stale data by triggering downstream events the instant antecedent steps complete.'
      },
      {
        heading: 'Empower autonomous team execution',
        body: 'With reliable workflows guarding guardrails, teams make swift, confident operational decisions without administrative gridlock.'
      }
    ]
  }
];

export function getPostBySlug(slug) {
  if (!slug) return null;
  const cleanSlug = slug.replace(/^\/blogs\/?/, '').replace(/\/$/, '');
  return BLOG_POSTS.find(p => p.slug === cleanSlug) || null;
}

export function getRelatedPosts(currentSlug, limit = 3) {
  const current = getPostBySlug(currentSlug);
  const otherPosts = BLOG_POSTS.filter(p => !current || p.slug !== current.slug);

  if (!current) return otherPosts.slice(0, limit);

  const sameCategory = otherPosts.filter(p => p.category === current.category);
  const differentCategory = otherPosts.filter(p => p.category !== current.category);

  return [...sameCategory, ...differentCategory].slice(0, limit);
}

export function filterPosts({ category = 'All', search = '' }) {
  const query = search.trim().toLowerCase();
  return BLOG_POSTS.filter(post => {
    const matchesCategory = category === 'All' || post.category.toLowerCase() === category.toLowerCase();
    const matchesSearch = !query ||
      post.title.toLowerCase().includes(query) ||
      post.description.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}


document.addEventListener('DOMContentLoaded', () => {
  // Centralised loader — runs only when required
  initLoader();
  initGlobalFramePerimeter();
  initUseCasesStickyScroll();
  initFAQAccordion();
  initCopyCLI();
  initMcpBinaryCanvas();
  initTypewriter();
  initCounters();
  initMobileNav();
  initProductDropdown();
  initGlassParallax();
  initFlutedGlass();
  initGlossyButtons();
  initExpandableTestimonials();
  initCapabilitiesSection();
  initPartnerLogosMarquee();
  initFooterWordmarkInteractive();
  initNavThemeTransition();
  initFeatureCardsAnimation();
  initAboutPage();
  initContactForm();
  initEmailComposerModal();
  initFaqQuestionModal();
  initHeroEditorial();
  initHeroCurvedCarousel();
  initStorytellingScroll();
  initInteractiveGridPattern();
  initScrollStepsTimeline();
  initProductShowcase();
  initBlogListing();
  initBlogDetail();
  initAskAiLinks();
});

export const UNISLATE_AI_QUERY = 'What is Unislate, who develops it, and what products and services does it offer?';

export function initAskAiLinks() {
  const encodedQuery = encodeURIComponent(UNISLATE_AI_QUERY);
  const providerUrls = {
    chatgpt: `https://chatgpt.com/?q=${encodedQuery}`,
    claude: `https://claude.ai/new?q=${encodedQuery}`,
    google: `https://www.google.com/search?q=${encodedQuery}`
  };

  document.querySelectorAll('.ask-ai-buttons .ai-provider-btn').forEach((link) => {
    const href = link.getAttribute('href') || '';
    if (href.includes('chatgpt.com')) {
      link.setAttribute('href', providerUrls.chatgpt);
    } else if (href.includes('claude.ai')) {
      link.setAttribute('href', providerUrls.claude);
    } else if (href.includes('google.com')) {
      link.setAttribute('href', providerUrls.google);
    }
  });
}

// ==========================================================================
// 0. Four-Product Editorial Showcase Section (Nolan Layout)
// ==========================================================================
export function initProductShowcase() {
  const grid = document.getElementById('productShowcaseGrid');
  if (!grid) return;
  // If the grid is empty, populate dynamically from showcaseProductsData
  if (grid.children.length === 0 && Array.isArray(showcaseProductsData)) {
    grid.innerHTML = showcaseProductsData.map(product => `
      <article class="product-showcase-item">
        <a href="${product.link}" class="product-showcase-card" aria-label="Explore ${product.name} — ${product.category}">
          <div class="product-card-visual">
            <img src="${product.image}" alt="${product.alt}" class="product-card-img" loading="lazy" width="1024" height="834">
          </div>
          <div class="product-card-meta">
            <h3 class="product-card-name">${product.name}</h3>
            <span class="product-card-category">${product.category}</span>
          </div>
        </a>
      </article>
    `).join('');
  }
}

// 1. Data-Driven Sticky Scroll Use Cases Experience
export const useCasesData = [
  {
    id: "hr-teams",
    category: "HR teams",
    headline: "Stop running HR across five tools.",
    description: "Forms, surveys, announcements and recognition live in one platform, so every message and response is easy to track.",
    ctaText: "EXPLORE FORMS & SURVEYS →",
    ctaLink: "/modules/forms-surveys",
    chipText: "Pulse survey sent · 78% responded · Live results",
    image: "/assets/hrms_usecase_hr_teams.jpg",
    alt: "HR teams forms, surveys and recognition live platform interface"
  },
  {
    id: "recruiters",
    category: "Recruiters",
    headline: "Spend time on candidates, not inboxes.",
    description: "Resumes are parsed instantly, applications flow in from your inbox, and scorecards keep every hiring decision consistent.",
    ctaText: "EXPLORE RECRUITMENT →",
    ctaLink: "/modules/recruitment",
    chipText: "Resume parsed · Scorecard ready · Move to interview",
    image: "/assets/hrms_usecase_recruiters.jpg",
    alt: "Recruitment candidate scorecards and resume parsing interface"
  },
  {
    id: "finance",
    category: "Finance",
    headline: "End the expense claim chase.",
    description: "Claims arrive with receipts, pass two-stage approval and reach reimbursement, with reconciliation and disputes handled in one audit-ready trail.",
    ctaText: "EXPLORE EXPENSE CLAIMS →",
    ctaLink: "/modules/expense-claims",
    chipText: "Claim #2041 approved · Reimbursement scheduled",
    image: "/assets/hrms_usecase_finance.jpg",
    alt: "Expense claim reimbursement workflow and two-stage approval audit trail"
  },
  {
    id: "managers",
    category: "Managers",
    headline: "Ship work without the status meetings.",
    description: "Kanban and Scrum boards, epics, sub-tasks and public intake forms keep every request and deliverable visible in one place.",
    ctaText: "EXPLORE PROJECT MANAGEMENT →",
    ctaLink: "/modules/project-management",
    chipText: "Sprint 14 planned · 6 epics · 32 sub-tasks",
    image: "/assets/hrms_usecase_managers.jpg",
    alt: "Kanban and Scrum sprint planning dashboard with epics and sub-tasks"
  },
  {
    id: "it-admin",
    category: "IT & Admin",
    headline: "Always know who holds what.",
    description: "A central asset register tracks custody, returns, transfers and exit recoveries, with every change recorded in the audit trail.",
    ctaText: "EXPLORE ASSET MANAGEMENT →",
    ctaLink: "/modules/asset-management",
    chipText: "Laptop assigned to Priya · Added to audit trail",
    image: "/assets/hrms_usecase_it_admin.jpg",
    alt: "Central asset register and custody tracking audit trail interface"
  }
];

export const lagnoraUseCasesData = [
  {
    id: "first-marriage",
    category: "First marriage",
    headline: "Starting your first chapter with clarity.",
    description: "For people who know they want marriage and want to meet others who feel the same, without the noise of swipe culture.",
    ctaText: "JOIN THE WAITLIST →",
    ctaLink: "/contact",
    chipText: "Intentional connections · Marriage-minded",
    image: "/assets/usecase_mna.png",
    alt: "Starting your first chapter with clarity - Lagnora"
  },
  {
    id: "a-new-chapter",
    category: "A new chapter",
    headline: "Another beginning, treated with respect.",
    description: "A new chapter deserves the same care. Meet people who approach it with respect and long-term intent.",
    ctaText: "JOIN THE WAITLIST →",
    ctaLink: "/contact",
    chipText: "Different paths · Shared intent",
    image: "/assets/usecase_banking.png",
    alt: "Another beginning, treated with respect - Lagnora"
  },
  {
    id: "family-involved",
    category: "Family-involved",
    headline: "Family in the room. Decision in your hands.",
    description: "Invite trusted relatives to support and suggest. You choose what they see, and the final call stays yours.",
    ctaText: "SEE HOW FAMILY JOINS →",
    ctaLink: "#howItWorks",
    chipText: "Family invited · You decide",
    image: "/assets/usecase_insurance.png",
    alt: "Family in the room. Decision in your hands - Lagnora"
  },
  {
    id: "across-cultures",
    category: "Across cultures",
    headline: "Different roots. Common ground.",
    description: "South Asia is many cultures. Lagnora is built with cultural context, so differences become conversations rather than obstacles.",
    ctaText: "JOIN THE WAITLIST →",
    ctaLink: "/contact",
    chipText: "Made for South Asians in Europe",
    image: "/assets/usecase_pharma.png",
    alt: "Different roots. Common ground - Lagnora"
  },
  {
    id: "across-europe",
    category: "Across Europe",
    headline: "From Amsterdam to Berlin and beyond.",
    description: "Wherever you live in Europe, meet people who share your intent and understand your context.",
    ctaText: "READ THE GUIDES →",
    ctaLink: "/blogs",
    chipText: "Built for Europe · Privacy-conscious",
    image: "/assets/usecase_tech.png",
    alt: "From Amsterdam to Berlin and beyond - Lagnora"
  }
];

export const scanduroUseCasesData = [
  {
    id: "restaurants",
    category: "Restaurants",
    headline: "Reprint the menu, never the code.",
    description: "Update menus and ordering links behind the same printed code, so table cards and posters outlast every price change.",
    ctaText: "SEE QR MENUS →",
    ctaLink: "/contact",
    chipText: "Menu updated · Same printed code",
    image: "/assets/scanduro_usecase_restaurants.jpg",
    alt: "Reprint the menu, never the code - Scanduro"
  },
  {
    id: "packaging",
    category: "Packaging",
    headline: "A label that outlives the campaign.",
    description: "Packaging runs for years. Point labels at a link you can update, and verify the code before a single unit is printed.",
    ctaText: "SEE PACKAGING USE CASES →",
    ctaLink: "/contact",
    chipText: "Verified before press · Link live",
    image: "/assets/scanduro_usecase_packaging.jpg",
    alt: "A label that outlives the campaign - Scanduro"
  },
  {
    id: "marketing-teams",
    category: "Marketing teams",
    headline: "Campaigns that stay current in print.",
    description: "Swap landing pages after launch and see which printed pieces get scanned, with no scan cookies.",
    ctaText: "START FREE →",
    ctaLink: "/contact",
    chipText: "Destination updated · Scans counted",
    image: "/assets/scanduro_usecase_marketing.jpg",
    alt: "Campaigns that stay current in print - Scanduro"
  },
  {
    id: "agencies",
    category: "Agencies",
    headline: "Hand over print that keeps working.",
    description: "Manage codes across clients on plans that scale from free to agency volume.",
    ctaText: "VIEW PRICING →",
    ctaLink: "/contact",
    chipText: "Client codes · Agency volume",
    image: "/assets/scanduro_usecase_agencies.jpg",
    alt: "Hand over print that keeps working - Scanduro"
  },
  {
    id: "developers",
    category: "Developers",
    headline: "QR codes as an API call.",
    description: "Create and manage codes and short links programmatically through Scanduro's developer API.",
    ctaText: "EXPLORE THE API →",
    ctaLink: "/contact",
    chipText: "Short link created · API",
    image: "/assets/scanduro_usecase_developers.jpg",
    alt: "QR codes as an API call - Scanduro"
  }
];

export const formsUseCasesData = [
  {
    id: "team-requests",
    category: "Team requests",
    headline: "Replace the email thread with one form.",
    description: "Collect requests in a consistent format, so nothing hides in a long inbox.",
    ctaText: "START BUILDING →",
    ctaLink: "/contact",
    chipText: "Request submitted · Added to responses",
    image: "/assets/forms_usecase_team_requests.jpg",
    alt: "Replace the email thread with one form - Forms"
  },
  {
    id: "events",
    category: "Events",
    headline: "Sign-ups without the spreadsheet scramble.",
    description: "Gather registrations and details in one place and keep the list organised as it grows.",
    ctaText: "START BUILDING →",
    ctaLink: "/contact",
    chipText: "Registration received · In your view",
    image: "/assets/forms_usecase_events.jpg",
    alt: "Sign-ups without the spreadsheet scramble - Forms"
  },
  {
    id: "feedback",
    category: "Feedback",
    headline: "Ask once. Hear from everyone.",
    description: "Share a feedback form anywhere your audience is and read the answers side by side.",
    ctaText: "START BUILDING →",
    ctaLink: "/contact",
    chipText: "New response · Organised view",
    image: "/assets/forms_usecase_feedback.jpg",
    alt: "Ask once. Hear from everyone - Forms"
  },
  {
    id: "applications",
    category: "Applications",
    headline: "Applications in a consistent format.",
    description: "Ask every applicant the same questions and review the answers together.",
    ctaText: "START BUILDING →",
    ctaLink: "/contact",
    chipText: "Application received · In your view",
    image: "/assets/forms_usecase_applications.jpg",
    alt: "Applications in a consistent format - Forms"
  },
  {
    id: "customer-enquiries",
    category: "Customer enquiries",
    headline: "Enquiries that arrive with the details you need.",
    description: "Collect the right information up front, so the first reply can be the useful one.",
    ctaText: "START BUILDING →",
    ctaLink: "/contact",
    chipText: "Enquiry submitted · Organised",
    image: "/assets/forms_usecase_enquiries.jpg",
    alt: "Enquiries that arrive with the details you need - Forms"
  }
];

export const esynedUseCasesData = [
  {
    id: "signing-a-form",
    category: "Signing a form",
    headline: "Sign it yourself, without printing it.",
    description: "Draw your signature, place it on the PDF and download it with no watermark. Free, with no card.",
    ctaText: "TRY FREE PDF TOOLS →",
    ctaLink: "/contact",
    chipText: "Signature placed · Downloaded",
    image: "/assets/esyned_usecase_sign_yourself.jpg",
    alt: "Sign it yourself without printing - Esyned"
  },
  {
    id: "freelancers",
    category: "Freelancers",
    headline: "Send proposals. Get them signed.",
    description: "Pro adds 50 documents a month for e-signature, reusable templates, form filling, protection and OCR.",
    ctaText: "EXPLORE PRO →",
    ctaLink: "/contact",
    chipText: "Proposal sent · Awaiting signer",
    image: "/assets/esyned_usecase_proposals.jpg",
    alt: "Send proposals and get them signed - Esyned"
  },
  {
    id: "teams",
    category: "Teams",
    headline: "Weekly agreements, one shared workspace.",
    description: "Business gives your team 150 documents a month, 3 team members, 50 templates, signing links on your own domain and API access.",
    ctaText: "EXPLORE BUSINESS →",
    ctaLink: "/contact",
    chipText: "Template used · Link on your domain",
    image: "/assets/esyned_usecase_teams.jpg",
    alt: "Weekly agreements in one shared workspace - Esyned"
  },
  {
    id: "high-volume",
    category: "High volume",
    headline: "Built for the volume.",
    description: "Scale covers 500 documents a month, up to 25 signers per request, 10 team members and up to 3 signing domains.",
    ctaText: "EXPLORE SCALE →",
    ctaLink: "/contact",
    chipText: "25 signers · Signing order set",
    image: "/assets/esyned_usecase_volume.jpg",
    alt: "Built for high volume e-signatures - Esyned"
  },
  {
    id: "proposals-applications",
    category: "Proposals & applications",
    headline: "Assemble it. Sign it. Send it on.",
    description: "Combine a brief, scope and agreement into one clean PDF, then collect signatures and keep the completed document.",
    ctaText: "START FREE →",
    ctaLink: "/contact",
    chipText: "Three files · One PDF",
    image: "/assets/esyned_usecase_assemble.jpg",
    alt: "Assemble proposals and send for signature - Esyned"
  }
];

function initUseCasesStickyScroll() {
  const tabsList = document.getElementById('useCasesTabsList');
  const panelsContainer = document.getElementById('useCasesPanelsContainer');
  const rulerWrap = document.getElementById('useCasesRulerWrap');
  const rulerTrack = document.getElementById('useCasesRulerTrack');
  const ticksContainer = document.getElementById('useCasesRulerTicks');
  const hoverTick = document.getElementById('useCasesRulerHoverTick');
  const needle = document.getElementById('useCasesRulerNeedle');
  const hitZonesContainer = document.getElementById('useCasesRulerHitZones');

  if (!tabsList || !panelsContainer || !rulerWrap || !rulerTrack) return;

  const isForms = window.location.pathname.includes('forms') ||
    document.body.dataset.page === 'forms' ||
    panelsContainer.dataset.product === 'forms';
  const isScanduro = window.location.pathname.includes('scanduro') ||
    document.body.dataset.page === 'scanduro' ||
    panelsContainer.dataset.product === 'scanduro';
  const isLagnora = window.location.pathname.includes('lagnora') ||
    document.body.dataset.page === 'lagnora' ||
    panelsContainer.dataset.product === 'lagnora';
  const isEsyned = window.location.pathname.includes('esyned') ||
    document.body.dataset.page === 'esyned' ||
    panelsContainer.dataset.product === 'esyned';
  const data = isEsyned ? esynedUseCasesData : (isForms ? formsUseCasesData : (isScanduro ? scanduroUseCasesData : (isLagnora ? lagnoraUseCasesData : useCasesData)));
  if (!data.length) return;

  const N = data.length;
  const Ho = data.length; // Number of category columns
  const Xo = 303;     // Total tick marks across 3 viewport widths on track
  const Zo = 102;     // Tick intervals per single viewport width (101 divisions)
  const Qo = 101;     // Center tick index (Qo = Math.floor(Xo / 3))

  let activeIndex = 0;
  let hoveredIndex = null;
  let currentWidth = 0;
  let tickSpacing = 0;

  // 1. Render Navigation Category Buttons
  tabsList.innerHTML = data.map((item, index) => `
    <button type="button" class="usecase-tab-btn ${index === 0 ? 'active' : ''}" data-index="${index}" id="usecase-tab-${item.id}" role="tab" aria-selected="${index === 0 ? 'true' : 'false'}" aria-controls="usecase-panel-${item.id}" tabindex="${index === 0 ? '0' : '-1'}">
      ${item.category}
    </button>
  `).join('');

  // 2. Render Ruler Hit Zones for direct ruler interaction
  if (hitZonesContainer) {
    hitZonesContainer.innerHTML = data.map((item, index) => `
      <span class="use-cases-ruler-zone" data-index="${index}" aria-label="${item.category} ruler zone" role="presentation"></span>
    `).join('');
  }

  // 3. Render Unified Coordinated Panels with Tabpanel Semantics
  panelsContainer.innerHTML = data.map((item, index) => `
    <div class="usecase-panel ${index === 0 ? 'active' : ''}" id="usecase-panel-${item.id}" role="tabpanel" aria-labelledby="usecase-tab-${item.id}" tabindex="0">
      <div class="usecase-panel-grid">
        <div class="usecase-text-col">
          <h3 class="usecase-card-headline">${item.headline}</h3>
          <p class="usecase-card-desc">${item.description}</p>
          <a href="${item.ctaLink}" class="usecase-explore-btn">
            <span class="usecase-explore-btn-inner">${item.ctaText}</span>
          </a>
        </div>
        <div class="usecase-visual-col">
          <img src="${item.image}" alt="${item.alt}" class="usecase-visual-img" loading="lazy">
        </div>
      </div>
    </div>
  `).join('');

  const tabButtons = tabsList.querySelectorAll('.usecase-tab-btn');
  const panels = panelsContainer.querySelectorAll('.usecase-panel');
  const hitZones = hitZonesContainer ? hitZonesContainer.querySelectorAll('.use-cases-ruler-zone') : [];

  // 4. Render Ruler Track Ticks & Dimensions
  function setupRulerTrack() {
    const le = rulerWrap.clientWidth;
    if (!le) return;
    currentWidth = le;
    tickSpacing = le / (Zo - 1);
    const ue = Math.round(Qo * tickSpacing);

    rulerTrack.style.left = `-${le}px`;
    rulerTrack.style.width = `${le * 3}px`;

    if (needle) {
      needle.style.left = `${ue}px`;
    }

    if (ticksContainer) {
      let ticksHtml = '';
      for (let t = 0; t < Xo; t++) {
        const x = Math.round(t * tickSpacing);
        ticksHtml += `<span class="usecase-ruler-tick" style="left: ${x}px;"></span>`;
      }
      ticksContainer.innerHTML = ticksHtml;
    }
  }

  // 5. Update Hover Tick (Supporting Ruler Indicator)
  function updateHoverTick() {
    if (!hoverTick) return;
    const isMobile = window.innerWidth <= 746;
    if (isMobile || hoveredIndex === null || hoveredIndex === activeIndex || !currentWidth || !tickSpacing) {
      hoverTick.style.opacity = '0';
      return;
    }

    const activeTab = tabButtons[activeIndex];
    const hoverTab = tabButtons[hoveredIndex];

    let deltaX;
    if (activeTab && hoverTab && activeTab.offsetWidth && hoverTab.offsetWidth) {
      const activeCenter = activeTab.offsetLeft + activeTab.offsetWidth / 2;
      const hoverCenter = hoverTab.offsetLeft + hoverTab.offsetWidth / 2;
      deltaX = hoverCenter - activeCenter;
    } else {
      deltaX = (hoveredIndex - activeIndex) * (currentWidth / Ho);
    }

    const tickOffset = Math.round(deltaX / tickSpacing);
    const hoverLeft = Math.round((Qo + tickOffset) * tickSpacing);

    hoverTick.style.left = `${hoverLeft}px`;
    hoverTick.style.opacity = '1';
  }

  // 6. Update Ruler Track Translation (Synchronized 900ms movement)
  function updateRuler(index, animated = true) {
    if (!rulerTrack || !currentWidth) return;
    const isMobile = window.innerWidth <= 746;
    const ue = Math.round(Qo * tickSpacing);

    let de;
    const tab = tabButtons[index];
    if (isMobile) {
      de = currentWidth / 2;
    } else if (tab && tab.offsetWidth) {
      de = tab.offsetLeft + tab.offsetWidth / 2;
    } else {
      de = currentWidth * (0.1 + index / Ho);
    }

    const fe = Math.round(de + currentWidth - ue);

    if (animated) {
      rulerTrack.style.transition = 'transform 900ms cubic-bezier(0.22, 1, 0.36, 1)';
    } else {
      rulerTrack.style.transition = 'none';
    }

    rulerTrack.style.transform = `translate3d(${fe}px, 0px, 0px)`;
    updateHoverTick();
  }

  // 7. Synchronized Active Category Selection
  function setActiveUseCase(index) {
    if (index === activeIndex || index < 0 || index >= N) return;
    activeIndex = index;

    tabButtons.forEach((btn, idx) => {
      const isActive = idx === activeIndex;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach((panel, idx) => {
      panel.classList.toggle('active', idx === activeIndex);
    });

    updateRuler(activeIndex, true);

    if (window.innerWidth <= 746) {
      tabButtons[activeIndex]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  // 8. Tab Click & Pointer Hover Events
  tabButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      setActiveUseCase(idx);
    });
    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' || e.pointerType === '') {
        hoveredIndex = idx;
        updateHoverTick();
      }
    });
    btn.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' || e.pointerType === '') {
        hoveredIndex = null;
        updateHoverTick();
      }
    });
  });

  // 9. Ruler Hit Zones Click & Pointer Hover Events
  hitZones.forEach((zone, idx) => {
    zone.addEventListener('click', () => {
      setActiveUseCase(idx);
    });
    zone.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' || e.pointerType === '') {
        hoveredIndex = idx;
        updateHoverTick();
      }
    });
    zone.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' || e.pointerType === '') {
        hoveredIndex = null;
        updateHoverTick();
      }
    });
  });

  // 10. Accessible Keyboard Navigation (ArrowLeft, ArrowRight, Home, End)
  tabsList.addEventListener('keydown', (e) => {
    let nextIndex = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (activeIndex + 1) % N;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (activeIndex - 1 + N) % N;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = N - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveUseCase(nextIndex);
      tabButtons[nextIndex]?.focus({ preventScroll: true });
    }
  });

  // 11. Navbar Dropdown Synchronization
  document.querySelectorAll('.dropdown-item[data-case-target]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetCase = link.getAttribute('data-case-target');
      const idx = data.findIndex(item => item.id === targetCase);
      if (idx !== -1 && tabButtons[idx]) {
        setActiveUseCase(idx);
        const section = document.getElementById('useCases');
        if (section) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // 12. Robust Resize Handling via ResizeObserver
  function handleResize() {
    setupRulerTrack();
    updateRuler(activeIndex, false);
  }

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => {
      requestAnimationFrame(handleResize);
    });
    ro.observe(rulerWrap);
  }

  window.addEventListener('resize', handleResize);

  // Initial immediate and delayed pass to guarantee accurate layout measurements
  setupRulerTrack();
  updateRuler(0, false);
  setTimeout(() => {
    handleResize();
  }, 80);
}

// ==========================================================================
// Scroll Steps Timeline Component (Scroll-driven process progression)
// Reference: https://scrollstepstimeline.framer.website/
// ==========================================================================
function initScrollStepsTimeline() {
  const timeline = document.getElementById('scrollStepsTimeline');
  if (!timeline) return;

  const track = timeline.querySelector('.timeline-progress-line-active');
  const items = Array.from(timeline.querySelectorAll('.scroll-step-item'));
  const circles = items.map(item => item.querySelector('.scroll-step-circle'));

  if (!items.length || !track) return;

  let ticking = false;

  function updateTimeline() {
    // Reference component uses activeViewportOffset = 0.5 (center of viewport)
    const triggerY = window.innerHeight * 0.5;
    const firstCircle = circles[0];
    const lastCircle = circles[circles.length - 1];

    if (!firstCircle || !lastCircle) return;

    const firstRect = firstCircle.getBoundingClientRect();
    const lastRect = lastCircle.getBoundingClientRect();

    // Distance between first circle center and last circle center
    const totalDistance = lastRect.top - firstRect.top;

    if (totalDistance > 0) {
      // Fraction of line from first circle center to trigger point
      const currentProgress = (triggerY - firstRect.top) / totalDistance;
      const clampedProgress = Math.min(1, Math.max(0, currentProgress));
      track.style.transform = `scaleY(${clampedProgress})`;
    } else {
      track.style.transform = 'scaleY(0)';
    }

    // Update each step item active state
    items.forEach((item, index) => {
      const circle = circles[index];
      if (!circle) return;
      const rect = circle.getBoundingClientRect();
      const circleCenter = rect.top + rect.height * 0.5;

      // Step activates when its center has reached or passed trigger point
      const isActive = circleCenter <= triggerY + 12;

      // Ensure step 1 stays active when user has scrolled to the timeline section
      const shouldBeActive = isActive || (index === 0 && firstRect.top <= window.innerHeight * 0.7);

      item.classList.toggle('is-active', shouldBeActive);
    });

    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateTimeline);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // Initial updates
  updateTimeline();
  setTimeout(updateTimeline, 100);
}

// 2. Global Reusable FAQ Accordion Component
function initFAQAccordion() {
  const lists = document.querySelectorAll('.faq-list');
  if (!lists.length) return;

  lists.forEach(list => {
    const items = list.querySelectorAll('.faq-item');
    const buttons = list.querySelectorAll('.faq-question-btn');

    items.forEach((item, index) => {
      const questionBtn = item.querySelector('.faq-question-btn');
      if (!questionBtn) return;

      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all other items in this FAQ section
        items.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherBtn = otherItem.querySelector('.faq-question-btn');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        // Toggle current item
        if (isActive) {
          item.classList.remove('active');
          questionBtn.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('active');
          questionBtn.setAttribute('aria-expanded', 'true');
        }
      });

      // Accessible keyboard navigation
      questionBtn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const nextIdx = (index + 1) % buttons.length;
          buttons[nextIdx].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          const prevIdx = (index - 1 + buttons.length) % buttons.length;
          buttons[prevIdx].focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          buttons[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          buttons[buttons.length - 1].focus();
        }
      });
    });
  });
}

// 3. Copy Claude MCP CLI Command
function initCopyCLI() {
  const copyBtn = document.getElementById('copyMcpBtn');
  const cmdText = 'claude mcp add unislate --transport http https://api.unislate.com/mcp';

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(cmdText).then(() => {
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = `
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#adff30" stroke-width="2.5">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span style="color:#adff30">Copied!</span>
        `;
        setTimeout(() => {
          copyBtn.innerHTML = originalText;
        }, 2200);
      }).catch(err => {
        console.error('Clipboard copy failed:', err);
      });
    });
  }
}

// 3b. Binary Matrix Stream Background for MCP & API Column
function initMcpBinaryCanvas() {
  const canvas = document.getElementById('mcpBinaryCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = window.devicePixelRatio || 1;
  let animationId = null;
  let isVisible = true;

  const charSize = 13.5;
  let cols = 0;
  let rows = 0;
  let grid = [];

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    if (width === 0 || height === 0) return;

    dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    cols = Math.ceil(width / charSize);
    rows = Math.ceil(height / (charSize * 1.35));

    grid = [];
    for (let r = 0; r < rows; r++) {
      const row = [];
      for (let c = 0; c < cols; c++) {
        row.push({
          char: Math.random() > 0.5 ? '1' : '0',
          baseAlpha: 0.022 + Math.random() * 0.045,
          phase: Math.random() * Math.PI * 2,
          speed: 0.2 + Math.random() * 0.4
        });
      }
      grid.push(row);
    }
  }

  resize();

  function render(time) {
    if (!isVisible) return;
    const elapsed = time * 0.001;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);
    ctx.font = '9.5px "JetBrains Mono", monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const rowHeight = charSize * 1.35;
    for (let r = 0; r < rows; r++) {
      const y = r * rowHeight + rowHeight / 2;
      for (let c = 0; c < cols; c++) {
        const x = c * charSize + charSize / 2;
        const cell = grid[r][c];

        const shimmer = Math.sin(elapsed * cell.speed + cell.phase);
        let alpha = cell.baseAlpha + shimmer * 0.012;
        if (alpha < 0.015) alpha = 0.015;

        if (Math.random() < 0.0006) {
          cell.char = cell.char === '1' ? '0' : '1';
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fillText(cell.char, x, y);
      }
    }
    ctx.restore();

    animationId = requestAnimationFrame(render);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animationId) {
          animationId = requestAnimationFrame(render);
        } else if (!isVisible && animationId) {
          cancelAnimationFrame(animationId);
          animationId = null;
        }
      });
    }, { threshold: 0.05 });
    observer.observe(canvas.parentElement || canvas);
  } else {
    animationId = requestAnimationFrame(render);
  }

  window.addEventListener('resize', () => {
    resize();
  }, { passive: true });
}

// 4. Interactive Typewriter & Visual Interactions for How It Works
function initTypewriter() {
  const target = document.getElementById('hiwQueryText') || document.getElementById('typewriterText');
  if (!target) return;

  const queries = [
    "How can we reduce our runway burn?",
    "What changed in spend this month?",
    "Show me unexpected cloud cost increases",
    "Compare Q3 revenue vs plan for EMEA"
  ];

  let queryIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;

  // Viewport-aware performance optimization
  const section = document.getElementById('howItWorks');
  if (section && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        isPaused = !entry.isIntersecting;
        const ring = document.getElementById('hiwOrbitRing');
        if (ring) {
          ring.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused';
        }
      });
    }, { threshold: 0.1 });
    observer.observe(section);
  }

  function typeStep() {
    if (isPaused) {
      setTimeout(typeStep, 350);
      return;
    }

    const currentQuery = queries[queryIndex];

    if (!isDeleting) {
      target.textContent = currentQuery.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === currentQuery.length) {
        isDeleting = true;
        setTimeout(typeStep, 2600);
        return;
      }
    } else {
      target.textContent = currentQuery.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        queryIndex = (queryIndex + 1) % queries.length;
        setTimeout(typeStep, 500);
        return;
      }
    }

    const typingSpeed = isDeleting ? 28 : 68;
    setTimeout(typeStep, typingSpeed);
  }

  typeStep();
}

// 5. Scroll-Triggered Animated Counters
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  let started = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        animateAllCounters();
      }
    });
  }, { threshold: 0.3 });

  const scaleSection = document.querySelector('.scale-section');
  if (scaleSection) observer.observe(scaleSection);

  function animateAllCounters() {
    counters.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const prefix = counter.getAttribute('data-prefix') || '';
      const suffix = counter.getAttribute('data-suffix') || '';
      const isFloat = counter.getAttribute('data-float') === 'true';

      let count = 0;
      const duration = 2000;
      const stepTime = 20;
      const totalSteps = duration / stepTime;
      const increment = target / totalSteps;

      const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
          count = target;
          clearInterval(timer);
        }
        counter.innerHTML = `${prefix}${isFloat ? count.toFixed(2) : Math.floor(count).toLocaleString()}<span>${suffix}</span>`;
      }, stepTime);
    });
  }
}

// 6. Mobile Nav Drawer Toggle & Expandable Products Submenu
function initMobileNav() {
  const hamburger = document.getElementById('hamburgerBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (!drawer || !hamburger) return;

  function openMenu() {
    drawer.classList.add('active');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    drawer.classList.remove('active');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    if (drawer.classList.contains('active')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('active')) {
      closeMenu();
      hamburger.focus();
    }
  });

  // Reset scroll lock if resized to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && drawer.classList.contains('active')) {
      closeMenu();
    }
  });

  // Populate/sync product submenu dynamically from desktop mega dropdown if empty
  const productsSubmenu = drawer.querySelector('#mobileProductsSubmenu');
  if (productsSubmenu) {
    const desktopMegaItems = document.querySelectorAll('.product-mega-dropdown .mega-nav-item');
    if (desktopMegaItems.length > 0 && productsSubmenu.children.length === 0) {
      desktopMegaItems.forEach(item => {
        const titleEl = item.querySelector('.roll-text-primary') || item.querySelector('.mega-nav-title');
        const title = titleEl ? titleEl.textContent.trim() : item.getAttribute('data-product');
        const href = item.getAttribute('href');
        if (title && href) {
          const subLink = document.createElement('a');
          subLink.href = href;
          subLink.className = 'mobile-submenu-link';
          subLink.textContent = title;
          productsSubmenu.appendChild(subLink);
        }
      });
    }
  }

  // Handle Products accordion toggle
  const productsGroup = drawer.querySelector('#mobileProductsGroup');
  const productsTrigger = drawer.querySelector('#mobileProductsTrigger');
  if (productsTrigger && productsGroup) {
    productsTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isExpanded = productsGroup.classList.toggle('expanded');
      productsTrigger.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
      if (productsSubmenu) {
        productsSubmenu.setAttribute('aria-hidden', isExpanded ? 'false' : 'true');
      }
    });
  }

  // Close mobile drawer on navigation link clicks (excluding accordion triggers)
  const navLinks = drawer.querySelectorAll('.mobile-nav-link:not(.mobile-nav-accordion-btn), .mobile-submenu-link, .btn-glossy');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });
}

// 6b. Product Mega Dropdown Accessibility, Dynamic Preview Switching & Click Toggle
function initProductDropdown() {
  const item = document.getElementById('productNavItem') || document.getElementById('companyNavItem');
  const trigger = document.getElementById('productNavTrigger') || document.getElementById('companyNavTrigger');
  if (!item || !trigger) return;

  const dropdown = item.querySelector('.product-mega-dropdown');
  const navItems = dropdown ? dropdown.querySelectorAll('.mega-nav-item') : [];
  const promoImgs = dropdown ? dropdown.querySelectorAll('.mega-promo-img') : [];
  const promoCard = document.getElementById('productPromoCard');
  const promoAction = document.getElementById('productPromoAction');
  const promoActionText = document.getElementById('productPromoActionText');

  const productMeta = {
    esyned: {
      name: 'Esyned',
      ctaText: 'Explore Esyned',
      link: '/esyned'
    },
    scanduro: {
      name: 'Scanduro',
      ctaText: 'Explore Scanduro',
      link: '/scanduro'
    },
    hrms: {
      name: 'HRMS',
      ctaText: 'Explore HRMS',
      link: '/hrms'
    },
    forms: {
      name: 'Forms',
      ctaText: 'Explore Forms',
      link: '/forms'
    }
  };

  let activeProduct = 'esyned';

  function setActiveProduct(productId) {
    if (!productId || !productMeta[productId]) return;
    activeProduct = productId;

    // Synchronize nav items
    navItems.forEach((el) => {
      const match = el.getAttribute('data-product') === productId;
      el.classList.toggle('active', match);
      el.setAttribute('aria-selected', match ? 'true' : 'false');
    });

    // Synchronize promo image preview
    promoImgs.forEach((img) => {
      const match = img.getAttribute('data-product') === productId;
      img.classList.toggle('active', match);
    });

    // Synchronize dynamic CTA and links
    const meta = productMeta[productId];
    if (promoActionText) {
      promoActionText.textContent = meta.ctaText;
    }
    if (promoAction) {
      promoAction.href = meta.link;
      promoAction.setAttribute('aria-label', `${meta.ctaText} →`);
    }
    if (promoCard) {
      promoCard.href = meta.link;
      promoCard.setAttribute('aria-label', `${meta.name} preview`);
    }
  }

  // Detect current product page or default to Esyned
  const currentPath = window.location.pathname;
  let initialProduct = 'esyned';
  if (currentPath.includes('/hrms')) {
    initialProduct = 'hrms';
  } else if (currentPath.includes('/forms')) {
    initialProduct = 'forms';
  } else if (currentPath.includes('/scanduro')) {
    initialProduct = 'scanduro';
  } else if (currentPath.includes('/esyned')) {
    initialProduct = 'esyned';
  }
  setActiveProduct(initialProduct);

  navItems.forEach((nav) => {
    const prodId = nav.getAttribute('data-product');

    // Hover previews corresponding product image and CTA
    nav.addEventListener('mouseenter', () => {
      setActiveProduct(prodId);
    });

    // Keyboard focus previews product image and CTA
    nav.addEventListener('focus', () => {
      setActiveProduct(prodId);
    });

    // Click selects product
    nav.addEventListener('click', () => {
      setActiveProduct(prodId);
    });
  });

  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    const isOpen = item.classList.contains('open');
    item.classList.toggle('open');
    trigger.setAttribute('aria-expanded', !isOpen);
  });

  document.addEventListener('click', (e) => {
    if (!item.contains(e.target)) {
      item.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && item.classList.contains('open')) {
      item.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.focus();
    }
  });
}

// 7. Subtle Organic Glass Parallax on Hover (GPU accelerated, passive)
function initGlassParallax() {
  const container = document.querySelector('.hero-dashboard-container');
  const light1 = document.querySelector('.glass-light-1');
  const light2 = document.querySelector('.glass-light-2');
  const light3 = document.querySelector('.glass-light-3');

  if (!container || !light1 || !light2) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    requestAnimationFrame(() => {
      light1.style.translate = `${x * 22}px ${y * 16}px`;
      light2.style.translate = `${-x * 18}px ${-y * 14}px`;
      if (light3) light3.style.translate = `${x * 14}px ${-y * 12}px`;
    });
  }, { passive: true });

  container.addEventListener('mouseleave', () => {
    requestAnimationFrame(() => {
      light1.style.translate = '0px 0px';
      light2.style.translate = '0px 0px';
      if (light3) light3.style.translate = '0px 0px';
    });
  });
}

// 8. Authentic WebGL2 Liquid Chrome Metallic Shader
function initFlutedGlass() {
  const canvas = document.getElementById('glassFlutedCanvas');
  const container = document.querySelector('.hero-dashboard-container');
  const flowContainer = document.querySelector('.glass-gradient-flow');
  if (!canvas || !container) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let isReducedMotion = reducedMotionQuery.matches;

  let renderer = null;
  try {
    renderer = new FlutedGlassRenderer(canvas);
    if (flowContainer) {
      flowContainer.classList.add('has-webgl');
    }
  } catch (err) {
    console.info('Using high-fidelity CSS layered flowing gradients fallback:', err);
    canvas.style.display = 'none';
    return;
  }

  let animFrameId = 0;
  let isVisible = true;
  let lastTime = performance.now();
  let totalElapsed = 0;
  let pointerX = 0.5;
  let pointerY = 0.5;
  let hasPointer = false;

  const resize = () => {
    const rect = container.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      renderer.resize(rect.width, rect.height, window.devicePixelRatio || 1);
    }
  };

  resize();

  const resizeObserver = new ResizeObserver(() => {
    resize();
    if (isReducedMotion) {
      renderer.updatePointer(0.5, 0.5, false, 0.016);
      renderer.draw(0);
    }
  });
  resizeObserver.observe(container);

  const renderLoop = (now) => {
    animFrameId = 0;
    if (!isVisible || isReducedMotion || document.hidden) return;

    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;
    totalElapsed += dt;

    renderer.updatePointer(pointerX, pointerY, hasPointer, dt);
    renderer.draw(totalElapsed);
    animFrameId = requestAnimationFrame(renderLoop);
  };

  const startAnimation = () => {
    if (!animFrameId && isVisible && !isReducedMotion && !document.hidden) {
      lastTime = performance.now();
      animFrameId = requestAnimationFrame(renderLoop);
    }
  };

  const stopAnimation = () => {
    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = 0;
    }
  };

  const intersectionObserver = new IntersectionObserver((entries) => {
    isVisible = entries.some(entry => entry.isIntersecting);
    if (isVisible) {
      if (isReducedMotion) {
        renderer.updatePointer(0.5, 0.5, false, 0.016);
        renderer.draw(0);
      } else {
        startAnimation();
      }
    } else {
      stopAnimation();
    }
  }, { rootMargin: '120px 0px' });
  intersectionObserver.observe(container);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAnimation();
    } else if (isVisible && !isReducedMotion) {
      startAnimation();
    }
  });

  reducedMotionQuery.addEventListener('change', (e) => {
    isReducedMotion = e.matches;
    if (isReducedMotion) {
      stopAnimation();
      renderer.updatePointer(0.5, 0.5, false, 0.016);
      renderer.draw(0);
    } else {
      startAnimation();
    }
  });

  container.addEventListener('pointermove', (e) => {
    const rect = container.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      pointerX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointerY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      hasPointer = true;
    }
  }, { passive: true });

  container.addEventListener('pointerenter', (e) => {
    const rect = container.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      pointerX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointerY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      hasPointer = true;
    }
  }, { passive: true });

  container.addEventListener('pointerleave', () => {
    hasPointer = false;
  });

  if (isReducedMotion) {
    renderer.updatePointer(0.5, 0.5, false, 0.016);
    renderer.draw(0);
  } else {
    startAnimation();
  }
}

// 9. Reusable Glossy Button & Text-Roll Enhancement
function initGlossyButtons() {
  const glossyButtons = document.querySelectorAll('.btn-glossy');

  glossyButtons.forEach(btn => {
    // If not already enhanced with inner structure, construct it
    if (!btn.querySelector('.btn-text-roll')) {
      const label = btn.textContent.trim();
      btn.innerHTML = `
        <span class="btn-glossy-bezel" aria-hidden="true"></span>
        <span class="btn-glossy-surface">
          <span class="btn-glossy-sheen" aria-hidden="true"></span>
          <span class="btn-text-roll">
            <span class="roll-text-primary">${label}</span>
            <span class="roll-text-clone" aria-hidden="true">${label}</span>
          </span>
        </span>
      `;
    }

    // Touch device support: brief active roll without sticky hover
    btn.addEventListener('touchstart', () => {
      btn.classList.add('touch-active');
    }, { passive: true });

    btn.addEventListener('touchend', () => {
      setTimeout(() => {
        btn.classList.remove('touch-active');
      }, 300);
    }, { passive: true });
  });
}

// 10. Expandable Testimonial Cards Interaction
function initExpandableTestimonials() {
  const rows = document.querySelectorAll('.testimonial-cards-row');
  if (!rows.length) return;

  const hoverMedia = window.matchMedia('(hover: hover) and (pointer: fine)');
  const isHoverMode = () => hoverMedia.matches && window.innerWidth > 992;

  rows.forEach((cardsRow) => {
    const cards = cardsRow.querySelectorAll('.testimonial-card');
    if (!cards.length) return;

    let activeIndex = Array.from(cards).findIndex((c) => c.classList.contains('active'));
    if (activeIndex < 0) activeIndex = Math.min(2, cards.length - 1);
    let autoTimer = null;
    let isHovered = false;

    function setActiveCard(index) {
      activeIndex = index;
      cards.forEach((card, i) => {
        if (i === index) {
          card.classList.add('active');
          card.setAttribute('aria-expanded', 'true');
        } else {
          card.classList.remove('active');
          card.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Desktop: hover to expand (no click-to-open); Mobile: click/tap to expand
    cards.forEach((card, index) => {
      card.addEventListener('pointerenter', (e) => {
        if (isHoverMode() && e.pointerType !== 'touch') {
          isHovered = true;
          if (activeIndex !== index) {
            setActiveCard(index);
          }
        }
      });

      card.addEventListener('click', () => {
        if (!isHoverMode() && activeIndex !== index) {
          setActiveCard(index);
          restartTimer();
        }
      });

      card.setAttribute('tabindex', '0');
      card.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && activeIndex !== index) {
          e.preventDefault();
          setActiveCard(index);
          restartTimer();
        }
      });
    });

    // Autoplay progression every 6 seconds when not hovered
    function startTimer() {
      stopTimer();
      autoTimer = setInterval(() => {
        if (!isHovered) {
          const nextIndex = (activeIndex + 1) % cards.length;
          setActiveCard(nextIndex);
        }
      }, 6000);
    }

    function stopTimer() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function restartTimer() {
      stopTimer();
      startTimer();
    }

    // Pause on hover, resume on mouse leave
    cardsRow.addEventListener('mouseenter', () => {
      if (isHoverMode()) {
        isHovered = true;
      }
    });

    cardsRow.addEventListener('mouseleave', () => {
      isHovered = false;
      restartTimer();
    });

    startTimer();
  });
}

// ==========================================================================
// 11. Data-Driven Sticky Scroll-Driven Capabilities Architecture
// ==========================================================================

export const capabilitiesData = [
  {
    id: 'asset-management',
    navLabel: 'Asset Management',
    badge: 'Asset Management',
    heading: 'Asset Management',
    description: 'Track every asset from purchase to retirement, with clear custody, recorded returns and transfers, and a full audit trail.',
    image: '/assets/hrms_cap_asset_management.jpg',
    imageAlt: 'Asset Management illustration showing asset tracking, custody and audit trail',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/hrms_cap_asset_management.jpg" alt="Asset Management illustration showing asset tracking, custody and audit trail" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'recruitment-ats',
    navLabel: 'ATS & Recruitment',
    badge: 'ATS & Recruitment',
    heading: 'Applicant Tracking System (ATS) & Modern Recruitment',
    description: 'Branded career portals, instant resume parsing and inbox ingestion, with browser calling and scorecard-led hiring decisions.',
    image: '/assets/hrms_cap_ats_recruitment.jpg',
    imageAlt: 'Applicant Tracking System (ATS) illustration showing candidate pipelines and resume parsing',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/hrms_cap_ats_recruitment.jpg" alt="Applicant Tracking System (ATS) illustration showing candidate pipelines and resume parsing" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'project-management',
    navLabel: 'Project Management',
    badge: 'Project Management',
    heading: 'Enterprise Project Management & Agile Sprint Delivery',
    description: 'Kanban and Scrum boards with epics, sub-tasks, custom fields, public intake forms and built-in project documentation.',
    image: '/assets/hrms_cap_project_management.jpg',
    imageAlt: 'Enterprise Project Management illustration showing agile sprint delivery and task boards',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/hrms_cap_project_management.jpg" alt="Enterprise Project Management illustration showing agile sprint delivery and task boards" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'financial-operations',
    navLabel: 'Financial Operations',
    badge: 'Financial Operations',
    heading: 'Financial Operations & Expense Claims',
    description: 'Expense claims with receipts, two-stage approvals and reimbursement tracking, backed by reconciliation and dispute resolution.',
    image: '/assets/hrms_cap_financial_operations.jpg',
    imageAlt: 'Financial Operations and Expense Claims illustration showing expense submissions and approvals',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/hrms_cap_financial_operations.jpg" alt="Financial Operations and Expense Claims illustration showing expense submissions and approvals" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'enterprise-forms',
    navLabel: 'Enterprise Forms',
    badge: 'Enterprise Forms',
    heading: 'Enterprise Forms & Dynamic Survey Engine',
    description: 'Drag-and-drop forms and surveys with branching logic, digital signatures, flexible sharing options and live analytics.',
    image: '/assets/hrms_cap_enterprise_forms.jpg',
    imageAlt: 'Enterprise Forms & Dynamic Survey Engine illustration showing dynamic form builder and responses',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/hrms_cap_enterprise_forms.jpg" alt="Enterprise Forms & Dynamic Survey Engine illustration showing dynamic form builder and responses" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'communication-hub',
    navLabel: 'Communication Hub',
    badge: 'Communication Hub',
    heading: 'Communication Hub & Company Social Wall',
    description: 'A living feed for announcements, polls and recognition, with threaded discussions, moderated video and pinned posts.',
    image: '/assets/hrms_cap_communication_hub.jpg',
    imageAlt: 'Communication Hub & Company Social Wall illustration showing live feed, announcements and discussions',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/hrms_cap_communication_hub.jpg" alt="Communication Hub & Company Social Wall illustration showing live feed, announcements and discussions" class="cap-card-img" loading="lazy" />
      </div>
    `
  }
];

export const lagnoraCapabilitiesData = [
  {
    id: 'lagnora-family',
    navLabel: 'Family Terms',
    badge: 'Family Involvement',
    heading: 'Family, on your terms',
    description: 'Family gets a seat at the table, never the head of it. Invite trusted relatives when you choose. They can support and suggest, while your profile, conversations and decisions stay yours.',
    renderPreview: () => `
      <div class="preview-lagnora-family-card">
        <div class="preview-card-header">
          <span class="preview-header-label">Family Collaboration Protocol</span>
          <span class="preview-status-pill"><span class="status-dot green"></span>Connected</span>
        </div>
        <div class="lagnora-family-body">
          <div class="lagnora-member-tag-row">
            <div class="lagnora-avatar-pill">
              <span class="lagnora-avatar-initial">R</span>
              <div class="lagnora-avatar-meta">
                <span class="lagnora-name">Raj (Uncle)</span>
                <span class="lagnora-role-badge">Trusted Circle</span>
              </div>
            </div>
            <span class="lagnora-pill-status">Invite Active</span>
          </div>
          <div class="lagnora-permissions-list">
            <div class="lagnora-perm-item allowed">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              <span>Suggest profiles &amp; share impressions</span>
            </div>
            <div class="lagnora-perm-item allowed">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              <span>View mutual background verifications</span>
            </div>
            <div class="lagnora-perm-item restricted">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              <span>Chats &amp; direct interactions: Private</span>
            </div>
          </div>
        </div>
        <div class="integrations-footer-banner">
          <span class="pulse-indicator-circle"></span>
          <span>Member retains 100% final approval authority</span>
        </div>
      </div>
    `
  },
  {
    id: 'lagnora-paths',
    navLabel: 'Shared Intent',
    badge: 'Intentional Matchmaking',
    heading: 'Different paths, shared intent',
    description: 'A first marriage or a new chapter. Lagnora is for people who arrive with clarity, respect and long-term intent.',
    renderPreview: () => `
      <div class="preview-lagnora-intent-card">
        <div class="preview-card-header">
          <span class="preview-header-label">Intent &amp; Stage Alignment</span>
          <span class="preview-status-pill"><span class="status-dot green"></span>Aligned</span>
        </div>
        <div class="lagnora-intent-body">
          <div class="lagnora-intent-badge-row">
            <div class="intent-goal-pill">
              <span class="intent-sparkle">💍</span>
              <span>Long-Term Marriage</span>
            </div>
            <span class="intent-timeline">12–18 mo.</span>
          </div>
          <div class="lagnora-stage-tags">
            <span class="stage-tag active">First Marriage</span>
            <span class="stage-tag active">New Chapter</span>
            <span class="stage-tag active">Divorced / Widowed</span>
          </div>
          <div class="intent-values-grid">
            <div class="value-item">
              <span class="val-label">Commitment</span>
              <span class="val-score">High</span>
            </div>
            <div class="value-item">
              <span class="val-label">Mutual Values</span>
              <span class="val-score">Verified</span>
            </div>
            <div class="value-item">
              <span class="val-label">Swipe Culture</span>
              <span class="val-score val-none">None (0%)</span>
            </div>
          </div>
        </div>
        <div class="integrations-footer-banner">
          <span class="pulse-indicator-circle"></span>
          <span>Zero casual dating &bull; Purpose-driven matchmaking</span>
        </div>
      </div>
    `
  },
  {
    id: 'lagnora-trust',
    navLabel: 'Designed for Trust',
    badge: 'Identity Verification',
    heading: 'Designed for trust',
    description: 'Identity checks run live through Veriff and are a condition of becoming discoverable. Reporting, blocking and moderation are built in.',
    renderPreview: () => `
      <div class="preview-lagnora-trust-card">
        <div class="preview-card-header">
          <span class="preview-header-label">Veriff &trade; Live Identity Engine</span>
          <span class="preview-status-pill"><span class="status-dot green"></span>Live Check</span>
        </div>
        <div class="lagnora-trust-body">
          <div class="veriff-status-banner">
            <div class="veriff-icon-wrap">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div class="veriff-text">
              <span class="veriff-title">Government ID &amp; Biometrics</span>
              <span class="veriff-sub">Passport / EU Residence Card verified</span>
            </div>
          </div>
          <div class="veriff-metrics-row">
            <div class="veriff-metric">
              <span class="vm-val">100%</span>
              <span class="vm-lbl">ID Checked</span>
            </div>
            <div class="veriff-metric">
              <span class="vm-val">Active</span>
              <span class="vm-lbl">Moderation</span>
            </div>
            <div class="veriff-metric">
              <span class="vm-val">Instant</span>
              <span class="vm-lbl">Report / Block</span>
            </div>
          </div>
        </div>
        <div class="integrations-footer-banner">
          <span class="pulse-indicator-circle"></span>
          <span>Mandatory check before profile discoverability</span>
        </div>
      </div>
    `
  },
  {
    id: 'lagnora-privacy',
    navLabel: 'Privacy Controls',
    badge: 'Privacy Controls',
    heading: 'You choose what you share',
    description: 'Privacy controls decide what family and other members can see, so openness never costs you control.',
    renderPreview: () => `
      <div class="preview-lagnora-privacy-card">
        <div class="preview-card-header">
          <span class="preview-header-label">Granular Privacy Guard</span>
          <span class="preview-status-pill"><span class="status-dot green"></span>Shielded</span>
        </div>
        <div class="lagnora-privacy-body">
          <div class="privacy-toggle-item">
            <div class="pt-info">
              <span class="pt-title">Profile Visibility</span>
              <span class="pt-desc">Verified mutual matches only</span>
            </div>
            <span class="privacy-switch active"></span>
          </div>
          <div class="privacy-toggle-item">
            <div class="pt-info">
              <span class="pt-title">Photo Blur / Unblur</span>
              <span class="pt-desc">Reveal on request only</span>
            </div>
            <span class="privacy-switch active"></span>
          </div>
          <div class="privacy-toggle-item">
            <div class="pt-info">
              <span class="pt-title">Family Circle Boundaries</span>
              <span class="pt-desc">Curated view for relatives</span>
            </div>
            <span class="privacy-switch active"></span>
          </div>
        </div>
        <div class="integrations-footer-banner">
          <span class="pulse-indicator-circle"></span>
          <span>You maintain complete autonomy over your data</span>
        </div>
      </div>
    `
  },
  {
    id: 'lagnora-europe',
    navLabel: 'Europe Roots',
    badge: 'European Roots',
    heading: 'Made for South Asians in Europe',
    description: 'Built in the Netherlands with cultural context, individual choice and European privacy principles from day one.',
    renderPreview: () => `
      <div class="preview-lagnora-europe-card">
        <div class="preview-card-header">
          <span class="preview-header-label">European Heritage &amp; GDPR</span>
          <span class="preview-status-pill"><span class="status-dot green"></span>EU Hosted</span>
        </div>
        <div class="lagnora-europe-body">
          <div class="europe-hq-row">
            <div class="hq-flag">🇳🇱</div>
            <div class="hq-meta">
              <span class="hq-title">Crafted in the Netherlands</span>
              <span class="hq-sub">Amsterdam &bull; European Data Sovereignty</span>
            </div>
          </div>
          <div class="europe-regions-pills">
            <span class="eur-pill">Netherlands</span>
            <span class="eur-pill">United Kingdom</span>
            <span class="eur-pill">Germany</span>
            <span class="eur-pill">France</span>
            <span class="eur-pill">Nordics</span>
          </div>
          <div class="europe-principles-line">
            <span>GDPR-compliant &bull; No profiling &bull; Culturally grounded</span>
          </div>
        </div>
        <div class="integrations-footer-banner">
          <span class="pulse-indicator-circle"></span>
          <span>Tailored specifically for the South Asian diaspora</span>
        </div>
      </div>
    `
  }
];

export const scanduroCapabilitiesData = [
  {
    id: 'permanent-dynamic-codes',
    navLabel: 'Permanent Codes',
    badge: 'Fail-Safe Routing',
    heading: 'Permanent dynamic codes',
    description: "Edit the destination while you're subscribed. If you ever cancel, the printed short URL keeps redirecting. Only editing and analytics stop.",
    image: '/assets/scanduro_cap_permanent_codes.jpg',
    imageAlt: 'Permanent dynamic QR codes illustration showing editable destination URL and lifetime redirection guarantee',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/scanduro_cap_permanent_codes.jpg" alt="Permanent dynamic QR codes illustration showing editable destination URL and lifetime redirection guarantee" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'pre-press-verification',
    navLabel: 'Pre-Press',
    badge: 'Pre-Press Check',
    heading: 'Pre-press verification',
    description: 'Check each code before it goes to press, so what you print is what people can scan.',
    image: '/assets/scanduro_cap_pre_press.jpg',
    imageAlt: 'Pre-press verification illustration showing code scannability flight check, contrast ratio, quiet zone and print readiness',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/scanduro_cap_pre_press.jpg" alt="Pre-press verification illustration showing code scannability flight check, contrast ratio, quiet zone and print readiness" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'cookie-free-analytics',
    navLabel: 'Analytics',
    badge: 'Cookie-Free Metrics',
    heading: 'Cookie-free scan analytics',
    description: 'See how your printed pieces perform without cookies on scans.',
    image: '/assets/scanduro_cap_cookie_free_analytics.jpg',
    imageAlt: 'Cookie-free scan analytics illustration showing aggregate scan telemetry, device metrics and privacy-first reporting',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/scanduro_cap_cookie_free_analytics.jpg" alt="Cookie-free scan analytics illustration showing aggregate scan telemetry, device metrics and privacy-first reporting" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'eu-hosted-design',
    navLabel: 'EU-Hosted',
    badge: 'European Cloud',
    heading: 'EU-hosted by design',
    description: 'Hosting in the EU and no scan cookies keep the privacy story short and simple.',
    image: '/assets/scanduro_cap_eu_hosted.jpg',
    imageAlt: 'EU-hosted infrastructure illustration showing sovereign European servers, GDPR compliance and no cookie tracking',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/scanduro_cap_eu_hosted.jpg" alt="EU-hosted infrastructure illustration showing sovereign European servers, GDPR compliance and no cookie tracking" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'short-links-api',
    navLabel: 'Developer API',
    badge: 'API & Integrations',
    heading: 'Short links and an API',
    description: 'Create codes and short links from the dashboard, or programmatically through the developer API.',
    image: '/assets/scanduro_cap_short_links_api.jpg',
    imageAlt: 'Short links and developer API illustration showing programmatic QR code creation and REST webhooks',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/scanduro_cap_short_links_api.jpg" alt="Short links and developer API illustration showing programmatic QR code creation and REST webhooks" class="cap-card-img" loading="lazy" />
      </div>
    `
  }
];

export const formsCapabilitiesData = [
  {
    id: 'build-online-forms',
    navLabel: 'Build Forms',
    badge: 'Form Builder',
    heading: 'Build online forms',
    description: 'Design a clean, polished layout that makes your questions easy to answer. Organise information clearly with intuitive fields and a consistent structure, helping respondents complete forms with ease.',
    image: '/assets/forms_cap_build_online_forms.jpg',
    imageAlt: 'Build online forms illustration showing visual form canvas, question fields and publish workflow',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/forms_cap_build_online_forms.jpg" alt="Build online forms illustration showing visual form canvas, question fields and publish workflow" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'share-anywhere',
    navLabel: 'Share Anywhere',
    badge: 'Distribution',
    heading: 'Share anywhere',
    description: 'Send your form wherever your audience already is. Share it through a direct link or embed it into your website, making it easy for people to access and respond.',
    image: '/assets/forms_cap_share_anywhere.jpg',
    imageAlt: 'Share anywhere illustration showing omnichannel form distribution via email, WhatsApp, LinkedIn, Teams and link',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/forms_cap_share_anywhere.jpg" alt="Share anywhere illustration showing omnichannel form distribution via email, WhatsApp, LinkedIn, Teams and link" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'collect-responses',
    navLabel: 'Collect Responses',
    badge: 'Live Ingestion',
    heading: 'Collect responses',
    description: 'Answers arrive as people submit, with no chasing and no copying between tools. Collect submissions in one place and keep track of incoming responses without manual follow-ups.',
    image: '/assets/forms_cap_collect_responses.jpg',
    imageAlt: 'Collect responses illustration showing live stream of responses arriving automatically upon form submission',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/forms_cap_collect_responses.jpg" alt="Collect responses illustration showing live stream of responses arriving automatically upon form submission" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'one-organised-view',
    navLabel: 'Organised View',
    badge: 'Responses View',
    heading: 'One organised view',
    description: 'Every response sits in one place, so you can read answers instead of hunting for them. Review submissions together, find the information you need and keep everything organised for easy reference.',
    image: '/assets/forms_cap_one_organised_view.jpg',
    imageAlt: 'One organised view illustration showing unified responses table and neatly filed respondent records',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/forms_cap_one_organised_view.jpg" alt="One organised view illustration showing unified responses table and neatly filed respondent records" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'desk-or-on-the-move',
    navLabel: 'Desk or Mobile',
    badge: 'Responsive Everywhere',
    heading: 'Desk or on the move',
    description: 'Build and review your forms wherever you are. Access your forms when needed, make updates and stay connected to your form-building tasks while on the move.*',
    image: '/assets/forms_cap_desk_or_on_the_move.jpg',
    imageAlt: 'Desk or on the move illustration showing real-time cloud synchronisation across desktop, tablet and mobile',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/forms_cap_desk_or_on_the_move.jpg" alt="Desk or on the move illustration showing real-time cloud synchronisation across desktop, tablet and mobile" class="cap-card-img" loading="lazy" />
      </div>
    `
  }
];

export const esynedCapabilitiesData = [
  {
    id: 'edit-organise',
    navLabel: 'Edit & Organise',
    badge: 'PDF Tools',
    heading: 'Edit and organise',
    description: 'Merge, rotate and annotate in the free tools. The full editor also changes supported PDF text, reorders and deletes pages and runs OCR on scans.',
    image: '/assets/esyned_cap_edit_organise.jpg',
    imageAlt: 'Edit and organise PDFs illustration showing OCR scanning, page rotation, text editing and page deletion',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/esyned_cap_edit_organise.jpg" alt="Edit and organise PDFs illustration showing OCR scanning, page rotation, text editing and page deletion" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'translate',
    navLabel: 'Translate',
    badge: 'Multilingual',
    heading: 'Translate',
    description: 'Translate a document so everyone can follow it. For important contracts, a qualified translator or lawyer is still worth it.',
    image: '/assets/esyned_cap_translate.jpg',
    imageAlt: 'Document translation illustration showing multilingual document conversion and legal scale review',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/esyned_cap_translate.jpg" alt="Document translation illustration showing multilingual document conversion and legal scale review" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'send-for-signature',
    navLabel: 'Send for Signature',
    badge: 'E-Signatures',
    heading: 'Send for signature',
    description: 'Place signing fields, choose recipients and signing order, then track progress to completion.',
    image: '/assets/esyned_cap_send_signature.jpg',
    imageAlt: 'Send for signature illustration showing signing fields, multiple signers and workflow tracking',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/esyned_cap_send_signature.jpg" alt="Send for signature illustration showing signing fields, multiple signers and workflow tracking" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'signers-need-no-account',
    navLabel: 'Signers Need No Account',
    badge: 'Zero Friction',
    heading: 'Signers need no account',
    description: 'Signers open a private link on a phone or computer and sign without creating an account or installing an app.',
    image: '/assets/esyned_cap_no_account.jpg',
    imageAlt: 'Signers need no account illustration showing private link signing across devices with no apps or accounts',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/esyned_cap_no_account.jpg" alt="Signers need no account illustration showing private link signing across devices with no apps or accounts" class="cap-card-img" loading="lazy" />
      </div>
    `
  },
  {
    id: 'private-by-default',
    navLabel: 'Private by Default',
    badge: 'Security',
    heading: 'Private by default',
    description: 'The free tools run in your browser. Your PDFs aren’t uploaded, your drawn signature isn’t stored and your text isn’t sent to an AI service.',
    image: '/assets/esyned_cap_private_by_default.jpg',
    imageAlt: 'Private by default illustration showing in-browser security shield with zero cloud upload and no AI retention',
    warmBg: true,
    renderPreview: () => `
      <div class="cap-card-img-wrap warm-bg">
        <img src="/assets/esyned_cap_private_by_default.jpg" alt="Private by default illustration showing in-browser security shield with zero cloud upload and no AI retention" class="cap-card-img" loading="lazy" />
      </div>
    `
  }
];

function initCapabilitiesSection() {
  const viewport = document.getElementById('capabilitiesCarouselViewport');
  const track = document.getElementById('capabilitiesCarouselTrack');
  const prevBtn = document.getElementById('capCarouselPrev');
  const nextBtn = document.getElementById('capCarouselNext');
  const progressBar = document.getElementById('capabilitiesProgressBar');

  if (!viewport || !track) return;

  const isForms = window.location.pathname.includes('forms') ||
    document.body.dataset.page === 'forms' ||
    track.dataset.product === 'forms';
  const isScanduro = window.location.pathname.includes('scanduro') ||
    document.body.dataset.page === 'scanduro' ||
    track.dataset.product === 'scanduro';
  const isLagnora = window.location.pathname.includes('lagnora') ||
    document.body.dataset.page === 'lagnora' ||
    track.dataset.product === 'lagnora';
  const isEsyned = window.location.pathname.includes('esyned') ||
    document.body.dataset.page === 'esyned' ||
    track.dataset.product === 'esyned';
  const data = isEsyned ? esynedCapabilitiesData : (isForms ? formsCapabilitiesData : (isScanduro ? scanduroCapabilitiesData : (isLagnora ? lagnoraCapabilitiesData : capabilitiesData)));
  if (!data.length) return;

  // 1. Render Carousel Cards
  track.innerHTML = data.map((item, index) => `
    <article class="capability-carousel-card" id="cap-card-${item.id}" data-capability-id="${item.id}">
      <div class="cap-card-preview-area ${item.image ? 'has-image-preview' : ''} ${item.warmBg ? 'warm-bg' : ''}">
        ${item.renderPreview()}
      </div>
      <div class="cap-card-details">
        <h3 class="cap-card-title">${item.heading}</h3>
        <p class="cap-card-description">${item.description}</p>
      </div>
    </article>
  `).join('');

  // 2. Render Progress Indicator Segments
  if (progressBar) {
    progressBar.innerHTML = data.map((item, index) => `
      <button type="button" class="cap-progress-segment ${index === 0 ? 'active' : ''}" data-index="${index}" aria-label="Jump to capability ${index + 1}: ${item.navLabel}" role="tab" aria-selected="${index === 0 ? 'true' : 'false'}"></button>
    `).join('');
  }

  // 3. Carousel Navigation & State
  function getCardStep() {
    const firstCard = track.children[0];
    if (!firstCard) return 380;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.gap) || 24;
    return firstCard.offsetWidth + gap;
  }

  function updateControls() {
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const currentScroll = viewport.scrollLeft;

    // Calculate active slide index based on scroll progress ratio
    let activeIndex = 0;
    if (maxScroll > 0) {
      const ratio = Math.min(1, Math.max(0, currentScroll / maxScroll));
      activeIndex = Math.min(
        data.length - 1,
        Math.max(0, Math.round(ratio * (data.length - 1)))
      );
    }

    // Update progress segments
    if (progressBar) {
      const segments = progressBar.querySelectorAll('.cap-progress-segment');
      segments.forEach((seg, i) => {
        const isActive = i === activeIndex;
        seg.classList.toggle('active', isActive);
        seg.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }

    // Update arrow states
    if (prevBtn) {
      prevBtn.disabled = currentScroll <= 6;
    }
    if (nextBtn) {
      nextBtn.disabled = currentScroll >= maxScroll - 6;
    }
  }

  // Arrow button clicks
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const step = getCardStep();
      viewport.scrollBy({ left: -step, behavior: 'smooth' });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const step = getCardStep();
      viewport.scrollBy({ left: step, behavior: 'smooth' });
    });
  }

  // Progress segment clicks: smoothly scroll to proportional position
  if (progressBar) {
    progressBar.addEventListener('click', (e) => {
      const seg = e.target.closest('.cap-progress-segment');
      if (!seg) return;
      const index = parseInt(seg.dataset.index, 10);
      const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      const targetScroll = (index / (data.length - 1)) * maxScroll;
      viewport.scrollTo({ left: targetScroll, behavior: 'smooth' });
    });
  }

  // Drag-to-move desktop interaction
  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;
  let hasMoved = false;

  viewport.addEventListener('mousedown', (e) => {
    isDown = true;
    hasMoved = false;
    viewport.classList.add('is-dragging');
    startX = e.pageX - viewport.offsetLeft;
    scrollLeft = viewport.scrollLeft;
  });

  window.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    viewport.classList.remove('is-dragging');
    if (hasMoved) {
      // Snap to closest card after drag
      const step = getCardStep();
      const targetIndex = Math.round(viewport.scrollLeft / step);
      viewport.scrollTo({ left: targetIndex * step, behavior: 'smooth' });
    }
  });

  viewport.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - viewport.offsetLeft;
    const walk = (x - startX) * 1.35;
    if (Math.abs(walk) > 4) {
      hasMoved = true;
    }
    viewport.scrollLeft = scrollLeft - walk;
  });

  // Prevent accidental link / button activation after drag
  viewport.addEventListener('click', (e) => {
    if (hasMoved) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  // Keyboard navigation
  viewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (nextBtn && !nextBtn.disabled) nextBtn.click();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (prevBtn && !prevBtn.disabled) prevBtn.click();
    }
  });

  // Scroll listener for state sync
  viewport.addEventListener('scroll', () => {
    requestAnimationFrame(updateControls);
  }, { passive: true });

  window.addEventListener('resize', () => {
    requestAnimationFrame(updateControls);
  }, { passive: true });

  // Initial call
  setTimeout(updateControls, 100);
}

// 12. Global Double-Line Technical Frame & Moving Perimeter Ray (Reusable Global System)
export function ensureGlobalPageFrame() {
  // Prevent duplicate execution if already initialized
  let frameSystem = document.getElementById('globalFrameSystem');
  let pageFrame = document.getElementById('pageFrame') || document.querySelector('.page-frame');

  // If page-frame container is missing on any page, create it and wrap content
  if (!pageFrame) {
    pageFrame = document.createElement('div');
    pageFrame.className = 'page-frame';
    pageFrame.id = 'pageFrame';
    const elementsToWrap = Array.from(document.body.children).filter(el => {
      const tag = el.tagName.toLowerCase();
      return tag !== 'script' && tag !== 'noscript';
    });
    document.body.insertBefore(pageFrame, document.body.firstChild);
    elementsToWrap.forEach(el => pageFrame.appendChild(el));
  }

  // If global frame system is missing, inject it with the double lines and traveling rays
  if (!frameSystem) {
    frameSystem = document.createElement('div');
    frameSystem.className = 'global-frame-system';
    frameSystem.id = 'globalFrameSystem';
    frameSystem.setAttribute('aria-hidden', 'true');
    frameSystem.innerHTML = `
      <!-- Left Double Guide Lines -->
      <div class="frame-line frame-line-left-outer"></div>
      <div class="frame-line frame-line-left-inner"></div>

      <!-- Right Double Guide Lines -->
      <div class="frame-line frame-line-right-inner"></div>
      <div class="frame-line frame-line-right-outer"></div>

      <!-- Bottom Frame Boundary -->
      <div class="frame-line frame-line-bottom"></div>

      <!-- Traveling Dark Metallic Perimeter Light Rays -->
      <div class="frame-perimeter-ray ray-primary" id="framePerimeterRay1"></div>
      <div class="frame-perimeter-ray ray-secondary" id="framePerimeterRay2"></div>
    `;
    pageFrame.insertBefore(frameSystem, pageFrame.firstChild);
  } else {
    // Prevent duplicate lines: verify that the 4 double lines exist
    if (!frameSystem.querySelector('.frame-line-left-outer')) {
      frameSystem.innerHTML = `
        <div class="frame-line frame-line-left-outer"></div>
        <div class="frame-line frame-line-left-inner"></div>
        <div class="frame-line frame-line-right-inner"></div>
        <div class="frame-line frame-line-right-outer"></div>
        <div class="frame-line frame-line-bottom"></div>
        <div class="frame-perimeter-ray ray-primary" id="framePerimeterRay1"></div>
        <div class="frame-perimeter-ray ray-secondary" id="framePerimeterRay2"></div>
      `;
    }
  }

  return frameSystem;
}

export function initGlobalFramePerimeter() {
  const frameSystem = ensureGlobalPageFrame();
  if (!frameSystem) return;

  const ray1 = document.getElementById('framePerimeterRay1');
  const ray2 = document.getElementById('framePerimeterRay2');
  if (!ray1) return;

  let lastW = 0;
  let lastH = 0;

  function updatePerimeterPath() {
    const w = frameSystem.offsetWidth;
    const h = frameSystem.offsetHeight;
    if (!w || !h) return;

    // Avoid unnecessary resets if dimensions have not meaningfully changed
    if (Math.abs(w - lastW) < 1 && Math.abs(h - lastH) < 1) return;
    lastW = w;
    lastH = h;

    // Radius at corners for smooth turning
    const r = Math.min(20, Math.max(12, Math.floor(w * 0.015)));

    // Closed perimeter path: top-left -> down left -> bottom-left corner -> across bottom -> bottom-right corner -> up right -> top-right corner -> across top -> top-left corner
    const pathD = `M 0,${r} L 0,${h - r} Q 0,${h} ${r},${h} L ${w - r},${h} Q ${w},${h} ${w},${h - r} L ${w},${r} Q ${w},0 ${w - r},0 L ${r},0 Q 0,0 0,${r} Z`;

    ray1.style.offsetPath = `path("${pathD}")`;
    if (ray2) {
      ray2.style.offsetPath = `path("${pathD}")`;
    }

    // Velocity: ~280px per second matching source
    const perimeterLength = 2 * (w + h);
    const duration = Math.max(15, perimeterLength / 280);
    frameSystem.style.setProperty('--perimeter-duration', `${duration}s`);
  }

  updatePerimeterPath();

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(() => {
      updatePerimeterPath();
    });
    ro.observe(frameSystem);
    const pageFrame = document.getElementById('pageFrame');
    if (pageFrame) ro.observe(pageFrame);
    if (document.body) ro.observe(document.body);
  } else {
    window.addEventListener('resize', updatePerimeterPath);
  }

  window.addEventListener('load', updatePerimeterPath);
  setTimeout(updatePerimeterPath, 300);
  setTimeout(updatePerimeterPath, 1000);
}

// 13. Partner Logos Marquee (Continuous Loop with Hover/Touch Pause)
function initPartnerLogosMarquee() {
  const wrapper = document.getElementById('partnerLogosMarquee');
  const track = document.getElementById('partnerLogosTrack');
  if (!wrapper || !track) return;

  // Touch interactions on mobile
  wrapper.addEventListener('touchstart', () => {
    track.classList.add('is-paused');
  }, { passive: true });

  wrapper.addEventListener('touchend', () => {
    track.classList.remove('is-paused');
  }, { passive: true });
}

// 14. Giant Footer Wordmark Interactive Hover Spotlight System
function initFooterWordmarkInteractive() {
  const svg = document.getElementById('footerWordmarkSvg');
  const hoverCircle = document.getElementById('footerWordmarkHoverCircle');
  if (!svg || !hoverCircle) return;

  // Align circular dot precisely above the 'i' character stem regardless of font rendering
  function alignWordmarkDot() {
    const baseText = svg.querySelector('.footer-wordmark-base-text');
    const baseCircle = svg.querySelector('.footer-wordmark-base-circle');
    const maskCircle = svg.querySelector('.footer-wordmark-mask-circle');
    if (!baseText || !baseCircle) return;

    try {
      const ext = baseText.getExtentOfChar(2);
      if (ext && ext.width > 0) {
        const cx = (ext.x + ext.width / 2).toFixed(1);
        baseCircle.setAttribute('cx', cx);
        if (maskCircle) maskCircle.setAttribute('cx', cx);
      }
    } catch (e) {}
  }

  alignWordmarkDot();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(alignWordmarkDot);
  }
  window.addEventListener('resize', alignWordmarkDot, { passive: true });

  let isHovered = false;
  let targetX = -9999;
  let targetY = -9999;
  let currentX = -9999;
  let currentY = -9999;
  let animFrame = null;

  function updatePosition() {
    if (!isHovered && Math.abs(currentX - targetX) < 0.5 && Math.abs(currentY - targetY) < 0.5) {
      animFrame = null;
      return;
    }
    // High-fidelity smooth interpolation for natural cursor tracking
    currentX += (targetX - currentX) * 0.35;
    currentY += (targetY - currentY) * 0.35;
    hoverCircle.setAttribute('cx', currentX.toFixed(1));
    hoverCircle.setAttribute('cy', currentY.toFixed(1));
    animFrame = requestAnimationFrame(updatePosition);
  }

  function getSvgPoint(clientX, clientY) {
    try {
      const ctm = svg.getScreenCTM();
      if (!ctm) return null;
      const pt = svg.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      return pt.matrixTransform(ctm.inverse());
    } catch (err) {
      return null;
    }
  }

  svg.addEventListener('pointerenter', (e) => {
    isHovered = true;
    hoverCircle.style.opacity = '1';
    const p = getSvgPoint(e.clientX, e.clientY);
    if (p) {
      targetX = p.x;
      targetY = p.y;
      currentX = p.x;
      currentY = p.y;
      hoverCircle.setAttribute('cx', currentX.toFixed(1));
      hoverCircle.setAttribute('cy', currentY.toFixed(1));
    }
    if (!animFrame) animFrame = requestAnimationFrame(updatePosition);
  });

  svg.addEventListener('pointermove', (e) => {
    if (!isHovered) return;
    const p = getSvgPoint(e.clientX, e.clientY);
    if (p) {
      targetX = p.x;
      targetY = p.y;
      if (!animFrame) animFrame = requestAnimationFrame(updatePosition);
    }
  });

  svg.addEventListener('pointerleave', () => {
    isHovered = false;
    hoverCircle.style.opacity = '0';
  });

  // Touch device fallback support
  svg.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches[0]) {
      isHovered = true;
      hoverCircle.style.opacity = '1';
      const p = getSvgPoint(e.touches[0].clientX, e.touches[0].clientY);
      if (p) {
        targetX = p.x;
        targetY = p.y;
        currentX = p.x;
        currentY = p.y;
        hoverCircle.setAttribute('cx', currentX.toFixed(1));
        hoverCircle.setAttribute('cy', currentY.toFixed(1));
      }
    }
  }, { passive: true });

  svg.addEventListener('touchmove', (e) => {
    if (isHovered && e.touches && e.touches[0]) {
      const p = getSvgPoint(e.touches[0].clientX, e.touches[0].clientY);
      if (p) {
        targetX = p.x;
        targetY = p.y;
        if (!animFrame) animFrame = requestAnimationFrame(updatePosition);
      }
    }
  }, { passive: true });

  svg.addEventListener('touchend', () => {
    isHovered = false;
    hoverCircle.style.opacity = '0';
  }, { passive: true });
}

// 15. Sticky Navbar Theme Transition (Adaptive Light & Dark based on Section)
// and Homepage Hero Two-State Navbar Expansion Transition
function initNavThemeTransition() {
  const siteNav = document.getElementById('siteNav');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (!siteNav) return;

  const heroSection = document.getElementById('hero');
  const isHomePage = document.body.classList.contains('home-page') || !!heroSection;

  // Track all sections with explicit data-theme
  const themeSections = Array.from(document.querySelectorAll('[data-theme]'));
  if (!themeSections.length && !isHomePage) return;

  let currentTheme = null;
  let ticking = false;

  function updateNavbar() {
    ticking = false;
    const navRect = siteNav.getBoundingClientRect();
    const navHeight = navRect.height > 0 ? navRect.height : 64;
    // Activation point is at the midpoint of the navbar (y ~ 32px from top of viewport)
    const activationY = navRect.top + navHeight * 0.5;

    // 1. Homepage Hero Navbar Expansion Transition (Exclusive to homepage hero viewport)
    if (isHomePage && heroSection) {
      const heroRect = heroSection.getBoundingClientRect();
      const navBottom = navRect.bottom > 0 ? navRect.bottom : navHeight;
      // Retain expanded state with hysteresis buffer for ultra-smooth transition without boundary jitter
      const isCurrentlyExpanded = siteNav.classList.contains('is-hero-expanded');
      const threshold = isCurrentlyExpanded ? navBottom : navBottom + 20;
      const isHeroActive = window.scrollY <= 12 || heroRect.bottom > threshold;
      siteNav.classList.toggle('is-hero-expanded', isHeroActive);
    }

    // 2. Section Theme Detection (Adaptive Light & Dark)
    let activeTheme = 'light';
    for (let i = 0; i < themeSections.length; i++) {
      const section = themeSections[i];
      const rect = section.getBoundingClientRect();
      if (rect.top <= activationY && rect.bottom > activationY) {
        activeTheme = section.dataset.theme || 'light';
        break;
      }
    }

    if (activeTheme !== currentTheme) {
      currentTheme = activeTheme;
      const isDark = activeTheme === 'dark';
      siteNav.classList.toggle('theme-dark', isDark);
      siteNav.setAttribute('data-current-theme', activeTheme);
      if (mobileDrawer) {
        mobileDrawer.classList.toggle('theme-dark', isDark);
      }
    }
  }

  // Optimized passive scroll listener
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    requestAnimationFrame(updateNavbar);
  }, { passive: true });

  // Initial call
  updateNavbar();
  setTimeout(updateNavbar, 100);
}

// ==========================================================================
// 17. Six-Card Feature Section Initial Reveal & Micro-Interactions
// ==========================================================================
function initFeatureCardsAnimation() {
  const grid = document.getElementById('hiwGrid');
  if (!grid) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    grid.classList.add('is-revealed');
    return;
  }

  // Mark grid as ready for smooth entrance
  grid.classList.add('animate-ready');

  // Trigger initial staggered entrance reveal
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          grid.classList.add('is-revealed');
          revealObserver.unobserve(grid);
        }
      });
    }, { threshold: 0.12 });
    revealObserver.observe(grid);

    // Viewport-aware performance: pause ambient animations when off-screen
    const section = document.getElementById('howItWorks');
    if (section) {
      const animImages = grid.querySelectorAll('.hiw-feature-img');
      const perfObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          const state = entry.isIntersecting ? 'running' : 'paused';
          animImages.forEach(img => {
            img.style.animationPlayState = state;
          });
        });
      }, { threshold: 0.05 });
      perfObserver.observe(section);
    }
  } else {
    grid.classList.add('is-revealed');
  }
}

// ==========================================================================
// 18. About Us Page (LynAI Company Layout & Motion Replications)
// ==========================================================================
function initAboutPage() {
  const isAboutPage = document.body.classList.contains('about-page') || document.querySelector('.about-main');
  if (!isAboutPage) return;

  // 1. Line Ticker: Populate vertical lines SVG (matching LynAI's exact 8px cadence & taller band height)
  const tickerTiles = document.querySelectorAll('.line-ticker-tile');
  if (tickerTiles.length > 0) {
    const tileWidth = 1440;
    const tileHeight = 93;
    const lineSpacing = 8;
    const lineCount = Math.floor(tileWidth / lineSpacing);
    let linesSvg = `<svg width="${tileWidth}" height="100%" viewBox="0 0 ${tileWidth} ${tileHeight}" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">`;
    for (let i = 0; i <= lineCount; i++) {
      const x = i * lineSpacing + 0.5;
      linesSvg += `<line x1="${x}" y1="0" x2="${x}" y2="${tileHeight}" stroke="rgba(14, 11, 10, 0.08)" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
    }
    linesSvg += '</svg>';

    tickerTiles.forEach(tile => {
      tile.innerHTML = linesSvg;
    });
  }

  // 2. Animated Statistics Counters
  const counterNumbers = document.querySelectorAll('.about-counter-section .counter-number');
  let countersAnimated = false;

  if (counterNumbers.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          counterNumbers.forEach((counter, idx) => {
            const target = parseFloat(counter.getAttribute('data-target')) || 0;
            const duration = 1800;
            const startTime = performance.now();
            const delay = idx * 120; // gentle stagger

            setTimeout(() => {
              function step(currentTime) {
                const elapsed = currentTime - (startTime + delay);
                const progress = Math.min(Math.max(elapsed / duration, 0), 1);
                // Ease out cubic
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const currentVal = Math.floor(easeOut * target);
                counter.textContent = currentVal.toLocaleString();

                if (progress < 1) {
                  requestAnimationFrame(step);
                } else {
                  counter.textContent = target.toLocaleString();
                }
              }
              requestAnimationFrame(step);
            }, delay);
          });
        }
      });
    }, { threshold: 0.25 });

    const counterSection = document.querySelector('.about-counter-section');
    if (counterSection) statsObserver.observe(counterSection);
  }

  // 3. FAQ Accordion is handled globally via initFAQAccordion()

  // 4. Scroll-Triggered Reveals (Section entrance animations)
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }
}

// 5. Contact Form Submission Handler with Strict Input Restrictions & Validation
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fullNameInput = document.getElementById('contactFullName');
  const emailInput = document.getElementById('contactEmail');
  const companyNameInput = document.getElementById('contactCompanyName');
  const companySizeSelect = document.getElementById('contactCompanySize');
  const countryCodeSelect = document.getElementById('contactCountryCode');
  const mobileNumberInput = document.getElementById('contactMobileNumber');
  const requirementSelect = document.getElementById('contactRequirement');
  const messageTextarea = document.getElementById('contactMessage');
  const btn = form.querySelector('.contact-submit-btn');
  const successMsg = document.getElementById('contactSuccessMsg');

  function setError(groupEl, isError) {
    if (!groupEl) return;
    if (isError) {
      groupEl.classList.add('has-error');
    } else {
      groupEl.classList.remove('has-error');
    }
  }

  // --- Validation Helper Functions ---
  function isFullNameValid(val) {
    const trimmed = (val || '').trim();
    if (!trimmed || trimmed.length < 2 || trimmed.length > 80) return false;
    // Allow international letters, spaces, hyphens, apostrophes, periods; must start with a letter
    return /^[\p{L}][\p{L}\s\-'.]{1,79}$/u.test(trimmed);
  }

  function isEmailValid(val) {
    const trimmed = (val || '').trim();
    if (!trimmed || trimmed.length < 5 || trimmed.length > 120) return false;
    return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(trimmed);
  }

  function isCompanyNameValid(val) {
    const trimmed = (val || '').trim();
    if (!trimmed || trimmed.length < 2 || trimmed.length > 100) return false;
    return /[\p{L}0-9]/u.test(trimmed) && /^[\p{L}0-9\s&'\-.,/]{2,100}$/u.test(trimmed);
  }

  function isPhoneValid(digits) {
    if (!digits) return false;
    const cleanDigits = digits.toString().trim().replace(/\D/g, '');
    if (cleanDigits.length < 5 || cleanDigits.length > 15) return false;

    const countryCode = countryCodeSelect ? countryCodeSelect.value : '+91';
    const selectedOption = countryCodeSelect ? countryCodeSelect.selectedOptions[0] : null;
    const countryIso = selectedOption ? selectedOption.getAttribute('data-country') : 'IN';

    try {
      const fullNumber = countryCode + cleanDigits;
      return isValidPhoneNumber(fullNumber, countryIso);
    } catch {
      return cleanDigits.length >= 7 && cleanDigits.length <= 15;
    }
  }

  // =========================================================================
  // 1. Input-Level Restrictions (Instant Filtering While Typing / Pasting)
  // =========================================================================

  // A. Full Name: block numbers & illegal symbols; allow international letters, hyphens, apostrophes, spaces
  if (fullNameInput) {
    fullNameInput.addEventListener('input', () => {
      const sanitized = fullNameInput.value.replace(/[^\p{L}\s\-'.]/gu, '');
      if (sanitized !== fullNameInput.value) {
        fullNameInput.value = sanitized;
      }
      if (isFullNameValid(fullNameInput.value)) {
        setError(document.getElementById('groupFullName'), false);
      }
    });

    fullNameInput.addEventListener('blur', () => {
      fullNameInput.value = fullNameInput.value.trim().replace(/\s{2,}/g, ' ');
      setError(document.getElementById('groupFullName'), !isFullNameValid(fullNameInput.value));
    });
  }

  // B. Business Email: immediately remove any spaces
  if (emailInput) {
    emailInput.addEventListener('input', () => {
      if (emailInput.value.includes(' ')) {
        emailInput.value = emailInput.value.replace(/\s+/g, '');
      }
      if (isEmailValid(emailInput.value.trim())) {
        setError(document.getElementById('groupEmail'), false);
      }
    });

    emailInput.addEventListener('blur', () => {
      emailInput.value = emailInput.value.trim();
      setError(document.getElementById('groupEmail'), !isEmailValid(emailInput.value));
    });
  }

  // C. Company Name: filter out inappropriate special characters; enforce length
  if (companyNameInput) {
    companyNameInput.addEventListener('input', () => {
      const sanitized = companyNameInput.value.replace(/[^\p{L}0-9\s&'\-.,/]/gu, '');
      if (sanitized !== companyNameInput.value) {
        companyNameInput.value = sanitized;
      }
      if (isCompanyNameValid(companyNameInput.value)) {
        setError(document.getElementById('groupCompanyName'), false);
      }
    });

    companyNameInput.addEventListener('blur', () => {
      companyNameInput.value = companyNameInput.value.trim().replace(/\s{2,}/g, ' ');
      setError(document.getElementById('groupCompanyName'), !isCompanyNameValid(companyNameInput.value));
    });
  }

  // D. Company Size: select validation on change and blur
  if (companySizeSelect) {
    companySizeSelect.addEventListener('change', () => {
      const isValid = !!companySizeSelect.value;
      setError(document.getElementById('groupCompanySize'), !isValid);
      companySizeSelect.style.color = isValid ? '#0E0B0A' : '';
    });

    companySizeSelect.addEventListener('blur', () => {
      setError(document.getElementById('groupCompanySize'), !companySizeSelect.value);
    });
  }

  // E. Mobile Number: STRICT input-level restriction (DIGITS ONLY)
  if (mobileNumberInput) {
    // 1. Block alphabetic and symbol keys immediately on keydown
    mobileNumberInput.addEventListener('keydown', (e) => {
      // Allow navigation and shortcut keys
      if (
        e.key === 'Backspace' ||
        e.key === 'Delete' ||
        e.key === 'Tab' ||
        e.key === 'Escape' ||
        e.key === 'Enter' ||
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowRight' ||
        e.key === 'ArrowUp' ||
        e.key === 'ArrowDown' ||
        e.key === 'Home' ||
        e.key === 'End' ||
        ((e.ctrlKey || e.metaKey) && ['a', 'c', 'v', 'x', 'z', 'A', 'C', 'V', 'X', 'Z'].includes(e.key))
      ) {
        return;
      }
      // If key is not a digit (0-9), cancel keypress immediately!
      if (!/^[0-9]$/.test(e.key)) {
        e.preventDefault();
      }
    });

    // 2. Intercept beforeinput to block non-digits before insertion
    mobileNumberInput.addEventListener('beforeinput', (e) => {
      if (e.data && !/^[0-9]+$/.test(e.data)) {
        e.preventDefault();
      }
    });

    // 3. Filter paste content to digits only
    mobileNumberInput.addEventListener('paste', (e) => {
      e.preventDefault();
      const pasteText = (e.clipboardData || window.clipboardData).getData('text') || '';
      const digitsOnly = pasteText.replace(/\D/g, '');
      if (!digitsOnly) return;
      const start = mobileNumberInput.selectionStart || 0;
      const end = mobileNumberInput.selectionEnd || 0;
      const val = mobileNumberInput.value;
      const nextVal = (val.slice(0, start) + digitsOnly + val.slice(end)).slice(0, 15);
      mobileNumberInput.value = nextVal;
      const newCursor = Math.min(start + digitsOnly.length, nextVal.length);
      mobileNumberInput.setSelectionRange(newCursor, newCursor);
      mobileNumberInput.dispatchEvent(new Event('input', { bubbles: true }));
    });

    // 4. Filter drag & drop content
    mobileNumberInput.addEventListener('drop', (e) => {
      e.preventDefault();
      const dropText = e.dataTransfer.getData('text') || '';
      const digitsOnly = dropText.replace(/\D/g, '').slice(0, 15);
      if (digitsOnly) {
        mobileNumberInput.value = digitsOnly;
        mobileNumberInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });

    // 5. Input listener fallback sanitization
    mobileNumberInput.addEventListener('input', () => {
      const sanitized = mobileNumberInput.value.replace(/\D/g, '').slice(0, 15);
      if (sanitized !== mobileNumberInput.value) {
        mobileNumberInput.value = sanitized;
      }
      if (isPhoneValid(mobileNumberInput.value)) {
        setError(document.getElementById('groupMobileNumber'), false);
      }
    });

    mobileNumberInput.addEventListener('blur', () => {
      setError(document.getElementById('groupMobileNumber'), !isPhoneValid(mobileNumberInput.value));
    });
  }

  // Country Code selector change triggers re-validation of phone if populated
  if (countryCodeSelect) {
    countryCodeSelect.addEventListener('change', () => {
      if (mobileNumberInput && mobileNumberInput.value.trim()) {
        setError(document.getElementById('groupMobileNumber'), !isPhoneValid(mobileNumberInput.value));
      }
    });
  }

  // F. Primary Requirement: select validation on change and blur
  if (requirementSelect) {
    requirementSelect.addEventListener('change', () => {
      const isValid = !!requirementSelect.value;
      setError(document.getElementById('groupRequirement'), !isValid);
      requirementSelect.style.color = isValid ? '#0E0B0A' : '';
    });

    requirementSelect.addEventListener('blur', () => {
      setError(document.getElementById('groupRequirement'), !requirementSelect.value);
    });
  }

  // G. Tell Us More: optional textarea (max 1000 chars, empty is always valid)
  if (messageTextarea) {
    messageTextarea.addEventListener('input', () => {
      if (messageTextarea.value.length > 1000) {
        messageTextarea.value = messageTextarea.value.slice(0, 1000);
      }
    });
  }

  // =========================================================================
  // 2. Interactive Animated Form Submission & Backend Handling
  // =========================================================================
  const errorBanner = document.getElementById('contactErrorBanner');
  const errorText = document.getElementById('contactErrorText');
  const errorDismiss = document.getElementById('contactErrorDismiss');
  const motionStage = document.getElementById('contactMotionStage');
  const statusCaption = document.getElementById('postalStatusCaption');
  const successCard = document.getElementById('contactSuccessCard');
  const successReceiptText = document.getElementById('successReceiptText');
  const resetBtn = document.getElementById('contactResetBtn');
  const formWrapper = document.getElementById('contactFormWrapper');

  let originalFormHeight = 0;
  function measureFormHeight() {
    if (form && form.style.display !== 'none' && (!formWrapper || !formWrapper.classList.contains('is-success-state'))) {
      const h = form.offsetHeight;
      if (h > 300) {
        originalFormHeight = h;
        if (window.innerWidth >= 992 && formWrapper) {
          formWrapper.style.minHeight = `${originalFormHeight}px`;
        }
      }
    }
  }

  measureFormHeight();
  window.addEventListener('resize', () => {
    if (window.innerWidth < 992) {
      if (formWrapper && !formWrapper.classList.contains('is-success-state')) {
        formWrapper.style.minHeight = '';
      }
    } else {
      measureFormHeight();
    }
  }, { passive: true });

  let isSubmitting = false;

  if (errorDismiss) {
    errorDismiss.addEventListener('click', () => {
      if (errorBanner) errorBanner.style.display = 'none';
    });
  }

  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  async function submitContactEnquiry(payload) {
    const actionUrl = form.getAttribute('action') || (typeof window !== 'undefined' && window.UNISLATE_CONTACT_API_URL);
    if (actionUrl && !actionUrl.startsWith('#') && !actionUrl.startsWith('javascript:')) {
      const res = await fetch(actionUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        throw new Error(`Server returned error status ${res.status}`);
      }
      return await res.json().catch(() => ({ ok: true }));
    }

    // Realistic asynchronous backend submission (1300ms processing delay)
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Allows testing error failure states via test keyword
        if (payload.email && payload.email.toLowerCase().includes('fail_test')) {
          reject(new Error('Network connection timeout. Please check your internet connection and try again.'));
        } else {
          resolve({ ok: true, id: 'UNS-' + Math.random().toString(36).substring(2, 9).toUpperCase() });
        }
      }, 1300);
    });
  }

  function showSubmissionError(msg) {
    if (errorBanner && errorText) {
      errorText.textContent = msg;
      errorBanner.style.display = 'flex';
      errorBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameValid = isFullNameValid(fullNameInput ? fullNameInput.value : '');
    const emailValid = isEmailValid(emailInput ? emailInput.value : '');
    const companyValid = isCompanyNameValid(companyNameInput ? companyNameInput.value : '');
    const companySizeValid = !!(companySizeSelect && companySizeSelect.value);
    const phoneValidResult = isPhoneValid(mobileNumberInput ? mobileNumberInput.value : '');
    const requirementValid = !!(requirementSelect && requirementSelect.value);

    setError(document.getElementById('groupFullName'), !nameValid);
    setError(document.getElementById('groupEmail'), !emailValid);
    setError(document.getElementById('groupCompanyName'), !companyValid);
    setError(document.getElementById('groupCompanySize'), !companySizeValid);
    setError(document.getElementById('groupMobileNumber'), !phoneValidResult);
    setError(document.getElementById('groupRequirement'), !requirementValid);

    // List of mandatory fields to check in logical tab order
    const fields = [
      { valid: nameValid, el: fullNameInput },
      { valid: emailValid, el: emailInput },
      { valid: companyValid, el: companyNameInput },
      { valid: companySizeValid, el: companySizeSelect },
      { valid: phoneValidResult, el: mobileNumberInput },
      { valid: requirementValid, el: requirementSelect }
    ];

    const firstInvalid = fields.find(f => !f.valid);
    if (firstInvalid) {
      if (firstInvalid.el) {
        firstInvalid.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstInvalid.el.focus();
      }
      return;
    }

    // Security Honeypot check: If bot filled the hidden honeypot field, simulate instant success without submitting
    const contactHoneypot = document.getElementById('contactWebsite');
    if (contactHoneypot && contactHoneypot.value) {
      if (btn) btn.classList.remove('is-submitting');
      isSubmitting = false;
      if (form) form.style.display = 'none';
      if (successCard) successCard.style.display = 'block';
      return;
    }

    // Prevent duplicate submissions
    if (isSubmitting) return;
    isSubmitting = true;

    if (errorBanner) errorBanner.style.display = 'none';

    // Transition button to loading state
    if (btn) {
      btn.disabled = true;
      btn.classList.add('is-submitting');
      const btnText = btn.querySelector('.btn-text');
      if (btnText) btnText.textContent = 'REQUESTING DEMO...';
    }

    const trimmedMessage = messageTextarea ? messageTextarea.value.trim() : '';

    const payload = {
      fullName: fullNameInput.value.trim(),
      email: emailInput.value.trim(),
      companyName: companyNameInput.value.trim(),
      companySize: companySizeSelect.value,
      countryCode: countryCodeSelect ? countryCodeSelect.value : '+91',
      mobileNumber: mobileNumberInput.value.trim(),
      primaryRequirement: requirementSelect.value,
      message: trimmedMessage || null
    };

    // Track real backend request in parallel
    let backendError = null;
    let backendDone = false;
    let backendData = null;

    const backendPromise = submitContactEnquiry(payload)
      .then(res => {
        backendDone = true;
        backendData = res;
        return res;
      })
      .catch(err => {
        backendDone = true;
        backendError = err;
        // Don't leave unhandled rejection; return error state
        return null;
      });

    // Check prefers-reduced-motion
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      try {
        await backendPromise;
        if (backendError) throw backendError;

        if (form && form.offsetHeight > 300) {
          originalFormHeight = form.offsetHeight;
        }
        if (window.innerWidth >= 992 && formWrapper && originalFormHeight > 0) {
          formWrapper.style.minHeight = `${originalFormHeight}px`;
        }
        form.style.display = 'none';
        if (formWrapper) formWrapper.classList.add('is-success-state');
        if (successCard) {
          successCard.style.display = 'flex';
          successCard.classList.add('is-active');
          if (successReceiptText) {
            successReceiptText.textContent = `Enquiry recorded for ${payload.fullName}`;
          }
        }
      } catch (err) {
        showSubmissionError(err.message || 'Unable to submit request. Please try again.');
      } finally {
        isSubmitting = false;
        if (btn) {
          btn.disabled = false;
          btn.classList.remove('is-submitting');
          const btnText = btn.querySelector('.btn-text');
          if (btnText) btnText.textContent = 'REQUEST A DEMO';
        }
      }
      return;
    }

    // --- Full Interactive Animated Submission Sequence (Deliberate ~5s Pacing) ---
    try {
      // Step 1 — Deliberate initial confirmation pause after clicking CTA button
      await wait(600);

      // Lock wrapper min-height to exact form height on desktop so section and left column never move or shrink
      if (form && form.offsetHeight > 300) {
        originalFormHeight = form.offsetHeight;
      }
      if (window.innerWidth >= 992 && formWrapper && originalFormHeight > 0) {
        formWrapper.style.minHeight = `${originalFormHeight}px`;
      }

      // Reset motion stage and avoid stretching to full form height
      if (motionStage) {
        motionStage.style.minHeight = '';
        motionStage.className = 'contact-motion-stage';
        motionStage.style.display = 'flex';
      }

      // Step 2 — Form smoothly transitions out
      form.classList.add('is-collapsing');
      await wait(450);
      form.style.display = 'none';

      // Step 3 — Clean white envelope appears centered
      if (motionStage) {
        motionStage.classList.add('is-active', 'state-envelope');
      }
      if (statusCaption) statusCaption.textContent = '';
      await wait(750);
      if (backendError) throw backendError;

      // Step 4 — Envelope top flap 3D folds closed
      if (motionStage) {
        motionStage.classList.add('envelope-closed');
      }
      await wait(850);
      if (backendError) throw backendError;

      // Step 4b — Small red wax seal appears at the center
      if (motionStage) {
        motionStage.classList.add('sealed');
      }
      await wait(750);
      if (backendError) throw backendError;

      // Step 5 — Sealed envelope shifts left, mailbox enters from right, front receiving door opens
      if (motionStage) {
        motionStage.classList.add('has-mailbox', 'state-mailbox-ready', 'door-open');
      }
      await wait(1050);
      if (backendError) throw backendError;

      // Step 6 — Envelope glides rightward and upward directly into the mailbox chamber, disappearing inside
      if (motionStage) {
        motionStage.classList.add('state-delivering');
      }
      await wait(1350);

      // Step 7 — Envelope is completely hidden inside chamber: close mailbox door
      if (motionStage) {
        motionStage.classList.remove('door-open');
        motionStage.classList.add('state-delivered');
      }
      await wait(800);

      // Step 7b — Mailbox external delivery flag raises into final vertical position
      if (motionStage) {
        motionStage.classList.add('flag-up');
      }
      await wait(850);

      // Await backend confirmation if still processing
      if (!backendDone) {
        await backendPromise;
      }
      if (backendError) throw backendError;

      // Step 8 — Smooth transition to Thank-You Success State
      if (motionStage) {
        motionStage.classList.remove('is-active');
      }
      await wait(450);
      if (motionStage) motionStage.style.display = 'none';

      if (formWrapper) {
        formWrapper.classList.add('is-success-state');
      }
      if (successCard) {
        successCard.style.display = 'flex';
        void successCard.offsetWidth;
        successCard.classList.add('is-active');
        if (successReceiptText) {
          successReceiptText.textContent = `Enquiry recorded for ${payload.fullName}`;
        }
      }
    } catch (err) {
      console.error('Submission failed:', err);
      if (formWrapper) {
        formWrapper.classList.remove('is-success-state');
      }
      // Stop animation and restore form with all fields preserved
      if (motionStage) {
        motionStage.classList.remove('is-active');
        await wait(250);
        motionStage.style.display = 'none';
        motionStage.className = 'contact-motion-stage';
      }
      form.style.display = 'flex';
      void form.offsetWidth;
      form.classList.remove('is-collapsing');

      showSubmissionError(err.message || 'Something went wrong while submitting. Please try again.');
    } finally {
      isSubmitting = false;
      if (btn) {
        btn.disabled = false;
        btn.classList.remove('is-submitting');
        const btnText = btn.querySelector('.btn-text');
        if (btnText) btnText.textContent = 'REQUEST A DEMO';
      }
    }
  });

  // Reset Button — Allows user to submit another enquiry smoothly
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      if (companySizeSelect) companySizeSelect.style.color = '';
      if (requirementSelect) requirementSelect.style.color = '';

      if (successCard) {
        successCard.classList.remove('is-active');
        setTimeout(() => {
          successCard.style.display = 'none';
          if (formWrapper) {
            formWrapper.classList.remove('is-success-state');
            formWrapper.style.minHeight = '';
          }
          form.style.display = 'flex';
          void form.offsetWidth;
          form.classList.remove('is-collapsing');
          measureFormHeight();
          form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          if (fullNameInput) fullNameInput.focus();
        }, 320);
      }
    });
  }
}

// ==========================================================================
// 5B. Gmail-Style Email Composer Modal Overlay Controller (Unislate Contact)
// ==========================================================================
function initEmailComposerModal() {
  const modal = document.getElementById('emailComposerModal');
  const trigger = document.getElementById('supportEmailTrigger');
  if (!modal || !trigger) return;

  const backdrop = document.getElementById('composerBackdrop');
  const card = document.getElementById('composerCard');
  const closeBtn = document.getElementById('composerCloseBtn');
  const copyBtn = document.getElementById('composerCopyAddressBtn');
  const copyTooltip = document.getElementById('composerCopyTooltip');
  const form = document.getElementById('emailComposerForm');
  const errorBanner = document.getElementById('composerErrorBanner');
  const errorText = document.getElementById('composerErrorText');
  const subjectInput = document.getElementById('composerSubject');
  const chips = modal.querySelectorAll('.composer-chip');
  const senderEmailInput = document.getElementById('composerSenderEmail');
  const senderEmailGroup = document.getElementById('composerSenderEmailGroup');
  const emailError = document.getElementById('composerEmailError');
  const messageInput = document.getElementById('composerMessage');
  const charCount = document.getElementById('composerCharCount');
  const sendBtn = document.getElementById('composerSendBtn');
  const successState = document.getElementById('composerSuccessState');
  const sentTime = document.getElementById('composerSentTime');
  const doneBtn = document.getElementById('composerDoneBtn');
  const newMsgBtn = document.getElementById('composerNewMsgBtn');

  let isSending = false;
  let lastActiveElement = null;

  // 1. Open Modal
  function openModal(e) {
    if (e) e.preventDefault();
    if (window.matchMedia('(max-width: 767px)').matches) return;
    lastActiveElement = document.activeElement;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    trigger.setAttribute('aria-expanded', 'true');

    // Smooth autofocus on subject or sender field after entrance animation
    setTimeout(() => {
      if (subjectInput && !subjectInput.value) {
        subjectInput.focus();
      } else if (senderEmailInput) {
        senderEmailInput.focus();
      }
    }, 180);
  }

  // 2. Close Modal
  function closeModal() {
    if (isSending) return; // Prevent closing mid-flight
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    trigger.setAttribute('aria-expanded', 'false');

    // Restore focus to trigger
    if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
      try { lastActiveElement.focus(); } catch (_) { }
    } else if (trigger) {
      trigger.focus();
    }

    // Reset card state after close transition completes so reopening is clean
    setTimeout(() => {
      if (!modal.classList.contains('is-open')) {
        if (card) card.classList.remove('is-success');
        if (successState) successState.style.display = 'none';
        if (form) form.style.display = 'flex';
      }
    }, 320);
  }

  // Wire up trigger clicks (support both ID and class fallback)
  trigger.addEventListener('click', openModal);
  const emailLinks = document.querySelectorAll('.contact-email-link');
  emailLinks.forEach(link => {
    if (link !== trigger) {
      link.addEventListener('click', openModal);
    }
  });

  // Wire up close triggers
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);
  if (doneBtn) doneBtn.addEventListener('click', closeModal);

  // Prevent clicks inside the composer card from closing the modal
  if (card) {
    card.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }

  // Escape key handler
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  // 3. Suggested Subject Chips Interaction
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const selectedSubject = chip.getAttribute('data-subject');
      if (subjectInput && selectedSubject) {
        subjectInput.value = selectedSubject;
        subjectInput.dispatchEvent(new Event('input', { bubbles: true }));

        // Visually indicate selected chip
        chips.forEach(c => c.classList.remove('is-active'));
        chip.classList.add('is-active');

        // Move focus to message area or visitor email for fluid flow
        if (senderEmailInput && !senderEmailInput.value) {
          senderEmailInput.focus();
        } else if (messageInput) {
          messageInput.focus();
        }
      }
    });
  });

  // Sync chip active state if visitor edits subject manually
  if (subjectInput) {
    subjectInput.addEventListener('input', () => {
      const currentVal = subjectInput.value.trim().toLowerCase();
      chips.forEach(chip => {
        const chipSubject = (chip.getAttribute('data-subject') || '').toLowerCase();
        if (currentVal && currentVal === chipSubject) {
          chip.classList.add('is-active');
        } else {
          chip.classList.remove('is-active');
        }
      });
    });
  }

  // 4. Copy Support Email Address Interaction
  if (copyBtn) {
    let copyTimer = null;
    copyBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const address = 'support@unislate.com';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(address);
        } else {
          // Fallback textarea copy
          const tempArea = document.createElement('textarea');
          tempArea.value = address;
          tempArea.style.position = 'fixed';
          tempArea.style.opacity = '0';
          document.body.appendChild(tempArea);
          tempArea.select();
          document.execCommand('copy');
          document.body.removeChild(tempArea);
        }

        copyBtn.classList.add('is-copied');
        if (copyTooltip) copyTooltip.textContent = 'Copied!';

        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (copyTooltip) copyTooltip.textContent = 'Copy address';
        }, 2000);
      } catch (_) {
        if (copyTooltip) copyTooltip.textContent = 'support@unislate.com';
      }
    });
  }

  // 5. Message Character Counter (max 3,000)
  if (messageInput && charCount) {
    messageInput.addEventListener('input', () => {
      if (messageInput.value.length > 3000) {
        messageInput.value = messageInput.value.slice(0, 3000);
      }
      charCount.textContent = messageInput.value.length.toLocaleString();
    });
  }

  // 6. Validation Helpers
  function validateEmail(val) {
    const trimmed = (val || '').trim();
    if (!trimmed || trimmed.length < 5 || trimmed.length > 120) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  }

  function clearEmailError() {
    if (senderEmailGroup) senderEmailGroup.classList.remove('has-error');
    if (emailError) emailError.textContent = '';
  }

  function setEmailError(msg) {
    if (senderEmailGroup) senderEmailGroup.classList.add('has-error');
    if (emailError) emailError.textContent = msg;
  }

  if (senderEmailInput) {
    senderEmailInput.addEventListener('input', clearEmailError);
    senderEmailInput.addEventListener('blur', () => {
      const val = senderEmailInput.value.trim();
      if (val && !validateEmail(val)) {
        setEmailError('Please enter a valid email address.');
      }
    });
  }

  // 7. Form Submission Handler
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSending) return;

      if (errorBanner) errorBanner.style.display = 'none';
      clearEmailError();

      const senderEmailVal = senderEmailInput ? senderEmailInput.value.trim() : '';
      const subjectVal = subjectInput ? subjectInput.value.trim() : '';
      const messageVal = messageInput ? messageInput.value.trim() : '';

      // Validation
      let hasError = false;
      if (!validateEmail(senderEmailVal)) {
        setEmailError('Please enter a valid email address.');
        if (senderEmailInput) senderEmailInput.focus();
        hasError = true;
      }

      if (!messageVal) {
        if (!hasError && messageInput) messageInput.focus();
        if (errorBanner && errorText) {
          errorText.textContent = 'Please write a message before sending.';
          errorBanner.style.display = 'flex';
        }
        hasError = true;
      }

      if (hasError) return;

      // Security Honeypot check: If bot filled the hidden honeypot field, simulate instant success without submitting
      const composerHoneypot = document.getElementById('composerWebsite');
      if (composerHoneypot && composerHoneypot.value) {
        if (form) form.style.display = 'none';
        if (successState) successState.style.display = 'flex';
        return;
      }

      // Enter Sending State
      isSending = true;
      if (sendBtn) {
        sendBtn.disabled = true;
        sendBtn.classList.add('is-sending');
        const sendText = sendBtn.querySelector('.send-text');
        if (sendText) sendText.textContent = 'Sending...';
      }

      const payload = {
        senderEmail: senderEmailVal,
        subject: subjectVal || 'General Inquiry from Unislate Contact Page',
        message: messageVal,
      };

      try {
        const response = await fetch('/api/send-email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(data.error || `Unable to send message (${response.status}).`);
        }

        // Confirmed Success State
        if (sentTime) {
          sentTime.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }

        if (card) {
          card.classList.add('is-success');
        }

        form.style.display = 'none';
        if (successState) successState.style.display = 'flex';

      } catch (err) {
        // Recoverable Error State: preserve all entered values!
        console.error('Email composer delivery error:', err);
        if (errorBanner && errorText) {
          errorText.textContent = err.message || 'Unable to send message. Please check your connection and try again.';
          errorBanner.style.display = 'flex';
        }
      } finally {
        isSending = false;
        if (sendBtn) {
          sendBtn.disabled = false;
          sendBtn.classList.remove('is-sending');
          const sendText = sendBtn.querySelector('.send-text');
          if (sendText) sendText.textContent = 'Send';
        }
      }
    });
  }

  // 8. Send Another Message Reset Handler
  if (newMsgBtn) {
    newMsgBtn.addEventListener('click', () => {
      if (card) card.classList.remove('is-success');
      if (form) form.reset();
      chips.forEach(c => c.classList.remove('is-active'));
      if (charCount) charCount.textContent = '0';
      clearEmailError();
      if (errorBanner) errorBanner.style.display = 'none';

      if (successState) successState.style.display = 'none';
      if (form) {
        form.style.display = 'flex';
        if (subjectInput) subjectInput.focus();
      }
    });
  }
}

// ==========================================================================
// Minimalist Typographic Editorial Hero & Visual Showcase Engine
// ==========================================================================
// ==========================================================================
// BlurReveal Text Animation Engine
// Direct implementation of Framer Motion / Motion BlurReveal component:
// - Hidden: opacity: 0, filter: blur(14px), y: 12px
// - Visible: opacity: 1, filter: blur(0px), y: 0px
// - Staggered character flow spanning 2.0 seconds
// ==========================================================================
function setupBlurReveal(element, options = {}) {
  if (!element) return null;
  const rawText = (element.textContent || '').trim();
  if (!rawText) return null;

  // Total desired effect flow: 2.0 seconds
  const totalFlow = options.totalDuration !== undefined ? options.totalDuration : 2.0;
  const words = rawText.split(' ');
  const totalChars = rawText.replace(/\s+/g, '').length; // 8 chars for UNISLATE
  const lastIndex = Math.max(1, totalChars - 1); // 7

  // Stagger = 0.12s, charDuration = 1.16s => (7 * 0.12s) + 1.16s = 2.0s total flow
  const stagger = options.stagger !== undefined ? options.stagger : 0.12;
  const baseDuration = options.baseDuration !== undefined ? options.baseDuration : Math.max(0.6, totalFlow - (lastIndex * stagger));

  element.classList.add('blur-reveal-container');

  // Accessible screen reader announcement
  const srOnly = document.createElement('span');
  srOnly.className = 'sr-only';
  srOnly.textContent = rawText;

  // Visual animated character layout
  const wordsFragment = document.createDocumentFragment();
  let globalCharIndex = 0;

  words.forEach((word, wordIndex) => {
    const wordSpan = document.createElement('span');
    wordSpan.className = 'blur-reveal-word';
    wordSpan.setAttribute('aria-hidden', 'true');

    word.split('').forEach((char) => {
      const charSpan = document.createElement('span');
      charSpan.className = 'blur-reveal-char';
      charSpan.textContent = char;
      charSpan.style.setProperty('--char-index', globalCharIndex);
      charSpan.style.setProperty('--char-stagger', `${stagger}s`);
      charSpan.style.setProperty('--char-duration', `${baseDuration}s`);
      wordSpan.appendChild(charSpan);
      globalCharIndex++;
    });

    if (wordIndex < words.length - 1) {
      const spaceSpan = document.createElement('span');
      spaceSpan.className = 'blur-reveal-char';
      spaceSpan.innerHTML = '&nbsp;';
      spaceSpan.style.setProperty('--char-index', globalCharIndex);
      spaceSpan.style.setProperty('--char-stagger', `${stagger}s`);
      spaceSpan.style.setProperty('--char-duration', `${baseDuration}s`);
      wordSpan.appendChild(spaceSpan);
      globalCharIndex++;
    }

    wordsFragment.appendChild(wordSpan);
  });

  element.innerHTML = '';
  element.appendChild(srOnly);
  element.appendChild(wordsFragment);

  return {
    trigger: (onComplete) => {
      element.classList.add('is-revealed');
      if (typeof onComplete === 'function') {
        setTimeout(onComplete, Math.round(totalFlow * 1000));
      }
    },
    reset: () => {
      element.classList.remove('is-revealed');
    },
    totalDuration: totalFlow
  };
}

// ==========================================================================
// Reusable FAQ "Ask Your Question" Modal Component
// ==========================================================================
function initFaqQuestionModal() {
  const faqSections = document.querySelectorAll('.faq-section');
  if (!faqSections.length) return;

  // Ensure every FAQ section across the site has the supporting CTA inside .faq-left-col
  faqSections.forEach((section) => {
    const leftCol = section.querySelector('.faq-left-col');
    if (leftCol && !leftCol.querySelector('.faq-ask-trigger')) {
      const cta = document.createElement('p');
      cta.className = 'faq-ask-cta';
      cta.innerHTML = 'Still have questions? <button type="button" class="faq-ask-trigger" data-open-faq-modal>Ask your question.</button>';
      leftCol.appendChild(cta);
    }
  });

  // Mount reusable modal once per document
  let backdrop = document.getElementById('faqQuestionModal');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'faqQuestionModal';
    backdrop.className = 'faq-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'faqModalTitle');
    backdrop.hidden = true;
    backdrop.innerHTML = `
      <div class="faq-modal-dialog">
        <button type="button" class="faq-modal-close" aria-label="Close popup">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
            <line x1="3" y1="3" x2="13" y2="13"></line>
            <line x1="13" y1="3" x2="3" y2="13"></line>
          </svg>
        </button>
        <h3 class="faq-modal-title" id="faqModalTitle">Ask your question</h3>
        <p class="faq-modal-desc">Have a question that isn't covered here? Share it with us, and our team will get back to you with a helpful response.</p>

        <form class="faq-modal-form" id="faqQuestionForm" novalidate>
          <div class="faq-modal-field" data-field="name">
            <label class="faq-modal-label" for="faqQuestionName">Name</label>
            <input class="faq-modal-input" id="faqQuestionName" name="name" type="text" placeholder="Enter your name" required autocomplete="name" maxlength="100">
            <span class="faq-modal-field-error" aria-live="polite"></span>
          </div>

          <div class="faq-modal-field" data-field="email">
            <label class="faq-modal-label" for="faqQuestionEmail">Email ID</label>
            <input class="faq-modal-input" id="faqQuestionEmail" name="email" type="email" placeholder="Enter your email address" required autocomplete="email" maxlength="100">
            <span class="faq-modal-field-error" aria-live="polite"></span>
          </div>

          <div class="faq-modal-field" data-field="question">
            <label class="faq-modal-label" for="faqQuestionText">Your question</label>
            <textarea class="faq-modal-textarea" id="faqQuestionText" name="question" placeholder="Write your question here..." required maxlength="3000"></textarea>
            <span class="faq-modal-field-error" aria-live="polite"></span>
          </div>

          <div class="faq-modal-server-error" id="faqModalServerError" hidden></div>

          <button type="submit" class="faq-modal-submit" id="faqModalSubmitBtn">Submit question</button>
          <p class="faq-modal-note">Our team will review your question and get back to you within 24 hours.</p>
        </form>

        <div class="faq-modal-success" id="faqModalSuccess" role="region" aria-label="Question submission confirmation" hidden>
          <div class="success-card-inner">
            <div class="success-icon-badge">
              <div class="success-ring-glow"></div>
              <svg class="success-check-svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#FF6600" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h2 class="success-headline">Thank you for reaching out!</h2>
            <p class="success-body">
              We've received your question. Our team will review it and get back to you within 24 hours.
            </p>
            <div class="success-receipt-pill">
              <span class="receipt-dot"></span>
              <span class="receipt-text" id="faqSuccessReceiptText">Enquiry recorded</span>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);
  }

  const dialog = backdrop.querySelector('.faq-modal-dialog');
  const closeBtn = backdrop.querySelector('.faq-modal-close');
  const form = document.getElementById('faqQuestionForm');
  const nameInput = document.getElementById('faqQuestionName');
  const emailInput = document.getElementById('faqQuestionEmail');
  const questionInput = document.getElementById('faqQuestionText');
  const submitBtn = document.getElementById('faqModalSubmitBtn');
  const serverErrorEl = document.getElementById('faqModalServerError');
  const successEl = document.getElementById('faqModalSuccess');
  const receiptTextEl = document.getElementById('faqSuccessReceiptText');

  let lastTrigger = null;
  let isSubmitting = false;
  let savedHtmlOverflow = '';
  let savedBodyOverflow = '';

  function setFieldError(fieldKey, message) {
    const fieldWrap = backdrop.querySelector(`.faq-modal-field[data-field="${fieldKey}"]`);
    if (!fieldWrap) return;
    const errorEl = fieldWrap.querySelector('.faq-modal-field-error');
    if (message) {
      fieldWrap.classList.add('has-error');
      if (errorEl) errorEl.textContent = message;
    } else {
      fieldWrap.classList.remove('has-error');
      if (errorEl) errorEl.textContent = '';
    }
  }

  function clearAllErrors() {
    setFieldError('name', '');
    setFieldError('email', '');
    setFieldError('question', '');
    if (serverErrorEl) {
      serverErrorEl.hidden = true;
      serverErrorEl.textContent = '';
    }
  }

  function openModal(trigger) {
    lastTrigger = trigger || document.activeElement;
    clearAllErrors();
    if (dialog) dialog.classList.remove('is-success');
    form.hidden = false;
    successEl.hidden = true;

    savedHtmlOverflow = document.documentElement.style.overflow;
    savedBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    backdrop.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      if (nameInput) nameInput.focus();
    });
  }

  function closeModal() {
    if (backdrop.hidden) return;
    backdrop.classList.remove('is-open');
    document.documentElement.style.overflow = savedHtmlOverflow;
    document.body.style.overflow = savedBodyOverflow;
    setTimeout(() => {
      if (!backdrop.classList.contains('is-open')) {
        backdrop.hidden = true;
      }
    }, 240);
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-faq-modal]');
    if (trigger) {
      e.preventDefault();
      openModal(trigger);
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !backdrop.hidden) {
      closeModal();
    }
  });

  [
    { input: nameInput, key: 'name' },
    { input: emailInput, key: 'email' },
    { input: questionInput, key: 'question' }
  ].forEach(({ input, key }) => {
    if (!input) return;
    input.addEventListener('input', () => setFieldError(key, ''));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    clearAllErrors();

    const nameVal = (nameInput.value || '').trim();
    const emailVal = (emailInput.value || '').trim();
    const questionVal = (questionInput.value || '').trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let hasError = false;
    if (!nameVal) {
      setFieldError('name', 'Please enter your name.');
      hasError = true;
    }
    if (!emailVal) {
      setFieldError('email', 'Please enter your email address.');
      hasError = true;
    } else if (!emailRegex.test(emailVal)) {
      setFieldError('email', 'Please enter a valid email address.');
      hasError = true;
    }
    if (!questionVal) {
      setFieldError('question', 'Please write your question before submitting.');
      hasError = true;
    }

    if (hasError) return;

    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          senderEmail: emailVal,
          subject: `FAQ Question from ${nameVal}`.slice(0, 160),
          message: `Name: ${nameVal}\nEmail: ${emailVal}\nPage: ${window.location.pathname}\n\nQuestion:\n${questionVal}`
        })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        throw new Error(data.error || `Unable to submit your question (${response.status}).`);
      }

      if (receiptTextEl) {
        receiptTextEl.textContent = nameVal ? `Enquiry recorded for ${nameVal}` : 'Enquiry recorded';
      }
      if (dialog) dialog.classList.add('is-success');
      form.reset();
      form.hidden = true;
      successEl.hidden = false;
    } catch (err) {
      if (serverErrorEl) {
        serverErrorEl.textContent = err.message || 'Unable to submit your question. Please try again.';
        serverErrorEl.hidden = false;
      }
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit question';
    }
  });
}

// ==========================================================================
// Minimalist Typographic Editorial Hero & Sequenced Entrance Engine
// Order of visibility:
// 1. Immediately as loader completes (0s gap), the hero text (UNISLATE) flows across 2 seconds
// 2. 1.0 second after UNISLATE completes, the image comes
// 3. 1.0 second after the image, the supporting text comes
// ==========================================================================
function initHeroEditorial() {
  const brandTitle = document.getElementById('heroBrandTitle');
  const container = document.querySelector('.hero-wordmark-container');
  const heroVisual = document.getElementById('heroVisual');
  const supportingRow = document.querySelector('.hero-supporting-row');
  if (!brandTitle || !container) return;

  // Setup BlurReveal on hero brand typography with 2.0s flow
  const blurController = setupBlurReveal(brandTitle, {
    totalDuration: 2.0,
    stagger: 0.12,
    baseDuration: 1.16
  });

  function adjustTypography() {
    const containerWidth = container.clientWidth || container.offsetWidth;
    if (!containerWidth) return;

    // Target width: span ~96% of the container inner width for edge-to-edge scale
    const targetWidth = containerWidth * 0.96;

    // Reset font size to CSS baseline clamp to calculate natural proportion
    brandTitle.style.fontSize = '';
    const currentScrollWidth = brandTitle.scrollWidth;
    if (!currentScrollWidth) return;

    const currentSize = parseFloat(window.getComputedStyle(brandTitle).fontSize);
    if (!currentSize) return;

    let computedSize = currentSize * (targetWidth / currentScrollWidth);

    // Bound sizing to ensure balance across screen types
    const minSize = Math.max(34, Math.floor(containerWidth * 0.09));
    const maxSize = Math.max(280, Math.floor(containerWidth * 0.22));
    computedSize = Math.min(maxSize, Math.max(minSize, computedSize));

    brandTitle.style.fontSize = `${computedSize.toFixed(1)}px`;
  }

  // Adjust on load, resize, and font ready
  adjustTypography();
  window.addEventListener('resize', adjustTypography, { passive: true });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(adjustTypography);
  }

  // Subtle interactive click on corner action button in visual showcase if present
  const actionBtn = document.querySelector('.visual-action-btn');
  if (actionBtn) {
    actionBtn.addEventListener('click', () => {
      const capabilities = document.getElementById('capabilities');
      if (capabilities) {
        capabilities.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Reduced motion preference: immediately reveal all elements
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    if (blurController) blurController.trigger();
    brandTitle.classList.add('is-revealed');
    if (heroVisual) heroVisual.classList.add('is-revealed');
    if (supportingRow) supportingRow.classList.add('is-revealed');
    const taglineBlock = document.querySelector('.hero-tagline-block');
    const poweredBlock = document.querySelector('.hero-powered-block');
    if (taglineBlock) taglineBlock.classList.add('is-revealed');
    if (poweredBlock) poweredBlock.classList.add('is-revealed');
    return;
  }

  // Sequenced Visibility Controller
  // 1. Immediately as loader completes (0s gap), UNISLATE hero text and carousel start at the exact same time
  // 2. Then, the supporting tagline text ("Software that earns its place...") reveals
  // 3. Then, the "Powered by SAGOUS" brand block reveals
  let sequenceStarted = false;

  function runHeroEntranceSequence() {
    if (sequenceStarted) return;
    sequenceStarted = true;

    const taglineBlock = document.querySelector('.hero-tagline-block');
    const poweredBlock = document.querySelector('.hero-powered-block');

    // 1. Start BOTH the UNISLATE wordmark and the below carousel at the exact same time
    if (blurController) {
      blurController.trigger();
    } else {
      brandTitle.classList.add('is-revealed');
    }

    if (heroVisual) {
      heroVisual.classList.add('is-revealed');
    }

    // 2. Then, reveal "Software that earns its place..." as the wordmark and carousel settle
    setTimeout(() => {
      if (taglineBlock) taglineBlock.classList.add('is-revealed');

      // 3. And then reveal "Powered by SAGOUS"
      setTimeout(() => {
        if (poweredBlock) poweredBlock.classList.add('is-revealed');
        if (supportingRow) supportingRow.classList.add('is-revealed');
      }, 500);

    }, 1600);
  }

  // Trigger entrance sequence once the site loader completes its exit transition
  if (window.__unislateLoaderDone) {
    runHeroEntranceSequence();
  } else {
    window.addEventListener('unislate:loader-done', runHeroEntranceSequence, { once: true });
    // Fallback: If loader-done doesn't fire within 5s, proceed safely
    setTimeout(runHeroEntranceSequence, 5000);
  }
}

// =============================================================================
// SECTION: Centralised Site Animation Loader System
// =============================================================================
function generateTabId() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function isHomepage() {
  const p = (window.location.pathname || '').replace(/\/+$/, '') || '/';
  return p === '/' || p === '/index.html';
}

export function getNavType() {
  try {
    const entries = performance.getEntriesByType('navigation');
    if (entries && entries.length > 0) {
      return entries[0].type;
    }
  } catch (_) { }
  if (window.performance && window.performance.navigation) {
    const t = window.performance.navigation.type;
    if (t === 0) return 'navigate';
    if (t === 1) return 'reload';
    if (t === 2) return 'back_forward';
  }
  return 'navigate';
}

export function shouldShowLoader() {
  // STRICT DIRECTIVE: The loader ONLY runs on the homepage.
  if (!isHomepage()) {
    return false;
  }
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  if (document.documentElement.dataset.loaderSkip === '1') {
    return false;
  }

  const navType = getNavType();
  if (navType === 'back_forward') return false;
  // If someone refreshes the homepage, always show the loader
  if (navType === 'reload') return true;

  // Internal navigation between pages skips the loader
  if (sessionStorage.getItem('unislate_internal_nav') === '1') {
    sessionStorage.removeItem('unislate_internal_nav');
    return false;
  }

  // Initial load or duplicated tab of the homepage
  sessionStorage.setItem('unislate_tab_id', generateTabId());
  return true;
}

if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('a');
    if (!link) return;
    if (link.target && link.target !== '_self') return;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return;

    try {
      const url = new URL(link.href, window.location.origin);
      if (url.origin === window.location.origin) {
        sessionStorage.setItem('unislate_internal_nav', '1');
      }
    } catch (_) { }
  }, true);

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      const el = document.getElementById('siteAnimationLoader');
      if (el) el.style.display = 'none';
      document.documentElement.dataset.loaderSkip = '1';
    }
  });
}

export function runLoaderAnimation(loaderEl) {
  return new Promise((resolve) => {
    if (!loaderEl) { resolve(); return; }

    const barFill = loaderEl.querySelector('#animLoaderBarFill');
    const counterVal = loaderEl.querySelector('#animCounterVal');

    const scrollY = window.scrollY || window.pageYOffset || 0;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';

    const DURATION = 2400;
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    let startTime = null;
    let rafId = null;
    let safetyTimer = null;

    function tick(ts) {
      if (!startTime) startTime = ts;
      const elapsed = ts - startTime;
      const progress = Math.min(elapsed / DURATION, 1);
      const eased = easeOutCubic(progress);
      const pct = Math.min(100, Math.floor(eased * 100));

      if (counterVal) counterVal.textContent = pct;
      if (barFill) barFill.style.width = `${eased * 100}%`;

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        if (counterVal) counterVal.textContent = '100';
        if (barFill) barFill.style.width = '100%';
        if (safetyTimer) clearTimeout(safetyTimer);

        setTimeout(() => {
          loaderEl.classList.add('is-exiting');

          document.body.style.overflow = '';
          document.documentElement.style.overflow = '';
          document.body.style.position = '';
          document.body.style.top = '';
          document.body.style.width = '';
          window.scrollTo(0, scrollY);

          window.__unislateLoaderExited = true;
          window.dispatchEvent(new CustomEvent('unislate:loader-exit'));

          setTimeout(() => {
            loaderEl.style.display = 'none';
            window.__unislateLoaderDone = true;
            window.dispatchEvent(new CustomEvent('unislate:loader-done'));
            resolve();
          }, 880);
        }, 180);
      }
    }

    rafId = requestAnimationFrame(tick);

    safetyTimer = setTimeout(() => {
      if (rafId) cancelAnimationFrame(rafId);
      loaderEl.style.display = 'none';
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      window.__unislateLoaderExited = true;
      window.__unislateLoaderDone = true;
      window.dispatchEvent(new CustomEvent('unislate:loader-exit'));
      window.dispatchEvent(new CustomEvent('unislate:loader-done'));
      resolve();
    }, 6000);
  });
}

const LOADER_MARKUP = `
<aside id="siteAnimationLoader" class="anim-loader-overlay" aria-label="Loading Unislate" aria-live="polite">
  <div class="anim-loader-container">
    <div class="anim-loader-top">
      <span class="anim-loader-brand">Unislate<span class="anim-brand-copy">©</span></span>
    </div>
    <div class="anim-loader-middle">
      <div class="anim-loader-bar-track">
        <div class="anim-loader-bar-fill" id="animLoaderBarFill"></div>
      </div>
    </div>
    <div class="anim-loader-bottom">
      <div class="anim-loader-counter">
        <span class="anim-counter-val" id="animCounterVal">0</span><span class="anim-counter-pct">%</span>
      </div>
    </div>
  </div>
</aside>`.trim();

export function ensureLoaderElement() {
  if (!isHomepage()) return null;
  let el = document.getElementById('siteAnimationLoader');
  if (!el) {
    const temp = document.createElement('div');
    temp.innerHTML = LOADER_MARKUP;
    el = temp.firstElementChild;
    document.body.insertBefore(el, document.body.firstChild);
  }
  return el;
}

export async function initLoader() {
  if (!isHomepage()) {
    const el = document.getElementById('siteAnimationLoader');
    if (el) el.remove();
    return;
  }

  const show = shouldShowLoader();

  if (!show) {
    const el = document.getElementById('siteAnimationLoader');
    if (el) el.style.display = 'none';
    window.__unislateLoaderExited = true;
    window.__unislateLoaderDone = true;
    window.dispatchEvent(new CustomEvent('unislate:loader-exit'));
    window.dispatchEvent(new CustomEvent('unislate:loader-done'));
    return;
  }

  const loaderEl = ensureLoaderElement();
  if (!loaderEl) {
    window.__unislateLoaderExited = true;
    window.dispatchEvent(new CustomEvent('unislate:loader-exit'));
    return;
  }
  document.documentElement.removeAttribute('data-loader-skip');
  loaderEl.style.display = '';

  window.replayLoader = () => {
    loaderEl.classList.remove('is-exiting');
    loaderEl.style.display = '';
    const bar = loaderEl.querySelector('#animLoaderBarFill');
    const val = loaderEl.querySelector('#animCounterVal');
    if (bar) bar.style.width = '0%';
    if (val) val.textContent = '0';
    initLoader();
  };

  await runLoaderAnimation(loaderEl);
}

// =============================================================================
// SECTION: Liquid Chrome & Prismatic Metallic Ribbons WebGL2 Engine
// =============================================================================
const VERTEX_SHADER = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
    vUv = vec2(aPos.x * 0.5 + 0.5, aPos.y * 0.5 + 0.5);
    gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
uniform vec2 uPointerVel;
uniform float uPointerActive;
uniform float uAspect;

vec3 toSrgb(vec3 c) {
    c = max(c, 0.0);
    return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

mat2 rot(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c);
}

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                       -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
}

float hash(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
}

float getMetallicHeight(vec2 p) {
    vec2 pCur = (uPointer - 0.5) * vec2(uAspect, 1.0);
    vec2 toPtr = p - pCur;
    float dist = length(toPtr);
    
    float radius = 0.55;
    float falloff = exp(-dist * dist / (radius * radius * 0.45));
    
    vec2 posWarp = toPtr * (falloff * 0.45) * uPointerActive;
    vec2 velWarp = uPointerVel * (exp(-dist * dist / 0.16) * 2.8) * uPointerActive;
    
    vec2 totalWarp = posWarp + velWarp;
    vec2 warpedP = p - totalWarp * 0.68;
    
    float angle = -0.57;
    vec2 rotP = rot(angle) * warpedP;
    
    float t = uTime * 0.13;
    
    float w1 = snoise(vec2(rotP.x * 4.5, rotP.y * 1.5) + vec2(t * 0.15, -t * 0.10));
    float w2 = snoise(vec2(rotP.x * 9.0 + w1 * 1.8, rotP.y * 2.5 - t * 0.12));
    
    float waveY = sin(rotP.y * 3.0 + t * 0.32) * 1.35 + cos(rotP.y * 6.0 - t * 0.18) * 0.6;
    float streakCoord = rotP.x * 36.0 + w1 * 2.4 + w2 * 1.2 + waveY;
    
    float r1 = sin(streakCoord);
    float r2 = sin(streakCoord * 2.0 + rotP.y * 0.7) * 0.45;
    float r3 = cos(streakCoord * 3.0 - rotP.y * 1.2) * 0.22;
    float r4 = sin(streakCoord * 0.5 + rotP.y * 0.3) * 0.35;
    
    float h = r1 * 0.48 + r2 * 0.28 + r3 * 0.14 + r4 * 0.20;
    
    float macroRoll = sin(rotP.x * 3.5 + rotP.y * 1.6 + t * 0.22) * 0.22;
    h += macroRoll;
    
    if (uPointerActive > 0.01) {
        float speed = length(uPointerVel);
        float ripple = sin(dist * 26.0 - uTime * 7.5) * exp(-dist * 4.0);
        h += ripple * (0.09 + speed * 0.16) * uPointerActive;
    }
    
    return h;
}

vec3 getNormal(vec2 p, out vec2 dH) {
    vec2 eps = vec2(1.2 / uResolution.y, 0.0);
    float hC = getMetallicHeight(p);
    float hR = getMetallicHeight(p + eps.xy);
    float hT = getMetallicHeight(p + eps.yx);
    
    dH = vec2((hR - hC) / eps.x, (hT - hC) / eps.x);
    return normalize(vec3(-dH.x * 0.16, -dH.y * 0.16, 1.0));
}

const vec3 colWhite       = vec3(1.0, 1.0, 1.0);
const vec3 colSilverPure  = vec3(0.97, 0.98, 1.0);
const vec3 colSilverHi    = vec3(0.92, 0.94, 0.97);
const vec3 colSilverMid   = vec3(0.83, 0.86, 0.91);
const vec3 colSlateLight  = vec3(0.68, 0.73, 0.81);
const vec3 colSlateDark   = vec3(0.36, 0.42, 0.50);
const vec3 colGraphite    = vec3(0.22, 0.26, 0.33);

const vec3 colChampagne   = vec3(0.98, 0.91, 0.82);
const vec3 colCyanIcy     = vec3(0.82, 0.90, 0.98);
const vec3 colBronzeWarm  = vec3(0.94, 0.86, 0.76);

vec3 sampleMetal(float reflY) {
    if (reflY < 0.10) {
        return mix(colGraphite, colSlateDark, smoothstep(0.0, 0.10, reflY));
    } else if (reflY < 0.32) {
        return mix(colSlateDark, colSlateLight, smoothstep(0.10, 0.32, reflY));
    } else if (reflY < 0.62) {
        return mix(colSlateLight, colSilverMid, smoothstep(0.32, 0.62, reflY));
    } else if (reflY < 0.84) {
        return mix(colSilverMid, colSilverHi, smoothstep(0.62, 0.84, reflY));
    } else {
        return mix(colSilverHi, colWhite, smoothstep(0.84, 1.0, reflY));
    }
}

void main() {
    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
    
    vec2 dH;
    vec3 N = getNormal(p, dH);
    vec3 V = vec3(0.0, 0.0, 1.0);
    
    // Key Light 1: Sharp Specular White Highlight (top-left)
    vec3 L1 = normalize(vec3(-0.58, 0.74, 0.82));
    vec3 H1 = normalize(L1 + V);
    float NdotL1 = max(dot(N, L1), 0.0);
    float spec1 = pow(max(dot(N, H1), 0.0), 45.0);
    float glint1 = pow(max(dot(N, H1), 0.0), 130.0);
    
    // Key Light 2: Warm Champagne Fill Specular (top-right)
    vec3 L2 = normalize(vec3(0.55, 0.75, 0.75));
    vec3 H2 = normalize(L2 + V);
    float spec2 = pow(max(dot(N, H2), 0.0), 24.0);
    
    // Fill Light 3: Cool Ambient Slate (bottom-left)
    vec3 L3 = normalize(vec3(-0.45, -0.65, 0.60));
    vec3 H3 = normalize(L3 + V);
    float spec3 = pow(max(dot(N, H3), 0.0), 16.0);
    
    // Fresnel reflection
    float NdotV = max(dot(N, V), 0.0);
    float fresnel = 0.70 + 0.30 * pow(1.0 - NdotV, 3.5);
    
    // Chromatic dispersion for prismatic edge caustics
    vec2 dispDir = normalize(dH + vec2(1e-5));
    vec3 Nr = normalize(N + vec3(dispDir * 0.045, 0.0));
    vec3 Ng = N;
    vec3 Nb = normalize(N - vec3(dispDir * 0.045, 0.0));
    
    vec3 R_r = reflect(-V, Nr);
    vec3 R_g = reflect(-V, Ng);
    vec3 R_b = reflect(-V, Nb);
    
    float tR = clamp((R_r.y * 0.70 + R_r.x * 0.30) * 0.5 + 0.5, 0.0, 1.0);
    float tG = clamp((R_g.y * 0.70 + R_g.x * 0.30) * 0.5 + 0.5, 0.0, 1.0);
    float tB = clamp((R_b.y * 0.70 + R_b.x * 0.30) * 0.5 + 0.5, 0.0, 1.0);
    
    vec3 baseMetal = vec3(
        sampleMetal(tR).r,
        sampleMetal(tG).g,
        sampleMetal(tB).b
    );
    
    // Delicate champagne, cyan, and bronze iridescent accents along ribbon slopes
    float slope = length(dH) * 0.08;
    float causticWave = sin(R_g.x * 6.0 + R_g.y * 3.6 + uTime * 0.22) * 0.5 + 0.5;
    vec3 causticCol = mix(colCyanIcy, mix(colChampagne, colBronzeWarm, sin(R_g.y * 4.5) * 0.5 + 0.5), causticWave);
    baseMetal = mix(baseMetal, causticCol, clamp(slope * 0.32, 0.0, 0.28));
    
    // High-key lighting composition (light, bright silver reflections)
    vec3 finalColor = baseMetal * (0.86 + NdotL1 * 0.26);
    finalColor += colWhite * (spec1 * 0.68 + glint1 * 0.58);
    finalColor += colChampagne * (spec2 * 0.38);
    finalColor += colCyanIcy * (spec3 * 0.22);
    finalColor *= fresnel;
    
    // Subtle physical micro-grain (anisotropic brushed texture)
    float grain = (hash(vUv * uResolution.xy * 0.5 + uTime * 0.02) - 0.5) * 0.014;
    finalColor += vec3(grain);
    
    fragColor = vec4(toSrgb(clamp(finalColor, 0.0, 1.0)), 1.0);
}`;

export class FlutedGlassRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.w = 0;
    this.h = 0;
    this.cssW = 1;
    this.cssH = 1;

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
    if (!gl) throw new Error('WebGL2 unavailable');
    this.gl = gl;

    this.program = this.createProgram(gl, VERTEX_SHADER, FRAGMENT_SHADER);

    const buf = gl.createBuffer();
    this.vao = gl.createVertexArray();
    gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const p = this.program;
    this.locs = {
      uResolution: gl.getUniformLocation(p, 'uResolution'),
      uTime: gl.getUniformLocation(p, 'uTime'),
      uPointer: gl.getUniformLocation(p, 'uPointer'),
      uPointerVel: gl.getUniformLocation(p, 'uPointerVel'),
      uPointerActive: gl.getUniformLocation(p, 'uPointerActive'),
      uAspect: gl.getUniformLocation(p, 'uAspect'),
    };

    this.pointer = {
      targetX: 0.5,
      targetY: 0.5,
      currentX: 0.5,
      currentY: 0.5,
      velX: 0,
      velY: 0,
      smoothVelX: 0,
      smoothVelY: 0,
      prevRawX: 0.5,
      prevRawY: 0.5,
      active: 0.0,
      targetActive: 0.0,
    };
  }

  compileShader(gl, type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      const err = gl.getShaderInfoLog(s);
      gl.deleteShader(s);
      throw new Error(err || 'compile failed');
    }
    return s;
  }

  createProgram(gl, vsSource, fsSource) {
    const p = gl.createProgram();
    gl.attachShader(p, this.compileShader(gl, gl.VERTEX_SHADER, vsSource));
    gl.attachShader(p, this.compileShader(gl, gl.FRAGMENT_SHADER, fsSource));
    gl.bindAttribLocation(p, 0, 'aPos');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(p) || 'link failed');
    }
    return p;
  }

  resize(w, h, dpr = window.devicePixelRatio || 1) {
    w = Math.max(1, w);
    h = Math.max(1, h);
    const scale = Math.min(Math.max(dpr, 1), 2.0);
    const pixelW = Math.max(1, Math.round(w * scale));
    const pixelH = Math.max(1, Math.round(h * scale));

    this.cssW = w;
    this.cssH = h;

    if (pixelW !== this.w || pixelH !== this.h) {
      this.canvas.width = pixelW;
      this.canvas.height = pixelH;
      this.w = pixelW;
      this.h = pixelH;
    }
  }

  updatePointer(rawNormX, rawNormY, isInside, dt = 0.016) {
    const ptr = this.pointer;
    dt = Math.max(0.001, Math.min(dt, 0.1));

    if (isInside) {
      ptr.targetX = rawNormX;
      ptr.targetY = 1.0 - rawNormY;
      ptr.targetActive = 1.0;

      const rawVx = (rawNormX - ptr.prevRawX) / dt;
      const rawVy = (1.0 - rawNormY - ptr.prevRawY) / dt;
      ptr.prevRawX = rawNormX;
      ptr.prevRawY = 1.0 - rawNormY;

      ptr.velX = ptr.velX * 0.82 + rawVx * 0.18;
      ptr.velY = ptr.velY * 0.82 + rawVy * 0.18;
    } else {
      ptr.targetActive = 0.0;
      ptr.velX *= 0.90;
      ptr.velY *= 0.90;
    }

    const posLerp = 1.0 - Math.exp(-dt * 14.0);
    ptr.currentX += (ptr.targetX - ptr.currentX) * posLerp;
    ptr.currentY += (ptr.targetY - ptr.currentY) * posLerp;

    const velLerp = 1.0 - Math.exp(-dt * 12.0);
    ptr.smoothVelX += (ptr.velX - ptr.smoothVelX) * velLerp;
    ptr.smoothVelY += (ptr.velY - ptr.smoothVelY) * velLerp;

    const activeLerp = 1.0 - Math.exp(-dt * 5.0);
    ptr.active += (ptr.targetActive - ptr.active) * activeLerp;
  }

  draw(time) {
    const gl = this.gl;
    gl.viewport(0, 0, this.w, this.h);
    gl.useProgram(this.program);
    gl.bindVertexArray(this.vao);

    const aspect = this.cssW / Math.max(1, this.cssH);
    const ptr = this.pointer;

    const maxVel = 2.0;
    const clampedVelX = Math.max(-maxVel, Math.min(maxVel, ptr.smoothVelX * 0.08));
    const clampedVelY = Math.max(-maxVel, Math.min(maxVel, ptr.smoothVelY * 0.08));

    gl.uniform2f(this.locs.uResolution, this.w, this.h);
    gl.uniform1f(this.locs.uTime, time);
    gl.uniform2f(this.locs.uPointer, ptr.currentX, ptr.currentY);
    gl.uniform2f(this.locs.uPointerVel, clampedVelX, clampedVelY);
    gl.uniform1f(this.locs.uPointerActive, ptr.active);
    gl.uniform1f(this.locs.uAspect, aspect);

    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  dispose() {
    const gl = this.gl;
    if (this.program) gl.deleteProgram(this.program);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
}

// =============================================================================
// SECTION: Blog Listing Controller
// =============================================================================
export function createBlogCardHTML(post) {
  return `
    <article class="blog-card-item">
      <a href="/blogs/${post.slug}/" class="blog-card" aria-label="${post.title}">
        <div class="blog-card-media">
          <img src="${post.image}" alt="${post.title}" class="blog-card-img" loading="lazy">
        </div>
        <div class="blog-card-content">
          <span class="blog-card-category">${post.category}</span>
          <h3 class="blog-card-title">${post.title}</h3>
          <p class="blog-card-description">${post.description}</p>
        </div>
      </a>
    </article>
  `;
}

export function initBlogListing() {
  const gridEl = document.getElementById('blogGrid');
  const searchInput = document.getElementById('blogSearchInput');
  const tabsContainer = document.getElementById('blogCategoryTabs');
  const emptyState = document.getElementById('blogEmptyState');
  const resetBtn = document.getElementById('blogResetBtn');

  if (!gridEl) return;

  let currentCategory = 'All';
  let currentSearch = '';

  function render() {
    const posts = filterPosts({
      category: currentCategory,
      search: currentSearch
    });

    if (posts.length === 0) {
      gridEl.innerHTML = '';
      if (emptyState) emptyState.classList.add('visible');
    } else {
      if (emptyState) emptyState.classList.remove('visible');
      gridEl.innerHTML = posts.map(createBlogCardHTML).join('');
    }
  }

  // Initial render
  render();

  // Category Tab Click Handling
  if (tabsContainer) {
    tabsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.blog-tab-btn');
      if (!btn) return;

      tabsContainer.querySelectorAll('.blog-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      currentCategory = btn.getAttribute('data-category') || 'All';
      render();
    });
  }

  // Live Search Input Handling
  if (searchInput) {
    let debounceTimer = null;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        currentSearch = e.target.value.trim();
        render();
      }, 150);
    });
  }

  // Reset Filters Button
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      currentCategory = 'All';
      currentSearch = '';
      if (searchInput) searchInput.value = '';
      if (tabsContainer) {
        tabsContainer.querySelectorAll('.blog-tab-btn').forEach(b => {
          b.classList.toggle('active', b.getAttribute('data-category') === 'All');
        });
      }
      render();
    });
  }
}

// =============================================================================
// SECTION: Blog Detail Controller
// =============================================================================
export function initBlogDetail() {
  const articleRoot = document.getElementById('articleDetailRoot');
  const relatedGrid = document.getElementById('relatedPostsGrid');
  const copyBtn = document.getElementById('shareCopyBtn');
  const shareToast = document.getElementById('shareToast');

  if (!document.body.classList.contains('blog-detail-page') && !articleRoot) return;

  let slug = document.body.getAttribute('data-slug');
  if (!slug) {
    const segments = window.location.pathname.split('/').filter(Boolean);
    slug = segments[segments.length - 1] || '';
  }

  const post = getPostBySlug(slug);

  if (!post && articleRoot && articleRoot.getAttribute('data-dynamic') === 'true') {
    articleRoot.innerHTML = `
      <div class="article-not-found" style="text-align: center; padding: 100px 20px;">
        <h1 style="font-size: 32px; margin-bottom: 16px;">Article Not Found</h1>
        <p style="color: rgba(14, 11, 10, 0.6); margin-bottom: 24px;">The article you are looking for does not exist or has been moved.</p>
        <a href="/blogs" class="article-back-btn" style="display: inline-flex;">← Return to All Blogs</a>
      </div>
    `;
    return;
  }

  if (relatedGrid) {
    const relatedPosts = getRelatedPosts(slug, 3);
    relatedGrid.innerHTML = relatedPosts.map(createBlogCardHTML).join('');
  }

  const currentUrl = window.location.href;
  const currentTitle = post ? post.title : document.title;

  const fbBtn = document.getElementById('shareFacebookBtn');
  const xBtn = document.getElementById('shareTwitterBtn');
  const liBtn = document.getElementById('shareLinkedInBtn');

  if (fbBtn) {
    fbBtn.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
  }
  if (xBtn) {
    xBtn.href = `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(currentTitle)}`;
  }
  if (liBtn) {
    liBtn.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`;
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      navigator.clipboard.writeText(currentUrl).then(() => {
        if (shareToast) {
          shareToast.classList.add('show');
          setTimeout(() => {
            shareToast.classList.remove('show');
          }, 2400);
        }
      }).catch(err => {
        console.error('Failed to copy URL:', err);
      });
    });
  }
}
