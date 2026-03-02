export type GuideSection = {
  slug: string
  title: string
  description: string
}

export const featuredSections: GuideSection[] = [
  {
    slug: 'foundations',
    title: 'Foundations',
    description: 'Core concepts and prerequisites for readers new to the topic.',
  },
  {
    slug: 'patterns',
    title: 'Patterns',
    description: 'Reusable implementation patterns and architecture notes.',
  },
  {
    slug: 'reference',
    title: 'Reference',
    description: 'Quick lookup pages for commands, APIs, and common workflows.',
  },
]
