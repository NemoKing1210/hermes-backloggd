import { format } from '../i18n.js'

/** English safety net: shown until a catalog carries the key (Task 31 fills
 *  all 14 locales from this same list). Keys mirror `locales/en.json`. */
export const FALLBACK = {
  'app.title': 'Backloggd',
  'app.account': 'Account',
  'app.search': 'Search your library',
  'app.tab_library': 'Library',
  'app.tab_stats': 'Stats',
  'app.what_to_play': 'What to play',
  'app.menu_sync': 'Sync now',
  'app.menu_reload': 'Reload data',
  'app.menu_settings': 'Settings',
  'app.menu_change_account': 'Change account',
  'app.games_total': '{count} games',
  'app.loading': 'Loading…',
  'app.error_title': 'Could not load the plugin',
  'app.retry': 'Retry',
  'app.more': 'More actions',
  'onboarding.title': 'Connect your Backloggd profile',
  'onboarding.body':
    'Enter your Backloggd nickname or profile link. Nothing leaves your machine — the plugin reads your public profile directly.',
  'onboarding.placeholder': 'Nickname or https://backloggd.com/u/…',
  'onboarding.connect': 'Continue',
  'onboarding.hint': 'Your profile must be public.',
  'onboarding.sync_title': 'Account found',
  'onboarding.sync_body':
    'Start the first sync to download your library. It takes a minute or two.',
  'onboarding.start_sync': 'Start sync',
  'onboarding.back': 'Use another account',
  'onboarding.sync_games': '{count} games so far',
  'library.sync_progress': 'Syncing {phase}…',
  'library.sync_running': 'Syncing…',
  'library.refresh': 'Refresh',
  'library.stale': 'Library synced {when}',
  'library.stale_unknown': 'Library may be out of date',
  'library.placeholder_title': 'Library view is on its way',
  'library.placeholder_body': 'The shelf, filters and search land in the next step.',
  'library.results': '{from}–{to} of {total}',
  'library.empty_title': 'No games here yet',
  'library.empty_body': 'Sync your profile to fill the shelf.',
  'library.no_match_title': 'Nothing matches',
  'library.no_match_body': 'Try a different search or clear the filters.',
  'library.clear_filters': 'Clear filters',
  'library.load_more': 'Load more',
  'library.prev': 'Previous page',
  'library.next': 'Next page',
  'library.page_size': 'Per page',
  'library.view_grid': 'Grid',
  'library.view_list': 'List',
  'library.error_title': 'Could not load your library',
  'library.card_rating': '{value}/10',
  'library.community': '{value}/10 community',
  'library.favorite': 'Favorite',
  'filters.no_rating': 'No rating',
  'filters.rating': 'Rating',
  'filters.favorites': 'Favorites only',
  'filters.title': 'Filters',
  'filters.show': 'Filters',
  'filters.clear': 'Clear all',
  'sort.label': 'Sort',
  'a11y.loading': 'Loading games',
  'a11y.filters': 'Library filters',
  'stats.placeholder_title': 'Stats are on their way',
  'stats.placeholder_body': 'Charts and highlights land in a later step.',
}

/** Wrap a plugin translator with the English fallback and `{param}` formatting. */
export function makeT(t) {
  return (key, params) => {
    const value = t(key)
    const text = value === key ? (FALLBACK[key] ?? key) : value
    return format(text, params)
  }
}
