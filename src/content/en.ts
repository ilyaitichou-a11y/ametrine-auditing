import type { Content } from './types'

export const en: Content = {
  lang: 'en',
  meta: {
    siteName: 'Ametrine Auditing',
    title: 'Ametrine Auditing: The Crystal Clear Choice',
    description:
      'Ametrine Auditing is a virtual auditing firm created as a learning project at Tampere University of Applied Sciences. Independent, evidence-based audits for small and medium-sized businesses in Tampere / Pirkanmaa.',
  },
  skipLink: 'Skip to main content',

  // [[TODO: I will confirm wording with my teacher]] (virtual-firm notice, shown in banner and footer)
  notice:
    'Ametrine Auditing is a virtual firm created as a learning project at Tampere University of Applied Sciences. It does not provide real audit services.',

  header: {
    logoAlt: 'Ametrine Auditing',
    navLabel: 'Main navigation',
    nav: [
      { id: 'services', label: 'Services' },
      { id: 'why', label: 'Why Ametrine' },
      { id: 'how', label: 'How it works' },
      { id: 'team', label: 'Team' },
      { id: 'contact', label: 'Contact' },
    ],
    // Language switch is a placeholder until fi.ts exists.
    language: { current: 'EN', hiddenLabel: 'Language: English. A Finnish version is planned.' },
  },

  hero: {
    title: 'Independent audits that bring clarity to small and medium-sized businesses',
    valueProposition:
      'Reliable, evidence-based assessments that improve financial accuracy and transparency for businesses in the Tampere / Pirkanmaa region.',
    cta: { label: 'Request a quote', target: '#contact' },
  },

  services: {
    title: 'Our services',
    intro: 'Each service is an independent, evidence-based assessment.',
    items: [
      {
        title: 'Statutory audit',
        text: 'A financial audit that helps your business meet legal requirements. We review financial statements and accounting records and report what the evidence shows.',
      },
      {
        title: 'Voluntary audit',
        text: 'An audit you choose to commission to understand your financial health, find errors early and reduce financial risk.',
      },
      {
        title: 'Sustainability (ESG) assurance',
        text: 'Independent verification of compliance with sustainability standards. [[TODO: team to confirm what the sustainability certificate covers]]',
      },
    ],
  },

  why: {
    title: 'Why Ametrine',
    intro:
      'We provide reliable, independent audits that improve financial accuracy and transparency, and that help identify errors, prevent fraud and reduce financial risk.',
    differentiators: [
      {
        title: 'Focused on SMEs',
        text: 'Our services are designed for small and medium-sized businesses.',
      },
      {
        title: 'A simple digital process',
        text: 'A digital auditing process with clear steps.',
      },
      {
        title: 'Transparent, accessible pricing',
        text: 'Pricing that is transparent and accessible for small and medium-sized businesses. [[TODO: how pricing will be shown on the site; no figures yet]]',
      },
      {
        title: 'Independent',
        text: 'We evaluate only. We do not offer consulting or report preparation.',
      },
    ],
    benefitsTitle: 'What you can expect',
    benefits: ['Accurate financial reports', 'Early detection of errors', 'Better decisions', 'More trust'],
  },

  how: {
    title: 'How it works',
    draftNote: '[[TODO: team to confirm these four steps]]',
    steps: [
      { title: 'Intake and document collection', text: 'We agree what is needed and collect your documents.' },
      { title: 'Review and evidence', text: 'We review your records and assess the evidence.' },
      { title: 'Findings report', text: 'We report our findings to you.' },
      { title: 'Follow-up and feedback', text: 'We follow up with you and ask for your feedback.' },
    ],
    workingStyleTitle: 'How we work',
    workingStyle: [
      'Regular communication',
      'Confidentiality',
      'Timely reports',
      'Contact by website, email, phone, and in virtual or face-to-face meetings',
    ],
  },

  team: {
    title: 'Team',
    intro: 'The people behind Ametrine Auditing.',
    photoNote: '[[TODO: photos and consent]]',
    members: [
      { name: 'Samuel Laakso', role: 'Managing Director/CEO', initials: 'SL' },
      { name: 'Marco Giudici', role: 'Finance Audit Manager', initials: 'MG' },
      { name: 'Lalith Werawellalage Gedara', role: 'Financial Auditor', initials: 'LW' },
      { name: 'Md Shohan', role: 'Financial Auditor', initials: 'MS' },
      { name: 'Senja Kilpeläinen', role: 'Operations & Administration Coordinator', initials: 'SK' },
      { name: 'Katheryn Martinez Ortiz', role: 'Environmental Compliance Manager', initials: 'KM' },
      { name: 'Gamze Karakaya', role: 'Environmental Auditor / Consultant [[TODO: confirm title]]', initials: 'GK' },
      { name: 'Olivia Laine', role: 'Business Development & Sales Executive', initials: 'OL' },
      { name: 'Ekaterina [[TODO: surname]]', role: 'Marketing Executive', initials: 'E' },
    ],
  },

  contact: {
    title: 'Request a quote',
    intro: 'Tell us about your business and which service you are interested in.',
    formNote: '[[TODO: contact form is built in Milestone 4]]',
    detailsTitle: 'Contact details',
    details: [
      { label: 'Email', value: '[[TODO: email]]' },
      { label: 'Phone', value: '[[TODO: phone]]' },
      { label: 'Address', value: '[[TODO: address]]' },
    ],
    meetingsTitle: 'Meetings',
    meetings: 'Virtual and face-to-face meetings.',
  },

  footer: {
    tagline: 'The Crystal Clear Choice',
    region: 'Tampere / Pirkanmaa, Finland',
    legalTitle: 'Legal',
    privacy: 'Privacy policy: [[TODO: placeholder page, Milestone 4]]',
    terms: 'Terms: [[TODO: placeholder page, Milestone 4]]',
  },
}
