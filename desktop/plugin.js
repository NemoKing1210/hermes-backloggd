// desktop/src/index.js
import {
  COMPOSER_AREAS,
  PALETTE_AREA,
  ROUTES_AREA,
  SIDEBAR_NAV_AREA,
  host as host4
} from "@hermes/plugin-sdk";
import { jsx as jsx12 } from "react/jsx-runtime";

// desktop/src/api.js
var BASE = "/api/plugins/hermes-backloggd";
var restRef = null;
var apiRef = null;
function setRest(fn) {
  restRef = fn;
  apiRef = null;
}
function getApi() {
  if (!apiRef) {
    apiRef = createApi((path, opts) => {
      if (!restRef) return Promise.reject(new Error("plugin is not ready"));
      return restRef(path, opts);
    });
  }
  return apiRef;
}
function qs(params = {}) {
  const parts = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === void 0 || value === "") continue;
    const encoded = Array.isArray(value) ? value.join(",") : value;
    parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(encoded)}`);
  }
  return parts.join("&");
}
function withQuery(path, params) {
  const query = qs(params);
  return query ? `${path}?${query}` : path;
}
function createApi(rest) {
  const call = (path, opts) => rest(path, opts);
  const get = (path, params) => call(withQuery(path, params));
  const post = (path, body = {}) => call(path, { method: "POST", body });
  return {
    health: () => get("/health"),
    config: () => get("/config"),
    saveConfig: (patch) => call("/config", { method: "PUT", body: { patch } }),
    previewAccount: (value) => post("/account/preview", { value }),
    setAccount: (value) => post("/account", { value }),
    setClientLocale: (locale) => post("/client-locale", { locale }),
    overview: () => get("/overview"),
    games: (params) => get("/games", params),
    game: (id) => get(`/games/${encodeURIComponent(id)}`),
    similar: (id, params) => get(`/similar/${encodeURIComponent(id)}`, params),
    stats: () => get("/stats"),
    suggest: (params) => get("/suggest", params),
    meta: (slugs) => get("/meta", { slugs }),
    steamStatus: () => get("/steam/status"),
    steamGame: (title, params) => get("/steam/game", { title, ...params }),
    steamPrefetch: (titles, limit) => get("/steam/prefetch", { titles: titles.join("|"), limit }),
    hltb: (titles) => get("/hltb", { titles: titles.join("|") }),
    sync: () => post("/sync"),
    syncStatus: () => get("/sync/status"),
    cancelSync: () => post("/sync/cancel"),
    clearCache: (kind) => post("/cache/clear", { kind }),
    exportUrl: (format2 = "json") => `${BASE}/export?format=${encodeURIComponent(format2)}`,
    diagnostics: () => get("/diagnostics")
  };
}

// desktop/src/const.js
var ID = "hermes-backloggd";
var PAGE_PATH = "/backloggd";

// locales/ar.json
var ar_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "No Backloggd account is configured yet.",
    invalid_username: "\u201C{value}\u201D is not a valid Backloggd username or profile link.",
    profile_not_found: "That Backloggd profile does not exist.",
    profile_private: "That Backloggd profile is private.",
    anubis_failed: "Backloggd's access check could not be completed. Try again in a minute.",
    network_error: "Could not reach the server. Check your connection and try again.",
    rate_limited: "The service asked us to slow down. Try again shortly.",
    parse_error: "The page layout was not recognized. The site may have changed.",
    sync_in_progress: "A sync is already running.",
    sync_cancelled: "The sync was cancelled.",
    cache_missing: "No library is cached yet. Run a sync first.",
    cache_corrupt: "The cache could not be read. Run a sync to rebuild it.",
    steam_not_found: "Not found on Steam.",
    steam_unavailable: "Steam data is unavailable right now.",
    hltb_not_found: "Not found on How Long To Beat.",
    hltb_unavailable: "How Long To Beat data is unavailable right now.",
    fx_unavailable: "Currency rates are unavailable right now.",
    meta_unavailable: "Backloggd metadata is unavailable right now.",
    game_not_found: "That game is not in the library.",
    bad_request: "The request was invalid.",
    response_too_large: "The response was too large.",
    unknown: "Something went wrong."
  },
  status: {
    completed: "Completed",
    playing: "Playing",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played: "Played"
  },
  sections: {
    all: "All games",
    playing: "Playing",
    completed: "Completed",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played_only: "Played without status",
    favorites: "Favorites"
  },
  sort: {
    played: "Recently played",
    played_asc: "Oldest played",
    rating: "Highest rated",
    rating_asc: "Lowest rated",
    unrated: "Unrated first",
    title: "Title A\u2013Z",
    title_desc: "Title Z\u2013A",
    status: "Status",
    favorites: "Favorites first",
    series: "Series",
    shuffle: "Shuffle"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} games \xB7 synced {when}",
    not_configured: "Backloggd is not configured yet. Send /games setup <username or profile link>.",
    status_ok: "Account: {username}\nGames: {total}\nLast sync: {when}",
    status_sync: "Sync: {phase}{list}",
    setup_started: "Account set to {username}. Syncing now \u2014 /games status shows progress.",
    sync_started: "Sync started.",
    sync_running: "A sync is already running.",
    lang_set: "Chat language set to {locale}.",
    lang_unsupported: "{locale} is not a supported language.",
    top_header: "Top rated",
    suggest_header: "What to play",
    section_header: "{section} ({count})",
    empty: "No games matched.",
    more: "+{count} more",
    no_library: "The library is empty. Run /games sync.",
    games_count: {
      one: "{count} game",
      few: "{count} games",
      many: "{count} games",
      other: "{count} games"
    }
  },
  onboarding: {},
  library: {},
  game: {},
  stats: {},
  settings: {},
  a11y: {}
};

// locales/de.json
var de_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "No Backloggd account is configured yet.",
    invalid_username: "\u201C{value}\u201D is not a valid Backloggd username or profile link.",
    profile_not_found: "That Backloggd profile does not exist.",
    profile_private: "That Backloggd profile is private.",
    anubis_failed: "Backloggd's access check could not be completed. Try again in a minute.",
    network_error: "Could not reach the server. Check your connection and try again.",
    rate_limited: "The service asked us to slow down. Try again shortly.",
    parse_error: "The page layout was not recognized. The site may have changed.",
    sync_in_progress: "A sync is already running.",
    sync_cancelled: "The sync was cancelled.",
    cache_missing: "No library is cached yet. Run a sync first.",
    cache_corrupt: "The cache could not be read. Run a sync to rebuild it.",
    steam_not_found: "Not found on Steam.",
    steam_unavailable: "Steam data is unavailable right now.",
    hltb_not_found: "Not found on How Long To Beat.",
    hltb_unavailable: "How Long To Beat data is unavailable right now.",
    fx_unavailable: "Currency rates are unavailable right now.",
    meta_unavailable: "Backloggd metadata is unavailable right now.",
    game_not_found: "That game is not in the library.",
    bad_request: "The request was invalid.",
    response_too_large: "The response was too large.",
    unknown: "Something went wrong."
  },
  status: {
    completed: "Completed",
    playing: "Playing",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played: "Played"
  },
  sections: {
    all: "All games",
    playing: "Playing",
    completed: "Completed",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played_only: "Played without status",
    favorites: "Favorites"
  },
  sort: {
    played: "Recently played",
    played_asc: "Oldest played",
    rating: "Highest rated",
    rating_asc: "Lowest rated",
    unrated: "Unrated first",
    title: "Title A\u2013Z",
    title_desc: "Title Z\u2013A",
    status: "Status",
    favorites: "Favorites first",
    series: "Series",
    shuffle: "Shuffle"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} games \xB7 synced {when}",
    not_configured: "Backloggd is not configured yet. Send /games setup <username or profile link>.",
    status_ok: "Account: {username}\nGames: {total}\nLast sync: {when}",
    status_sync: "Sync: {phase}{list}",
    setup_started: "Account set to {username}. Syncing now \u2014 /games status shows progress.",
    sync_started: "Sync started.",
    sync_running: "A sync is already running.",
    lang_set: "Chat language set to {locale}.",
    lang_unsupported: "{locale} is not a supported language.",
    top_header: "Top rated",
    suggest_header: "What to play",
    section_header: "{section} ({count})",
    empty: "No games matched.",
    more: "+{count} more",
    no_library: "The library is empty. Run /games sync.",
    games_count: {
      one: "{count} game",
      few: "{count} games",
      many: "{count} games",
      other: "{count} games"
    }
  },
  onboarding: {},
  library: {},
  game: {},
  stats: {},
  settings: {},
  a11y: {}
};

// locales/en.json
var en_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "No Backloggd account is configured yet.",
    invalid_username: "\u201C{value}\u201D is not a valid Backloggd username or profile link.",
    profile_not_found: "That Backloggd profile does not exist.",
    profile_private: "That Backloggd profile is private.",
    anubis_failed: "Backloggd's access check could not be completed. Try again in a minute.",
    network_error: "Could not reach the server. Check your connection and try again.",
    rate_limited: "The service asked us to slow down. Try again shortly.",
    parse_error: "The page layout was not recognized. The site may have changed.",
    sync_in_progress: "A sync is already running.",
    sync_cancelled: "The sync was cancelled.",
    cache_missing: "No library is cached yet. Run a sync first.",
    cache_corrupt: "The cache could not be read. Run a sync to rebuild it.",
    steam_not_found: "Not found on Steam.",
    steam_unavailable: "Steam data is unavailable right now.",
    hltb_not_found: "Not found on How Long To Beat.",
    hltb_unavailable: "How Long To Beat data is unavailable right now.",
    fx_unavailable: "Currency rates are unavailable right now.",
    meta_unavailable: "Backloggd metadata is unavailable right now.",
    game_not_found: "That game is not in the library.",
    bad_request: "The request was invalid.",
    response_too_large: "The response was too large.",
    unknown: "Something went wrong."
  },
  status: {
    completed: "Completed",
    playing: "Playing",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played: "Played"
  },
  sections: {
    all: "All games",
    playing: "Playing",
    completed: "Completed",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played_only: "Played without status",
    favorites: "Favorites"
  },
  sort: {
    played: "Recently played",
    played_asc: "Oldest played",
    rating: "Highest rated",
    rating_asc: "Lowest rated",
    unrated: "Unrated first",
    title: "Title A\u2013Z",
    title_desc: "Title Z\u2013A",
    status: "Status",
    favorites: "Favorites first",
    series: "Series",
    shuffle: "Shuffle"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} games \xB7 synced {when}",
    not_configured: "Backloggd is not configured yet. Send /games setup <username or profile link>.",
    status_ok: "Account: {username}\nGames: {total}\nLast sync: {when}",
    status_sync: "Sync: {phase}{list}",
    setup_started: "Account set to {username}. Syncing now \u2014 /games status shows progress.",
    sync_started: "Sync started.",
    sync_running: "A sync is already running.",
    lang_set: "Chat language set to {locale}.",
    lang_unsupported: "{locale} is not a supported language.",
    top_header: "Top rated",
    suggest_header: "What to play",
    section_header: "{section} ({count})",
    empty: "No games matched.",
    more: "+{count} more",
    no_library: "The library is empty. Run /games sync.",
    games_count: {
      one: "{count} game",
      few: "{count} games",
      many: "{count} games",
      other: "{count} games"
    }
  },
  onboarding: {},
  library: {},
  game: {},
  stats: {},
  settings: {},
  a11y: {}
};

// locales/es.json
var es_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "No Backloggd account is configured yet.",
    invalid_username: "\u201C{value}\u201D is not a valid Backloggd username or profile link.",
    profile_not_found: "That Backloggd profile does not exist.",
    profile_private: "That Backloggd profile is private.",
    anubis_failed: "Backloggd's access check could not be completed. Try again in a minute.",
    network_error: "Could not reach the server. Check your connection and try again.",
    rate_limited: "The service asked us to slow down. Try again shortly.",
    parse_error: "The page layout was not recognized. The site may have changed.",
    sync_in_progress: "A sync is already running.",
    sync_cancelled: "The sync was cancelled.",
    cache_missing: "No library is cached yet. Run a sync first.",
    cache_corrupt: "The cache could not be read. Run a sync to rebuild it.",
    steam_not_found: "Not found on Steam.",
    steam_unavailable: "Steam data is unavailable right now.",
    hltb_not_found: "Not found on How Long To Beat.",
    hltb_unavailable: "How Long To Beat data is unavailable right now.",
    fx_unavailable: "Currency rates are unavailable right now.",
    meta_unavailable: "Backloggd metadata is unavailable right now.",
    game_not_found: "That game is not in the library.",
    bad_request: "The request was invalid.",
    response_too_large: "The response was too large.",
    unknown: "Something went wrong."
  },
  status: {
    completed: "Completed",
    playing: "Playing",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played: "Played"
  },
  sections: {
    all: "All games",
    playing: "Playing",
    completed: "Completed",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played_only: "Played without status",
    favorites: "Favorites"
  },
  sort: {
    played: "Recently played",
    played_asc: "Oldest played",
    rating: "Highest rated",
    rating_asc: "Lowest rated",
    unrated: "Unrated first",
    title: "Title A\u2013Z",
    title_desc: "Title Z\u2013A",
    status: "Status",
    favorites: "Favorites first",
    series: "Series",
    shuffle: "Shuffle"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} games \xB7 synced {when}",
    not_configured: "Backloggd is not configured yet. Send /games setup <username or profile link>.",
    status_ok: "Account: {username}\nGames: {total}\nLast sync: {when}",
    status_sync: "Sync: {phase}{list}",
    setup_started: "Account set to {username}. Syncing now \u2014 /games status shows progress.",
    sync_started: "Sync started.",
    sync_running: "A sync is already running.",
    lang_set: "Chat language set to {locale}.",
    lang_unsupported: "{locale} is not a supported language.",
    top_header: "Top rated",
    suggest_header: "What to play",
    section_header: "{section} ({count})",
    empty: "No games matched.",
    more: "+{count} more",
    no_library: "The library is empty. Run /games sync.",
    games_count: {
      one: "{count} game",
      few: "{count} games",
      many: "{count} games",
      other: "{count} games"
    }
  },
  onboarding: {},
  library: {},
  game: {},
  stats: {},
  settings: {},
  a11y: {}
};

// locales/fr.json
var fr_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "No Backloggd account is configured yet.",
    invalid_username: "\u201C{value}\u201D is not a valid Backloggd username or profile link.",
    profile_not_found: "That Backloggd profile does not exist.",
    profile_private: "That Backloggd profile is private.",
    anubis_failed: "Backloggd's access check could not be completed. Try again in a minute.",
    network_error: "Could not reach the server. Check your connection and try again.",
    rate_limited: "The service asked us to slow down. Try again shortly.",
    parse_error: "The page layout was not recognized. The site may have changed.",
    sync_in_progress: "A sync is already running.",
    sync_cancelled: "The sync was cancelled.",
    cache_missing: "No library is cached yet. Run a sync first.",
    cache_corrupt: "The cache could not be read. Run a sync to rebuild it.",
    steam_not_found: "Not found on Steam.",
    steam_unavailable: "Steam data is unavailable right now.",
    hltb_not_found: "Not found on How Long To Beat.",
    hltb_unavailable: "How Long To Beat data is unavailable right now.",
    fx_unavailable: "Currency rates are unavailable right now.",
    meta_unavailable: "Backloggd metadata is unavailable right now.",
    game_not_found: "That game is not in the library.",
    bad_request: "The request was invalid.",
    response_too_large: "The response was too large.",
    unknown: "Something went wrong."
  },
  status: {
    completed: "Completed",
    playing: "Playing",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played: "Played"
  },
  sections: {
    all: "All games",
    playing: "Playing",
    completed: "Completed",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played_only: "Played without status",
    favorites: "Favorites"
  },
  sort: {
    played: "Recently played",
    played_asc: "Oldest played",
    rating: "Highest rated",
    rating_asc: "Lowest rated",
    unrated: "Unrated first",
    title: "Title A\u2013Z",
    title_desc: "Title Z\u2013A",
    status: "Status",
    favorites: "Favorites first",
    series: "Series",
    shuffle: "Shuffle"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} games \xB7 synced {when}",
    not_configured: "Backloggd is not configured yet. Send /games setup <username or profile link>.",
    status_ok: "Account: {username}\nGames: {total}\nLast sync: {when}",
    status_sync: "Sync: {phase}{list}",
    setup_started: "Account set to {username}. Syncing now \u2014 /games status shows progress.",
    sync_started: "Sync started.",
    sync_running: "A sync is already running.",
    lang_set: "Chat language set to {locale}.",
    lang_unsupported: "{locale} is not a supported language.",
    top_header: "Top rated",
    suggest_header: "What to play",
    section_header: "{section} ({count})",
    empty: "No games matched.",
    more: "+{count} more",
    no_library: "The library is empty. Run /games sync.",
    games_count: {
      one: "{count} game",
      few: "{count} games",
      many: "{count} games",
      other: "{count} games"
    }
  },
  onboarding: {},
  library: {},
  game: {},
  stats: {},
  settings: {},
  a11y: {}
};

// locales/it.json
var it_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "No Backloggd account is configured yet.",
    invalid_username: "\u201C{value}\u201D is not a valid Backloggd username or profile link.",
    profile_not_found: "That Backloggd profile does not exist.",
    profile_private: "That Backloggd profile is private.",
    anubis_failed: "Backloggd's access check could not be completed. Try again in a minute.",
    network_error: "Could not reach the server. Check your connection and try again.",
    rate_limited: "The service asked us to slow down. Try again shortly.",
    parse_error: "The page layout was not recognized. The site may have changed.",
    sync_in_progress: "A sync is already running.",
    sync_cancelled: "The sync was cancelled.",
    cache_missing: "No library is cached yet. Run a sync first.",
    cache_corrupt: "The cache could not be read. Run a sync to rebuild it.",
    steam_not_found: "Not found on Steam.",
    steam_unavailable: "Steam data is unavailable right now.",
    hltb_not_found: "Not found on How Long To Beat.",
    hltb_unavailable: "How Long To Beat data is unavailable right now.",
    fx_unavailable: "Currency rates are unavailable right now.",
    meta_unavailable: "Backloggd metadata is unavailable right now.",
    game_not_found: "That game is not in the library.",
    bad_request: "The request was invalid.",
    response_too_large: "The response was too large.",
    unknown: "Something went wrong."
  },
  status: {
    completed: "Completed",
    playing: "Playing",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played: "Played"
  },
  sections: {
    all: "All games",
    playing: "Playing",
    completed: "Completed",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played_only: "Played without status",
    favorites: "Favorites"
  },
  sort: {
    played: "Recently played",
    played_asc: "Oldest played",
    rating: "Highest rated",
    rating_asc: "Lowest rated",
    unrated: "Unrated first",
    title: "Title A\u2013Z",
    title_desc: "Title Z\u2013A",
    status: "Status",
    favorites: "Favorites first",
    series: "Series",
    shuffle: "Shuffle"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} games \xB7 synced {when}",
    not_configured: "Backloggd is not configured yet. Send /games setup <username or profile link>.",
    status_ok: "Account: {username}\nGames: {total}\nLast sync: {when}",
    status_sync: "Sync: {phase}{list}",
    setup_started: "Account set to {username}. Syncing now \u2014 /games status shows progress.",
    sync_started: "Sync started.",
    sync_running: "A sync is already running.",
    lang_set: "Chat language set to {locale}.",
    lang_unsupported: "{locale} is not a supported language.",
    top_header: "Top rated",
    suggest_header: "What to play",
    section_header: "{section} ({count})",
    empty: "No games matched.",
    more: "+{count} more",
    no_library: "The library is empty. Run /games sync.",
    games_count: {
      one: "{count} game",
      few: "{count} games",
      many: "{count} games",
      other: "{count} games"
    }
  },
  onboarding: {},
  library: {},
  game: {},
  stats: {},
  settings: {},
  a11y: {}
};

// locales/ja.json
var ja_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "No Backloggd account is configured yet.",
    invalid_username: "\u201C{value}\u201D is not a valid Backloggd username or profile link.",
    profile_not_found: "That Backloggd profile does not exist.",
    profile_private: "That Backloggd profile is private.",
    anubis_failed: "Backloggd's access check could not be completed. Try again in a minute.",
    network_error: "Could not reach the server. Check your connection and try again.",
    rate_limited: "The service asked us to slow down. Try again shortly.",
    parse_error: "The page layout was not recognized. The site may have changed.",
    sync_in_progress: "A sync is already running.",
    sync_cancelled: "The sync was cancelled.",
    cache_missing: "No library is cached yet. Run a sync first.",
    cache_corrupt: "The cache could not be read. Run a sync to rebuild it.",
    steam_not_found: "Not found on Steam.",
    steam_unavailable: "Steam data is unavailable right now.",
    hltb_not_found: "Not found on How Long To Beat.",
    hltb_unavailable: "How Long To Beat data is unavailable right now.",
    fx_unavailable: "Currency rates are unavailable right now.",
    meta_unavailable: "Backloggd metadata is unavailable right now.",
    game_not_found: "That game is not in the library.",
    bad_request: "The request was invalid.",
    response_too_large: "The response was too large.",
    unknown: "Something went wrong."
  },
  status: {
    completed: "Completed",
    playing: "Playing",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played: "Played"
  },
  sections: {
    all: "All games",
    playing: "Playing",
    completed: "Completed",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played_only: "Played without status",
    favorites: "Favorites"
  },
  sort: {
    played: "Recently played",
    played_asc: "Oldest played",
    rating: "Highest rated",
    rating_asc: "Lowest rated",
    unrated: "Unrated first",
    title: "Title A\u2013Z",
    title_desc: "Title Z\u2013A",
    status: "Status",
    favorites: "Favorites first",
    series: "Series",
    shuffle: "Shuffle"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} games \xB7 synced {when}",
    not_configured: "Backloggd is not configured yet. Send /games setup <username or profile link>.",
    status_ok: "Account: {username}\nGames: {total}\nLast sync: {when}",
    status_sync: "Sync: {phase}{list}",
    setup_started: "Account set to {username}. Syncing now \u2014 /games status shows progress.",
    sync_started: "Sync started.",
    sync_running: "A sync is already running.",
    lang_set: "Chat language set to {locale}.",
    lang_unsupported: "{locale} is not a supported language.",
    top_header: "Top rated",
    suggest_header: "What to play",
    section_header: "{section} ({count})",
    empty: "No games matched.",
    more: "+{count} more",
    no_library: "The library is empty. Run /games sync.",
    games_count: {
      one: "{count} game",
      few: "{count} games",
      many: "{count} games",
      other: "{count} games"
    }
  },
  onboarding: {},
  library: {},
  game: {},
  stats: {},
  settings: {},
  a11y: {}
};

// locales/ko.json
var ko_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "No Backloggd account is configured yet.",
    invalid_username: "\u201C{value}\u201D is not a valid Backloggd username or profile link.",
    profile_not_found: "That Backloggd profile does not exist.",
    profile_private: "That Backloggd profile is private.",
    anubis_failed: "Backloggd's access check could not be completed. Try again in a minute.",
    network_error: "Could not reach the server. Check your connection and try again.",
    rate_limited: "The service asked us to slow down. Try again shortly.",
    parse_error: "The page layout was not recognized. The site may have changed.",
    sync_in_progress: "A sync is already running.",
    sync_cancelled: "The sync was cancelled.",
    cache_missing: "No library is cached yet. Run a sync first.",
    cache_corrupt: "The cache could not be read. Run a sync to rebuild it.",
    steam_not_found: "Not found on Steam.",
    steam_unavailable: "Steam data is unavailable right now.",
    hltb_not_found: "Not found on How Long To Beat.",
    hltb_unavailable: "How Long To Beat data is unavailable right now.",
    fx_unavailable: "Currency rates are unavailable right now.",
    meta_unavailable: "Backloggd metadata is unavailable right now.",
    game_not_found: "That game is not in the library.",
    bad_request: "The request was invalid.",
    response_too_large: "The response was too large.",
    unknown: "Something went wrong."
  },
  status: {
    completed: "Completed",
    playing: "Playing",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played: "Played"
  },
  sections: {
    all: "All games",
    playing: "Playing",
    completed: "Completed",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played_only: "Played without status",
    favorites: "Favorites"
  },
  sort: {
    played: "Recently played",
    played_asc: "Oldest played",
    rating: "Highest rated",
    rating_asc: "Lowest rated",
    unrated: "Unrated first",
    title: "Title A\u2013Z",
    title_desc: "Title Z\u2013A",
    status: "Status",
    favorites: "Favorites first",
    series: "Series",
    shuffle: "Shuffle"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} games \xB7 synced {when}",
    not_configured: "Backloggd is not configured yet. Send /games setup <username or profile link>.",
    status_ok: "Account: {username}\nGames: {total}\nLast sync: {when}",
    status_sync: "Sync: {phase}{list}",
    setup_started: "Account set to {username}. Syncing now \u2014 /games status shows progress.",
    sync_started: "Sync started.",
    sync_running: "A sync is already running.",
    lang_set: "Chat language set to {locale}.",
    lang_unsupported: "{locale} is not a supported language.",
    top_header: "Top rated",
    suggest_header: "What to play",
    section_header: "{section} ({count})",
    empty: "No games matched.",
    more: "+{count} more",
    no_library: "The library is empty. Run /games sync.",
    games_count: {
      one: "{count} game",
      few: "{count} games",
      many: "{count} games",
      other: "{count} games"
    }
  },
  onboarding: {},
  library: {},
  game: {},
  stats: {},
  settings: {},
  a11y: {}
};

// locales/pt.json
var pt_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "No Backloggd account is configured yet.",
    invalid_username: "\u201C{value}\u201D is not a valid Backloggd username or profile link.",
    profile_not_found: "That Backloggd profile does not exist.",
    profile_private: "That Backloggd profile is private.",
    anubis_failed: "Backloggd's access check could not be completed. Try again in a minute.",
    network_error: "Could not reach the server. Check your connection and try again.",
    rate_limited: "The service asked us to slow down. Try again shortly.",
    parse_error: "The page layout was not recognized. The site may have changed.",
    sync_in_progress: "A sync is already running.",
    sync_cancelled: "The sync was cancelled.",
    cache_missing: "No library is cached yet. Run a sync first.",
    cache_corrupt: "The cache could not be read. Run a sync to rebuild it.",
    steam_not_found: "Not found on Steam.",
    steam_unavailable: "Steam data is unavailable right now.",
    hltb_not_found: "Not found on How Long To Beat.",
    hltb_unavailable: "How Long To Beat data is unavailable right now.",
    fx_unavailable: "Currency rates are unavailable right now.",
    meta_unavailable: "Backloggd metadata is unavailable right now.",
    game_not_found: "That game is not in the library.",
    bad_request: "The request was invalid.",
    response_too_large: "The response was too large.",
    unknown: "Something went wrong."
  },
  status: {
    completed: "Completed",
    playing: "Playing",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played: "Played"
  },
  sections: {
    all: "All games",
    playing: "Playing",
    completed: "Completed",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played_only: "Played without status",
    favorites: "Favorites"
  },
  sort: {
    played: "Recently played",
    played_asc: "Oldest played",
    rating: "Highest rated",
    rating_asc: "Lowest rated",
    unrated: "Unrated first",
    title: "Title A\u2013Z",
    title_desc: "Title Z\u2013A",
    status: "Status",
    favorites: "Favorites first",
    series: "Series",
    shuffle: "Shuffle"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} games \xB7 synced {when}",
    not_configured: "Backloggd is not configured yet. Send /games setup <username or profile link>.",
    status_ok: "Account: {username}\nGames: {total}\nLast sync: {when}",
    status_sync: "Sync: {phase}{list}",
    setup_started: "Account set to {username}. Syncing now \u2014 /games status shows progress.",
    sync_started: "Sync started.",
    sync_running: "A sync is already running.",
    lang_set: "Chat language set to {locale}.",
    lang_unsupported: "{locale} is not a supported language.",
    top_header: "Top rated",
    suggest_header: "What to play",
    section_header: "{section} ({count})",
    empty: "No games matched.",
    more: "+{count} more",
    no_library: "The library is empty. Run /games sync.",
    games_count: {
      one: "{count} game",
      few: "{count} games",
      many: "{count} games",
      other: "{count} games"
    }
  },
  onboarding: {},
  library: {},
  game: {},
  stats: {},
  settings: {},
  a11y: {}
};

// locales/ru.json
var ru_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 Backloggd \u0435\u0449\u0451 \u043D\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D.",
    invalid_username: "\xAB{value}\xBB \u2014 \u043D\u0435 \u043D\u0438\u043A \u0438 \u043D\u0435 \u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043F\u0440\u043E\u0444\u0438\u043B\u044C Backloggd.",
    profile_not_found: "\u0422\u0430\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044F Backloggd \u043D\u0435\u0442.",
    profile_private: "\u042D\u0442\u043E\u0442 \u043F\u0440\u043E\u0444\u0438\u043B\u044C Backloggd \u0437\u0430\u043A\u0440\u044B\u0442.",
    anubis_failed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0439\u0442\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 Backloggd. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043D\u0443\u0442\u0443.",
    network_error: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u0432\u044F\u0437\u0430\u0442\u044C\u0441\u044F \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435.",
    rate_limited: "\u0421\u0435\u0440\u0432\u0438\u0441 \u043F\u0440\u043E\u0441\u0438\u0442 \u0441\u0431\u0430\u0432\u0438\u0442\u044C \u0442\u0435\u043C\u043F. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0447\u0443\u0442\u044C \u043F\u043E\u0437\u0436\u0435.",
    parse_error: "\u0420\u0430\u0437\u043C\u0435\u0442\u043A\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u043D\u0435 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u043D\u0430. \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0441\u0430\u0439\u0442 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F.",
    sync_in_progress: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0443\u0436\u0435 \u0438\u0434\u0451\u0442.",
    sync_cancelled: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430.",
    cache_missing: "\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0435\u0449\u0451 \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430. \u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044E.",
    cache_corrupt: "\u041A\u044D\u0448 \u043D\u0435 \u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F. \u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u0441\u043E\u0431\u0440\u0430\u0442\u044C \u0435\u0433\u043E \u0437\u0430\u043D\u043E\u0432\u043E.",
    steam_not_found: "\u0412 Steam \u0438\u0433\u0440\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430.",
    steam_unavailable: "\u0414\u0430\u043D\u043D\u044B\u0435 Steam \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.",
    hltb_not_found: "\u041D\u0430 How Long To Beat \u0438\u0433\u0440\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430.",
    hltb_unavailable: "\u0414\u0430\u043D\u043D\u044B\u0435 How Long To Beat \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.",
    fx_unavailable: "\u041A\u0443\u0440\u0441\u044B \u0432\u0430\u043B\u044E\u0442 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.",
    meta_unavailable: "\u041C\u0435\u0442\u0430\u0434\u0430\u043D\u043D\u044B\u0435 Backloggd \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.",
    game_not_found: "\u042D\u0442\u043E\u0439 \u0438\u0433\u0440\u044B \u043D\u0435\u0442 \u0432 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0435.",
    bad_request: "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0437\u0430\u043F\u0440\u043E\u0441.",
    response_too_large: "\u041E\u0442\u0432\u0435\u0442 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0439.",
    unknown: "\u0427\u0442\u043E-\u0442\u043E \u043F\u043E\u0448\u043B\u043E \u043D\u0435 \u0442\u0430\u043A."
  },
  status: {
    completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    playing: "\u0418\u0433\u0440\u0430\u044E",
    backlog: "\u0412 \u043F\u043B\u0430\u043D\u0430\u0445",
    wishlist: "\u0425\u043E\u0447\u0443",
    retired: "\u041E\u0442\u043B\u043E\u0436\u0435\u043D\u043E",
    shelved: "\u0417\u0430\u0431\u0440\u043E\u0448\u0435\u043D\u043E",
    abandoned: "\u0411\u0440\u043E\u0448\u0435\u043D\u043E",
    played: "\u0418\u0433\u0440\u0430\u043B \u0431\u0435\u0437 \u0441\u0442\u0430\u0442\u0443\u0441\u0430"
  },
  sections: {
    all: "\u0412\u0441\u0435 \u0438\u0433\u0440\u044B",
    playing: "\u0418\u0433\u0440\u0430\u044E",
    completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    backlog: "\u0412 \u043F\u043B\u0430\u043D\u0430\u0445",
    wishlist: "\u0425\u043E\u0447\u0443",
    retired: "\u041E\u0442\u043B\u043E\u0436\u0435\u043D\u043E",
    shelved: "\u0417\u0430\u0431\u0440\u043E\u0448\u0435\u043D\u043E",
    abandoned: "\u0411\u0440\u043E\u0448\u0435\u043D\u043E",
    played_only: "\u0418\u0433\u0440\u0430\u043B \u0431\u0435\u0437 \u0441\u0442\u0430\u0442\u0443\u0441\u0430",
    favorites: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435"
  },
  sort: {
    played: "\u041D\u0435\u0434\u0430\u0432\u043D\u043E \u0438\u0433\u0440\u0430\u043B",
    played_asc: "\u0414\u0430\u0432\u043D\u043E \u0438\u0433\u0440\u0430\u043B",
    rating: "\u0412\u044B\u0441\u043E\u043A\u0430\u044F \u043E\u0446\u0435\u043D\u043A\u0430",
    rating_asc: "\u041D\u0438\u0437\u043A\u0430\u044F \u043E\u0446\u0435\u043D\u043A\u0430",
    unrated: "\u0411\u0435\u0437 \u043E\u0446\u0435\u043D\u043A\u0438 \u0441\u043D\u0430\u0447\u0430\u043B\u0430",
    title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0410\u2013\u042F",
    title_desc: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u042F\u2013\u0410",
    status: "\u0421\u0442\u0430\u0442\u0443\u0441",
    favorites: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435 \u0441\u043D\u0430\u0447\u0430\u043B\u0430",
    series: "\u0421\u0435\u0440\u0438\u0438",
    shuffle: "\u041F\u0435\u0440\u0435\u043C\u0435\u0448\u0430\u0442\u044C"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} \u0438\u0433\u0440 \xB7 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E {when}",
    not_configured: "Backloggd \u0435\u0449\u0451 \u043D\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D. \u041E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 /games setup <\u043D\u0438\u043A \u0438\u043B\u0438 \u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043F\u0440\u043E\u0444\u0438\u043B\u044C>.",
    status_ok: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442: {username}\n\u0418\u0433\u0440: {total}\n\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F: {when}",
    status_sync: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F: {phase}{list}",
    setup_started: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442: {username}. \u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u0430 \u2014 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0432 /games status.",
    sync_started: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u0430.",
    sync_running: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0443\u0436\u0435 \u0438\u0434\u0451\u0442.",
    lang_set: "\u042F\u0437\u044B\u043A \u043E\u0442\u0432\u0435\u0442\u043E\u0432: {locale}.",
    lang_unsupported: "{locale} \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F.",
    top_header: "\u041B\u0443\u0447\u0448\u0438\u0435 \u043E\u0446\u0435\u043D\u043A\u0438",
    suggest_header: "\u0412\u043E \u0447\u0442\u043E \u043F\u043E\u0438\u0433\u0440\u0430\u0442\u044C",
    section_header: "{section} ({count})",
    empty: "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0448\u043B\u043E\u0441\u044C.",
    more: "\u0435\u0449\u0451 +{count}",
    no_library: "\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043F\u0443\u0441\u0442\u0430. \u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 /games sync.",
    games_count: {
      one: "{count} \u0438\u0433\u0440\u0430",
      few: "{count} \u0438\u0433\u0440\u044B",
      many: "{count} \u0438\u0433\u0440",
      other: "{count} \u0438\u0433\u0440\u044B"
    }
  },
  onboarding: {},
  library: {},
  game: {},
  stats: {},
  settings: {},
  a11y: {}
};

// locales/tr.json
var tr_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "No Backloggd account is configured yet.",
    invalid_username: "\u201C{value}\u201D is not a valid Backloggd username or profile link.",
    profile_not_found: "That Backloggd profile does not exist.",
    profile_private: "That Backloggd profile is private.",
    anubis_failed: "Backloggd's access check could not be completed. Try again in a minute.",
    network_error: "Could not reach the server. Check your connection and try again.",
    rate_limited: "The service asked us to slow down. Try again shortly.",
    parse_error: "The page layout was not recognized. The site may have changed.",
    sync_in_progress: "A sync is already running.",
    sync_cancelled: "The sync was cancelled.",
    cache_missing: "No library is cached yet. Run a sync first.",
    cache_corrupt: "The cache could not be read. Run a sync to rebuild it.",
    steam_not_found: "Not found on Steam.",
    steam_unavailable: "Steam data is unavailable right now.",
    hltb_not_found: "Not found on How Long To Beat.",
    hltb_unavailable: "How Long To Beat data is unavailable right now.",
    fx_unavailable: "Currency rates are unavailable right now.",
    meta_unavailable: "Backloggd metadata is unavailable right now.",
    game_not_found: "That game is not in the library.",
    bad_request: "The request was invalid.",
    response_too_large: "The response was too large.",
    unknown: "Something went wrong."
  },
  status: {
    completed: "Completed",
    playing: "Playing",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played: "Played"
  },
  sections: {
    all: "All games",
    playing: "Playing",
    completed: "Completed",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played_only: "Played without status",
    favorites: "Favorites"
  },
  sort: {
    played: "Recently played",
    played_asc: "Oldest played",
    rating: "Highest rated",
    rating_asc: "Lowest rated",
    unrated: "Unrated first",
    title: "Title A\u2013Z",
    title_desc: "Title Z\u2013A",
    status: "Status",
    favorites: "Favorites first",
    series: "Series",
    shuffle: "Shuffle"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} games \xB7 synced {when}",
    not_configured: "Backloggd is not configured yet. Send /games setup <username or profile link>.",
    status_ok: "Account: {username}\nGames: {total}\nLast sync: {when}",
    status_sync: "Sync: {phase}{list}",
    setup_started: "Account set to {username}. Syncing now \u2014 /games status shows progress.",
    sync_started: "Sync started.",
    sync_running: "A sync is already running.",
    lang_set: "Chat language set to {locale}.",
    lang_unsupported: "{locale} is not a supported language.",
    top_header: "Top rated",
    suggest_header: "What to play",
    section_header: "{section} ({count})",
    empty: "No games matched.",
    more: "+{count} more",
    no_library: "The library is empty. Run /games sync.",
    games_count: {
      one: "{count} game",
      few: "{count} games",
      many: "{count} games",
      other: "{count} games"
    }
  },
  onboarding: {},
  library: {},
  game: {},
  stats: {},
  settings: {},
  a11y: {}
};

// locales/uk.json
var uk_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "No Backloggd account is configured yet.",
    invalid_username: "\u201C{value}\u201D is not a valid Backloggd username or profile link.",
    profile_not_found: "That Backloggd profile does not exist.",
    profile_private: "That Backloggd profile is private.",
    anubis_failed: "Backloggd's access check could not be completed. Try again in a minute.",
    network_error: "Could not reach the server. Check your connection and try again.",
    rate_limited: "The service asked us to slow down. Try again shortly.",
    parse_error: "The page layout was not recognized. The site may have changed.",
    sync_in_progress: "A sync is already running.",
    sync_cancelled: "The sync was cancelled.",
    cache_missing: "No library is cached yet. Run a sync first.",
    cache_corrupt: "The cache could not be read. Run a sync to rebuild it.",
    steam_not_found: "Not found on Steam.",
    steam_unavailable: "Steam data is unavailable right now.",
    hltb_not_found: "Not found on How Long To Beat.",
    hltb_unavailable: "How Long To Beat data is unavailable right now.",
    fx_unavailable: "Currency rates are unavailable right now.",
    meta_unavailable: "Backloggd metadata is unavailable right now.",
    game_not_found: "That game is not in the library.",
    bad_request: "The request was invalid.",
    response_too_large: "The response was too large.",
    unknown: "Something went wrong."
  },
  status: {
    completed: "Completed",
    playing: "Playing",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played: "Played"
  },
  sections: {
    all: "All games",
    playing: "Playing",
    completed: "Completed",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played_only: "Played without status",
    favorites: "Favorites"
  },
  sort: {
    played: "Recently played",
    played_asc: "Oldest played",
    rating: "Highest rated",
    rating_asc: "Lowest rated",
    unrated: "Unrated first",
    title: "Title A\u2013Z",
    title_desc: "Title Z\u2013A",
    status: "Status",
    favorites: "Favorites first",
    series: "Series",
    shuffle: "Shuffle"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} games \xB7 synced {when}",
    not_configured: "Backloggd is not configured yet. Send /games setup <username or profile link>.",
    status_ok: "Account: {username}\nGames: {total}\nLast sync: {when}",
    status_sync: "Sync: {phase}{list}",
    setup_started: "Account set to {username}. Syncing now \u2014 /games status shows progress.",
    sync_started: "Sync started.",
    sync_running: "A sync is already running.",
    lang_set: "Chat language set to {locale}.",
    lang_unsupported: "{locale} is not a supported language.",
    top_header: "Top rated",
    suggest_header: "What to play",
    section_header: "{section} ({count})",
    empty: "No games matched.",
    more: "+{count} more",
    no_library: "The library is empty. Run /games sync.",
    games_count: {
      one: "{count} game",
      few: "{count} games",
      many: "{count} games",
      other: "{count} games"
    }
  },
  onboarding: {},
  library: {},
  game: {},
  stats: {},
  settings: {},
  a11y: {}
};

// locales/zh.json
var zh_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "No Backloggd account is configured yet.",
    invalid_username: "\u201C{value}\u201D is not a valid Backloggd username or profile link.",
    profile_not_found: "That Backloggd profile does not exist.",
    profile_private: "That Backloggd profile is private.",
    anubis_failed: "Backloggd's access check could not be completed. Try again in a minute.",
    network_error: "Could not reach the server. Check your connection and try again.",
    rate_limited: "The service asked us to slow down. Try again shortly.",
    parse_error: "The page layout was not recognized. The site may have changed.",
    sync_in_progress: "A sync is already running.",
    sync_cancelled: "The sync was cancelled.",
    cache_missing: "No library is cached yet. Run a sync first.",
    cache_corrupt: "The cache could not be read. Run a sync to rebuild it.",
    steam_not_found: "Not found on Steam.",
    steam_unavailable: "Steam data is unavailable right now.",
    hltb_not_found: "Not found on How Long To Beat.",
    hltb_unavailable: "How Long To Beat data is unavailable right now.",
    fx_unavailable: "Currency rates are unavailable right now.",
    meta_unavailable: "Backloggd metadata is unavailable right now.",
    game_not_found: "That game is not in the library.",
    bad_request: "The request was invalid.",
    response_too_large: "The response was too large.",
    unknown: "Something went wrong."
  },
  status: {
    completed: "Completed",
    playing: "Playing",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played: "Played"
  },
  sections: {
    all: "All games",
    playing: "Playing",
    completed: "Completed",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played_only: "Played without status",
    favorites: "Favorites"
  },
  sort: {
    played: "Recently played",
    played_asc: "Oldest played",
    rating: "Highest rated",
    rating_asc: "Lowest rated",
    unrated: "Unrated first",
    title: "Title A\u2013Z",
    title_desc: "Title Z\u2013A",
    status: "Status",
    favorites: "Favorites first",
    series: "Series",
    shuffle: "Shuffle"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} games \xB7 synced {when}",
    not_configured: "Backloggd is not configured yet. Send /games setup <username or profile link>.",
    status_ok: "Account: {username}\nGames: {total}\nLast sync: {when}",
    status_sync: "Sync: {phase}{list}",
    setup_started: "Account set to {username}. Syncing now \u2014 /games status shows progress.",
    sync_started: "Sync started.",
    sync_running: "A sync is already running.",
    lang_set: "Chat language set to {locale}.",
    lang_unsupported: "{locale} is not a supported language.",
    top_header: "Top rated",
    suggest_header: "What to play",
    section_header: "{section} ({count})",
    empty: "No games matched.",
    more: "+{count} more",
    no_library: "The library is empty. Run /games sync.",
    games_count: {
      one: "{count} game",
      few: "{count} games",
      many: "{count} games",
      other: "{count} games"
    }
  },
  onboarding: {},
  library: {},
  game: {},
  stats: {},
  settings: {},
  a11y: {}
};

// locales/zh-hant.json
var zh_hant_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "No Backloggd account is configured yet.",
    invalid_username: "\u201C{value}\u201D is not a valid Backloggd username or profile link.",
    profile_not_found: "That Backloggd profile does not exist.",
    profile_private: "That Backloggd profile is private.",
    anubis_failed: "Backloggd's access check could not be completed. Try again in a minute.",
    network_error: "Could not reach the server. Check your connection and try again.",
    rate_limited: "The service asked us to slow down. Try again shortly.",
    parse_error: "The page layout was not recognized. The site may have changed.",
    sync_in_progress: "A sync is already running.",
    sync_cancelled: "The sync was cancelled.",
    cache_missing: "No library is cached yet. Run a sync first.",
    cache_corrupt: "The cache could not be read. Run a sync to rebuild it.",
    steam_not_found: "Not found on Steam.",
    steam_unavailable: "Steam data is unavailable right now.",
    hltb_not_found: "Not found on How Long To Beat.",
    hltb_unavailable: "How Long To Beat data is unavailable right now.",
    fx_unavailable: "Currency rates are unavailable right now.",
    meta_unavailable: "Backloggd metadata is unavailable right now.",
    game_not_found: "That game is not in the library.",
    bad_request: "The request was invalid.",
    response_too_large: "The response was too large.",
    unknown: "Something went wrong."
  },
  status: {
    completed: "Completed",
    playing: "Playing",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played: "Played"
  },
  sections: {
    all: "All games",
    playing: "Playing",
    completed: "Completed",
    backlog: "Backlog",
    wishlist: "Wishlist",
    retired: "Retired",
    shelved: "Shelved",
    abandoned: "Abandoned",
    played_only: "Played without status",
    favorites: "Favorites"
  },
  sort: {
    played: "Recently played",
    played_asc: "Oldest played",
    rating: "Highest rated",
    rating_asc: "Lowest rated",
    unrated: "Unrated first",
    title: "Title A\u2013Z",
    title_desc: "Title Z\u2013A",
    status: "Status",
    favorites: "Favorites first",
    series: "Series",
    shuffle: "Shuffle"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} games \xB7 synced {when}",
    not_configured: "Backloggd is not configured yet. Send /games setup <username or profile link>.",
    status_ok: "Account: {username}\nGames: {total}\nLast sync: {when}",
    status_sync: "Sync: {phase}{list}",
    setup_started: "Account set to {username}. Syncing now \u2014 /games status shows progress.",
    sync_started: "Sync started.",
    sync_running: "A sync is already running.",
    lang_set: "Chat language set to {locale}.",
    lang_unsupported: "{locale} is not a supported language.",
    top_header: "Top rated",
    suggest_header: "What to play",
    section_header: "{section} ({count})",
    empty: "No games matched.",
    more: "+{count} more",
    no_library: "The library is empty. Run /games sync.",
    games_count: {
      one: "{count} game",
      few: "{count} games",
      many: "{count} games",
      other: "{count} games"
    }
  },
  onboarding: {},
  library: {},
  game: {},
  stats: {},
  settings: {},
  a11y: {}
};

// desktop/src/i18n.js
var BUNDLES = { ar: ar_default, de: de_default, en: en_default, es: es_default, fr: fr_default, it: it_default, ja: ja_default, ko: ko_default, pt: pt_default, ru: ru_default, tr: tr_default, uk: uk_default, zh: zh_default, "zh-hant": zh_hant_default };
var PLACEHOLDER = /\{(\w+)\}/g;
function format(template, params = {}) {
  if (typeof template !== "string") return "";
  return template.replace(
    PLACEHOLDER,
    (match, name) => Object.hasOwn(params, name) ? String(params[name]) : match
  );
}

// desktop/src/pages/App.js
import {
  Badge as Badge4,
  Button as Button8,
  Codicon as Codicon8,
  DropdownMenu as DropdownMenu2,
  DropdownMenuContent as DropdownMenuContent2,
  DropdownMenuItem as DropdownMenuItem2,
  DropdownMenuSeparator,
  DropdownMenuTrigger as DropdownMenuTrigger2,
  EmptyState as EmptyState2,
  ErrorState as ErrorState2,
  ScrollArea,
  SearchField,
  SegmentedControl as SegmentedControl2,
  Skeleton,
  host as host3,
  pluginSettingsHref,
  queryClient,
  useI18n,
  usePluginI18n as usePluginI18n2,
  useQuery as useQuery2
} from "@hermes/plugin-sdk";
import { useCallback as useCallback3, useEffect as useEffect3, useState as useState3 } from "react";
import { jsx as jsx11, jsxs as jsxs11 } from "react/jsx-runtime";

// desktop/src/components/SyncBanner.js
import { Button, Codicon } from "@hermes/plugin-sdk";
import { jsx, jsxs } from "react/jsx-runtime";
var HOUR = 36e5;
function ageText(iso, now = Date.now()) {
  if (!iso) return "";
  const then = Date.parse(iso);
  if (Number.isNaN(then)) return "";
  const hours = Math.max(0, Math.round((now - then) / HOUR));
  if (hours < 1) return "less than an hour ago";
  if (hours < 24) return `${hours} h ago`;
  return `${Math.round(hours / 24)} d ago`;
}
function SyncBanner({ phase, running, stale, syncedAt, onRefresh, t }) {
  if (running) {
    const label2 = phase ? format(t("library.sync_progress"), { phase }) : t("library.sync_running");
    return jsxs("div", {
      role: "status",
      "aria-live": "polite",
      style: bannerStyle("var(--muted)"),
      children: [
        jsx(Codicon, { name: "sync~spin" }),
        jsx("span", { children: label2 }),
        jsx(Button, {
          variant: "ghost",
          size: "xs",
          onClick: onRefresh,
          children: t("library.refresh")
        })
      ]
    });
  }
  if (!stale) return null;
  const age = ageText(syncedAt);
  const label = age ? format(t("library.stale"), { when: age }) : t("library.stale_unknown");
  return jsxs("div", {
    role: "status",
    style: bannerStyle("var(--accent)"),
    children: [
      jsx(Codicon, { name: "clock" }),
      jsx("span", { children: label }),
      jsx(Button, {
        variant: "ghost",
        size: "xs",
        onClick: onRefresh,
        children: t("library.refresh")
      })
    ]
  });
}
function bannerStyle(background) {
  return {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "6px 10px",
    borderRadius: "4px",
    background,
    color: "var(--foreground)",
    fontSize: "12px"
  };
}

// desktop/src/lib/onboarding.js
var NAME = /^[A-Za-z0-9_-]{1,64}$/;
function nextOnboardingStep({ configured, hasLibrary }) {
  if (!configured) return "connect";
  if (!hasLibrary) return "sync";
  return "ready";
}
function validateAccountInput(value) {
  if (typeof value !== "string") return false;
  const raw = value.trim();
  if (!raw) return false;
  if (raw.startsWith("@")) return NAME.test(raw.slice(1));
  if (/^https?:\/\//i.test(raw)) {
    let url;
    try {
      url = new URL(raw);
    } catch {
      return false;
    }
    const host5 = url.hostname.toLowerCase().replace(/^www\./, "");
    if (host5 !== "backloggd.com") return false;
    const parts = url.pathname.split("/").filter(Boolean);
    return parts.length === 2 && parts[0].toLowerCase() === "u" && NAME.test(parts[1]);
  }
  return NAME.test(raw);
}
function errorText(t, error) {
  const code = error?.code || error?.body?.error || "unknown";
  const key = `errors.${code}`;
  const text = t(key);
  return text === key ? t("errors.unknown") : text;
}

// desktop/src/lib/ui.js
var FALLBACK = {
  "app.title": "Backloggd",
  "app.account": "Account",
  "app.search": "Search your library",
  "app.tab_library": "Library",
  "app.tab_stats": "Stats",
  "app.what_to_play": "What to play",
  "app.menu_sync": "Sync now",
  "app.menu_reload": "Reload data",
  "app.menu_settings": "Settings",
  "app.menu_change_account": "Change account",
  "app.games_total": "{count} games",
  "app.loading": "Loading\u2026",
  "app.error_title": "Could not load the plugin",
  "app.retry": "Retry",
  "app.more": "More actions",
  "onboarding.title": "Connect your Backloggd profile",
  "onboarding.body": "Enter your Backloggd nickname or profile link. Nothing leaves your machine \u2014 the plugin reads your public profile directly.",
  "onboarding.placeholder": "Nickname or https://backloggd.com/u/\u2026",
  "onboarding.connect": "Continue",
  "onboarding.hint": "Your profile must be public.",
  "onboarding.sync_title": "Account found",
  "onboarding.sync_body": "Start the first sync to download your library. It takes a minute or two.",
  "onboarding.start_sync": "Start sync",
  "onboarding.back": "Use another account",
  "onboarding.sync_games": "{count} games so far",
  "library.sync_progress": "Syncing {phase}\u2026",
  "library.sync_running": "Syncing\u2026",
  "library.refresh": "Refresh",
  "library.stale": "Library synced {when}",
  "library.stale_unknown": "Library may be out of date",
  "library.placeholder_title": "Library view is on its way",
  "library.placeholder_body": "The shelf, filters and search land in the next step.",
  "library.results": "{from}\u2013{to} of {total}",
  "library.empty_title": "No games here yet",
  "library.empty_body": "Sync your profile to fill the shelf.",
  "library.no_match_title": "Nothing matches",
  "library.no_match_body": "Try a different search or clear the filters.",
  "library.clear_filters": "Clear filters",
  "library.load_more": "Load more",
  "library.prev": "Previous page",
  "library.next": "Next page",
  "library.page_size": "Per page",
  "library.view_grid": "Grid",
  "library.view_list": "List",
  "library.error_title": "Could not load your library",
  "library.card_rating": "{value}/10",
  "library.community": "{value}/10 community",
  "library.favorite": "Favorite",
  "filters.no_rating": "No rating",
  "filters.rating": "Rating",
  "filters.favorites": "Favorites only",
  "filters.title": "Filters",
  "filters.show": "Filters",
  "filters.clear": "Clear all",
  "sort.label": "Sort",
  "a11y.loading": "Loading games",
  "a11y.filters": "Library filters",
  "stats.placeholder_title": "Stats are on their way",
  "stats.placeholder_body": "Charts and highlights land in a later step."
};
function makeT(t) {
  return (key, params) => {
    const value = t(key);
    const text = value === key ? FALLBACK[key] ?? key : value;
    return format(text, params);
  };
}

// desktop/src/state.js
import { atom } from "@hermes/plugin-sdk";
var $config = atom(null);
var $health = atom(null);
var $selectedGame = atom(null);
var $filters = atom(null);

// desktop/src/pages/LibraryPage.js
import { Button as Button6, Codicon as Codicon7, usePluginI18n, useQuery } from "@hermes/plugin-sdk";
import { useCallback, useEffect, useMemo, useState } from "react";
import { jsx as jsx9, jsxs as jsxs9 } from "react/jsx-runtime";

// desktop/src/lib/prefs.js
var KEY = "hermes-backloggd.prefs";
function defaultFilters(config) {
  const appearance = config?.appearance ?? {};
  return {
    section: "all",
    rating: null,
    favorites: false,
    q: "",
    sort: appearance.defaultSort ?? "played",
    view: appearance.defaultView ?? "grid",
    pageSize: appearance.pageSize ?? 48,
    offset: 0,
    seed: 0
  };
}
function readRaw(storage) {
  try {
    if (typeof storage?.getItem === "function") return storage.getItem(KEY);
    if (typeof storage?.get === "function") return storage.get(KEY);
  } catch {
    return null;
  }
  return null;
}
function loadPrefs(storage) {
  const raw = readRaw(storage);
  if (raw && typeof raw === "object") return raw;
  if (typeof raw !== "string" || !raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}
function savePrefs(storage, prefs) {
  const payload = { view: prefs.view, pageSize: prefs.pageSize, sort: prefs.sort };
  try {
    if (typeof storage?.setItem === "function") storage.setItem(KEY, JSON.stringify(payload));
    else if (typeof storage?.set === "function") storage.set(KEY, payload);
  } catch {
  }
  return payload;
}

// desktop/src/components/EmptyLibrary.js
import { Button as Button2, Codicon as Codicon2, EmptyState } from "@hermes/plugin-sdk";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function EmptyLibrary({ onClear, t, variant }) {
  const noMatch = variant === "no-match";
  return jsxs2("div", {
    style: { display: "grid", gap: "10px", placeItems: "center", padding: "48px 0" },
    children: [
      jsx2(EmptyState, {
        title: noMatch ? t("library.no_match_title") : t("library.empty_title"),
        description: noMatch ? t("library.no_match_body") : t("library.empty_body"),
        icon: jsx2(Codicon2, { name: noMatch ? "search" : "library" })
      }),
      noMatch ? jsx2(Button2, {
        variant: "secondary",
        onClick: onClear,
        children: t("library.clear_filters")
      }) : null
    ]
  });
}

// desktop/src/components/ErrorView.js
import { Button as Button3, ErrorState } from "@hermes/plugin-sdk";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
function ErrorView({ error, onRetry, t, titleKey = "library.error_title" }) {
  return jsxs3("div", {
    style: { display: "grid", gap: "12px", placeItems: "start", padding: "32px 0" },
    children: [
      jsx3(ErrorState, {
        title: t(titleKey),
        description: errorText(t, error)
      }),
      onRetry ? jsx3(Button3, { onClick: onRetry, children: t("app.retry") }) : null
    ]
  });
}

// desktop/src/components/FilterSidebar.js
import { Codicon as Codicon3 } from "@hermes/plugin-sdk";
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";

// desktop/src/lib/filters.js
var SORTS = [
  "played",
  "played_asc",
  "rating",
  "rating_asc",
  "unrated",
  "title",
  "title_desc",
  "status",
  "favorites",
  "series",
  "shuffle"
];
var PAGE_SIZES = [24, 36, 48, 72, 96];
var SECTIONS = [
  "all",
  "playing",
  "completed",
  "backlog",
  "wishlist",
  "retired",
  "shelved",
  "abandoned",
  "played_only",
  "favorites"
];
var NO_RATING = -1;
function sortOptions() {
  return SORTS.map((value) => ({ value, labelKey: `sort.${value}` }));
}
function filterChips(filters, t) {
  const chips = [];
  if (filters.section && filters.section !== "all") {
    chips.push({ key: "section", label: t(`sections.${filters.section}`) });
  }
  if (filters.rating !== null && filters.rating !== void 0) {
    const label = filters.rating === NO_RATING ? t("filters.no_rating") : `${t("filters.rating")} ${filters.rating}/10`;
    chips.push({ key: "rating", label });
  }
  if (filters.favorites) chips.push({ key: "favorites", label: t("filters.favorites") });
  if (filters.q) chips.push({ key: "q", label: `\u201C${filters.q}\u201D` });
  return chips;
}
function pageLabel(offset, limit, total) {
  if (!total) return { from: 0, to: 0, total: 0 };
  const from = Math.min(offset + 1, total);
  return { from, to: Math.min(offset + limit, total), total };
}

// desktop/src/components/FilterSidebar.js
function FilterSidebar({ filters, onChange, sections, t }) {
  const counts = new Map((sections ?? []).map((item) => [item.id, item.count]));
  return jsxs4("nav", {
    "aria-label": t("a11y.filters"),
    style: { display: "grid", gap: "14px", alignContent: "start", padding: "4px 0" },
    children: [
      jsxs4("div", {
        style: { display: "grid", gap: "2px" },
        children: SECTIONS.map((id) => {
          const active = filters.section === id;
          const count = counts.get(id) ?? 0;
          return jsxs4("button", {
            type: "button",
            "aria-pressed": active,
            onClick: () => onChange({ section: id }),
            style: rowStyle(active),
            children: [
              jsx4("span", { children: t(`sections.${id}`) }),
              jsx4("span", {
                style: { color: "var(--muted-foreground)", fontSize: "11px" },
                children: count
              })
            ]
          });
        })
      }),
      jsx4("div", { style: sectionTitleStyle, children: t("filters.rating") }),
      jsxs4("div", {
        style: { display: "flex", flexWrap: "wrap", gap: "4px" },
        children: [
          ...Array.from({ length: 10 }, (_, index) => 10 - index).map(
            (value) => jsx4(
              "button",
              {
                type: "button",
                "aria-pressed": filters.rating === value,
                onClick: () => onChange({ rating: filters.rating === value ? null : value }),
                style: pillStyle(filters.rating === value),
                children: value
              },
              value
            )
          ),
          jsx4("button", {
            type: "button",
            "aria-pressed": filters.rating === NO_RATING,
            onClick: () => onChange({ rating: filters.rating === NO_RATING ? null : NO_RATING }),
            style: pillStyle(filters.rating === NO_RATING),
            children: t("filters.no_rating")
          })
        ]
      }),
      jsxs4("button", {
        type: "button",
        "aria-pressed": filters.favorites,
        onClick: () => onChange({ favorites: !filters.favorites }),
        style: rowStyle(filters.favorites),
        children: [
          jsx4(Codicon3, { name: "star-full" }),
          jsx4("span", { children: t("filters.favorites") })
        ]
      })
    ]
  });
}
var sectionTitleStyle = {
  fontSize: "11px",
  textTransform: "uppercase",
  letterSpacing: "0.04em",
  color: "var(--muted-foreground)"
};
function rowStyle(active) {
  return {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
    padding: "4px 8px",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
    textAlign: "left",
    fontSize: "12px",
    background: active ? "var(--accent)" : "transparent",
    color: "var(--foreground)"
  };
}
function pillStyle(active) {
  return {
    minWidth: "26px",
    padding: "2px 6px",
    borderRadius: "4px",
    border: "1px solid var(--border)",
    cursor: "pointer",
    fontSize: "11px",
    background: active ? "var(--accent)" : "transparent",
    color: "var(--foreground)"
  };
}

// desktop/src/components/GameCard.js
import { Badge, Codicon as Codicon4, host } from "@hermes/plugin-sdk";
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
function statusLabel(game, t) {
  const first = game.statuses?.[0];
  return first ? t(`status.${first}`) : null;
}
function GameCard({ game, meta, onOpen, t }) {
  const community = meta?.[game.slug]?.community_rating;
  const open = () => onOpen ? onOpen(game) : host.openExternal(game.url);
  return jsxs5("article", {
    onClick: open,
    onKeyDown: (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    },
    role: "button",
    tabIndex: 0,
    title: game.title,
    style: {
      display: "grid",
      gap: "6px",
      cursor: "pointer",
      outlineOffset: "2px",
      minWidth: 0
    },
    children: [
      jsxs5("div", {
        style: {
          position: "relative",
          aspectRatio: "3 / 4",
          borderRadius: "6px",
          overflow: "hidden",
          background: "var(--muted)",
          border: "1px solid var(--border)"
        },
        children: [
          game.cover ? jsx5("img", {
            src: game.cover,
            alt: "",
            loading: "lazy",
            style: { width: "100%", height: "100%", objectFit: "cover" }
          }) : jsx5("div", {
            style: {
              display: "grid",
              placeItems: "center",
              height: "100%",
              color: "var(--muted-foreground)",
              fontSize: "11px",
              padding: "8px",
              textAlign: "center"
            },
            children: game.title
          }),
          game.favorite ? jsx5(Codicon4, {
            name: "star-full",
            title: t("library.favorite"),
            style: {
              position: "absolute",
              top: "6px",
              right: "6px",
              color: "var(--warning-foreground, gold)",
              filter: "drop-shadow(0 1px 2px rgb(0 0 0 / 0.6))"
            }
          }) : null,
          game.rating !== null && game.rating !== void 0 ? jsx5("span", {
            style: {
              position: "absolute",
              left: "6px",
              bottom: "6px",
              padding: "1px 6px",
              borderRadius: "999px",
              fontSize: "11px",
              fontWeight: 600,
              background: "rgb(0 0 0 / 0.72)",
              color: "#fff"
            },
            children: t("library.card_rating", { value: game.rating })
          }) : null
        ]
      }),
      jsx5("div", {
        style: {
          fontSize: "12px",
          fontWeight: 500,
          lineHeight: "1.3",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden"
        },
        children: game.title
      }),
      jsxs5("div", {
        style: { display: "flex", gap: "4px", flexWrap: "wrap", alignItems: "center" },
        children: [
          statusLabel(game, t) ? jsx5(Badge, { variant: "secondary", children: statusLabel(game, t) }) : null,
          community ? jsx5(Badge, {
            variant: "outline",
            children: t("library.community", { value: community })
          }) : null
        ]
      })
    ]
  });
}
function GameCardSkeleton() {
  return jsxs5("div", {
    style: { display: "grid", gap: "6px" },
    children: [
      jsx5("div", {
        style: {
          aspectRatio: "3 / 4",
          borderRadius: "6px",
          background: "var(--muted)",
          animation: "pulse 1.6s ease-in-out infinite"
        }
      }),
      jsx5("div", {
        style: { height: "12px", width: "80%", borderRadius: "3px", background: "var(--muted)" }
      })
    ]
  });
}

// desktop/src/components/GameRow.js
import { Badge as Badge2, Codicon as Codicon5, host as host2 } from "@hermes/plugin-sdk";
import { jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
function GameRow({ game, meta, onOpen, t }) {
  const community = meta?.[game.slug]?.community_rating;
  const open = () => onOpen ? onOpen(game) : host2.openExternal(game.url);
  const status = game.statuses?.[0];
  return jsxs6("div", {
    onClick: open,
    onKeyDown: (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    },
    role: "button",
    tabIndex: 0,
    title: game.title,
    style: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "6px 8px",
      borderRadius: "6px",
      cursor: "pointer",
      border: "1px solid transparent"
    },
    children: [
      game.cover ? jsx6("img", {
        src: game.cover,
        alt: "",
        loading: "lazy",
        style: {
          width: "36px",
          height: "48px",
          objectFit: "cover",
          borderRadius: "4px",
          background: "var(--muted)",
          flex: "none"
        }
      }) : jsx6("div", {
        style: {
          width: "36px",
          height: "48px",
          borderRadius: "4px",
          background: "var(--muted)",
          flex: "none"
        }
      }),
      jsxs6("div", {
        style: { display: "grid", gap: "2px", minWidth: 0, flex: 1 },
        children: [
          jsxs6("div", {
            style: { display: "flex", alignItems: "center", gap: "6px", minWidth: 0 },
            children: [
              jsx6("span", {
                style: {
                  fontSize: "13px",
                  fontWeight: 500,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap"
                },
                children: game.title
              }),
              game.favorite ? jsx6(Codicon5, { name: "star-full", title: t("library.favorite") }) : null
            ]
          }),
          jsxs6("div", {
            style: { display: "flex", gap: "4px", flexWrap: "wrap" },
            children: [
              status ? jsx6(Badge2, { variant: "secondary", children: t(`status.${status}`) }) : null,
              community ? jsx6(Badge2, {
                variant: "outline",
                children: t("library.community", { value: community })
              }) : null
            ]
          })
        ]
      }),
      game.rating !== null && game.rating !== void 0 ? jsx6("span", {
        style: { fontSize: "12px", fontWeight: 600, color: "var(--muted-foreground)" },
        children: t("library.card_rating", { value: game.rating })
      }) : null
    ]
  });
}

// desktop/src/components/Pagination.js
import { Button as Button4 } from "@hermes/plugin-sdk";
import { jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
function Pagination({ limit, offset, onChange, t, total }) {
  const { from, to } = pageLabel(offset, limit, total);
  const prev = Math.max(0, offset - limit);
  const next = offset + limit;
  return jsxs7("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      flexWrap: "wrap",
      padding: "14px 0 4px"
    },
    children: [
      jsxs7("span", {
        style: { fontSize: "11px", color: "var(--muted-foreground)" },
        children: [t("library.page_size"), " "]
      }),
      jsx7("select", {
        value: limit,
        "aria-label": t("library.page_size"),
        onChange: (event) => onChange({ limit: Number(event.target.value), offset: 0 }),
        style: selectStyle,
        children: PAGE_SIZES.map((size) => jsx7("option", { value: size, children: size }, size))
      }),
      jsx7("div", { style: { flex: 1 } }),
      jsx7("span", {
        style: { fontSize: "11px", color: "var(--muted-foreground)" },
        children: t("library.results", { from, to, total })
      }),
      jsx7(Button4, {
        variant: "secondary",
        size: "xs",
        disabled: offset <= 0,
        onClick: () => onChange({ offset: prev }),
        children: t("library.prev")
      }),
      jsx7(Button4, {
        variant: "secondary",
        size: "xs",
        disabled: next >= total,
        onClick: () => onChange({ offset: next }),
        children: t("library.next")
      }),
      next < total ? jsx7(Button4, {
        variant: "ghost",
        size: "xs",
        onClick: () => onChange({ limit: limit + PAGE_SIZES[0], offset: 0 }),
        children: t("library.load_more")
      }) : null
    ]
  });
}
var selectStyle = {
  background: "transparent",
  border: "1px solid var(--border)",
  borderRadius: "4px",
  color: "var(--foreground)",
  fontSize: "11px",
  padding: "2px 4px"
};

// desktop/src/components/Toolbar.js
import {
  Button as Button5,
  Codicon as Codicon6,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  SegmentedControl
} from "@hermes/plugin-sdk";
import { jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
function Toolbar({ filters, onChange, onOpenFilters, onViewChange, t, total, view }) {
  const chips = filterChips(filters, t);
  const options = sortOptions();
  const clear = (key) => {
    if (key === "section") onChange({ section: "all" });
    if (key === "rating") onChange({ rating: null });
    if (key === "favorites") onChange({ favorites: false });
    if (key === "q") onChange({ q: "" });
  };
  return jsxs8("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      flexWrap: "wrap",
      padding: "4px 0 10px"
    },
    children: [
      jsx8(Button5, {
        variant: "ghost",
        size: "xs",
        onClick: onOpenFilters,
        children: [jsx8(Codicon6, { name: "filter" }), jsx8("span", { children: t("filters.show") })]
      }),
      ...chips.map(
        (chip) => jsxs8(
          "button",
          {
            type: "button",
            onClick: () => clear(chip.key),
            style: chipStyle,
            children: [jsx8("span", { children: chip.label }), jsx8(Codicon6, { name: "close" })]
          },
          chip.key
        )
      ),
      chips.length ? jsx8(Button5, {
        variant: "text",
        size: "xs",
        onClick: () => onChange({ section: "all", rating: null, favorites: false, q: "", offset: 0 }),
        children: t("filters.clear")
      }) : null,
      jsx8("div", { style: { flex: 1 } }),
      jsx8("span", {
        style: { fontSize: "11px", color: "var(--muted-foreground)" },
        children: String(total ?? 0)
      }),
      jsx8(DropdownMenu, {
        children: [
          jsx8(DropdownMenuTrigger, {
            asChild: true,
            children: jsx8(Button5, {
              variant: "secondary",
              size: "xs",
              children: [
                jsx8(Codicon6, { name: "sort-precedence" }),
                jsx8("span", { children: t(`sort.${filters.sort}`) })
              ]
            })
          }),
          jsx8(DropdownMenuContent, {
            align: "end",
            children: options.map(
              (option) => jsx8(
                DropdownMenuItem,
                {
                  onSelect: () => onChange({ sort: option.value, offset: 0 }),
                  children: t(option.labelKey)
                },
                option.value
              )
            )
          })
        ]
      }),
      jsx8(SegmentedControl, {
        value: view,
        onChange: onViewChange,
        options: [
          { id: "grid", label: t("library.view_grid") },
          { id: "list", label: t("library.view_list") }
        ]
      })
    ]
  });
}
var chipStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: "4px",
  padding: "2px 6px",
  borderRadius: "999px",
  border: "1px solid var(--border)",
  background: "var(--muted)",
  color: "var(--foreground)",
  fontSize: "11px",
  cursor: "pointer"
};

// desktop/src/pages/LibraryPage.js
function LibraryPage({ config, ctx, onOpen, query }) {
  const t = makeT(usePluginI18n(ID));
  const api = getApi();
  const storage = ctx?.storage;
  const [filters, setFilters] = useState(() => ({
    ...defaultFilters(config),
    ...loadPrefs(storage)
  }));
  const [drawer, setDrawer] = useState(false);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const onResize = () => setNarrow(typeof window !== "undefined" && window.innerWidth < 900);
    onResize();
    if (typeof window === "undefined") return void 0;
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  useEffect(() => {
    setFilters(
      (current) => current.q === query ? current : { ...current, q: query ?? "", offset: 0 }
    );
  }, [query]);
  const update = useCallback((patch) => {
    setFilters((current) => {
      const next = { ...current, ...patch };
      if (!("offset" in patch)) next.offset = 0;
      return next;
    });
  }, []);
  useEffect(() => {
    savePrefs(storage, filters);
  }, [filters, storage]);
  const overview = useQuery({
    queryKey: [ID, "overview"],
    queryFn: () => api.overview(),
    staleTime: 3e4
  });
  const games = useQuery({
    queryKey: [ID, "games", filters],
    queryFn: () => api.games({
      section: filters.section,
      rating: filters.rating,
      favorites: filters.favorites || void 0,
      q: filters.q || void 0,
      sort: filters.sort,
      offset: filters.offset,
      limit: filters.limit,
      seed: filters.seed
    }),
    staleTime: 3e4
  });
  const items = games.data?.items ?? [];
  const slugs = useMemo(() => items.map((game) => game.slug), [items]);
  const meta = useQuery({
    queryKey: [ID, "meta", slugs.join(",")],
    queryFn: () => api.meta(slugs),
    enabled: slugs.length > 0,
    staleTime: 10 * 6e4
  });
  const clear = () => update({ section: "all", rating: null, favorites: false, q: "", offset: 0 });
  if (games.error) {
    return jsx9(ErrorView, { error: games.error, onRetry: () => games.refetch?.(), t });
  }
  const total = games.data?.total ?? 0;
  const libraryTotal = overview.data?.total ?? 0;
  const loading = games.isPending;
  const cardWidth = Number(config?.appearance?.cardWidth ?? 150);
  const sidebar = jsx9(FilterSidebar, {
    filters,
    onChange: update,
    sections: overview.data?.sections,
    t
  });
  return jsxs9("div", {
    style: {
      display: "grid",
      gridTemplateColumns: narrow ? "1fr" : "200px 1fr",
      gap: "20px",
      minHeight: 0,
      padding: "0 20px 24px"
    },
    children: [
      narrow ? null : sidebar,
      jsxs9("div", {
        style: { minWidth: 0 },
        children: [
          jsx9(Toolbar, {
            filters,
            onChange: update,
            onOpenFilters: () => setDrawer((open) => !open),
            onViewChange: (view) => update({ view }),
            t,
            total,
            view: filters.view
          }),
          narrow && drawer ? jsxs9("div", {
            style: {
              border: "1px solid var(--border)",
              borderRadius: "6px",
              padding: "10px",
              marginBottom: "10px",
              position: "relative"
            },
            children: [
              jsx9(Button6, {
                variant: "ghost",
                size: "icon-xs",
                "aria-label": t("filters.clear"),
                onClick: () => setDrawer(false),
                style: { position: "absolute", top: "6px", right: "6px" },
                children: jsx9(Codicon7, { name: "close" })
              }),
              sidebar
            ]
          }) : null,
          body(),
          total ? jsx9(Pagination, {
            limit: filters.limit,
            offset: filters.offset,
            onChange: update,
            t,
            total
          }) : null
        ]
      })
    ]
  });
  function body() {
    if (loading) return skeletons(cardWidth);
    if (!items.length) {
      return jsx9(EmptyLibrary, {
        variant: libraryTotal > 0 || filters.q ? "no-match" : "empty",
        onClear: clear,
        t
      });
    }
    if (filters.view === "list") {
      return jsx9("div", {
        style: { display: "grid", gap: "2px" },
        children: items.map(
          (game) => jsx9(GameRow, { game, meta: meta.data, onOpen, t }, game.slug)
        )
      });
    }
    return jsx9("div", {
      style: {
        display: "grid",
        gap: "12px",
        gridTemplateColumns: `repeat(auto-fill, minmax(${cardWidth}px, 1fr))`
      },
      children: items.map((game) => jsx9(GameCard, { game, meta: meta.data, onOpen, t }, game.slug))
    });
  }
  function skeletons(width) {
    return jsx9("div", {
      "aria-label": t("a11y.loading"),
      style: {
        display: "grid",
        gap: "12px",
        gridTemplateColumns: `repeat(auto-fill, minmax(${width}px, 1fr))`
      },
      children: Array.from({ length: 12 }, (_, index) => jsx9(GameCardSkeleton, {}, index))
    });
  }
}

// desktop/src/pages/Onboarding.js
import { Badge as Badge3, Button as Button7, Input } from "@hermes/plugin-sdk";
import { useCallback as useCallback2, useEffect as useEffect2, useState as useState2 } from "react";
import { jsx as jsx10, jsxs as jsxs10 } from "react/jsx-runtime";
function Onboarding({ ctx, onDone, step: initialStep, t, username }) {
  const api = getApi();
  const [step, setStep] = useState2(initialStep ?? "connect");
  const [value, setValue] = useState2("");
  const [profile, setProfile] = useState2(null);
  const [busy, setBusy] = useState2(false);
  const [error, setError] = useState2(null);
  const [syncing, setSyncing] = useState2(false);
  const [progress, setProgress] = useState2(null);
  const valid = validateAccountInput(value);
  const connect = useCallback2(async () => {
    if (!valid || busy) return;
    setBusy(true);
    setError(null);
    try {
      const result = await api.previewAccount(value.trim());
      setProfile(result);
      setStep("sync");
    } catch (exc) {
      setError(errorText(t, exc));
    } finally {
      setBusy(false);
    }
  }, [api, busy, t, valid, value]);
  const startSync = useCallback2(async () => {
    const name = profile?.username || username;
    setBusy(true);
    setError(null);
    try {
      if (profile) await api.setAccount(name);
      await api.sync();
      setSyncing(true);
    } catch (exc) {
      setError(errorText(t, exc));
      setBusy(false);
    }
  }, [api, profile, t, username]);
  useEffect2(() => {
    if (!syncing || !ctx?.setInterval) return void 0;
    let alive = true;
    const tick = async () => {
      try {
        const status = await api.syncStatus();
        if (!alive) return;
        setProgress(status);
        if (!status.running) {
          if (status.error) {
            setError(errorText(t, { code: status.error }));
            setSyncing(false);
            setBusy(false);
          } else {
            onDone?.();
          }
        }
      } catch (exc) {
        if (alive) setError(errorText(t, exc));
      }
    };
    const stop = ctx.setInterval(tick, 1500);
    tick();
    return () => {
      alive = false;
      stop?.();
    };
  }, [api, ctx, onDone, syncing, t]);
  if (step === "sync") {
    const name = profile?.username || username;
    const total = profile?.counts?.total;
    return jsxs10("section", {
      style: screenStyle,
      children: [
        jsx10("h2", { style: titleStyle, children: t("onboarding.sync_title") }),
        jsx10("p", {
          style: mutedStyle,
          children: t("onboarding.sync_body")
        }),
        jsxs10("div", {
          style: cardStyle,
          children: [
            profile?.avatar ? jsx10("img", { src: profile.avatar, alt: "", style: avatarStyle }) : null,
            jsxs10("div", {
              children: [
                jsx10("div", { style: { fontWeight: 600 }, children: profile?.display_name || name }),
                jsx10("div", { style: mutedStyle, children: `@${name}` }),
                total ? jsx10(Badge3, { variant: "secondary", children: String(total) }) : null
              ]
            })
          ]
        }),
        error ? jsx10("p", { role: "alert", style: errorStyle, children: error }) : null,
        syncing ? jsxs10("div", {
          role: "status",
          "aria-live": "polite",
          style: mutedStyle,
          children: [
            jsx10("div", {
              children: progress?.phase ? format(t("library.sync_progress"), { phase: progress.phase }) : t("library.sync_running")
            }),
            progress?.games ? jsx10("div", {
              children: format(t("onboarding.sync_games"), { count: progress.games })
            }) : null
          ]
        }) : null,
        jsxs10("div", {
          style: { display: "flex", gap: "8px" },
          children: [
            jsx10(Button7, {
              onClick: startSync,
              disabled: busy || syncing,
              children: syncing ? t("library.sync_running") : t("onboarding.start_sync")
            }),
            step === "sync" && profile ? jsx10(Button7, {
              variant: "ghost",
              onClick: () => {
                setProfile(null);
                setStep("connect");
              },
              disabled: syncing,
              children: t("onboarding.back")
            }) : null
          ]
        })
      ]
    });
  }
  return jsxs10("section", {
    style: screenStyle,
    children: [
      jsx10("h2", { style: titleStyle, children: t("onboarding.title") }),
      jsx10("p", { style: mutedStyle, children: t("onboarding.body") }),
      jsxs10("form", {
        style: { display: "flex", gap: "8px", width: "100%", maxWidth: "420px" },
        onSubmit: (event) => {
          event.preventDefault();
          connect();
        },
        children: [
          jsx10(Input, {
            value,
            placeholder: t("onboarding.placeholder"),
            "aria-label": t("onboarding.placeholder"),
            onChange: (event) => setValue(event.target.value),
            autoFocus: true
          }),
          jsx10(Button7, {
            type: "submit",
            disabled: !valid || busy,
            children: t("onboarding.connect")
          })
        ]
      }),
      error ? jsx10("p", { role: "alert", style: errorStyle, children: error }) : null,
      jsx10("p", { style: mutedStyle, children: t("onboarding.hint") })
    ]
  });
}
var screenStyle = {
  display: "grid",
  gap: "14px",
  placeItems: "start",
  padding: "32px",
  maxWidth: "640px"
};
var titleStyle = { fontSize: "20px", fontWeight: 600, margin: 0 };
var mutedStyle = { color: "var(--muted-foreground)", fontSize: "13px", margin: 0 };
var errorStyle = { color: "var(--destructive)", fontSize: "13px", margin: 0 };
var cardStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "12px",
  border: "1px solid var(--border)",
  borderRadius: "6px",
  minWidth: "260px"
};
var avatarStyle = { width: "48px", height: "48px", borderRadius: "6px", objectFit: "cover" };

// desktop/src/pages/App.js
var TABS = [
  { id: "library", labelKey: "app.tab_library" },
  { id: "stats", labelKey: "app.tab_stats" }
];
function App({ ctx }) {
  const t = makeT(usePluginI18n2(ID));
  const { locale } = useI18n();
  const api = getApi();
  const [tab, setTab] = useState3("library");
  const [search, setSearch] = useState3("");
  const [debounced, setDebounced] = useState3("");
  const [forceConnect, setForceConnect] = useState3(false);
  const health = useQuery2({
    queryKey: [ID, "health"],
    queryFn: () => api.health(),
    staleTime: 15e3
  });
  const config = useQuery2({ queryKey: [ID, "config"], queryFn: () => api.config() });
  useEffect3(() => {
    if (health.data) $health.set(health.data);
  }, [health.data]);
  useEffect3(() => {
    if (config.data) $config.set(config.data);
  }, [config.data]);
  useEffect3(() => {
    api.setClientLocale(locale).catch(() => {
    });
  }, [api, locale]);
  useEffect3(() => {
    const id = setTimeout(() => setDebounced(search.trim()), 250);
    return () => clearTimeout(id);
  }, [search]);
  const refresh = useCallback3(async () => {
    await Promise.all([health.refetch?.(), config.refetch?.()]);
    await queryClient.invalidateQueries?.({ queryKey: [ID] });
  }, [health, config]);
  if (health.isPending || config.isPending) {
    return jsxs11("div", {
      style: { display: "grid", gap: "10px", padding: "32px", maxWidth: "720px" },
      children: [
        jsx11(Skeleton, { style: { height: "28px", width: "220px" } }),
        jsx11(Skeleton, { style: { height: "120px" } }),
        jsx11(Skeleton, { style: { height: "120px" } })
      ]
    });
  }
  if (health.error || config.error) {
    return jsxs11("div", {
      style: { padding: "32px" },
      children: [
        jsx11(ErrorState2, {
          title: t("app.error_title"),
          description: String((health.error || config.error)?.message ?? "")
        }),
        jsx11(Button8, { onClick: refresh, children: t("app.retry") })
      ]
    });
  }
  const configured = Boolean(config.data?.account?.username);
  const hasLibrary = Boolean(health.data?.has_library);
  const step = nextOnboardingStep({ configured, hasLibrary });
  if (forceConnect || step !== "ready") {
    return jsx11(Onboarding, {
      ctx,
      t,
      step: step === "ready" ? "connect" : step,
      username: config.data?.account?.username,
      onDone: async () => {
        setForceConnect(false);
        await refresh();
      }
    });
  }
  const syncedAt = health.data?.synced_at;
  const staleHours = Number(config.data?.data?.staleAfterHours ?? 24);
  const stale = !syncedAt || Date.now() - Date.parse(syncedAt) > staleHours * 36e5;
  const syncNow = async () => {
    try {
      await api.sync();
    } finally {
      refresh();
    }
  };
  return jsxs11("div", {
    style: { display: "grid", gridTemplateRows: "auto auto 1fr", height: "100%", minHeight: 0 },
    children: [
      header(),
      jsx11("div", { style: { padding: "0 20px 8px" }, children: banner() }),
      jsx11(ScrollArea, { style: { minHeight: 0 }, children: content() })
    ]
  });
  function header() {
    return jsxs11("header", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        flexWrap: "wrap",
        padding: "16px 20px 12px"
      },
      children: [
        jsx11(Codicon8, { name: "game" }),
        jsx11("h1", {
          style: { fontSize: "16px", fontWeight: 600, margin: 0 },
          children: t("app.title")
        }),
        jsx11(Badge4, { variant: "secondary", children: config.data?.account?.username }),
        jsx11("span", {
          style: { color: "var(--muted-foreground)", fontSize: "12px" },
          children: t("app.games_total", { count: health.data?.games ?? 0 })
        }),
        jsx11("div", { style: { flex: 1 } }),
        jsx11(SearchField, {
          placeholder: t("app.search"),
          value: search,
          onChange: setSearch,
          onClear: () => setSearch(""),
          "aria-label": t("app.search")
        }),
        jsx11(SegmentedControl2, {
          value: tab,
          onChange: setTab,
          options: TABS.map((item) => ({ id: item.id, label: t(item.labelKey) }))
        }),
        jsx11(Button8, {
          variant: "secondary",
          size: "sm",
          onClick: () => setTab("library"),
          children: t("app.what_to_play")
        }),
        jsx11(DropdownMenu2, {
          children: [
            jsx11(DropdownMenuTrigger2, {
              asChild: true,
              children: jsx11(Button8, {
                variant: "ghost",
                size: "icon-sm",
                "aria-label": t("app.more"),
                children: jsx11(Codicon8, { name: "ellipsis" })
              })
            }),
            jsxs11(DropdownMenuContent2, {
              align: "end",
              children: [
                jsx11(DropdownMenuItem2, { onSelect: syncNow, children: t("app.menu_sync") }),
                jsx11(DropdownMenuItem2, { onSelect: refresh, children: t("app.menu_reload") }),
                jsx11(DropdownMenuSeparator, {}),
                jsx11(DropdownMenuItem2, {
                  onSelect: () => host3.navigate(pluginSettingsHref(ID)),
                  children: t("app.menu_settings")
                }),
                jsx11(DropdownMenuItem2, {
                  onSelect: () => setForceConnect(true),
                  children: t("app.menu_change_account")
                })
              ]
            })
          ]
        })
      ]
    });
  }
  function banner() {
    return jsx11(SyncBanner, {
      t,
      stale,
      syncedAt,
      running: false,
      phase: null,
      onRefresh: syncNow
    });
  }
  function content() {
    if (tab === "stats") {
      return jsx11(EmptyState2, {
        title: t("stats.placeholder_title"),
        description: t("stats.placeholder_body"),
        icon: jsx11(Codicon8, { name: "graph" })
      });
    }
    return jsx11(LibraryPage, { config: config.data, ctx, query: debounced });
  }
}

// desktop/src/index.js
function translate(ctx) {
  return (key, fallback) => {
    const value = ctx.i18n?.t?.(key);
    return value && value !== key ? value : fallback;
  };
}
function contributions(ctx) {
  const pick = translate(ctx);
  return [
    {
      id: "page",
      area: ROUTES_AREA,
      data: { path: PAGE_PATH },
      render: () => jsx12(App, { ctx })
    },
    {
      id: "nav",
      area: SIDEBAR_NAV_AREA,
      order: 61,
      data: { path: PAGE_PATH, label: pick("nav.games", "Games"), codicon: "game" }
    },
    {
      id: "open",
      area: PALETTE_AREA,
      data: {
        id: "hermes-backloggd.open",
        label: pick("palette.open", "Games: open library"),
        keywords: ["games", "backloggd"],
        run: () => host4.navigate(PAGE_PATH)
      }
    },
    {
      id: "suggest",
      area: PALETTE_AREA,
      data: {
        id: "hermes-backloggd.suggest",
        label: pick("palette.suggest", "Games: what to play"),
        keywords: ["suggest", "play"],
        run: () => host4.navigate(PAGE_PATH)
      }
    },
    {
      id: "sync",
      area: PALETTE_AREA,
      data: {
        id: "hermes-backloggd.sync",
        label: pick("palette.sync", "Games: sync now"),
        keywords: ["sync", "refresh"],
        run: () => ctx.rest("/sync", { method: "POST", body: {} })
      }
    },
    {
      id: "settings",
      area: PALETTE_AREA,
      data: {
        id: "hermes-backloggd.settings",
        label: pick("palette.settings", "Games: settings"),
        keywords: ["settings"],
        run: () => host4.navigate("/settings?tab=plugins&plugin=hermes-backloggd")
      }
    },
    {
      id: "composer",
      area: COMPOSER_AREAS.actions,
      render: () => jsx12("span", {})
    }
  ];
}
var index_default = {
  id: "hermes-backloggd",
  name: "Backloggd",
  defaultEnabled: false,
  register(ctx) {
    setRest(ctx.rest);
    ctx.i18n?.register?.(BUNDLES);
    let disposeContributions = null;
    let disposeSettings = null;
    const contribute = () => {
      disposeContributions?.();
      disposeSettings?.();
      disposeContributions = ctx.registerMany(contributions(ctx));
      disposeSettings = ctx.registerSettingsPage?.({
        id: "settings",
        title: translate(ctx)("meta.name", "Backloggd"),
        icon: "game",
        order: 41,
        render: () => jsx12("div", { children: "Settings" })
      });
    };
    contribute();
    ctx.i18n?.onLocaleChange?.(contribute);
  }
};
export {
  index_default as default
};
