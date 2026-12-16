const SECTION_LAYOUT = [
  ['screenshots', 'wide'],
  ['hltb', 'narrow'],
  ['steam', 'wide'],
  ['backloggd', 'narrow'],
  ['personal', 'wide'],
  ['similar', 'wide'],
  ['series', 'narrow'],
]

/**
 * Ordered bento panels for the game page. Screenshots are a part of the Steam
 * data, so they only appear when both toggles are on and Steam returned some.
 */
export function gameSections(blocks, { hasScreenshots = true } = {}) {
  const enabled = new Set(blocks ?? [])
  const sections = []
  for (const [id, span] of SECTION_LAYOUT) {
    if (id === 'screenshots') {
      if (enabled.has('steam') && enabled.has('screenshots') && hasScreenshots) {
        sections.push({ id, span })
      }
      continue
    }
    if (enabled.has(id)) sections.push({ id, span })
  }
  return sections
}

/** Hero summary lines from the data the enabled queries already returned. */
export function heroSummary({ meta, hltb, t }) {
  const facts = []
  if (meta?.community_rating) {
    facts.push({
      id: 'community',
      text: t('game.community', {
        value: meta.community_rating,
        count: meta.rating_count ?? 0,
      }),
    })
  }
  if (meta?.year) {
    facts.push({ id: 'year', text: t('game.year', { year: meta.year }) })
  }
  if (Number(hltb?.main) > 0) {
    facts.push({
      id: 'playtime',
      text: `${t('hltb.main')} · ${t('hltb.hours', { hours: Number(hltb.main) })}`,
    })
  }
  return facts
}
