/**
 * Unislate Blog CMS Data Architecture
 * Central data repository for blog articles, categories, and query utilities.
 */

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
  
  // Prefer same category, then other posts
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
