export type EvidenceType = 'remake' | 'distillation' | 'wayback'
export type PackStatus = 'full' | 'stub'

export interface EvidenceItem {
  type: EvidenceType
  ref: string
  label: string
}

export interface PromptSkeleton {
  id: string
  title: string
  prompt: string
}

export interface RubricDimension {
  id: string
  label: string
  description: string
}

export interface Rubric {
  dimensions: RubricDimension[]
  notes?: string
}

export interface PackToggles {
  anti_slop?: boolean
  [key: string]: boolean | undefined
}

export interface LanguagePack {
  id: string
  primaryPeriod: string | null
  status: PackStatus
  region: string
  tokens: Record<string, unknown>
  layoutPatterns: string[]
  motionGrammar: string[]
  copyTone: string
  antiPatterns: string[]
  generationConstraints: string[]
  promptSkeletons: PromptSkeleton[]
  evidence: EvidenceItem[]
  teachRubric: Rubric
  critiqueRubric: Rubric
  toggles: PackToggles
  stubNote?: string
}

export interface Period {
  id: string
  slug: string
  label: string
  years: string
  yearStart: number
  yearEnd: number | null
  isSpine: boolean
  synopsis: string
}

export interface Wing {
  id: string
  slug: string
  label: string
  status: PackStatus
  primaryPeriod: string | null
  relatedPacks: string[]
  synopsis: string
}

export interface FrozenIds {
  spineVersion: string
  periods: { id: string; years: string; note?: string }[]
  packs: { full: string[]; stub: string[] }
  packPrimaryPeriod: Record<string, string | null>
  wings: {
    id: string
    slug: string
    label: string
    status: PackStatus
    primaryPeriod: string | null
    relatedPacks: string[]
    note: string
  }[]
  structureLocks: string[]
}
