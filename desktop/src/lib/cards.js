import { CARD_KEYS } from './options.js'

export function cardFlags(config) {
  const stored = config?.cards ?? {}
  return Object.fromEntries(CARD_KEYS.map((key) => [key, stored[key] !== false]))
}
