import frozenJson from '@data/frozen-ids.json'
import periodsJson from '@data/periods.json'
import wingsJson from '@data/wings.json'
import type { FrozenIds, LanguagePack, Period, Wing } from '@/types/atlas'

const packModules = import.meta.glob('../../data/packs/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, LanguagePack>

export const frozenIds = frozenJson as FrozenIds
export const periods = periodsJson as Period[]
export const wings = wingsJson as Wing[]

export const packs: LanguagePack[] = Object.values(packModules).sort((a, b) =>
  a.id.localeCompare(b.id),
)

const packsById = new Map(packs.map((p) => [p.id, p]))
const periodsById = new Map(periods.map((p) => [p.id, p]))
const wingsBySlug = new Map(wings.map((w) => [w.slug, w]))

export function getPack(id: string): LanguagePack | undefined {
  return packsById.get(id)
}

export function getPeriod(id: string): Period | undefined {
  return periodsById.get(id)
}

export function getWing(slug: string): Wing | undefined {
  return wingsBySlug.get(slug)
}

export function packsForPeriod(periodId: string): LanguagePack[] {
  return packs.filter((p) => p.primaryPeriod === periodId)
}

export function periodByPack(pack: LanguagePack): Period | undefined {
  return pack.primaryPeriod ? getPeriod(pack.primaryPeriod) : undefined
}
