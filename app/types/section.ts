// Shared domain types for the landing sections.
// Content is placeholder for now — real copy/data comes later.

export type SectionTheme = 'dark' | 'light' | 'cream'

export interface FeatureCardData {
  id: string
  title: string
  description: string
  /** Optional emoji/icon placeholder until real assets exist. */
  icon?: string
}

export interface StackSectionData {
  id: string
  eyebrow?: string
  title: string
  theme: SectionTheme
  cards: FeatureCardData[]
}
