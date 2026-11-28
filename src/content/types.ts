// Shape of all site copy. A future fi.ts must satisfy this same type.
// Anything unknown is written as [[TODO: what is needed]]; it shows up highlighted on the page.

export interface NavItem {
  id: string
  label: string
}

export interface TitledText {
  title: string
  text: string
}

export interface TeamMember {
  name: string
  role: string
  initials: string
}

export interface Content {
  lang: string
  meta: { title: string; description: string; siteName: string }
  skipLink: string
  notice: string
  header: { logoAlt: string; navLabel: string; nav: NavItem[]; language: { current: string; hiddenLabel: string } }
  hero: { title: string; valueProposition: string; cta: { label: string; target: string } }
  services: { title: string; intro: string; items: TitledText[] }
  why: {
    title: string
    intro: string
    differentiators: TitledText[]
    benefitsTitle: string
    benefits: string[]
  }
  how: {
    title: string
    draftNote: string
    steps: TitledText[]
    workingStyleTitle: string
    workingStyle: string[]
  }
  team: { title: string; intro: string; photoNote: string; members: TeamMember[] }
  contact: {
    title: string
    intro: string
    formNote: string
    detailsTitle: string
    details: { label: string; value: string }[]
    meetingsTitle: string
    meetings: string
  }
  footer: {
    tagline: string
    region: string
    legalTitle: string
    privacy: string
    terms: string
  }
}
