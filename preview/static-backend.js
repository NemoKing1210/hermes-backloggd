/**
 * Browser-side preview backend adapter for the shared preview framework.
 *
 * Mirrors the demo scenarios and REST surface of `preview/backend.py` without a
 * Python process: routing, persistence, scenario reset and downloads are owned
 * by `@nemoking/hermes-plugin-preview`; this module owns the domain logic for
 * the library index, statistics, similarity, suggestions, simulated sync and
 * export.
 */

import { defineStaticBackend, PreviewApiError, reply } from '@nemoking/hermes-plugin-preview'
import pkg from '../package.json' with { type: 'json' }

const LIST_NAMES = [
  'played',
  'completed',
  'retired',
  'shelved',
  'abandoned',
  'playing',
  'backlog',
  'wishlist',
]
const STATUS_ORDER = ['completed', 'playing', 'retired', 'shelved', 'abandoned', 'played']
const PSEUDO_STATUS = 'played'
const DROP_STATUSES = ['shelved', 'abandoned']
const DROPPED_STATUSES = ['shelved', 'abandoned', 'retired']
const PLAYED_STATUSES = ['completed', 'playing', 'played', 'retired', 'shelved', 'abandoned']
const SECTION_IDS = [
  'all',
  'playing',
  'completed',
  'backlog',
  'wishlist',
  'retired',
  'shelved',
  'abandoned',
  'played_only',
  'favorites',
]
const SORT_MODES = [
  'played',
  'played_asc',
  'rating',
  'rating_asc',
  'unrated',
  'title',
  'title_desc',
  'status',
  'favorites',
  'series',
  'shuffle',
]
const STOPWORDS = new Set([
  'the',
  'of',
  'and',
  'a',
  'an',
  'edition',
  'deluxe',
  'goty',
  'remastered',
  'redux',
  'definitive',
  'complete',
  'bundle',
  'game',
  'year',
  'ii',
  'iii',
  'iv',
])
const GENERIC_FIRST_WORDS = new Set([
  'dead',
  'the',
  'new',
  'old',
  'war',
  'star',
  'dark',
  'black',
  'white',
  'red',
  'big',
  'little',
  'grand',
  'final',
  'last',
  'first',
  'lost',
  'deep',
  'far',
  'half',
  'space',
  'world',
  'city',
  'night',
  'time',
  'king',
])
const PRESETS = ['default', 'compact', 'large', 'quiet', 'custom']
const VIEWS = ['grid', 'list']
const AUTO_SYNC = ['off', '6h', 'daily', 'weekly']
const SUGGEST_SOURCES = ['backlog', 'wishlist', 'both']
const PAGE_SIZES = [12, 24, 36, 48, 72, 96, 120]
const COVER_RATIOS = ['poster', 'square', 'wide']
const BLOCK_KEYS = [
  'backloggd',
  'hltb',
  'steam',
  'screenshots',
  'metacritic',
  'similar',
  'series',
  'personal',
  'chatButton',
]
const CARD_KEYS = ['title', 'rating', 'favorite', 'status', 'community']
const BLOCK_DETAIL_KEYS = [
  'steamReviews',
  'steamTags',
  'steamDescription',
  'metaGenres',
  'metaDistribution',
  'similarPlayed',
]
const STATS_CARD_IDS = [
  'tiles',
  'partition',
  'bands',
  'histogram',
  'genres',
  'lengths',
  'years',
  'series',
  'top',
  'recent',
  'dropped',
  'history',
  'budget',
]
const NOTIFY_SCHEDULES = ['daily', 'weekly']
const TIME_RE = /^(?:[01]\d|2[0-3]):[0-5]\d$/
const TARGET_RE = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,127}$/
const MAX_NAME_LEN = 64
const USERNAME_RE = /^[A-Za-z0-9_-]{1,64}$/
const PROFILE_ID_RE = /^[a-z0-9][a-z0-9_-]{0,63}$/
const RESERVED_PROFILE_IDS = new Set(['hermes', 'test', 'tmp', 'root', 'sudo'])
const HERMES_SUBCOMMANDS = new Set([
  'chat',
  'model',
  'gateway',
  'setup',
  'whatsapp',
  'login',
  'logout',
  'status',
  'cron',
  'doctor',
  'dump',
  'config',
  'pairing',
  'skills',
  'tools',
  'mcp',
  'connectors',
  'sessions',
  'insights',
  'version',
  'update',
  'uninstall',
  'profile',
  'plugins',
  'honcho',
  'acp',
])

const DEFAULT_CONFIG = {
  version: 4,
  account: { username: '', display_name: '', avatar: '', profile_url: '' },
  appearance: {
    preset: 'default',
    cardWidth: 160,
    gap: 12,
    cardRadius: 8,
    coverRadius: 4,
    pageSize: 48,
    defaultSort: 'played',
    defaultView: 'grid',
    coverRatio: 'poster',
    defaultSection: 'all',
    showSectionCounts: true,
    hideEmptySections: false,
    sections: { hidden: [], order: [] },
  },
  cards: Object.fromEntries(CARD_KEYS.map((key) => [key, true])),
  blocks: {
    ...Object.fromEntries(BLOCK_KEYS.map((key) => [key, true])),
    details: Object.fromEntries(BLOCK_DETAIL_KEYS.map((key) => [key, true])),
  },
  series: { limit: 0 },
  stats: { hidden: [], topCount: 6, genreCount: 12, yearCount: 12, seriesCount: 12 },
  similar: { limit: 8, minScore: 10 },
  suggest: { source: 'both', limit: 5 },
  prices: {
    showNative: true,
    storeRegion: 'auto',
    storeLanguage: 'auto',
    convert: false,
    currency: 'USD',
  },
  data: {
    autoSync: 'daily',
    staleAfterHours: 168,
    metaBatch: 24,
    requestDelayMs: 500,
    maxPages: 20,
  },
  notifications: {
    enabled: false,
    time: '09:00',
    schedule: 'weekly',
    weekday: 0,
    target: 'telegram',
    includeSuggestions: true,
    includeStale: true,
  },
  librarian: { profile: '' },
  writes: { confirmBots: false },
}

function normalizeProfileId(value) {
  if (typeof value !== 'string') return ''
  const stripped = value.trim()
  if (!stripped) return ''
  if (stripped.toLowerCase() === 'default') return 'default'
  return stripped.toLowerCase()
}

function validProfileId(value) {
  if (value === 'default') return true
  return (
    typeof value === 'string' &&
    PROFILE_ID_RE.test(value) &&
    !RESERVED_PROFILE_IDS.has(value) &&
    !HERMES_SUBCOMMANDS.has(value)
  )
}

function profileIdIn(value) {
  const id = normalizeProfileId(value)
  return validProfileId(id) ? id : ''
}

function apiError(code, status = 400, params = {}, detail = null) {
  return new PreviewApiError(code, { status, params, detail })
}

function clone(value) {
  if (value === undefined) return undefined
  return JSON.parse(JSON.stringify(value))
}

function hasOwn(object, key) {
  return Boolean(object) && Object.prototype.hasOwnProperty.call(object, key)
}

function asDict(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {}
}

function intIn(value, fallback, lo, hi) {
  const number = Number(value)
  if (!Number.isFinite(number)) return fallback
  return Math.max(lo, Math.min(hi, Math.round(number)))
}

function boolIn(value, fallback) {
  return typeof value === 'boolean' ? value : fallback
}

function enumIn(value, allowed, fallback) {
  return typeof value === 'string' && allowed.includes(value) ? value : fallback
}

function textIn(value, fallback = '') {
  return typeof value === 'string' ? value.trim() : fallback
}

function regionIn(value, fallback = 'auto') {
  if (typeof value !== 'string') return fallback
  const candidate = value.trim().toLowerCase()
  return candidate === 'auto' || /^[a-z]{2}$/.test(candidate) ? candidate : fallback
}

function currencyIn(value, fallback = 'USD') {
  if (typeof value !== 'string') return fallback
  const candidate = value.trim().toUpperCase()
  return /^[A-Z]{3}$/.test(candidate) ? candidate : fallback
}

function notifyTimeIn(value, fallback = '09:00') {
  return typeof value === 'string' && TIME_RE.test(value.trim()) ? value.trim() : fallback
}

function notifyTargetIn(value, fallback = 'telegram') {
  return typeof value === 'string' && TARGET_RE.test(value.trim()) ? value.trim() : fallback
}

function idListIn(value, allowed) {
  if (!Array.isArray(value)) return []
  const seen = []
  for (const item of value) {
    if (typeof item === 'string' && allowed.includes(item) && !seen.includes(item)) seen.push(item)
  }
  return seen
}

function normalizeConfig(raw) {
  const source = asDict(raw)
  const account = asDict(source.account)
  const appearance = asDict(source.appearance)
  const cards = asDict(source.cards)
  const blocks = asDict(source.blocks)
  const details = asDict(blocks.details)
  const series = asDict(source.series)
  const stats = asDict(source.stats)
  const similar = asDict(source.similar)
  const suggest = asDict(source.suggest)
  const prices = asDict(source.prices)
  const data = asDict(source.data)
  const notifications = asDict(source.notifications)
  const librarianConfig = asDict(source.librarian)
  const writesConfig = asDict(source.writes)
  const sections = asDict(appearance.sections)
  const base = DEFAULT_CONFIG.appearance
  const pageSize = PAGE_SIZES.includes(appearance.pageSize) ? appearance.pageSize : base.pageSize
  const hidden = idListIn(sections.hidden, SECTION_IDS)
  let defaultSection = enumIn(appearance.defaultSection, SECTION_IDS, base.defaultSection)
  if (hidden.includes(defaultSection)) defaultSection = 'all'
  return {
    version: 4,
    account: {
      username: textIn(account.username, ''),
      display_name: textIn(account.display_name, ''),
      avatar: textIn(account.avatar, ''),
      profile_url: textIn(account.profile_url, ''),
    },
    appearance: {
      preset: enumIn(appearance.preset, PRESETS, base.preset),
      cardWidth: intIn(appearance.cardWidth, base.cardWidth, 120, 240),
      gap: intIn(appearance.gap, base.gap, 0, 32),
      cardRadius: intIn(appearance.cardRadius, base.cardRadius, 0, 20),
      coverRadius: intIn(appearance.coverRadius, base.coverRadius, 0, 20),
      pageSize,
      defaultSort: enumIn(appearance.defaultSort, SORT_MODES, base.defaultSort),
      defaultView: enumIn(appearance.defaultView, VIEWS, base.defaultView),
      coverRatio: enumIn(appearance.coverRatio, COVER_RATIOS, base.coverRatio),
      defaultSection,
      showSectionCounts: boolIn(appearance.showSectionCounts, base.showSectionCounts),
      hideEmptySections: boolIn(appearance.hideEmptySections, base.hideEmptySections),
      sections: { hidden, order: idListIn(sections.order, SECTION_IDS) },
    },
    cards: Object.fromEntries(
      CARD_KEYS.map((key) => [key, boolIn(cards[key], DEFAULT_CONFIG.cards[key])]),
    ),
    blocks: {
      ...Object.fromEntries(
        BLOCK_KEYS.map((key) => [key, boolIn(blocks[key], DEFAULT_CONFIG.blocks[key])]),
      ),
      details: Object.fromEntries(
        BLOCK_DETAIL_KEYS.map((key) => [
          key,
          boolIn(details[key], DEFAULT_CONFIG.blocks.details[key]),
        ]),
      ),
    },
    series: { limit: intIn(series.limit, 0, 0, 50) },
    stats: {
      hidden: idListIn(stats.hidden, STATS_CARD_IDS),
      topCount: intIn(stats.topCount, 6, 1, 10),
      genreCount: intIn(stats.genreCount, 12, 1, 24),
      yearCount: intIn(stats.yearCount, 12, 1, 24),
      seriesCount: intIn(stats.seriesCount, 12, 1, 24),
    },
    similar: {
      limit: intIn(similar.limit, 8, 1, 24),
      minScore: intIn(similar.minScore, 10, 0, 100),
    },
    suggest: {
      source: enumIn(suggest.source, SUGGEST_SOURCES, 'both'),
      limit: intIn(suggest.limit, 5, 1, 10),
    },
    prices: {
      showNative: boolIn(prices.showNative, true),
      storeRegion: regionIn(prices.storeRegion, 'auto'),
      storeLanguage: regionIn(prices.storeLanguage, 'auto'),
      convert: boolIn(prices.convert, false),
      currency: currencyIn(prices.currency, 'USD'),
    },
    data: {
      autoSync: enumIn(data.autoSync, AUTO_SYNC, 'daily'),
      staleAfterHours: intIn(data.staleAfterHours, 168, 1, 8760),
      metaBatch: intIn(data.metaBatch, 24, 1, 48),
      requestDelayMs: intIn(data.requestDelayMs, 500, 0, 5000),
      maxPages: intIn(data.maxPages, 20, 1, 100),
    },
    notifications: {
      enabled: boolIn(notifications.enabled, false),
      time: notifyTimeIn(notifications.time, '09:00'),
      schedule: enumIn(notifications.schedule, NOTIFY_SCHEDULES, 'weekly'),
      weekday: intIn(notifications.weekday, 0, 0, 6),
      target: notifyTargetIn(notifications.target, 'telegram'),
      includeSuggestions: boolIn(notifications.includeSuggestions, true),
      includeStale: boolIn(notifications.includeStale, true),
    },
    librarian: { profile: profileIdIn(librarianConfig.profile) },
    writes: { confirmBots: boolIn(writesConfig.confirmBots, false) },
  }
}

function mergeConfigKnown(current, patch) {
  const result = { ...current }
  for (const [key, value] of Object.entries(asDict(patch))) {
    if (!hasOwn(result, key)) continue
    if (result[key] && typeof result[key] === 'object' && value && typeof value === 'object') {
      result[key] = mergeConfigKnown(result[key], value)
    } else {
      result[key] = value
    }
  }
  return result
}

// -- generated artwork -------------------------------------------------------

function hashText(text) {
  let value = 0
  for (const char of String(text || '')) value = (value * 31 + char.charCodeAt(0)) % 360
  return value
}

function escapeXml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function wrapTitle(title, width = 13, maxLines = 4) {
  const lines = []
  let current = ''
  for (const word of String(title || '')
    .split(/\s+/)
    .filter(Boolean)) {
    const candidate = `${current} ${word}`.trim()
    if (candidate.length <= width || !current) current = candidate
    else {
      lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)
  if (lines.length > maxLines) {
    const trimmed = lines.slice(0, maxLines)
    trimmed[maxLines - 1] = `${trimmed[maxLines - 1].slice(0, Math.max(0, width - 1)).trim()}…`
    return trimmed
  }
  return lines
}

function svgUri(svg) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

function coverFor(title, slug) {
  const hue = hashText(slug || title)
  const hue2 = (hue + 38) % 360
  const lines = wrapTitle(title)
  const startY = 225 - (lines.length - 1) * 17
  const spans = lines
    .map(
      (line, index) =>
        `<text x="150" y="${startY + index * 34}" fill="#ffffff" font-family="Georgia, serif" font-size="27" font-weight="700" text-anchor="middle">${escapeXml(line)}</text>`,
    )
    .join('')
  return svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue},58%,38%)"/><stop offset="1" stop-color="hsl(${hue2},64%,18%)"/></linearGradient></defs><rect width="300" height="450" fill="url(#g)"/><circle cx="235" cy="80" r="95" fill="hsl(${hue},70%,62%)" opacity="0.22"/><circle cx="55" cy="360" r="120" fill="hsl(${hue2},70%,55%)" opacity="0.18"/><rect x="28" y="28" width="244" height="394" rx="12" fill="none" stroke="#ffffff" stroke-opacity="0.28"/>${spans}<text x="150" y="420" fill="#ffffff" fill-opacity="0.72" font-family="sans-serif" font-size="12" text-anchor="middle" letter-spacing="2">BACKLOGGD</text></svg>`,
  )
}

function screenshotFor(title, slug, index) {
  const hue = (hashText(slug || title) + index * 47) % 360
  const second = (hue + 55) % 360
  const uri = svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue},55%,34%)"/><stop offset="1" stop-color="hsl(${second},60%,16%)"/></linearGradient></defs><rect width="640" height="360" fill="url(#s)"/><circle cx="${120 + index * 90}" cy="${110 + index * 30}" r="120" fill="hsl(${second},70%,55%)" opacity="0.22"/><rect x="56" y="56" width="528" height="248" rx="18" fill="none" stroke="#ffffff" stroke-opacity="0.28"/><text x="320" y="178" fill="#ffffff" font-family="Georgia, serif" font-size="30" font-weight="700" text-anchor="middle">${escapeXml(title)}</text><text x="320" y="218" fill="#ffffff" fill-opacity="0.72" font-family="sans-serif" font-size="14" text-anchor="middle">Screenshot ${index + 1}</text></svg>`,
  )
  return { thumbnail: uri, full: uri }
}

function avatarFor(name) {
  const hue = hashText(name || 'player')
  const initials =
    String(name || '')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('') || '?'
  return svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="64" fill="hsl(${hue},58%,42%)"/><text x="64" y="79" fill="#ffffff" font-family="sans-serif" font-size="46" font-weight="700" text-anchor="middle">${escapeXml(initials)}</text></svg>`,
  )
}

// -- dataset helpers ---------------------------------------------------------

function scenarioSpec(dataset, name) {
  const scenarios = asDict(dataset.scenarios)
  return scenarios[name] || scenarios.demo || {}
}

function selectedGames(dataset, spec) {
  const games = Array.isArray(dataset.games) ? dataset.games : []
  if (spec.games === 'all' || spec.games === undefined) return games
  const wanted = new Set(spec.games || [])
  return games.filter((game) => wanted.has(game.slug))
}

function distributionFor(game) {
  const total = Math.max(20, Math.floor((game.plays || 1000) * 0.3))
  const center = Math.max(1, Math.min(10, Math.round((game.community ?? 7) * 2)))
  const weights = []
  for (let stars = 10; stars >= 1; stars -= 1)
    weights.push(Math.max(1, 100 - Math.abs(stars - center) * 24))
  const sum = weights.reduce((a, b) => a + b, 0)
  return weights.map((weight, index) => ({
    stars: 10 - index,
    count: Math.max(1, Math.round((weight * total) / sum)),
  }))
}

function metaPayload(game) {
  const distribution = distributionFor(game)
  return {
    community_rating: game.community ?? null,
    rating_count: distribution.reduce((sum, row) => sum + row.count, 0),
    genres: [...(game.genres || [])],
    year: game.year ?? null,
    plays: game.plays ?? null,
    distribution,
  }
}

function hltbPayload(game) {
  if (!Array.isArray(game.hours) || game.hours.length < 3) return null
  return {
    main: game.hours[0],
    main_extra: game.hours[1],
    completionist: game.hours[2],
    matched: game.title,
    match: 1.0,
  }
}

function steamPayload(dataset, game, config, region) {
  let fx = null
  const currency = game.currency || 'USD'
  if (
    config.prices.convert &&
    game.price !== null &&
    game.price !== undefined &&
    currency !== config.prices.currency
  ) {
    const target = config.prices.currency
    const rates = asDict(dataset.rates)
    const sourceRate = Number(rates[currency] || 1)
    const targetRate = Number(rates[target] || 1)
    const rate = Math.round((targetRate / sourceRate) * 1e6) / 1e6
    fx = {
      currency: target,
      amount: Math.round(Number(game.price) * rate * 100) / 100,
      rate,
      date: '2026-01-01',
      source: 'preview',
    }
  }
  const plays = Math.max(10, Math.floor(game.plays || 1000))
  const share = Math.min(0.98, Math.max(0.3, Number(game.community ?? 7) / 10))
  const positive = Math.min(plays, Math.max(1, Math.floor(plays * share)))
  return {
    appid: Math.floor(game.appid || 0),
    name: game.title,
    match: 1.0,
    available: true,
    currency,
    price: game.price ?? null,
    discount: Math.floor(game.discount || 0),
    reviews: { total_positive: positive, total_reviews: plays, source: 'steam' },
    metacritic: game.metacritic ?? null,
    release: game.release || null,
    developer: game.developer || null,
    genres: [...(game.genres || [])],
    categories: ['Single-player', 'Steam Cloud'],
    tags: [...(game.tags || [])],
    owners: '20,000 .. 50,000',
    average_playtime: Math.round(Number((game.hours || [10])[0]) * 60),
    description: game.description || '',
    screenshots: [0, 1, 2].map((index) => screenshotFor(game.title, game.slug, index)),
    fx,
    region,
  }
}

// -- library building --------------------------------------------------------

function normalizeTitle(title) {
  return String(title || '')
    .toLowerCase()
    .replace(/([a-z])\.([a-z])/g, '$1$2')
}

function tokens(title) {
  return normalizeTitle(title)
    .split(/[^a-z0-9]+/)
    .filter((part) => part && !STOPWORDS.has(part))
}

function searchKey(title) {
  return normalizeTitle(title)
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .join(' ')
}

function franchiseOf(titleTokens) {
  if (!titleTokens.length) return ''
  if (titleTokens.length >= 2 && GENERIC_FIRST_WORDS.has(titleTokens[0])) {
    return `${titleTokens[0]} ${titleTokens[1]}`
  }
  return titleTokens[0]
}

function statusesFor(lists) {
  return STATUS_ORDER.filter((status) => status !== PSEUDO_STATUS && lists.includes(status))
}

function countsFor(games, lists) {
  const counts = { total: games.length, all: games.length }
  for (const name of LIST_NAMES) {
    if (lists.includes(name))
      counts[name] = games.filter((game) => game.lists.includes(name)).length
  }
  counts.favorites = games.filter((game) => game.favorite).length
  counts.played_only = games.filter(
    (game) => game.lists.includes(PSEUDO_STATUS) && game.statuses.length === 0,
  ).length
  for (const section of SECTION_IDS) {
    if (hasOwn(counts, section)) continue
    if (STATUS_ORDER.includes(section)) {
      counts[section] = games.filter((game) => game.statuses.includes(section)).length
    } else {
      counts[section] = games.filter((game) => game.lists.includes(section)).length
    }
  }
  return counts
}

function buildLibrary(datasetGames, account, syncedAt) {
  const games = {}
  const presentLists = new Set(LIST_NAMES)
  let rank = 0
  for (const game of datasetGames) {
    const titleTokens = tokens(game.title)
    const lists = [...(game.lists || [])]
    for (const name of lists) presentLists.add(name)
    const isPlayed = lists.includes('played')
    const entry = {
      id: String(game.id),
      title: game.title,
      url: `https://backloggd.com/games/${game.slug}/`,
      cover: coverFor(game.title, game.slug),
      rating: game.rating === undefined ? null : game.rating,
      favorite: game.favorite === true,
      statuses: statusesFor(lists),
      lists,
      played_rank: isPlayed ? rank : null,
      tokens: titleTokens,
      franchise: franchiseOf(titleTokens),
      hay: searchKey(game.title),
    }
    if (isPlayed) rank += 1
    games[game.slug] = entry
  }
  const allGames = Object.values(games)
  const favorites = datasetGames.filter((game) => game.favorite).map((game) => game.slug)
  return {
    version: 1,
    account: {
      username: account.username || '',
      display_name: account.display_name || '',
      avatar: account.avatar || '',
    },
    games,
    favorites,
    counts: countsFor(allGames, [...presentLists]),
    synced_at: syncedAt,
  }
}

function row(game) {
  return {
    slug: game.slug,
    id: game.id,
    title: game.title,
    url: game.url,
    cover: game.cover,
    rating: game.rating,
    favorite: game.favorite,
    statuses: [...game.statuses],
    lists: [...game.lists],
    franchise: game.franchise,
  }
}

const WRITE_STATUSES = [
  'playing',
  'completed',
  'backlog',
  'wishlist',
  'shelved',
  'abandoned',
  'retired',
  'played',
]

function writeStatusInfo(status) {
  if (status === 'playing') {
    return {
      form: { is_play: true, is_playing: true, is_backlog: false, is_wishlist: false },
      statuses: ['playing'],
      lists: ['playing', 'played'],
    }
  }
  if (['completed', 'shelved', 'abandoned', 'retired'].includes(status)) {
    return {
      form: { is_play: true, is_playing: false, is_backlog: false, is_wishlist: false },
      statuses: [status],
      lists: [status, 'played'],
    }
  }
  if (status === 'played') {
    return {
      form: { is_play: true, is_playing: false, is_backlog: false, is_wishlist: false },
      statuses: [],
      lists: ['played'],
    }
  }
  if (status === 'backlog') {
    return {
      form: { is_play: false, is_playing: false, is_backlog: true, is_wishlist: false },
      statuses: [],
      lists: ['backlog'],
    }
  }
  if (status === 'wishlist') {
    return {
      form: { is_play: false, is_playing: false, is_backlog: false, is_wishlist: true },
      statuses: [],
      lists: ['wishlist'],
    }
  }
  return null
}

function validWriteDate(value) {
  if (typeof value !== 'string') return null
  const text = value.trim()
  if (!text) return ''
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return null
  const parsed = new Date(`${text}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== text) return null
  return text
}

function normalizeWriteFields(raw) {
  const allowed = [
    'review',
    'reviewSpoilers',
    'startDate',
    'finishDate',
    'platform',
    'hours',
    'minutes',
  ]
  const keys = Object.keys(raw)
  if (!keys.length) throw apiError('validation_error', 400, { field: 'fields' })
  const params = {}
  for (const key of keys) {
    if (!allowed.includes(key)) throw apiError('validation_error', 400, { field: key })
    const value = raw[key]
    if (key === 'review') {
      if (typeof value !== 'string' || value.length > 10000)
        throw apiError('validation_error', 400, { field: 'review' })
      params.review = value
    } else if (key === 'reviewSpoilers') {
      if (typeof value !== 'boolean')
        throw apiError('validation_error', 400, { field: 'reviewSpoilers' })
      params.reviewSpoilers = value
    } else if (key === 'startDate' || key === 'finishDate') {
      const parsed = validWriteDate(value)
      if (parsed === null) throw apiError('validation_error', 400, { field: key })
      params[key] = parsed
    } else if (key === 'platform') {
      if (value === null || value === '') params[key] = null
      else if (typeof value === 'boolean' || !Number.isInteger(Number(value)) || Number(value) <= 0)
        throw apiError('validation_error', 400, { field: 'platform' })
      else params[key] = Number(value)
    } else if (key === 'hours') {
      if (value === null || value === '') params[key] = null
      else if (!Number.isInteger(value) || value < 0 || value > 100000)
        throw apiError('validation_error', 400, { field: 'hours' })
      else params[key] = value
    } else if (key === 'minutes') {
      if (value === null || value === '') params[key] = null
      else if (!Number.isInteger(value) || value < 0 || value > 59)
        throw apiError('validation_error', 400, { field: 'minutes' })
      else params[key] = value
    }
  }
  return params
}

function normalizeWriteOperation(operation, fields) {
  const raw = fields && typeof fields === 'object' && !Array.isArray(fields) ? fields : {}
  if (!['add', 'status', 'rate', 'favorite', 'fields', 'remove'].includes(operation)) {
    throw apiError('validation_error', 400, { field: 'operation' })
  }
  if (operation === 'add' || operation === 'status') {
    if (!WRITE_STATUSES.includes(raw.status)) {
      throw apiError('validation_error', 400, { field: 'status' })
    }
    return { operation, params: { status: raw.status } }
  }
  if (operation === 'rate') {
    if (!Object.prototype.hasOwnProperty.call(raw, 'rating')) {
      throw apiError('validation_error', 400, { field: 'rating' })
    }
    if (raw.rating === null || raw.rating === '') return { operation, params: { rating: null } }
    if (typeof raw.rating === 'boolean')
      throw apiError('validation_error', 400, { field: 'rating' })
    const rating = Number(raw.rating)
    if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
      throw apiError('validation_error', 400, { field: 'rating' })
    }
    return { operation, params: { rating } }
  }
  if (operation === 'favorite') {
    if (typeof raw.favorite !== 'boolean') {
      throw apiError('validation_error', 400, { field: 'favorite' })
    }
    return { operation, params: { favorite: raw.favorite } }
  }
  if (operation === 'fields') {
    return { operation, params: normalizeWriteFields(raw) }
  }
  return { operation: 'remove', params: {} }
}

function previewAuthStatus(state, nowMs) {
  const auth = state.previewAuth
  if (!auth) {
    return {
      connected: false,
      source: null,
      username: '',
      user_id: null,
      connected_at: null,
      last_validated_at: null,
      browserAvailable: true,
    }
  }
  return {
    connected: true,
    source: auth.source,
    username: state.config.account.username || 'preview',
    user_id: 1,
    connected_at: auth.connected_at,
    last_validated_at: isoNow(nowMs),
    browserAvailable: true,
  }
}

function requirePreviewAuth(state) {
  if (!state.previewAuth) throw apiError('auth_required', 400)
}

function previewStatusFor(game) {
  for (const status of ['completed', 'playing', 'retired', 'shelved', 'abandoned']) {
    if ((game.statuses || []).includes(status)) return status
  }
  for (const status of ['wishlist', 'backlog', 'playing', 'played']) {
    if ((game.lists || []).includes(status)) return status
  }
  return ''
}

function previewLog(game) {
  const status = previewStatusFor(game)
  const info = writeStatusInfo(status)
  return {
    exists: true,
    log_id: 1,
    playthrough_id: 1,
    playthrough_ids: [1],
    status: status || null,
    flags: info
      ? { ...info.form }
      : { is_play: false, is_playing: false, is_backlog: false, is_wishlist: false },
    game_liked: Boolean(game.favorite),
    playthrough: {
      id: 1,
      title: 'Log',
      rating: game.rating,
      review: '',
      review_spoilers: false,
      platform: null,
      start_date: '',
      finish_date: '',
      hours_played: null,
      mins_played: null,
    },
    play_dates: [],
  }
}

function previewFindGame(state, body) {
  const library = requireLibrary(state)
  const wanted = String(body.slug || body.gameId || body.game || '').trim()
  if (!wanted) throw apiError('validation_error', 400, { field: 'game' })
  const gamesList = libraryGames(library)
  const token = wanted.replace(/\/+$/, '').split('/').pop().toLowerCase()
  const folded = wanted.toLowerCase()
  const target = gamesList.find(
    (item) =>
      item.slug.toLowerCase() === folded ||
      item.slug.toLowerCase() === token ||
      String(item.id) === wanted ||
      String(item.title || '')
        .trim()
        .toLowerCase() === folded,
  )
  if (!target) throw apiError('game_not_found', 404, { query: wanted })
  return { id: String(target.id), slug: target.slug, title: target.title }
}

function previewApplyWrite(state, operation, params, game) {
  const library = requireLibrary(state)
  const gamesList = libraryGames(library)
  const target = gamesList.find(
    (item) => item.slug === game.slug || String(item.id) === String(game.id),
  )
  if (!target) throw apiError('game_not_found', 404, { query: game.slug || game.id })
  if (operation === 'remove') {
    delete library.games[target.slug]
    library.favorites = (library.favorites || []).filter((slug) => slug !== target.slug)
    library.counts = countsFor(libraryGames(library), [
      ...new Set([...LIST_NAMES, ...libraryGames(library).flatMap((item) => item.lists)]),
    ])
    return {
      ok: true,
      game: { id: String(target.id), slug: target.slug, title: target.title },
      removed: true,
    }
  }
  const stored = library.games[target.slug]
  if (operation === 'add' || operation === 'status') {
    const info = writeStatusInfo(params.status)
    stored.statuses = [...info.statuses]
    stored.lists = [...info.lists]
  } else if (operation === 'rate') {
    stored.rating = params.rating
  } else if (operation === 'favorite') {
    stored.favorite = Boolean(params.favorite)
    const favorites = new Set(library.favorites || [])
    if (stored.favorite) favorites.add(target.slug)
    else favorites.delete(target.slug)
    library.favorites = [...favorites]
  }
  library.counts = countsFor(libraryGames(library), [
    ...new Set([...LIST_NAMES, ...libraryGames(library).flatMap((item) => item.lists)]),
  ])
  const updated = withSlug(target.slug, stored)
  if (!Array.isArray(state.history)) state.history = []
  state.history.push(snapshotFromLibrary(library, Date.now()))
  return { ok: true, game: row(updated), log: previewLog(updated) }
}

function withSlug(slug, game) {
  return { ...game, slug }
}

function libraryGames(library) {
  return Object.entries(library.games).map(([slug, game]) => withSlug(slug, game))
}

function sectionGames(library, name) {
  const selected = SECTION_IDS.includes(name) ? name : 'all'
  const games = libraryGames(library)
  if (selected === 'all') return games
  if (selected === 'favorites') return games.filter((game) => game.favorite)
  if (selected === 'played_only') {
    return games.filter((game) => game.lists.includes(PSEUDO_STATUS) && !game.statuses.length)
  }
  if (STATUS_ORDER.includes(selected))
    return games.filter((game) => game.statuses.includes(selected))
  return games.filter((game) => game.lists.includes(selected))
}

function titleKey(game) {
  return [String(game.title || '').toLowerCase(), game.id]
}

function compareTuple(a, b) {
  for (let index = 0; index < Math.max(a.length, b.length); index += 1) {
    const left = a[index]
    const right = b[index]
    if (left === right) continue
    if (left === undefined) return -1
    if (right === undefined) return 1
    if (typeof left === 'number' && typeof right === 'number') return left - right
    return String(left).localeCompare(String(right))
  }
  return 0
}

function statusRank(game) {
  const ranks = game.statuses
    .map((status) => STATUS_ORDER.indexOf(status))
    .filter((index) => index >= 0)
  return ranks.length ? Math.min(...ranks) : STATUS_ORDER.length
}

function seededShuffle(items, seed) {
  let value = (Number(seed) || 0) >>> 0
  const next = () => {
    value = (value * 1664525 + 1013904223) >>> 0
    return value / 4294967296
  }
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(next() * (index + 1))
    ;[items[index], items[swap]] = [items[swap], items[index]]
  }
  return items
}

function ordered(games, sort, seed) {
  const list = [...games]
  if (sort === 'shuffle')
    return seededShuffle(
      list.sort((a, b) => compareTuple(titleKey(a), titleKey(b))),
      seed,
    )
  if (sort === 'title') return list.sort((a, b) => compareTuple(titleKey(a), titleKey(b)))
  if (sort === 'title_desc') return list.sort((a, b) => compareTuple(titleKey(b), titleKey(a)))
  if (sort === 'rating') {
    return list.sort((a, b) =>
      compareTuple(
        [a.rating === null ? 1 : 0, -(a.rating || 0), ...titleKey(a)],
        [b.rating === null ? 1 : 0, -(b.rating || 0), ...titleKey(b)],
      ),
    )
  }
  if (sort === 'rating_asc') {
    return list.sort((a, b) =>
      compareTuple(
        [a.rating === null ? 1 : 0, a.rating || 0, ...titleKey(a)],
        [b.rating === null ? 1 : 0, b.rating || 0, ...titleKey(b)],
      ),
    )
  }
  if (sort === 'unrated') {
    return list.sort((a, b) =>
      compareTuple(
        [a.rating !== null ? 1 : 0, ...titleKey(a)],
        [b.rating !== null ? 1 : 0, ...titleKey(b)],
      ),
    )
  }
  if (sort === 'played') {
    return list.sort((a, b) =>
      compareTuple(
        [a.played_rank === null ? 1 : 0, a.played_rank || 0, ...titleKey(a)],
        [b.played_rank === null ? 1 : 0, b.played_rank || 0, ...titleKey(b)],
      ),
    )
  }
  if (sort === 'played_asc') {
    return list.sort((a, b) =>
      compareTuple(
        [a.played_rank === null ? 1 : 0, -(a.played_rank || 0), ...titleKey(a)],
        [b.played_rank === null ? 1 : 0, -(b.played_rank || 0), ...titleKey(b)],
      ),
    )
  }
  if (sort === 'status') {
    return list.sort((a, b) =>
      compareTuple([statusRank(a), ...titleKey(a)], [statusRank(b), ...titleKey(b)]),
    )
  }
  if (sort === 'favorites') {
    return list.sort((a, b) =>
      compareTuple([a.favorite ? 0 : 1, ...titleKey(a)], [b.favorite ? 0 : 1, ...titleKey(b)]),
    )
  }
  if (sort === 'series') {
    return list.sort((a, b) =>
      compareTuple([a.franchise, ...titleKey(a)], [b.franchise, ...titleKey(b)]),
    )
  }
  return list.sort((a, b) => compareTuple(titleKey(a), titleKey(b)))
}

function matchesQuery(game, query) {
  const key = searchKey(query)
  if (!key) return true
  const wanted = key.split(' ')
  if (wanted.every((part) => game.tokens.some((token) => token.startsWith(part)))) return true
  return game.hay.includes(key)
}

function queryGames(library, params = {}) {
  let items = sectionGames(library, params.section || 'all')
  if (params.favorites) items = items.filter((game) => game.favorite)
  if (params.rating !== null && params.rating !== undefined && params.rating !== '') {
    const rating = Number(params.rating)
    if (rating === -1) items = items.filter((game) => game.rating === null)
    else items = items.filter((game) => game.rating === rating)
  }
  if (params.q) items = items.filter((game) => matchesQuery(game, params.q))
  const result = ordered(items, params.sort || 'played', Number(params.seed) || 0)
  const total = result.length
  const offset = Math.max(0, Number(params.offset) || 0)
  const limit = Math.max(1, Math.min(200, Number(params.limit) || 48))
  return { items: result.slice(offset, offset + limit), total, offset, limit }
}

// -- enrichment views --------------------------------------------------------

function datasetGamesFor(dataset, state) {
  const games = Array.isArray(dataset.games) ? dataset.games : []
  if (!state.datasetSlugs || state.datasetSlugs === 'all') return games
  const wanted = new Set(state.datasetSlugs)
  return games.filter((game) => wanted.has(game.slug))
}

function datasetBySlug(dataset, state) {
  return Object.fromEntries(datasetGamesFor(dataset, state).map((game) => [game.slug, game]))
}

function datasetByTitle(dataset, state) {
  return Object.fromEntries(
    datasetGamesFor(dataset, state).map((game) => [game.title.toLowerCase(), game]),
  )
}

function metaMap(dataset, state) {
  if (!state.caches.meta) return {}
  return Object.fromEntries(
    datasetGamesFor(dataset, state).map((game) => [game.slug, metaPayload(game)]),
  )
}

function hltbMap(dataset, state) {
  if (!state.caches.hltb) return {}
  return Object.fromEntries(
    datasetGamesFor(dataset, state).map((game) => [
      normalizeTitle(game.title)
        .replace(/[^a-z0-9]+/g, ' ')
        .trim(),
      hltbPayload(game),
    ]),
  )
}

function normalizeTitleKey(title) {
  return String(title || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .join(' ')
}

const REGION_BY_LOCALE = {
  ru: 'ru',
  pt: 'br',
  zh: 'cn',
  'zh-hant': 'hk',
  ja: 'jp',
  ko: 'kr',
  uk: 'ua',
  de: 'de',
  fr: 'fr',
  es: 'es',
  it: 'it',
  tr: 'tr',
  ar: 'ae',
}

function resolveRegion(config, locale) {
  const explicit = config?.prices?.storeRegion
  if (typeof explicit === 'string' && /^[a-z]{2}$/.test(explicit)) return explicit
  const normalized = String(locale || '').toLowerCase()
  return REGION_BY_LOCALE[normalized] || REGION_BY_LOCALE[normalized.split('-')[0]] || 'us'
}

// -- stats, similarity, suggestions -----------------------------------------

function bucketOf(game) {
  const statuses = new Set(game.statuses)
  if (statuses.has('completed')) return 'completed'
  if (statuses.has('playing')) return 'playing'
  if (game.statuses.some((status) => DROPPED_STATUSES.includes(status))) return 'dropped'
  if (game.lists.includes(PSEUDO_STATUS) && !game.statuses.length) return 'played_only'
  if (game.lists.includes('backlog')) return 'backlog'
  if (game.lists.includes('wishlist')) return 'wishlist'
  return 'played_only'
}

function computeStats(dataset, state, library) {
  const games = libraryGames(library)
  const total = games.length
  const meta = metaMap(dataset, state)
  const hltb = hltbMap(dataset, state)
  const buckets = {}
  for (const game of games) {
    const id = bucketOf(game)
    buckets[id] = (buckets[id] || 0) + 1
  }
  const partition = ['completed', 'playing', 'dropped', 'played_only', 'backlog', 'wishlist'].map(
    (id) => ({ id, count: buckets[id] || 0 }),
  )
  const rated = games.filter((game) => game.rating !== null && game.rating !== undefined)
  const bands = { high: 0, mid: 0, low: 0 }
  for (const game of rated) {
    if (game.rating >= 8) bands.high += 1
    else if (game.rating >= 6) bands.mid += 1
    else bands.low += 1
  }
  const histogram = []
  for (let value = 10; value >= 1; value -= 1) {
    histogram.push({ rating: value, count: rated.filter((game) => game.rating === value).length })
  }
  histogram.push({ rating: 'unrated', count: total - rated.length })

  const genreCounter = {}
  let withMeta = 0
  for (const game of games) {
    const entry = meta[game.slug]
    if (entry) withMeta += 1
    for (const genre of entry?.genres || []) {
      if (typeof genre === 'string' && genre.trim()) {
        const name = genre.trim()
        genreCounter[name] = (genreCounter[name] || 0) + 1
      }
    }
  }
  const genres = Object.entries(genreCounter)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name, count]) => ({ name, count }))

  const yearCounter = {}
  for (const game of games) {
    const year = meta[game.slug]?.year
    if (Number.isInteger(year) && year > 0) yearCounter[year] = (yearCounter[year] || 0) + 1
  }
  const years = Object.entries(yearCounter)
    .sort((a, b) => Number(b[0]) - Number(a[0]))
    .map(([year, count]) => ({ year: Number(year), count }))

  const lengths = { short: 0, medium: 0, long: 0 }
  for (const game of games) {
    const hours = hltb[normalizeTitleKey(game.title)]?.main
    if (typeof hours === 'number' && hours > 0) {
      if (hours < 10) lengths.short += 1
      else if (hours <= 20) lengths.medium += 1
      else lengths.long += 1
    }
  }

  const byFranchise = {}
  for (const game of games) {
    if (game.franchise) {
      if (!byFranchise[game.franchise]) byFranchise[game.franchise] = []
      byFranchise[game.franchise].push(game)
    }
  }
  const series = Object.entries(byFranchise)
    .filter(([, members]) => members.length >= 2)
    .map(([name, members]) => {
      const ratedMembers = members.filter(
        (game) => game.rating !== null && game.rating !== undefined,
      )
      const best = ratedMembers.length
        ? ratedMembers.reduce((top, game) => (game.rating > top.rating ? game : top))
        : null
      return {
        name,
        count: members.length,
        completed: members.filter((game) => game.statuses.includes('completed')).length,
        avg: ratedMembers.length
          ? Math.round(
              (ratedMembers.reduce((sum, game) => sum + game.rating, 0) / ratedMembers.length) * 10,
            ) / 10
          : 0.0,
        best: best ? best.title : '',
        best_rating: best ? best.rating : null,
      }
    })
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))

  const top = games
    .filter((game) => game.rating !== null && game.rating !== undefined)
    .sort(
      (a, b) => b.rating - a.rating || a.title.toLowerCase().localeCompare(b.title.toLowerCase()),
    )
    .slice(0, 10)
    .map((game) => ({ slug: game.slug, title: game.title, rating: game.rating, cover: game.cover }))
  const recent = games
    .filter((game) => game.played_rank !== null && game.played_rank !== undefined)
    .sort((a, b) => a.played_rank - b.played_rank)
    .slice(0, 10)
    .map((game) => ({ slug: game.slug, title: game.title, rating: game.rating, cover: game.cover }))
  const dropped = games
    .filter((game) => bucketOf(game) === 'dropped')
    .map((game) => ({ slug: game.slug, title: game.title, statuses: [...game.statuses] }))

  return {
    totals: {
      total,
      rated: rated.length,
      unrated: total - rated.length,
      average_rating: rated.length
        ? Math.round((rated.reduce((sum, game) => sum + game.rating, 0) / rated.length) * 10) / 10
        : 0.0,
      favorites: games.filter((game) => game.favorite).length,
      completed: buckets.completed || 0,
    },
    status_partition: partition,
    rating_bands: bands,
    rating_histogram: histogram,
    genres,
    series,
    top_games: top,
    recent,
    lengths: ['short', 'medium', 'long'].map((id) => ({ id, count: lengths[id] })),
    years,
    dropped,
    coverage: { meta: withMeta, total },
    played_statuses: [...PLAYED_STATUSES].sort(),
  }
}

const SIM_WEIGHTS = { series: 25, title: 20, tags: 45, genres: 10 }

function jaccard(left, right) {
  const a = new Set(left || [])
  const b = new Set(right || [])
  if (!a.size || !b.size) return null
  let shared = 0
  for (const item of a) if (b.has(item)) shared += 1
  return shared / (a.size + b.size - shared)
}

function overlap(left, right) {
  const a = new Set(left || [])
  const b = new Set(right || [])
  if (!a.size || !b.size) return null
  let shared = 0
  for (const item of a) if (b.has(item)) shared += 1
  return shared / Math.min(a.size, b.size)
}

function genresMatch(left, right) {
  const primary = (Array.isArray(left) ? left : left ? [left] : [])
    .filter((item) => typeof item === 'string')
    .map((item) => item.trim().toLowerCase())
  const other = (Array.isArray(right) ? right : right ? [right] : [])
    .filter((item) => typeof item === 'string')
    .map((item) => item.trim().toLowerCase())
  return Boolean(primary.length && other.length && primary[0] === other[0])
}

function scorePair(target, other, targetEnrich, otherEnrich) {
  const parts = {}
  let evidence = 0
  if (target.franchise && other.franchise) {
    parts.series = target.franchise === other.franchise
    if (parts.series) evidence += SIM_WEIGHTS.series
  }
  const title = jaccard(target.tokens, other.tokens)
  if (title !== null) {
    parts.title = Math.round(title * 100) / 100
    evidence += SIM_WEIGHTS.title * title
  }
  if (targetEnrich && otherEnrich) {
    const tags = overlap(targetEnrich.tags, otherEnrich.tags)
    if (tags !== null) {
      parts.tags = Math.round(tags * 100) / 100
      evidence += SIM_WEIGHTS.tags * tags
    }
    if (genresMatch(targetEnrich.genres, otherEnrich.genres)) {
      parts.genres = 1.0
      evidence += SIM_WEIGHTS.genres
    } else if (targetEnrich.genres?.length && otherEnrich.genres?.length) {
      parts.genres = 0.0
    }
  }
  return { score: Math.min(Math.round(evidence), 100), signals: parts }
}

function enrichmentFor(dataset, state, game) {
  const meta = metaMap(dataset, state)[game.slug]
  const data = { ...(meta || {}) }
  if (state.caches.steam && state.enrichment) {
    const source = datasetBySlug(dataset, state)[game.slug]
    if (source && Number(source.appid) > 0 && source.tags?.length) data.tags = [...source.tags]
  }
  return data
}

function similarGames(dataset, state, library, target, limit = 8, minScore = 10) {
  const games = libraryGames(library)
  const targetEnrich = enrichmentFor(dataset, state, target)
  const results = []
  for (const game of games) {
    if (game.id === target.id) continue
    const { score, signals } = scorePair(
      target,
      game,
      targetEnrich,
      enrichmentFor(dataset, state, game),
    )
    if (score < minScore && !signals.series) continue
    results.push({
      game,
      score,
      signals,
      played: game.statuses.some((status) => PLAYED_STATUSES.includes(status)),
    })
  }
  results.sort(
    (a, b) =>
      Number(a.played) - Number(b.played) ||
      b.score - a.score ||
      (b.game.rating || 0) - (a.game.rating || 0) ||
      a.game.title.toLowerCase().localeCompare(b.game.title.toLowerCase()),
  )
  return results.slice(0, Math.max(1, Math.min(24, Number(limit) || 8))).map((item) => {
    const meta = metaMap(dataset, state)[item.game.slug] || {}
    return {
      slug: item.game.slug,
      id: String(item.game.id),
      title: item.game.title,
      rating: item.game.rating,
      cover: item.game.cover,
      score: item.score,
      signals: item.signals,
      played: item.played,
      year: meta.year ?? null,
      genres: Array.isArray(meta.genres) ? meta.genres.slice(0, 4) : [],
      tags: Array.isArray(item.game.tags) ? item.game.tags.slice(0, 4) : [],
      statuses: [...(item.game.statuses || [])],
      lists: [...(item.game.lists || [])],
      favorite: Boolean(item.game.favorite),
      franchise: item.game.franchise || '',
    }
  })
}

function suggestGames(library, source = 'both', limit = 5, exclude = []) {
  const excluded = new Set(
    (exclude || [])
      .map((item) =>
        String(item || '')
          .trim()
          .toLowerCase(),
      )
      .filter(Boolean),
  )
  const games = libraryGames(library)
  const byFranchise = {}
  for (const game of games) {
    if (!game.franchise || game.franchise.length < 3) continue
    if (!byFranchise[game.franchise]) byFranchise[game.franchise] = []
    byFranchise[game.franchise].push(game)
  }
  const droppedStatuses = [...DROP_STATUSES, 'retired']
  const pending = (game) =>
    !game.statuses.length && (game.lists.includes('backlog') || game.lists.includes('wishlist'))
  const dropped = (game) => game.statuses.some((status) => droppedStatuses.includes(status))
  const playedFamily = (game) => game.statuses.some((status) => !droppedStatuses.includes(status))
  const candidate = (game) => {
    const inBacklog = game.lists.includes('backlog')
    const inWishlist = game.lists.includes('wishlist')
    if (source === 'backlog' && !inBacklog) return false
    if (source === 'wishlist' && !inWishlist) return false
    if (source === 'both' && !(inBacklog || inWishlist)) return false
    return !dropped(game)
  }
  const bestRated = (members) => {
    const rated = members.filter((game) => game.rating !== null && game.rating !== undefined)
    const pool = rated.length ? rated : members
    return [...pool].sort(
      (a, b) => (b.rating || 0) - (a.rating || 0) || a.title.length - b.title.length,
    )[0]
  }
  const results = []
  for (const game of games) {
    if (excluded.has(String(game.slug || '').toLowerCase())) continue
    if (!candidate(game)) continue
    let score = 0
    const reasons = []
    const family = (byFranchise[game.franchise] || []).filter(
      (other) => other.id !== game.id && other.title.toLowerCase() !== game.title.toLowerCase(),
    )
    const played = family.filter(playedFamily)
    const planned = family.filter(pending)
    const droppedFamily = family.filter(dropped)
    if (played.length) {
      const best = bestRated(played)
      score += 2.5 * ((best.rating || 6) / 10) * 2
      reasons.push({ code: 'series_played', params: { title: best.title, rating: best.rating } })
    } else if (planned.length) {
      score += 0.5
      reasons.push({ code: 'series_planned', params: { title: planned[0].title } })
    } else if (droppedFamily.length) {
      score -= 3
      reasons.push({ code: 'series_dropped', params: { title: droppedFamily[0].title } })
    }
    if (game.lists.includes('wishlist')) {
      score += 1
      reasons.push({ code: 'wishlist', params: {} })
    }
    if (!reasons.some((reason) => reason.code.startsWith('series_'))) {
      reasons.push({ code: 'new_series', params: {} })
    }
    results.push({ game, score: Math.round(score * 100) / 100, reasons })
  }
  results.sort(
    (a, b) =>
      b.score - a.score ||
      (b.game.rating || 0) - (a.game.rating || 0) ||
      a.game.title.toLowerCase().localeCompare(b.game.title.toLowerCase()),
  )
  const picks = []
  const perFranchise = {}
  for (const item of results) {
    const key = item.game.franchise || item.game.title.toLowerCase()
    if ((perFranchise[key] || 0) >= 2) continue
    perFranchise[key] = (perFranchise[key] || 0) + 1
    picks.push(item)
    if (picks.length >= Math.max(1, Math.min(10, Number(limit) || 5))) break
  }
  return picks.map((item) => ({
    ...row(item.game),
    score: item.score,
    reasons: item.reasons,
  }))
}

function listCounts(games) {
  return {
    total: games.length,
    played: games.filter((game) => game.lists.includes('played')).length,
    completed: games.filter((game) => game.lists.includes('completed')).length,
    backlog: games.filter((game) => game.lists.includes('backlog')).length,
    wishlist: games.filter((game) => game.lists.includes('wishlist')).length,
    favorites: games.filter((game) => game.favorite).length,
  }
}

function parseUsername(value) {
  const raw = String(value || '').trim()
  let username = ''
  const lowered = raw.toLowerCase()
  const looksLikeUrl =
    raw.includes('://') ||
    lowered.startsWith('backloggd.com') ||
    lowered.startsWith('www.backloggd.com')
  if (looksLikeUrl) {
    const candidate = raw.includes('://') ? raw : `https://${raw}`
    let url
    try {
      url = new URL(candidate)
    } catch {
      throw apiError('invalid_username', 400, { value: raw })
    }
    const host = (url.hostname || '').toLowerCase()
    if (host !== 'backloggd.com' && host !== 'www.backloggd.com') {
      throw apiError('invalid_username', 400, { value: raw })
    }
    const parts = url.pathname.split('/').filter(Boolean)
    if (parts.length !== 2 || parts[0].toLowerCase() !== 'u') {
      throw apiError('invalid_username', 400, { value: raw })
    }
    username = decodeURIComponent(parts[1])
  } else if (raw) {
    username = raw.replace(/^@/, '')
  } else {
    throw apiError('invalid_username', 400, { value: raw })
  }
  if (!USERNAME_RE.test(username) || username.length > MAX_NAME_LEN) {
    throw apiError('invalid_username', 400, { value: raw })
  }
  return username
}

function profileUrl(username) {
  return `https://backloggd.com/u/${encodeURIComponent(username)}/`
}

function previewAccount(dataset, value) {
  const username = parseUsername(value)
  const display =
    username
      .replace(/[_-]+/g, ' ')
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join(' ') || username
  return {
    username,
    display_name: display,
    avatar: avatarFor(display),
    profile_url: profileUrl(username),
    counts: listCounts(Array.isArray(dataset.games) ? dataset.games : []),
  }
}

function idleSync() {
  return {
    running: false,
    phase: 'idle',
    list: null,
    page: null,
    games: 0,
    started_at: null,
    finished_at: null,
    error: null,
    cancel_requested: false,
  }
}

function isoNow(nowMs, offsetMs = 0) {
  return new Date(nowMs + offsetMs).toISOString()
}

function isStale(nowMs, syncedAt, hours) {
  const parsed = Date.parse(syncedAt || '')
  if (!Number.isFinite(parsed)) return true
  return nowMs - parsed > hours * 3_600_000
}

function csvCell(value) {
  let text = value === null || value === undefined ? '' : String(value)
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`
  if (/[",\n\r]/.test(text)) return `"${text.replace(/"/g, '""')}"`
  return text
}

function syncSteps() {
  return [
    ['profile', null],
    ...LIST_NAMES.map((name) => ['lists', name]),
    ['favorites', null],
    ['order', null],
    ['save', null],
  ]
}

function makeFreshState(dataset, name, ctx) {
  const spec = scenarioSpec(dataset, name)
  const active = Boolean(spec.games && spec.games.length)
  const accountData = asDict(dataset.account)
  const account = active
    ? {
        username: accountData.username || '',
        display_name: accountData.display_name || '',
        avatar: avatarFor(accountData.display_name || accountData.username),
        profile_url: profileUrl(accountData.username || ''),
      }
    : { username: '', display_name: '', avatar: '', profile_url: '' }
  const config = normalizeConfig({
    account,
    appearance: { pageSize: spec.pageSize || 48 },
    data: { autoSync: spec.autoSync || 'daily' },
  })
  const games = active ? selectedGames(dataset, spec) : []
  const staleMs = spec.staleDays ? -spec.staleDays * 86_400_000 : 0
  const slugs = spec.games === 'all' ? 'all' : [...(spec.games || [])]
  const nowMs = ctx.helpers.now().getTime()
  const library = active ? buildLibrary(games, account, isoNow(nowMs, staleMs)) : null
  return {
    config,
    state: { client_locale: 'en', chat_locale: 'en' },
    library,
    overlay: {},
    trash: [],
    backups: [],
    history: library ? [snapshotFromLibrary(library, nowMs)] : [],
    notificationJob: null,
    profiles: [
      {
        id: 'default',
        name: 'default',
        title: 'default',
        description: '',
        isDefault: true,
        isCurrent: true,
        hasAvatar: false,
        personaApplied: false,
        pluginInstalled: true,
      },
    ],
    caches: {
      library: active,
      meta: active && Boolean(spec.enrichment),
      steam: active && Boolean(spec.enrichment),
      hltb: active && Boolean(spec.enrichment),
    },
    enrichment: active && Boolean(spec.enrichment),
    datasetSlugs: slugs,
    sync: idleSync(),
    syncStartedMs: null,
    syncStepMs: 160,
    previewAuth: null,
    pending: [],
  }
}

function requireLibrary(state) {
  if (!state.library) throw apiError('cache_missing', 409)
  return state.library
}

function findProfile(state, id) {
  return (state.profiles || []).find((item) => item.id === id)
}

function profilesStatus(state) {
  const linked = state.config.librarian?.profile || ''
  return {
    available: true,
    error: null,
    current: 'default',
    target: 'backloggd',
    linked,
    profiles: (state.profiles || []).map((item) => ({ ...item, isLinked: item.id === linked })),
  }
}

function applyPreviewPersona(state, profileId, { copyMissingData = false } = {}) {
  const item = findProfile(state, profileId)
  if (!item) throw apiError('hermes_profile_not_found', 404, { profile: profileId })
  item.personaApplied = true
  const files = ['SOUL.md', 'memories/MEMORY.md', 'profile.yaml', 'assets/avatar.png']
  if (copyMissingData) files.push('plugin-data/library.json')
  return { profile: profileId, files, warnings: [] }
}

function health(state) {
  const username = state.config.account.username
  const library = state.library
  return {
    version: pkg.version,
    configured: Boolean(username),
    has_library: Boolean(library),
    synced_at: library ? library.synced_at : null,
    games: library ? Object.keys(library.games).length : 0,
    username: username || null,
  }
}

function overview(dataset, state, nowMs) {
  const library = requireLibrary(state)
  const stats = computeStats(dataset, state, library)
  const hours = Math.max(1, Number(state.config.data.staleAfterHours) || 168)
  return {
    account: { ...library.account },
    synced_at: library.synced_at,
    stale: isStale(nowMs, library.synced_at, hours),
    total: Object.keys(library.games).length,
    counts: { ...library.counts },
    sections: SECTION_IDS.map((id) => ({ id, count: sectionGames(library, id).length })),
    rating_histogram: stats.rating_histogram,
    favorites: sectionGames(library, 'favorites').slice(0, 24).map(row),
    top_games: stats.top_games,
    recent: stats.recent,
    series: stats.series,
    dropped: stats.dropped,
    cache: {
      library: Boolean(state.library),
      meta: state.caches.meta ? Object.keys(metaMap(dataset, state)).length : 0,
      steam: state.caches.steam
        ? datasetGamesFor(dataset, state).filter((game) => game.appid).length
        : 0,
      hltb: state.caches.hltb ? datasetGamesFor(dataset, state).length : 0,
    },
  }
}

function games(state, params = {}) {
  const library = requireLibrary(state)
  const query = queryGames(library, {
    ...params,
    limit: params.limit || state.config.appearance.pageSize,
    sort: params.sort || state.config.appearance.defaultSort,
  })
  return {
    items: query.items.map((item) => ({
      ...row(item),
      personal: (state.overlay && state.overlay[item.slug]) || null,
    })),
    total: query.total,
    offset: query.offset,
    limit: query.limit,
  }
}

function game(state, gameId) {
  const library = requireLibrary(state)
  const gamesList = libraryGames(library)
  const wanted = String(gameId)
  const target = gamesList.find((item) => item.slug === wanted || item.id === wanted)
  if (!target) throw apiError('game_not_found', 404)
  return {
    game: { ...row(target), personal: (state.overlay && state.overlay[target.slug]) || null },
    series: gamesList
      .filter(
        (other) =>
          other.franchise && other.franchise === target.franchise && other.id !== target.id,
      )
      .map(row),
  }
}

function stats(dataset, state) {
  const library = requireLibrary(state)
  return {
    ...computeStats(dataset, state, library),
    synced_at: library.synced_at,
    account: { ...library.account },
    budget: computeBudget(dataset, state, library),
  }
}

function similar(dataset, state, gameId, params = {}) {
  const library = requireLibrary(state)
  const gamesList = libraryGames(library)
  const target = gamesList.find(
    (item) => item.slug === String(gameId) || item.id === String(gameId),
  )
  if (!target) throw apiError('game_not_found', 404)
  const limit = Number(params.limit || state.config.similar.limit)
  const minScore = Number(params.min_score ?? params.minScore ?? state.config.similar.minScore)
  return { items: similarGames(dataset, state, library, target, limit, minScore) }
}

function suggest(state, params = {}) {
  const library = requireLibrary(state)
  const source = params.source || state.config.suggest.source
  const limit = Number(params.limit || state.config.suggest.limit)
  return { items: suggestGames(library, source, limit, params.exclude || []) }
}

function meta(dataset, state, slugs) {
  const map = metaMap(dataset, state)
  return Object.fromEntries(slugs.map((slug) => [slug, map[slug] || null]))
}

function hltb(dataset, state, titles) {
  const map = hltbMap(dataset, state)
  return Object.fromEntries(titles.map((title) => [title, map[normalizeTitleKey(title)] || null]))
}

function steamGame(dataset, state, title, params = {}) {
  if (!state.enrichment || !state.caches.steam) return null
  const gameData = datasetByTitle(dataset, state)[String(title || '').toLowerCase()]
  if (!gameData) return null
  const region = params.region || resolveRegion(state.config, state.state.client_locale || 'en')
  return steamPayload(dataset, gameData, state.config, region)
}

function steamPrefetch(dataset, state, titles, limit = 8) {
  const out = {}
  for (const title of titles.slice(0, Math.max(1, Math.min(48, Number(limit) || 8)))) {
    out[title] = steamGame(dataset, state, title)
  }
  return out
}

function steamStatus(dataset, state, nowMs) {
  const entries = state.caches.steam
    ? datasetGamesFor(dataset, state).filter((game) => game.appid).length * 2
    : 0
  return {
    entries,
    updated_at: entries ? isoNow(nowMs) : null,
    details: state.caches.steam
      ? datasetGamesFor(dataset, state).filter((game) => game.appid).length
      : 0,
    fx: 0,
    region: resolveRegion(state.config, state.state.client_locale || 'en'),
    currency: state.config.prices.currency,
    convert: state.config.prices.convert,
  }
}

function clearCache(state, kind) {
  if (typeof kind !== 'string') throw apiError('bad_request')
  const kinds = kind === 'all' ? ['library', 'meta', 'steam', 'hltb'] : [kind]
  for (const name of kinds) {
    if (!['library', 'meta', 'steam', 'hltb'].includes(name)) throw apiError('bad_request')
    state.caches[name] = false
    if (name === 'library') state.library = null
  }
  return { cleared: kinds }
}

function diagnostics(state) {
  return {
    version: pkg.version,
    data_dir: 'preview://localStorage',
    hermes_home: 'preview://localStorage',
    config_path: 'preview://localStorage/config.json',
    library: {
      present: Boolean(state.library),
      games: state.library ? Object.keys(state.library.games).length : 0,
      synced_at: state.library ? state.library.synced_at : null,
    },
    caches: {
      library: Boolean(state.library),
      meta: Boolean(state.caches.meta),
      steam: Boolean(state.caches.steam),
      hltb: Boolean(state.caches.hltb),
    },
    last_errors: { library: null, sync: state.state.last_sync_error || null, config: null },
    corrupt_files: [],
    backups: { count: (state.backups || []).length, items: listBackups(state).items },
    last_sync: state.state.last_sync || null,
    legacy_plugin: { present: false, path: 'preview://legacy' },
  }
}

function exportData(state, format = 'json') {
  const library = requireLibrary(state)
  if (format === 'csv') {
    const lines = [['title', 'rating', 'statuses', 'lists', 'favorite', 'url'].join(',')]
    for (const item of libraryGames(library)) {
      lines.push(
        [
          csvCell(item.title),
          csvCell(item.rating === null || item.rating === undefined ? '' : item.rating),
          csvCell(item.statuses.join(';')),
          csvCell(item.lists.join(';')),
          csvCell(item.favorite ? 'true' : 'false'),
          csvCell(item.url),
        ].join(','),
      )
    }
    return {
      body: lines.join('\n') + '\n',
      mediaType: 'text/csv',
      filename: 'backloggd-library.csv',
    }
  }
  if (format === 'json') {
    return {
      body: JSON.stringify({ ...library, personal: state.overlay || {} }, null, 2),
      mediaType: 'application/json',
      filename: 'backloggd-library.json',
    }
  }
  throw apiError('bad_request')
}

function syncSpec(dataset, scenario) {
  const spec = scenarioSpec(dataset, scenario)
  return spec.games && spec.games.length ? spec : scenarioSpec(dataset, 'demo')
}

function finalizeSync(dataset, state, ctx, nowMs) {
  const spec = syncSpec(dataset, ctx.scenario)
  const gamesList = selectedGames(dataset, spec)
  const account = state.config.account
  const profile = {
    username: account.username,
    display_name: account.display_name || account.username,
    avatar: account.avatar || avatarFor(account.username),
  }
  const library = buildLibrary(gamesList, profile, isoNow(nowMs))
  if (state.library) createBackup(state, nowMs)
  state.library = library
  if (!Array.isArray(state.history)) state.history = []
  state.history.push(snapshotFromLibrary(library, nowMs))
  state.datasetSlugs = spec.games === 'all' ? 'all' : [...(spec.games || [])]
  state.enrichment = Boolean(spec.enrichment)
  state.caches = {
    library: true,
    meta: Boolean(spec.enrichment),
    steam: Boolean(spec.enrichment),
    hltb: Boolean(spec.enrichment),
  }
  state.state = {
    ...state.state,
    last_sync: {
      at: library.synced_at,
      username: profile.username,
      games: Object.keys(library.games).length,
    },
  }
  delete state.state.last_sync_error
  state.sync = {
    ...idleSync(),
    running: false,
    phase: 'done',
    games: Object.keys(library.games).length,
    started_at: state.sync.started_at,
    finished_at: isoNow(nowMs),
    error: null,
  }
  state.syncStartedMs = null
}

function advanceSync(dataset, state, ctx) {
  if (!state.sync || !state.sync.running) return
  const nowMs = ctx.helpers.now().getTime()
  if (state.sync.cancel_requested) {
    state.sync = {
      ...state.sync,
      running: false,
      phase: 'error',
      finished_at: isoNow(nowMs),
      error: { code: 'sync_cancelled', params: {}, detail: 'Sync was cancelled' },
    }
    state.syncStartedMs = null
    return
  }
  const delay = Number(state.syncStepMs) || 160
  const steps = syncSteps()
  const elapsed = Math.max(0, nowMs - Number(state.syncStartedMs ?? nowMs))
  if (elapsed >= (steps.length + 1) * delay) {
    finalizeSync(dataset, state, ctx, nowMs)
    return
  }
  const index = Math.min(steps.length - 1, Math.floor(elapsed / delay))
  const [phase, listName] = steps[index]
  const total = selectedGames(dataset, syncSpec(dataset, ctx.scenario)).length
  state.sync = {
    ...state.sync,
    phase,
    list: listName,
    page: listName ? 1 : null,
    games: Math.floor((index / Math.max(1, steps.length)) * total),
  }
}

function startSync(state, ctx) {
  if (!state.config.account.username) throw apiError('not_configured', 400)
  if (state.sync?.running) throw apiError('sync_in_progress', 409)
  const nowMs = ctx.helpers.now().getTime()
  state.syncStartedMs = nowMs
  state.sync = {
    ...idleSync(),
    running: true,
    phase: 'profile',
    started_at: isoNow(nowMs),
  }
  return clone(state.sync)
}

function cancelSync(state) {
  if (state.sync?.running) state.sync.cancel_requested = true
  return clone(state.sync || idleSync())
}

function setAccount(dataset, state, value, nowMs) {
  const info = previewAccount(dataset, value)
  state.config = normalizeConfig({
    ...state.config,
    account: {
      username: info.username,
      display_name: info.display_name,
      avatar: info.avatar,
      profile_url: info.profile_url,
    },
  })
  state.library = null
  state.caches = { library: false, meta: false, steam: false, hltb: false }
  state.state = {
    ...state.state,
    username: info.username,
    account_changed_at: isoNow(nowMs),
  }
  return info
}

function computeBudget(dataset, state, library) {
  const games = libraryGames(library)
  const hltb = hltbMap(dataset, state)
  const categories = {}
  for (const name of ['backlog', 'wishlist', 'playing', 'completed']) {
    categories[name] = { games: 0, covered: 0, hours: 0 }
  }
  const buckets = {
    short: { id: 'short', games: 0, hours: 0 },
    medium: { id: 'medium', games: 0, hours: 0 },
    long: { id: 'long', games: 0, hours: 0 },
  }
  let withHltb = 0
  for (const game of games) {
    const key = normalizeTitleKey(game.title)
    const entry = hltb[key]
    let hours = entry && typeof entry.main === 'number' && entry.main > 0 ? entry.main : null
    if (hours !== null) {
      withHltb += 1
      const bucket = hours < 10 ? 'short' : hours <= 20 ? 'medium' : 'long'
      buckets[bucket].games += 1
      buckets[bucket].hours += hours
    }
    const statuses = new Set(game.statuses || [])
    let category = null
    if (statuses.has('completed')) category = 'completed'
    else if (statuses.has('playing')) category = 'playing'
    else if (game.statuses.some((status) => DROPPED_STATUSES.includes(status))) category = null
    else if (game.lists.includes('played') && !game.statuses.length) category = null
    else if (game.lists.includes('backlog')) category = 'backlog'
    else if (game.lists.includes('wishlist')) category = 'wishlist'
    if (category) {
      categories[category].games += 1
      if (hours !== null) {
        categories[category].covered += 1
        categories[category].hours += hours
      }
    }
  }
  for (const payload of Object.values(categories))
    payload.hours = Math.round(payload.hours * 10) / 10
  return {
    ...categories,
    coverage: { with_hltb: withHltb, total: games.length },
    buckets: Object.values(buckets).map((item) => ({
      ...item,
      hours: Math.round(item.hours * 10) / 10,
    })),
  }
}

function snapshotFromLibrary(library, nowMs = Date.now()) {
  const games = {}
  for (const game of libraryGames(library)) {
    games[game.slug] = {
      title: game.title,
      rating: game.rating ?? null,
      favorite: game.favorite === true,
      statuses: [...(game.statuses || [])],
      lists: [...(game.lists || [])],
    }
  }
  const values = Object.values(games)
  const rated = values.filter((game) => typeof game.rating === 'number')
  const totals = {
    total: values.length,
    rated: rated.length,
    unrated: values.length - rated.length,
    average_rating: rated.length
      ? Math.round((rated.reduce((sum, game) => sum + game.rating, 0) / rated.length) * 10) / 10
      : 0,
    favorites: values.filter((game) => game.favorite).length,
    completed: values.filter((game) => game.statuses.includes('completed')).length,
    playing: values.filter((game) => game.statuses.includes('playing')).length,
    dropped: values.filter((game) =>
      game.statuses.some((status) => DROPPED_STATUSES.includes(status)),
    ).length,
    backlog: values.filter((game) => game.lists.includes('backlog')).length,
    wishlist: values.filter((game) => game.lists.includes('wishlist')).length,
  }
  return {
    synced_at: library.synced_at || isoNow(nowMs),
    captured_at: isoNow(nowMs),
    total: totals.total,
    totals,
    games,
  }
}

function historyDiff(previous, current) {
  if (!previous?.games || !current?.games) return null
  const before = previous.games
  const after = current.games
  const rowOf = (slug, game) => ({
    slug,
    title: String(game?.title || slug),
    rating: game?.rating ?? null,
  })
  const diff = {
    added: [],
    removed: [],
    completed: [],
    started: [],
    dropped: [],
    rating_changed: [],
    favorite_added: [],
    favorite_removed: [],
  }
  const droppedStatuses = ['shelved', 'abandoned', 'retired']
  for (const [slug, game] of Object.entries(after)) {
    if (!(slug in before)) diff.added.push(rowOf(slug, game))
  }
  for (const [slug, game] of Object.entries(before)) {
    if (!(slug in after)) diff.removed.push(rowOf(slug, game))
  }
  for (const [slug, oldGame] of Object.entries(before)) {
    const newGame = after[slug]
    if (!newGame) continue
    const oldStatuses = new Set(oldGame.statuses || [])
    const newStatuses = new Set(newGame.statuses || [])
    if (!oldStatuses.has('completed') && newStatuses.has('completed'))
      diff.completed.push(rowOf(slug, newGame))
    if (!oldStatuses.has('playing') && newStatuses.has('playing'))
      diff.started.push(rowOf(slug, newGame))
    if (
      ![...oldStatuses].some((s) => droppedStatuses.includes(s)) &&
      [...newStatuses].some((s) => droppedStatuses.includes(s))
    )
      diff.dropped.push(rowOf(slug, newGame))
    if ((oldGame.rating ?? null) !== (newGame.rating ?? null))
      diff.rating_changed.push({
        ...rowOf(slug, newGame),
        from: oldGame.rating ?? null,
        to: newGame.rating ?? null,
      })
    if (!oldGame.favorite && newGame.favorite) diff.favorite_added.push(rowOf(slug, newGame))
    if (oldGame.favorite && !newGame.favorite) diff.favorite_removed.push(rowOf(slug, newGame))
  }
  return diff
}

function historyInsights(previous, current) {
  if (!previous?.totals || !current?.totals) return []
  const out = []
  const backlogDelta = Number(current.totals.backlog || 0) - Number(previous.totals.backlog || 0)
  if (backlogDelta > 0) out.push({ code: 'backlog_grew', params: { count: backlogDelta } })
  else if (backlogDelta < 0)
    out.push({ code: 'backlog_shrank', params: { count: Math.abs(backlogDelta) } })
  const completedDelta =
    Number(current.totals.completed || 0) - Number(previous.totals.completed || 0)
  if (completedDelta > 0) out.push({ code: 'completed_more', params: { count: completedDelta } })
  return out
}

function historyView(state) {
  const snapshots = Array.isArray(state.history) ? state.history : []
  const publicList = snapshots.map((item) => ({
    synced_at: item.synced_at,
    captured_at: item.captured_at,
    total: item.total,
    totals: item.totals,
  }))
  const previous = snapshots.length >= 2 ? snapshots[snapshots.length - 2] : null
  const current = snapshots.at(-1) || null
  return {
    snapshots: publicList,
    summary: publicList.at(-1) || null,
    latest_diff: previous ? historyDiff(previous, current) : null,
    insights: previous ? historyInsights(previous, current) : [],
  }
}

function normalizePersonal(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body))
    throw apiError('validation_error', 400, { field: 'personal' })
  const note = body.note === undefined || body.note === null ? '' : body.note
  if (typeof note !== 'string' || note.trim().length > 2000)
    throw apiError('validation_error', 400, { field: 'note' })
  const rawTags = body.tags === undefined || body.tags === null ? [] : body.tags
  if (!Array.isArray(rawTags)) throw apiError('validation_error', 400, { field: 'tags' })
  const tags = []
  const seen = new Set()
  for (const item of rawTags) {
    if (typeof item !== 'string') throw apiError('validation_error', 400, { field: 'tags' })
    const cleaned = item.trim()
    if (!cleaned) continue
    if (cleaned.length > 32) throw apiError('validation_error', 400, { field: 'tags' })
    const folded = cleaned.toLowerCase()
    if (seen.has(folded)) continue
    seen.add(folded)
    tags.push(cleaned)
    if (tags.length > 10) throw apiError('validation_error', 400, { field: 'tags' })
  }
  if (body.queue !== undefined && typeof body.queue !== 'boolean')
    throw apiError('validation_error', 400, { field: 'queue' })
  let completed_at = null
  if (body.completed_at !== undefined && body.completed_at !== null && body.completed_at !== '') {
    if (typeof body.completed_at !== 'string' || !/^\d{4}-\d{2}-\d{2}/.test(body.completed_at))
      throw apiError('validation_error', 400, { field: 'completed_at' })
    completed_at = body.completed_at.slice(0, 10)
  }
  return { note: note.trim(), tags, queue: body.queue === true, completed_at }
}

function personalEmpty(entry) {
  return !entry.note && !entry.tags.length && !entry.queue && !entry.completed_at
}

function findLibraryGame(state, gameId) {
  const library = requireLibrary(state)
  const wanted = decodeURIComponent(String(gameId))
  const gamesList = libraryGames(library)
  const target = gamesList.find((item) => item.slug === wanted || item.id === wanted)
  if (!target) throw apiError('game_not_found', 404)
  return target
}

function saveOverlay(state, gameId, body) {
  const game = findLibraryGame(state, gameId)
  const normalized = normalizePersonal(body)
  if (!state.overlay) state.overlay = {}
  if (personalEmpty(normalized)) {
    delete state.overlay[game.slug]
    return { personal: null }
  }
  const entry = { ...normalized, updated_at: isoNow(Date.now()) }
  state.overlay[game.slug] = entry
  return { personal: { ...entry } }
}

function deleteOverlay(state, gameId) {
  const wanted = decodeURIComponent(String(gameId))
  let slug = wanted
  let title = wanted
  try {
    const game = findLibraryGame(state, gameId)
    slug = game.slug
    title = game.title
  } catch {
    // allow deleting an overlay for a game that has left the library
  }
  if (!state.overlay) state.overlay = {}
  const personal = state.overlay[slug]
  delete state.overlay[slug]
  if (personal) {
    if (!Array.isArray(state.trash)) state.trash = []
    state.trash.unshift({
      id: `trash-${Date.now()}-${state.trash.length}`,
      slug,
      title,
      personal,
      deleted_at: isoNow(Date.now()),
    })
    state.trash = state.trash.slice(0, 50)
  }
  return { deleted: slug, moved_to_trash: Boolean(personal) }
}

function listBackups(state) {
  return {
    items: (state.backups || []).map(({ name, size, modified_at }) => ({
      name,
      size,
      modified_at,
    })),
  }
}

function createBackup(state, nowMs) {
  if (!state.library) return null
  if (!Array.isArray(state.backups)) state.backups = []
  const name = `library.backup-${isoNow(nowMs).replace(/\D/g, '').slice(0, 15)}.json`
  const body = JSON.stringify(state.library)
  state.backups.unshift({
    name,
    size: body.length,
    modified_at: isoNow(nowMs),
    library: clone(state.library),
  })
  state.backups = state.backups.slice(0, 5)
  return name
}

function parseCsvRows(text) {
  const rows = []
  let row = []
  let cell = ''
  let quoted = false
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index]
    if (quoted) {
      if (char === '"' && text[index + 1] === '"') {
        cell += '"'
        index += 1
      } else if (char === '"') quoted = false
      else cell += char
      continue
    }
    if (char === '"') quoted = true
    else if (char === ',') {
      row.push(cell)
      cell = ''
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && text[index + 1] === '\n') index += 1
      row.push(cell)
      if (row.some((value) => value.trim() !== '')) rows.push(row)
      row = []
      cell = ''
    } else cell += char
  }
  if (quoted) throw apiError('import_invalid')
  row.push(cell)
  if (row.some((value) => value.trim() !== '')) rows.push(row)
  return rows
}

function parseCsvImport(text) {
  if (text.length > 5_000_000) throw apiError('import_too_large')
  const rows = parseCsvRows(text.replace(/^\ufeff/, ''))
  if (rows.length < 2) throw apiError('import_invalid')
  const headers = rows[0].map((value) => value.trim().toLowerCase())
  if (!headers.includes('title') && !headers.includes('name')) throw apiError('import_invalid')
  if (rows.length - 1 > 10000) throw apiError('import_too_many')
  const unprotect = (value) => {
    const textValue = String(value ?? '')
    if (textValue.length > 1 && textValue[0] === "'" && /[=+\-@\t\r]/.test(textValue[1]))
      return textValue.slice(1)
    return textValue
  }
  return rows.slice(1).map((row) => {
    const item = {}
    headers.forEach((header, index) => {
      if (header) item[header] = unprotect(row[index] ?? '')
    })
    const title = String(item.title || item.name || '').trim()
    const entry = { title }
    if (item.rating !== undefined && item.rating !== '') {
      const rating = Number(item.rating)
      entry.rating = Number.isFinite(rating) ? rating : item.rating
    }
    for (const key of ['statuses', 'lists']) {
      if (item[key])
        entry[key] = String(item[key])
          .split(/[;|]/)
          .map((s) => s.trim())
          .filter(Boolean)
    }
    if (item.favorite !== undefined && item.favorite !== '')
      entry.favorite = ['true', '1', 'yes', 'y'].includes(String(item.favorite).toLowerCase())
    const rawUrl = String(item.url || '').trim()
    const match = rawUrl.match(/\/games\/([^/?#]+)/)
    const slug =
      String(item.slug || '')
        .trim()
        .toLowerCase() ||
      (match
        ? match[1].toLowerCase()
        : title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '')) ||
      'game'
    entry.slug = slug
    entry.url = `https://backloggd.com/games/${slug}/`
    return entry
  })
}

function importLibrary(state, body, nowMs) {
  if (!body || typeof body !== 'object') throw apiError('bad_request')
  const preview = body.preview === true
  const mode = body.mode || 'merge'
  if (!['merge', 'replace'].includes(mode))
    throw apiError('validation_error', 400, { field: 'mode' })
  let raw = body.data
  if (typeof raw === 'string') {
    const trimmed = raw.replace(/^\ufeff/, '').trim()
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        raw = JSON.parse(trimmed)
      } catch {
        throw apiError('import_invalid')
      }
    } else {
      raw = parseCsvImport(raw)
    }
  }
  let items
  if (
    raw &&
    typeof raw === 'object' &&
    !Array.isArray(raw) &&
    raw.games &&
    typeof raw.games === 'object'
  ) {
    items = Object.entries(raw.games).map(([slug, item]) => ({
      ...(item && typeof item === 'object' ? item : {}),
      slug,
    }))
  } else if (Array.isArray(raw)) {
    items = raw
  } else {
    throw apiError('import_invalid')
  }
  if (items.length > 10000) throw apiError('import_too_many')
  const existing = state.library || {
    version: 1,
    account: {},
    games: {},
    favorites: [],
    counts: {},
    synced_at: '',
  }
  const games = mode === 'merge' ? clone(existing.games || {}) : {}
  const changes = []
  const errors = []
  let created = 0
  let updated = 0
  items.forEach((item, index) => {
    const title = item && typeof item.title === 'string' ? item.title.trim() : ''
    if (!title) {
      errors.push({ index, title: '', code: 'validation_error', params: { field: 'title' } })
      return
    }
    const slug =
      String(item.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-')).replace(/^-|-$/g, '') ||
      'game'
    const target =
      mode === 'merge'
        ? games[slug]
          ? slug
          : Object.keys(games).find(
              (key) => String(games[key].title || '').toLowerCase() === title.toLowerCase(),
            )
        : null
    if (target) {
      const entry = games[target]
      entry.title = title
      if ('rating' in item) entry.rating = item.rating
      if ('favorite' in item) entry.favorite = item.favorite === true
      if ('statuses' in item) entry.statuses = Array.isArray(item.statuses) ? item.statuses : []
      if ('lists' in item) entry.lists = Array.isArray(item.lists) ? item.lists : []
      updated += 1
      changes.push({ index, action: 'update', slug: target, title })
    } else {
      if (mode === 'replace' && games[slug]) {
        errors.push({ index, title, code: 'validation_error', params: { field: 'slug' } })
        return
      }
      games[slug] = {
        id: String(item.id || slug),
        title,
        url: item.url || `https://backloggd.com/games/${slug}/`,
        cover: item.cover || null,
        rating: item.rating ?? null,
        favorite: item.favorite === true,
        statuses: Array.isArray(item.statuses) ? item.statuses : [],
        lists: Array.isArray(item.lists) ? item.lists : [],
        played_rank: item.played_rank ?? null,
        tokens: tokens(title),
        franchise: franchiseOf(tokens(title)),
        hay: searchKey(title),
      }
      created += 1
      changes.push({ index, action: 'create', slug, title })
    }
  })
  const result = { applied: false, mode, created, updated, skipped: errors.length, changes, errors }
  if (preview) return result
  const backup = createBackup(state, nowMs)
  const allGames = Object.values(games)
  state.library = {
    version: existing.version || 1,
    account: clone(existing.account || {}),
    games,
    favorites: Object.entries(games)
      .filter(([, game]) => game.favorite === true)
      .map(([slug]) => slug),
    counts: countsFor(allGames, [...new Set(allGames.flatMap((game) => game.lists || []))]),
    synced_at: existing.synced_at || isoNow(nowMs),
  }
  if (!Array.isArray(state.history)) state.history = []
  state.history.push(snapshotFromLibrary(state.library, nowMs))
  result.applied = true
  result.backup = backup
  return result
}

function scheduleExpression(timeValue, schedule = 'weekly', weekday = 0) {
  const [hourText, minuteText] = String(timeValue || '09:00').split(':')
  const hour = Number(hourText)
  const minute = Number(minuteText)
  if (schedule === 'daily') return `${minute} ${hour} * * *`
  return `${minute} ${hour} * * ${(Number(weekday) + 1) % 7}`
}

function notificationsStatus(state, nowMs) {
  const cfg = state.config.notifications
  const library = state.library
  const lines = []
  if (library && cfg.includeStale) {
    const hours = Math.max(1, Number(state.config.data.staleAfterHours) || 168)
    if (isStale(nowMs, library.synced_at, hours))
      lines.push(`Library last synced ${String(library.synced_at || '').slice(0, 10)}.`)
  }
  if (library && cfg.includeSuggestions) {
    const picks = suggestGames(library, state.config.suggest.source, 3)
    if (picks.length) {
      lines.push('What to play')
      for (const item of picks) lines.push(`• ${item.title}`)
    }
  }
  return {
    provider: 'gateway',
    available: true,
    error: null,
    job: state.notificationJob || null,
    targets: [{ id: 'telegram:preview', name: 'Preview chat', platform: 'telegram' }],
    gateway: { running: true, connected: true, state: 'connected' },
    enabled: cfg.enabled,
    time: cfg.time,
    schedule: cfg.schedule,
    weekday: cfg.weekday,
    target: cfg.target,
    includeSuggestions: cfg.includeSuggestions,
    includeStale: cfg.includeStale,
    preview: lines.join('\n'),
  }
}

function wishlistIcs(dataset, state) {
  const library = requireLibrary(state)
  const source = datasetBySlug(dataset, state)
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//hermes-backloggd//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Backloggd wishlist',
  ]
  for (const game of libraryGames(library)) {
    if (!state.caches?.steam) continue
    if (!game.lists.includes('wishlist') || game.statuses.includes('completed')) continue
    const release = source[game.slug]?.release
    if (!release) continue
    const parsed = new Date(release)
    if (Number.isNaN(parsed.getTime())) continue
    const day = parsed.toISOString().slice(0, 10).replace(/-/g, '')
    const next = new Date(parsed.getTime() + 86_400_000)
      .toISOString()
      .slice(0, 10)
      .replace(/-/g, '')
    const summary = String(game.title).replace(/[\\,;\n]/g, (ch) =>
      ch === '\n' ? '\\n' : `\\${ch}`,
    )
    lines.push(
      'BEGIN:VEVENT',
      `UID:${game.slug}@hermes-backloggd`,
      `DTSTAMP:${day}T000000Z`,
      `DTSTART;VALUE=DATE:${day}`,
      `DTEND;VALUE=DATE:${next}`,
      `SUMMARY:${summary}`,
      'END:VEVENT',
    )
  }
  lines.push('END:VCALENDAR')
  return lines.join('\r\n') + '\r\n'
}

function handleRequest(ctx) {
  const dataset = ctx.dataset || { scenarios: {}, games: [], rates: {}, account: {} }
  const { method, path } = ctx
  const query = ctx.query
  const state = ctx.state
  const body =
    ctx.body !== null && ctx.body !== undefined
      ? ctx.body
      : method === 'POST' || method === 'PUT'
        ? {}
        : null

  advanceSync(dataset, state, ctx)
  const nowMs = ctx.helpers.now().getTime()

  if (method === 'GET' && path === '/auth') return previewAuthStatus(state, nowMs)
  if (method === 'POST' && path === '/auth/manual') {
    if (typeof body?.cookie !== 'string') throw apiError('bad_request', 400)
    if (!body.cookie.trim()) throw apiError('auth_invalid', 401)
    state.previewAuth = { source: 'manual', connected_at: isoNow(nowMs) }
    return previewAuthStatus(state, nowMs)
  }
  if (method === 'POST' && path === '/auth/browser') {
    state.previewAuth = { source: 'browser', connected_at: isoNow(nowMs) }
    return previewAuthStatus(state, nowMs)
  }
  if (method === 'DELETE' && path === '/auth') {
    state.previewAuth = null
    return previewAuthStatus(state, nowMs)
  }
  if (method === 'GET' && path.match(/^\/games\/[^/]+\/log$/)) {
    requirePreviewAuth(state)
    const wanted = decodeURIComponent(path.split('/')[2])
    const library = requireLibrary(state)
    const target = libraryGames(library).find(
      (item) => item.slug === wanted || String(item.id) === wanted,
    )
    if (!target) throw apiError('game_not_found', 404, { query: wanted })
    return {
      game: { id: String(target.id), slug: target.slug, title: target.title },
      log: previewLog(target),
    }
  }
  if (method === 'POST' && path === '/writes') {
    requirePreviewAuth(state)
    if (!body || typeof body !== 'object') throw apiError('bad_request')
    if (
      'fields' in body &&
      body.fields !== null &&
      (typeof body.fields !== 'object' || Array.isArray(body.fields))
    ) {
      throw apiError('bad_request', 400)
    }
    const normalized = normalizeWriteOperation(body.operation, body.fields)
    const game = previewFindGame(state, body)
    if (body.source === 'tool' && state.config.writes?.confirmBots) {
      const item = {
        id: `pending-${Date.now()}-${(state.pending || []).length}`,
        created_at: isoNow(nowMs),
        expires_at: isoNow(nowMs + 86_400_000),
        user_id: 1,
        operation: normalized.operation,
        game,
        params: normalized.params,
        source: 'tool',
        status: 'pending',
        error: null,
        result: null,
        decided_at: null,
      }
      if (!Array.isArray(state.pending)) state.pending = []
      state.pending.push(item)
      return { ok: true, pending: clone(item) }
    }
    return previewApplyWrite(state, normalized.operation, normalized.params, game)
  }
  if (method === 'GET' && path === '/pending') {
    return { items: clone([...(state.pending || [])].reverse()) }
  }
  const pendingMatch = path.match(/^\/pending\/([^/]+)\/(approve|reject)$/)
  if (method === 'POST' && pendingMatch) {
    requirePreviewAuth(state)
    const item = (state.pending || []).find(
      (entry) => entry.id === decodeURIComponent(pendingMatch[1]),
    )
    if (!item) throw apiError('pending_not_found', 404)
    if (item.status === 'pending' && item.expires_at && Date.parse(item.expires_at) <= nowMs) {
      item.status = 'expired'
      item.decided_at = isoNow(nowMs)
      throw apiError('pending_expired', 409)
    }
    if (item.status === 'expired') throw apiError('pending_expired', 409)
    if (item.status !== 'pending') throw apiError('pending_conflict', 409)
    if (pendingMatch[2] === 'reject') {
      item.status = 'rejected'
      item.decided_at = isoNow(nowMs)
      return clone(item)
    }
    try {
      item.result = previewApplyWrite(state, item.operation, item.params, item.game)
    } catch (err) {
      if (err instanceof PreviewApiError) {
        item.status = 'failed'
        item.error = { code: err.code, params: clone(err.params || {}) }
        item.decided_at = isoNow(nowMs)
        return clone(item)
      }
      throw err
    }
    item.status = 'done'
    item.decided_at = isoNow(nowMs)
    return clone(item)
  }
  if (method === 'GET' && path === '/health') return health(state)
  if (method === 'GET' && path === '/config') return clone(state.config)
  if (method === 'PUT' && path === '/config') {
    if (!body || typeof body !== 'object' || !body.patch || typeof body.patch !== 'object') {
      throw apiError('bad_request')
    }
    state.config = normalizeConfig(mergeConfigKnown(state.config, body.patch))
    return clone(state.config)
  }
  if (method === 'POST' && path === '/account/preview') {
    if (typeof body?.value !== 'string') throw apiError('bad_request')
    return previewAccount(dataset, body.value)
  }
  if (method === 'POST' && path === '/account') {
    if (typeof body?.value !== 'string') throw apiError('bad_request')
    return setAccount(dataset, state, body.value, nowMs)
  }
  if (method === 'POST' && path === '/client-locale') {
    if (typeof body?.locale !== 'string') throw apiError('bad_request')
    state.state = { ...state.state, client_locale: body.locale }
    return { locale: body.locale }
  }
  if (method === 'GET' && path === '/overview') return overview(dataset, state, nowMs)
  if (method === 'GET' && path === '/games') {
    const params = {
      section: query.get('section') || 'all',
      rating: query.has('rating') ? Number(query.get('rating')) : null,
      favorites: ['1', 'true', 'yes', 'on'].includes((query.get('favorites') || '').toLowerCase()),
      q: query.get('q') || '',
      sort: query.get('sort') || 'played',
      offset: Number(query.get('offset') || 0),
      limit: query.has('limit') ? Number(query.get('limit')) : null,
      seed: Number(query.get('seed') || 0),
    }
    return games(state, params)
  }
  let match = path.match(/^\/games\/(.+)$/)
  if (method === 'GET' && match) return game(state, decodeURIComponent(match[1]))
  match = path.match(/^\/similar\/(.+)$/)
  if (method === 'GET' && match) {
    return similar(dataset, state, decodeURIComponent(match[1]), {
      limit: query.has('limit') ? Number(query.get('limit')) : null,
      min_score: query.has('min_score') ? Number(query.get('min_score')) : null,
    })
  }
  if (method === 'GET' && path === '/stats') return stats(dataset, state)
  if (method === 'GET' && path === '/suggest') {
    return suggest(state, {
      source: query.get('source') || null,
      limit: query.has('limit') ? Number(query.get('limit')) : null,
      exclude: (query.get('exclude') || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    })
  }
  if (method === 'GET' && path === '/meta') {
    const slugs = (query.get('slugs') || '')
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)
    return meta(dataset, state, slugs)
  }
  if (method === 'GET' && path === '/steam/status') return steamStatus(dataset, state, nowMs)
  if (method === 'GET' && path === '/steam/game') {
    return steamGame(dataset, state, query.get('title') || '', {
      region: query.get('region') || null,
    })
  }
  if (method === 'GET' && path === '/steam/prefetch') {
    const titles = (query.get('titles') || '')
      .split('|')
      .map((item) => item.trim())
      .filter(Boolean)
    return steamPrefetch(dataset, state, titles, Number(query.get('limit') || 8))
  }
  if (method === 'GET' && path === '/hltb') {
    const titles = (query.get('titles') || '')
      .split('|')
      .map((item) => item.trim())
      .filter(Boolean)
    return hltb(dataset, state, titles)
  }
  if (method === 'POST' && path === '/sync') return startSync(state, ctx)
  if (method === 'GET' && path === '/sync/status') return clone(state.sync || idleSync())
  if (method === 'POST' && path === '/sync/cancel') return cancelSync(state)
  if (method === 'POST' && path === '/cache/clear') {
    if (typeof body?.kind !== 'string') throw apiError('bad_request')
    return clearCache(state, body.kind)
  }
  if (method === 'GET' && path === '/diagnostics') return diagnostics(state)
  if (method === 'GET' && path === '/history') return historyView(state)
  match = path.match(/^\/overlay\/(.+)$/)
  if (method === 'PUT' && match) return saveOverlay(state, decodeURIComponent(match[1]), body)
  if (method === 'DELETE' && match) return deleteOverlay(state, decodeURIComponent(match[1]))
  if (method === 'GET' && path === '/trash') return { items: clone(state.trash || []) }
  if (method === 'POST' && path === '/trash/restore') {
    if (typeof body?.id !== 'string') throw apiError('bad_request')
    const item = (state.trash || []).find((entry) => entry.id === body.id)
    if (!item) throw apiError('trash_not_found', 404)
    state.trash = (state.trash || []).filter((entry) => entry.id !== body.id)
    if (!state.overlay) state.overlay = {}
    if (item.personal) state.overlay[item.slug] = item.personal
    return { slug: item.slug, personal: clone(item.personal) }
  }
  if (method === 'POST' && path === '/trash/delete') {
    if (typeof body?.id !== 'string') throw apiError('bad_request')
    if (!(state.trash || []).some((entry) => entry.id === body.id))
      throw apiError('trash_not_found', 404)
    state.trash = (state.trash || []).filter((entry) => entry.id !== body.id)
    return { deleted: body.id }
  }
  if (method === 'POST' && path === '/import') return importLibrary(state, body, nowMs)
  if (method === 'GET' && path === '/backups') return listBackups(state)
  if (method === 'POST' && path === '/backups/restore') {
    if (typeof body?.name !== 'string') throw apiError('bad_request')
    const item = (state.backups || []).find((entry) => entry.name === body.name)
    if (!item) throw apiError('backup_not_found', 404)
    state.library = clone(item.library)
    state.caches.library = true
    return { restored: body.name }
  }
  if (method === 'POST' && path === '/backups/delete') {
    if (typeof body?.name !== 'string') throw apiError('bad_request')
    if (!(state.backups || []).some((entry) => entry.name === body.name))
      throw apiError('backup_not_found', 404)
    state.backups = state.backups.filter((entry) => entry.name !== body.name)
    return { deleted: body.name }
  }
  if (method === 'GET' && path === '/notifications/status') return notificationsStatus(state, nowMs)
  if (method === 'PUT' && path === '/notifications') {
    if (!body || typeof body !== 'object') throw apiError('bad_request')
    const current = state.config.notifications
    const next = {
      enabled: body.enabled ?? current.enabled,
      time: body.time ?? current.time,
      schedule: body.schedule ?? current.schedule,
      weekday: body.weekday ?? current.weekday,
      target: body.target ?? current.target,
      includeSuggestions: body.includeSuggestions ?? current.includeSuggestions,
      includeStale: body.includeStale ?? current.includeStale,
    }
    if (typeof next.enabled !== 'boolean')
      throw apiError('validation_error', 400, { field: 'enabled' })
    if (typeof next.time !== 'string' || !TIME_RE.test(next.time.trim()))
      throw apiError('validation_error', 400, { field: 'time' })
    if (typeof next.target !== 'string' || !TARGET_RE.test(next.target.trim()))
      throw apiError('validation_error', 400, { field: 'target' })
    if (!NOTIFY_SCHEDULES.includes(next.schedule))
      throw apiError('validation_error', 400, { field: 'schedule' })
    if (!Number.isInteger(next.weekday) || next.weekday < 0 || next.weekday > 6)
      throw apiError('validation_error', 400, { field: 'weekday' })
    if (typeof next.includeSuggestions !== 'boolean')
      throw apiError('validation_error', 400, { field: 'includeSuggestions' })
    if (typeof next.includeStale !== 'boolean')
      throw apiError('validation_error', 400, { field: 'includeStale' })
    state.config = normalizeConfig({ ...state.config, notifications: next })
    state.notificationJob = state.config.notifications.enabled
      ? {
          name: 'hermes-backloggd-notifications',
          enabled: true,
          deliver: state.config.notifications.target,
          schedule: scheduleExpression(
            state.config.notifications.time,
            state.config.notifications.schedule,
            state.config.notifications.weekday,
          ),
        }
      : null
    return notificationsStatus(state, nowMs)
  }
  if (method === 'POST' && path === '/notifications/test') {
    if (body?.target !== undefined && typeof body.target !== 'string') throw apiError('bad_request')
    return { ok: true }
  }
  if (method === 'GET' && path === '/profiles') return profilesStatus(state)
  if (method === 'POST' && path === '/profiles/create') {
    if (findProfile(state, 'backloggd')) {
      throw apiError('hermes_profile_exists', 409, { profile: 'backloggd' })
    }
    state.profiles = state.profiles || []
    state.profiles.push({
      id: 'backloggd',
      name: 'backloggd',
      title: 'Backloggd',
      description: 'Game librarian for the Backloggd library.',
      isDefault: false,
      isCurrent: false,
      hasAvatar: true,
      personaApplied: false,
      pluginInstalled: true,
    })
    const applied = applyPreviewPersona(state, 'backloggd')
    applied.files.push('plugin-data/library.json')
    state.config = normalizeConfig({ ...state.config, librarian: { profile: 'backloggd' } })
    return { ...profilesStatus(state), result: { created: 'backloggd', applied } }
  }
  if (method === 'PUT' && path === '/profiles/link') {
    if (!body || typeof body !== 'object') throw apiError('bad_request')
    if (typeof body.name !== 'string') throw apiError('validation_error', 400, { field: 'profile' })
    const name = normalizeProfileId(body.name)
    if (!validProfileId(name)) throw apiError('validation_error', 400, { field: 'profile' })
    const apply = body.apply ?? false
    if (typeof apply !== 'boolean') throw apiError('bad_request')
    if (!findProfile(state, name))
      throw apiError('hermes_profile_not_found', 404, { profile: name })
    const applied = apply ? applyPreviewPersona(state, name, { copyMissingData: true }) : null
    state.config = normalizeConfig({ ...state.config, librarian: { profile: name } })
    return { ...profilesStatus(state), result: { linked: name, applied } }
  }
  if (method === 'POST' && path === '/profiles/apply') {
    if (!body || typeof body !== 'object') throw apiError('bad_request')
    if (typeof body.name !== 'string') throw apiError('validation_error', 400, { field: 'profile' })
    const name = normalizeProfileId(body.name)
    if (!validProfileId(name)) throw apiError('validation_error', 400, { field: 'profile' })
    if (!findProfile(state, name))
      throw apiError('hermes_profile_not_found', 404, { profile: name })
    return { result: applyPreviewPersona(state, name, { copyMissingData: true }) }
  }
  if (method === 'DELETE' && path === '/profiles/link') {
    state.config = normalizeConfig({ ...state.config, librarian: { profile: '' } })
    return profilesStatus(state)
  }
  if (method === 'GET' && path === '/wishlist.ics') {
    return reply.download(
      'backloggd-wishlist.ics',
      'text/calendar; charset=utf-8',
      wishlistIcs(dataset, state),
    )
  }

  if (method === 'GET' && path === '/export') {
    const exported = exportData(state, query.get('format') || 'json')
    return reply.download(exported.filename, exported.mediaType, exported.body)
  }
  throw apiError('not_found', 404)
}

export default defineStaticBackend({
  version: 1,
  reset(scenario, ctx) {
    const dataset = ctx.dataset || {}
    const scenarios = asDict(dataset.scenarios)
    const name = hasOwn(scenarios, scenario) ? scenario : 'demo'
    return makeFreshState(dataset, name, ctx)
  },
  handle(ctx) {
    return handleRequest(ctx)
  },
})
