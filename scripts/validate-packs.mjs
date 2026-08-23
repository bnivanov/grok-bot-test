#!/usr/bin/env node
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const frozen = JSON.parse(readFileSync(join(root, 'data', 'frozen-ids.json'), 'utf8'))
const schema = JSON.parse(readFileSync(join(root, 'data', 'schema', 'pack.schema.json'), 'utf8'))
const packDir = join(root, 'data', 'packs')
const files = readdirSync(packDir).filter((f) => f.endsWith('.json'))

const errors = []
const required = schema.required
const evidenceTypes = new Set(['remake', 'distillation', 'wayback'])
const idPattern = /^lang\.[a-z0-9_]+\.[a-z0-9_]+\.[a-z0-9_]+\.v[0-9]+$/
const periodPattern = /^period\.[a-z0-9_]+$/
const AI_PACK = 'lang.global.ai.ai_default_critique_teach.v1'
const ANTI_SLOP = ['framework_sameness', 'glass_cliches', 'generative_slop']

const expectedIds = [...frozen.packs.full, ...frozen.packs.stub]
const seen = new Set()

if (expectedIds.length !== 21) {
  errors.push(`frozen-ids expected 21 packs, got ${expectedIds.length}`)
}

for (const file of files) {
  const pack = JSON.parse(readFileSync(join(packDir, file), 'utf8'))
  const label = file

  if (file !== `${pack.id}.json`) {
    errors.push(`${label}: filename must equal {id}.json`)
  }
  if (!idPattern.test(pack.id)) errors.push(`${label}: id fails pattern`)
  seen.add(pack.id)

  for (const key of required) {
    if (!(key in pack)) errors.push(`${label}: missing ${key}`)
  }

  if (pack.status !== 'full' && pack.status !== 'stub') {
    errors.push(`${label}: status must be full|stub`)
  }
  if (pack.primaryPeriod !== null && !periodPattern.test(pack.primaryPeriod)) {
    errors.push(`${label}: primaryPeriod invalid`)
  }
  if (typeof pack.region !== 'string' || pack.region.length < 1) {
    errors.push(`${label}: region required`)
  }
  if (pack.tokens === null || typeof pack.tokens !== 'object' || Array.isArray(pack.tokens)) {
    errors.push(`${label}: tokens must be object`)
  }
  for (const arr of ['layoutPatterns', 'motionGrammar', 'antiPatterns', 'generationConstraints', 'promptSkeletons', 'evidence']) {
    if (!Array.isArray(pack[arr])) errors.push(`${label}: ${arr} must be array`)
  }
  if (typeof pack.copyTone !== 'string') errors.push(`${label}: copyTone must be string`)
  if (!pack.teachRubric || !Array.isArray(pack.teachRubric.dimensions)) {
    errors.push(`${label}: teachRubric.dimensions required`)
  }
  if (!pack.critiqueRubric || !Array.isArray(pack.critiqueRubric.dimensions)) {
    errors.push(`${label}: critiqueRubric.dimensions required`)
  }
  if (pack.toggles === null || typeof pack.toggles !== 'object' || Array.isArray(pack.toggles)) {
    errors.push(`${label}: toggles must be object`)
  }

  for (const item of pack.evidence ?? []) {
    if (!evidenceTypes.has(item.type)) errors.push(`${label}: evidence.type ${item.type} invalid`)
    if (!item.ref || !item.label) errors.push(`${label}: evidence needs ref and label`)
  }

  for (const sk of pack.promptSkeletons ?? []) {
    if (!sk.id || !sk.title || !sk.prompt) errors.push(`${label}: promptSkeleton incomplete`)
  }

  const mapped = frozen.packPrimaryPeriod[pack.id]
  const expectedStatus = frozen.packs.full.includes(pack.id)
    ? 'full'
    : frozen.packs.stub.includes(pack.id)
      ? 'stub'
      : null
  if (expectedStatus == null) errors.push(`${label}: id not in frozen lists`)
  else if (pack.status !== expectedStatus) errors.push(`${label}: status ${pack.status} != frozen ${expectedStatus}`)
  if (!(pack.id in frozen.packPrimaryPeriod)) errors.push(`${label}: missing packPrimaryPeriod map`)
  else if (mapped !== pack.primaryPeriod) {
    errors.push(`${label}: primaryPeriod ${pack.primaryPeriod} != map ${mapped}`)
  }

  if (pack.status === 'stub' && (!pack.stubNote || pack.stubNote.length < 8)) {
    errors.push(`${label}: stub packs need stubNote`)
  }

  if (pack.id === AI_PACK) {
    if (pack.toggles?.anti_slop !== true) errors.push(`${label}: AI pack must set toggles.anti_slop true`)
    const dims = new Set((pack.critiqueRubric?.dimensions ?? []).map((d) => d.id))
    for (const id of ANTI_SLOP) {
      if (!dims.has(id)) errors.push(`${label}: missing critique dimension ${id}`)
    }
  }
}

for (const id of expectedIds) {
  if (!seen.has(id)) errors.push(`missing pack file for ${id}`)
}
for (const id of seen) {
  if (!expectedIds.includes(id)) errors.push(`unexpected pack file ${id}`)
}

const periodIds = frozen.periods.map((p) => p.id)
if (periodIds.length !== 10) errors.push(`expected 10 spine periods, got ${periodIds.length}`)
if (periodIds.includes('period.cn_portals') || periodIds.some((id) => id.includes('portal'))) {
  errors.push('structure lock: no portals spine period')
}

if (errors.length) {
  console.error(`Pack validation failed (${errors.length}):\n- ${errors.join('\n- ')}`)
  process.exit(1)
}

console.log(`Validated ${seen.size} packs against frozen-ids and pack contract.`)
