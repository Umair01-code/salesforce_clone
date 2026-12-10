/**
 * Commerce Cloud page content, shortened from the public page
 * https://www.salesforce.com/commerce/ (reviewed December 2026).
 * Unfinished destinations use /preview/*. Official demo links stay external.
 */

export const commerceHero = {
  eyebrow: 'Commerce Cloud',
  title: 'Turn every conversation into a conversion',
  body: 'Give shoppers and buyers the same seamless experience they get with AI agents and social channels, right on your own site, from discovery to conversion. Launch fast, drive revenue, and run the business with agents across shopping, merchandising, order management, and point of sale.',
  primary: {
    label: 'Watch demo',
    href: '/products/commerce/innovations',
    external: false,
  },
  secondary: {
    label: "See what's new",
    href: '/products/commerce/innovations',
    external: false,
  },
  image: {
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/09/background-commerce-ai-1600x500-1.webp',
    alt: 'Commerce Cloud shopping experience',
  },
};

export const commerceLogos = [
  {
    name: 'Crocs',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/11/crocs-logo-320x180-1.webp',
  },
  {
    name: 'Siemens',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/11/siemens-logo-320x180-1.webp',
  },
  {
    name: 'Pandora',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/11/pandora-logo-320x180-1.webp',
  },
  {
    name: 'Conair',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/11/conair-logo-320x180-1.webp',
  },
  {
    name: 'MillerKnoll',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/11/millknoll-logo-320x180-1.webp',
  },
  {
    name: 'West Marine',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/11/west-marine-logo-320x180-1.webp',
  },
  {
    name: 'Pacsun',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/11/pacsun-logo-320x180-1.webp',
  },
  {
    name: 'SharkNinja',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/04/SharkNinja_logo.png',
  },
  {
    name: 'Lovesac',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2025/12/lovesac-logo-320x180-1.webp',
  },
  {
    name: 'Under Armour',
    src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/11/under-armour-logo-320x180-1.webp',
  },
];

export const commerceStats = [
  {
    id: 'uptime',
    value: '99.99%',
    label: 'historic uptime, powering commerce for over two billion shoppers.',
  },
  {
    id: 'revenue',
    value: '30%',
    label: 'increase in digital revenue since customers implemented Salesforce.',
  },
  {
    id: 'productivity',
    value: '35%',
    label: 'increase in employee productivity reported by Salesforce customers.',
  },
];

export const commerceGroups = [
  {
    id: 'unified',
    title: 'Connect in-store and online with Unified Commerce.',
    items: [
      {
        id: 'b2c',
        name: 'B2C Commerce',
        body: 'From discovery to checkout, B2C Commerce is where customer expectations meet AI-powered growth, with more revenue and productivity at scale.',
        image: {
          src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/10/top-asset-left.png',
          alt: 'B2C Commerce storefront',
        },
      },
      {
        id: 'orders',
        name: 'Order Management',
        body: 'Process orders wherever customers transact. Agent actions, real-time inventory, and automated routing reduce cost and increase revenue.',
        image: {
          src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/10/top-asset-middle.png',
          alt: 'Order management workspace',
        },
      },
      {
        id: 'pos',
        name: 'Modern Point of Sale',
        body: 'Bring customer, order, and inventory data to the shop floor with a flexible, mobile-first POS and built-in Salesforce integrations.',
        image: {
          src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2023/10/top-asset-right.png',
          alt: 'Modern point of sale',
        },
      },
    ],
  },
  {
    id: 'b2b',
    title: 'Scale, simplify, and grow with connected B2B.',
    items: [
      {
        id: 'b2b-commerce',
        name: 'B2B Commerce',
        body: 'Make buying more personal and selling more efficient. A unified platform helps teams meet complex needs and build trust.',
      },
      {
        id: 'b2b-orders',
        name: 'Order Management for B2B',
        body: 'Split large orders into multiple shipments and speeds. One codebase and an AI-first experience simplify cross-channel orders.',
      },
      {
        id: 'revenue',
        name: 'Revenue Lifecycle Management',
        body: 'Automate revenue operations while delivering buying and selling experiences anywhere customers transact.',
      },
    ],
  },
  {
    id: 'value',
    title: 'Get faster time to value and lower TCO.',
    items: [
      {
        id: 'composable',
        name: 'Composable Commerce',
        body: 'Reach ROI faster with flexible, trusted storefronts for headless commerce.',
      },
      {
        id: 'payments',
        name: 'Payments',
        body: 'Increase conversions with a flexible checkout, and configure secure payments on the platform without a pile of integrations.',
      },
      {
        id: 'guided',
        name: 'Agentforce Guided Shopping',
        body: 'Turn conversations into conversions. Visual product search pulls the catalog into the chat so shoppers find products faster.',
      },
    ],
  },
];

export const commerceQuote = {
  quote: 'YETI is in a constant state of innovation. We want to be able to do that quickly and Salesforce enables us to do so.',
  name: 'Scott Streit',
  role: 'Director, Software Engineering, YETI',
  href: '/customer-stories',
  cta: 'See the story',
};

export const commerceTrailhead = {
  title: 'Learn new ecommerce skills with free, guided learning on Trailhead',
  cta: 'Start learning',
  href: '/learning/trailhead',
  external: false,
};

export const commerceResources = [
  {
    id: 'report',
    eyebrow: 'Research',
    title: 'Insights from 2,700 commerce leaders and 1.5 billion customers.',
    cta: 'Get the report',
    href: '/learning/analyst-reports',
  },
  {
    id: 'ai',
    eyebrow: 'Article',
    title: 'Generative AI is already improving ecommerce. Here’s how.',
    cta: 'Read the article',
    href: '/products/commerce/agents',
  },
  {
    id: 'b2b',
    eyebrow: 'Article',
    title: 'Discover how B2B sales teams win with digital commerce.',
    cta: 'Read the article',
    href: '/products/commerce/b2b',
  },
  {
    id: 'guide',
    eyebrow: 'Guide',
    title: 'Hit your digital transformation goals with this step-by-step playbook.',
    cta: 'Get the guide',
    href: '/products/commerce/innovations',
  },
];

export const commerceNextSteps = [
  {
    id: 'expert',
    title: 'Talk to an expert.',
    body: 'Tell us a bit more so the right person can reach out faster.',
    cta: 'Request a call',
    href: '/contact',
  },
  {
    id: 'news',
    title: 'Stay up to date.',
    body: 'Get the latest research, industry insights, and product news in your inbox.',
    cta: 'Sign up for newsletter',
    href: '/learning/newsletter',
  },
  {
    id: 'linkedin',
    title: 'Follow us on LinkedIn.',
    body: 'Daily insights and a front-row seat to new commerce innovations.',
    cta: 'Follow us',
    href: 'https://www.linkedin.com/company/salesforce',
    external: true,
  },
];

export const commerceFaq = [
  {
    id: 'what',
    question: 'What is Commerce Cloud?',
    answer:
      'Commerce Cloud is an ecommerce platform for customer companies. It embeds AI-driven commerce across the lifecycle, from digital storefronts to apps for sales, service, and marketing.',
    defaultOpen: true,
  },
  {
    id: 'does',
    question: 'What does Commerce Cloud do?',
    answer:
      'It helps brands launch sooner, grow faster, and reach more customers. Cloud technology supports experiences that raise conversions, average order value, productivity, and loyalty.',
  },
  {
    id: 'components',
    question: 'What are the components of Commerce Cloud?',
    answer:
      'A unified commerce experience includes digital storefronts, customer acquisition and loyalty tools, reporting, order management, payments, and embedded apps.',
  },
  {
    id: 'demandware',
    question: 'Is Salesforce Commerce Cloud the same as Demandware?',
    answer: 'In 2016 Salesforce completed the acquisition of Demandware, which is now part of Commerce Cloud.',
  },
  {
    id: 'benefits',
    question: 'What are the benefits of using an ecommerce platform?',
    answer:
      'A platform gives you a prebuilt way to launch and grow a digital business, reach new customers, reduce operating cost, and scale online sales.',
  },
  {
    id: 'need',
    question: 'Does my business need ecommerce software?',
    answer:
      'Connected customers buy across web, mobile, social, marketplaces, stores, ads, and devices. They expect each of those moments to work smoothly.',
  },
  {
    id: 'choose',
    question: 'How do I choose the right ecommerce software?',
    answer:
      'Look for a trusted, scalable platform that can support international growth, with purpose-built tools so teams can ship new experiences quickly.',
  },
];
