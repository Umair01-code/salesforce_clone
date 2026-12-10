/**
 * Global site footer link data synced with live Salesforce.com routes.
 */

export const footerBrand = {
  logoSrc:
    'https://a.sfdcstatic.com/shared/images/c360-nav/salesforce-with-type-logo.svg',
  logoAlt: 'Salesforce Home',
  homeHref: '/',
  phoneLabel: 'Call us at 1800-420-7332',
  phoneHref: 'tel:18004207332',
};

export const footerSocial = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/salesforce/',
    icon: 'facebook',
  },
  {
    label: 'Twitter',
    href: 'https://x.com/salesforce',
    icon: 'twitter',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/salesforce/',
    icon: 'linkedin',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/salesforce/',
    icon: 'instagram',
  },
  {
    label: 'Youtube',
    href: 'https://www.youtube.com/@salesforce',
    icon: 'youtube',
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@salesforce',
    icon: 'tiktok',
  },
];

export const footerColumns = [
  {
    title: 'New to Salesforce?',
    links: [
      { label: 'What is CRM?', href: '/crm/what-is-crm' },
      { label: 'Agentic Enterprise', href: '/products/agentforce' },
      { label: 'Digital Marketing', href: '/products/marketing' },
      { label: 'Customer Service Software', href: '/products/service' },
      { label: 'Email Marketing', href: '/products/marketing/b2c' },
      { label: 'Ecommerce', href: '/products/commerce' },
      { label: 'Artificial Intelligence', href: '/products/agentforce/why' },
      { label: 'AI Agents', href: '/learning/ai-agents' },
      { label: 'SaaS', href: '/crm/cloud' },
    ],
  },
  {
    title: 'About Salesforce',
    links: [
      { label: 'What is Salesforce?', href: '/learning/what-is-salesforce' },
      { label: 'Our Story', href: '/company/our-story' },
      { label: 'Newsroom', href: '/company/newsroom' },
      { label: 'Customer Success', href: '/customer-success' },
      { label: 'Customer Stories', href: '/customer-stories' },
      { label: 'Blog', href: '/learning/blogs' },
      { label: 'Careers', href: '/company/careers' },
      { label: 'Trust', href: '/company/trust' },
      { label: 'Sustainability', href: '/company/sustainability' },
      { label: 'Investors', href: '/company/investors' },
    ],
  },
  {
    title: 'Popular Links',
    links: [
      { label: 'Salesforce Login', href: '/login' },
      { label: 'New Release Features', href: '/products' },
      { label: 'Find or Become a Partner', href: '/partners' },
      { label: 'Dreamforce', href: '/events/dreamforce' },
      { label: 'Salesforce+', href: '/events/salesforce-plus' },
      { label: 'CRM Software', href: '/crm/software' },
      { label: 'All Cloud Products', href: '/products' },
      { label: 'Product Pricing', href: '/pricing' },
      { label: 'Newsletter Sign-Up', href: '/learning/newsletter' },
    ],
  },
];

export const footerLegal = [
  { label: 'Legal', href: '/company/legal' },
  { label: 'Terms of Service', href: '/company/terms' },
  { label: 'Privacy Information', href: '/company/privacy' },
  {
    label: 'Responsible Disclosure',
    href: '/company/legal',
    external: false,
  },
  {
    label: 'Trust',
    href: '/company/trust',
    external: false,
  },
  { label: 'Contact', href: '/contact' },
  { label: 'Cookie Preferences', href: '/company/privacy' },
  {
    label: 'Your Privacy Choices',
    href: '/form/other/privacy-request',
    external: false,
    showPrivacyIcon: true,
  },
];

export const footerCopyright = {
  rightsHref: '/company/tmcu',
  textBeforeRights: '© Copyright 2026 Salesforce, Inc. All rights reserved',
  textAfterRights:
    '. Various trademarks held by their respective owners. Salesforce, Inc. Salesforce Tower, 415 Mission Street, 3rd Floor, San Francisco, CA 94105, United States.',
};
