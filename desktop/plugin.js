// desktop/src/index.js
import {
  Button as Button15,
  Codicon as Codicon12,
  COMPOSER_AREAS,
  PALETTE_AREA,
  ROUTES_AREA,
  SIDEBAR_NAV_AREA,
  host as host8,
  useValue
} from "@hermes/plugin-sdk";
import { jsx as jsx31 } from "react/jsx-runtime";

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
  Badge as Badge9,
  Button as Button11,
  Codicon as Codicon11,
  DropdownMenu as DropdownMenu2,
  DropdownMenuContent as DropdownMenuContent2,
  DropdownMenuItem as DropdownMenuItem2,
  DropdownMenuSeparator,
  DropdownMenuTrigger as DropdownMenuTrigger2,
  ErrorState as ErrorState2,
  ScrollArea as ScrollArea2,
  SearchField,
  SegmentedControl as SegmentedControl2,
  Skeleton as Skeleton2,
  host as host5,
  pluginSettingsHref,
  queryClient,
  useI18n,
  usePluginI18n as usePluginI18n4,
  useQuery as useQuery4
} from "@hermes/plugin-sdk";
import { useCallback as useCallback5, useEffect as useEffect4, useState as useState5 } from "react";
import { jsx as jsx23, jsxs as jsxs23 } from "react/jsx-runtime";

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
    const host9 = url.hostname.toLowerCase().replace(/^www\./, "");
    if (host9 !== "backloggd.com") return false;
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
  "game.back": "Back to library",
  "game.open": "Open on Backloggd",
  "game.copy": "Copy title",
  "game.copied": "Title copied",
  "game.not_found": "That game is not in the library.",
  "game.series": "More from this series",
  "game.community": "Community {value}/10 from {count} ratings",
  "game.year": "Released {year}",
  "game.plays": "{count} players",
  "game.distribution": "Rating distribution",
  "game.no_meta": "No community data yet.",
  "blocks.backloggd": "Backloggd",
  "blocks.screenshots": "Screenshots",
  "blocks.metacritic": "Metacritic",
  "blocks.hltb": "How long to beat",
  "blocks.steam": "Steam",
  "blocks.similar": "Similar games",
  "blocks.series": "Series",
  "hltb.main": "Main story",
  "hltb.main_extra": "Main + extras",
  "hltb.completionist": "Completionist",
  "hltb.hours": "{hours} h",
  "hltb.empty": "No playtime data for this title.",
  "steam.appid": "App {appid}",
  "steam.region": "Store region {region}",
  "steam.confidence": "{level} confidence match",
  "steam.confidence_high": "High",
  "steam.confidence_medium": "Medium",
  "steam.confidence_low": "Low",
  "steam.price": "Price",
  "steam.free": "Free",
  "steam.discount": "\u2212{percent}%",
  "steam.converted": "{amount} at {rate} ({date}, {source})",
  "steam.metacritic": "Metacritic {score}",
  "steam.release": "Released {date}",
  "steam.developer": "Developer: {name}",
  "steam.reviews": "{percent}% positive of {total} reviews",
  "steam.owners": "Owners: {range}",
  "steam.playtime": "Average playtime: {hours} h",
  "steam.tags": "Tags",
  "steam.empty": "Not found on Steam.",
  "steam.refine": "Refine match",
  "similar.score": "Match {score}",
  "similar.fresh": "New to you",
  "similar.played": "You have played",
  "similar.empty": "No similar games yet.",
  "viewer.hint": "Arrow keys switch screenshots, 0 resets zoom, Esc closes.",
  "viewer.open_original": "Open original",
  "viewer.reset": "Reset zoom",
  "viewer.close": "Close viewer",
  "viewer.prev": "Previous screenshot",
  "viewer.next": "Next screenshot",
  "viewer.go_to": "Screenshot {index}",
  "stats.placeholder_title": "Stats are on their way",
  "stats.placeholder_body": "Charts and highlights land in a later step.",
  "stats.total": "Games",
  "stats.rated": "Rated",
  "stats.unrated": "Unrated",
  "stats.average": "Average",
  "stats.favorites": "Favorites",
  "stats.completed": "Completed",
  "stats.dropped": "Dropped",
  "stats.partition": "Status mix",
  "stats.partition_total": "games",
  "stats.bands": "Rating bands",
  "stats.high": "8\u201310",
  "stats.mid": "6\u20137",
  "stats.low": "1\u20135",
  "stats.histogram": "Ratings 10 to 1",
  "stats.genres": "Top genres",
  "stats.coverage": "Community data for {count} of {total}",
  "stats.series": "Series",
  "stats.series_count": "Games",
  "stats.series_completed": "Done",
  "stats.series_avg": "Avg",
  "stats.series_best": "Best",
  "stats.top": "Top rated",
  "stats.recent": "Recently played",
  "stats.lengths": "How long to beat",
  "stats.short": "Under 10 h",
  "stats.medium": "10\u201320 h",
  "stats.long": "Over 20 h",
  "stats.years": "Release years",
  "stats.dropped_title": "Dropped games",
  "stats.empty": "No statistics yet",
  "stats.empty_body": "Sync your library to see the numbers.",
  "stats.error_title": "Could not load statistics",
  "stats.avg_rating": "{value}/10",
  "settings.title": "Backloggd",
  "settings.account": "Account",
  "settings.appearance": "Appearance",
  "settings.game": "Game page",
  "settings.prices": "Prices",
  "settings.data": "Data & sync",
  "settings.about": "About",
  "settings.saved": "Saved",
  "settings.saving": "Saving\u2026",
  "settings.save_failed": "Could not save",
  "settings.current_account": "Current account",
  "settings.change_account": "Change account",
  "settings.change_account_body": "Enter another Backloggd nickname or profile link. The cached library is cleared and re-synced.",
  "settings.resync": "Resync library",
  "settings.open_profile": "Open profile",
  "settings.preset": "Preset",
  "settings.preset_default": "Default",
  "settings.preset_compact": "Compact",
  "settings.preset_large": "Large",
  "settings.preset_quiet": "Quiet",
  "settings.preset_custom": "Custom",
  "settings.card_width": "Card width",
  "settings.gap": "Grid gap",
  "settings.page_size": "Page size",
  "settings.default_sort": "Default sort",
  "settings.default_view": "Default view",
  "settings.chat_button": "Show a Games button above the composer",
  "settings.blocks": "Blocks on the game page",
  "settings.similar_limit": "Similar games shown",
  "settings.similar_min": "Minimum similarity score",
  "settings.suggest_source": "What-to-play source",
  "settings.suggest_limit": "What-to-play suggestions",
  "settings.source_backlog": "Backlog",
  "settings.source_wishlist": "Wishlist",
  "settings.source_both": "Both",
  "settings.show_native": "Show the store price",
  "settings.store_region": "Store region",
  "settings.store_language": "Store language",
  "settings.convert": "Convert prices to another currency",
  "settings.currency": "Target currency",
  "settings.auto_sync": "Automatic sync",
  "settings.stale_hours": "Mark the library stale after (hours)",
  "settings.meta_batch": "Metadata batch size",
  "settings.cache": "Cache",
  "settings.clear_library": "Clear the library cache",
  "settings.clear_meta": "Clear Backloggd metadata",
  "settings.clear_steam": "Clear Steam data",
  "settings.clear_hltb": "Clear How Long To Beat data",
  "settings.clear_all": "Clear every cache",
  "settings.clear": "Clear",
  "settings.export_json": "Export JSON",
  "settings.export_csv": "Export CSV",
  "settings.legacy": "The old backloggd-games plugin is still installed at {path}. You can remove it.",
  "settings.version": "Version {version}",
  "settings.license": "MIT license",
  "settings.repo": "Open the repository",
  "settings.data_path": "Data folder: {path}",
  "settings.diagnostics": "Diagnostics",
  "settings.confirm_clear": "Clear {kind}?",
  "settings.confirm_clear_body": "The cache is rebuilt on the next sync or page visit.",
  "settings.confirm_change": "Switch account?",
  "settings.auto_off": "Off",
  "settings.auto_6h": "Every 6 hours",
  "settings.auto_daily": "Daily",
  "settings.auto_weekly": "Weekly",
  "settings.language_auto": "Match the app language"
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

// desktop/src/pages/GamePage.js
import {
  Badge as Badge4,
  Button as Button5,
  Codicon as Codicon3,
  ScrollArea,
  host as host2,
  usePluginI18n,
  useQuery
} from "@hermes/plugin-sdk";
import { useCallback as useCallback2, useState as useState2 } from "react";
import { jsx as jsx9, jsxs as jsxs9 } from "react/jsx-runtime";

// desktop/src/components/ErrorView.js
import { Button as Button2, ErrorState } from "@hermes/plugin-sdk";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function ErrorView({ error, onRetry, t, titleKey = "library.error_title" }) {
  return jsxs2("div", {
    style: { display: "grid", gap: "12px", placeItems: "start", padding: "32px 0" },
    children: [
      jsx2(ErrorState, {
        title: t(titleKey),
        description: errorText(t, error)
      }),
      onRetry ? jsx2(Button2, { onClick: onRetry, children: t("app.retry") }) : null
    ]
  });
}

// desktop/src/components/ScreenshotViewer.js
import {
  Button as Button3,
  Codicon as Codicon2,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle
} from "@hermes/plugin-sdk";
import { useCallback, useEffect, useRef, useState } from "react";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";

// desktop/src/lib/viewer.js
var KEYS = {
  ArrowRight: "next",
  ArrowLeft: "prev",
  Escape: "close",
  0: "reset"
};
function keyToAction(key) {
  return KEYS[key] ?? null;
}
function clampZoom(zoom) {
  const value = Number(zoom);
  if (!Number.isFinite(value)) return 1;
  return Math.min(4, Math.max(1, value));
}
function nextIndex(index, length, delta) {
  if (!length) return 0;
  return ((index + delta) % length + length) % length;
}
function panBounds(scale, width, height, offset) {
  const maxX = Math.max(0, (scale - 1) * width / 2);
  const maxY = Math.max(0, (scale - 1) * height / 2);
  return {
    x: Math.min(maxX, Math.max(-maxX, offset.x)),
    y: Math.min(maxY, Math.max(-maxY, offset.y))
  };
}

// desktop/src/components/ScreenshotViewer.js
function ScreenshotViewer({ ctx, index, onClose, onIndex, shots, t }) {
  const shot = shots[index];
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef(null);
  const frame = useRef(null);
  const reset = useCallback(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, []);
  const go = useCallback(
    (delta) => {
      onIndex(nextIndex(index, shots.length, delta));
      reset();
    },
    [index, onIndex, reset, shots.length]
  );
  useEffect(() => {
    const onKey = (event) => {
      const action = keyToAction(event.key);
      if (!action) return;
      event.preventDefault();
      if (action === "next") go(1);
      if (action === "prev") go(-1);
      if (action === "reset") reset();
      if (action === "close") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose, reset]);
  if (!shot) return null;
  const width = frame.current?.clientWidth ?? 800;
  const height = frame.current?.clientHeight ?? 600;
  const transformed = `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`;
  return jsx3(Dialog, {
    open: true,
    onOpenChange: (open) => {
      if (!open) onClose();
    },
    children: jsxs3(DialogContent, {
      style: {
        maxWidth: "92vw",
        width: "92vw",
        height: "90vh",
        display: "grid",
        gridTemplateRows: "1fr auto"
      },
      children: [
        jsx3(DialogTitle, {
          style: { position: "absolute", left: "-9999px" },
          children: shot.alt ?? t("blocks.screenshots")
        }),
        jsx3(DialogDescription, {
          style: { position: "absolute", left: "-9999px" },
          children: t("viewer.hint")
        }),
        jsxs3("div", {
          ref: frame,
          onWheel: (event) => {
            event.preventDefault();
            const next = clampZoom(zoom * (event.deltaY < 0 ? 1.15 : 0.87));
            setOffset((current) => panBounds(next, width, height, current));
            setZoom(next);
          },
          onDoubleClick: () => zoom > 1 ? reset() : setZoom(2),
          onPointerDown: (event) => {
            if (zoom <= 1) return;
            drag.current = { x: event.clientX - offset.x, y: event.clientY - offset.y };
            event.currentTarget.setPointerCapture?.(event.pointerId);
          },
          onPointerMove: (event) => {
            if (!drag.current) return;
            const next = { x: event.clientX - drag.current.x, y: event.clientY - drag.current.y };
            setOffset(panBounds(zoom, width, height, next));
          },
          onPointerUp: () => {
            drag.current = null;
          },
          style: {
            position: "relative",
            display: "grid",
            placeItems: "center",
            overflow: "hidden",
            background: "var(--background)",
            borderRadius: "6px",
            cursor: zoom > 1 ? "grab" : "zoom-in",
            userSelect: "none",
            touchAction: "none"
          },
          children: [
            jsx3("img", {
              src: shot.full,
              alt: shot.alt ?? "",
              draggable: false,
              style: {
                maxWidth: "100%",
                maxHeight: "100%",
                transform: transformed,
                transition: drag.current ? "none" : "transform 90ms ease-out"
              }
            }),
            jsxs3("div", {
              style: {
                position: "absolute",
                top: "8px",
                right: "8px",
                display: "flex",
                gap: "4px"
              },
              children: [
                jsx3(Button3, {
                  variant: "secondary",
                  size: "icon-xs",
                  "aria-label": t("viewer.open_original"),
                  onClick: () => {
                    const opened = ctx?.os?.openExternal?.(shot.full);
                    if (opened === void 0)
                      window.open(shot.full, "_blank", "noopener,noreferrer");
                  },
                  children: jsx3(Codicon2, { name: "link-external" })
                }),
                jsx3(Button3, {
                  variant: "secondary",
                  size: "icon-xs",
                  "aria-label": t("viewer.reset"),
                  onClick: reset,
                  children: jsx3(Codicon2, { name: "screen-normal" })
                }),
                jsx3(Button3, {
                  variant: "secondary",
                  size: "icon-xs",
                  "aria-label": t("viewer.close"),
                  onClick: onClose,
                  children: jsx3(Codicon2, { name: "close" })
                })
              ]
            }),
            jsx3(Button3, {
              variant: "secondary",
              size: "icon-sm",
              "aria-label": t("viewer.prev"),
              onClick: () => go(-1),
              style: {
                position: "absolute",
                left: "8px",
                top: "50%",
                transform: "translateY(-50%)"
              },
              children: jsx3(Codicon2, { name: "chevron-left" })
            }),
            jsx3(Button3, {
              variant: "secondary",
              size: "icon-sm",
              "aria-label": t("viewer.next"),
              onClick: () => go(1),
              style: {
                position: "absolute",
                right: "8px",
                top: "50%",
                transform: "translateY(-50%)"
              },
              children: jsx3(Codicon2, { name: "chevron-right" })
            })
          ]
        }),
        jsx3("div", {
          role: "list",
          "aria-label": t("blocks.screenshots"),
          style: {
            display: "flex",
            gap: "6px",
            overflowX: "auto",
            padding: "8px 2px 2px"
          },
          children: shots.map(
            (item, i) => jsx3(
              "button",
              {
                type: "button",
                role: "listitem",
                "aria-current": i === index,
                "aria-label": t("viewer.go_to", { index: i + 1 }),
                onClick: () => {
                  onIndex(i);
                  reset();
                },
                style: {
                  padding: 0,
                  border: i === index ? "2px solid var(--primary)" : "1px solid var(--border)",
                  borderRadius: "4px",
                  background: "transparent",
                  cursor: "pointer",
                  flex: "none"
                },
                children: jsx3("img", {
                  src: item.thumbnail,
                  alt: "",
                  loading: "lazy",
                  style: { width: "84px", height: "48px", objectFit: "cover", display: "block" }
                })
              },
              item.full ?? i
            )
          )
        })
      ]
    })
  });
}

// desktop/src/components/blocks/HltbBlock.js
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";

// desktop/src/components/blocks/MetaBlock.js
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
function MetaBlock({ error, loading, meta, t }) {
  if (loading) return jsx4(Skeleton, {});
  if (error) return jsx4(Note, { text: t("errors.meta_unavailable") });
  if (!meta?.community_rating) return jsx4(Note, { text: t("game.no_meta") });
  const distribution = Array.isArray(meta.distribution) ? meta.distribution : [];
  return jsxs4("div", {
    style: { display: "grid", gap: "8px" },
    children: [
      jsx4("div", {
        style: { fontSize: "13px" },
        children: t("game.community", {
          value: meta.community_rating,
          count: meta.rating_count ?? 0
        })
      }),
      meta.year ? jsx4("div", { style: muted, children: t("game.year", { year: meta.year }) }) : null,
      meta.plays ? jsx4("div", { style: muted, children: t("game.plays", { count: meta.plays }) }) : null,
      meta.genres?.length ? jsx4("div", {
        style: { display: "flex", gap: "4px", flexWrap: "wrap" },
        children: meta.genres.map((genre) => jsx4(Chip, { children: genre }, genre))
      }) : null,
      distribution.length ? jsx4("div", { children: distribution.map(bar) }) : null
    ]
  });
}
function bar(item, index) {
  const value = Number(item.count ?? item.value ?? 0);
  const share = Number(item.share ?? item.percent ?? 0);
  return jsxs4(
    "div",
    {
      style: { display: "flex", alignItems: "center", gap: "6px", fontSize: "11px" },
      children: [
        jsx4("span", {
          style: { width: "18px", color: "var(--muted-foreground)" },
          children: item.rating ?? item.score ?? ""
        }),
        jsx4("div", {
          style: { flex: 1, height: "6px", borderRadius: "3px", background: "var(--muted)" },
          children: jsx4("div", {
            style: {
              width: `${Math.max(0, Math.min(100, share))}%`,
              height: "100%",
              borderRadius: "3px",
              background: "var(--primary)"
            }
          })
        }),
        jsx4("span", { style: { color: "var(--muted-foreground)" }, children: value })
      ]
    },
    index
  );
}
function Skeleton() {
  return jsx4("div", {
    style: { height: "64px", borderRadius: "6px", background: "var(--muted)" }
  });
}
function Note({ text }) {
  return jsx4("p", {
    style: { margin: 0, fontSize: "12px", color: "var(--muted-foreground)" },
    children: text
  });
}
function Chip({ children }) {
  return jsx4("span", {
    style: {
      padding: "1px 6px",
      borderRadius: "999px",
      border: "1px solid var(--border)",
      fontSize: "11px",
      color: "var(--foreground)"
    },
    children
  });
}
var muted = { fontSize: "12px", color: "var(--muted-foreground)" };

// desktop/src/components/blocks/HltbBlock.js
var ROWS = [
  ["main", "hltb.main"],
  ["main_extra", "hltb.main_extra"],
  ["completionist", "hltb.completionist"]
];
function HltbBlock({ data, error, loading, t }) {
  if (loading) return jsx5(Skeleton, {});
  if (error) return jsx5(Note, { text: t("errors.hltb_unavailable") });
  if (!data || !data.main) return jsx5(Note, { text: t("hltb.empty") });
  const max = Math.max(
    Number(data.main ?? 0),
    Number(data.main_extra ?? 0),
    Number(data.completionist ?? 0),
    1
  );
  return jsxs5("div", {
    style: { display: "grid", gap: "8px" },
    children: [
      ...ROWS.map(
        ([key, labelKey]) => data[key] ? jsxs5(
          "div",
          {
            style: { display: "grid", gap: "3px" },
            children: [
              jsxs5("div", {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "11px"
                },
                children: [
                  jsx5("span", { children: t(labelKey) }),
                  jsx5("span", {
                    style: { color: "var(--muted-foreground)" },
                    children: t("hltb.hours", { hours: data[key] })
                  })
                ]
              }),
              jsx5("svg", {
                width: "100%",
                height: "8",
                role: "img",
                "aria-label": `${t(labelKey)}: ${data[key]} h`,
                children: [
                  jsx5("rect", {
                    x: 0,
                    y: 0,
                    width: "100%",
                    height: 8,
                    rx: 4,
                    fill: "var(--muted)"
                  }),
                  jsx5("rect", {
                    x: 0,
                    y: 0,
                    width: `${Math.round(Number(data[key]) / max * 100)}%`,
                    height: 8,
                    rx: 4,
                    fill: "var(--primary)"
                  })
                ]
              })
            ]
          },
          key
        ) : null
      ),
      data.matched ? jsx5("div", {
        style: { fontSize: "11px", color: "var(--muted-foreground)" },
        children: `${data.matched} \xB7 ${Math.round((data.match ?? 0) * 100)}%`
      }) : null
    ]
  });
}

// desktop/src/components/blocks/SeriesBlock.js
import { Badge } from "@hermes/plugin-sdk";
import { jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
function SeriesBlock({ items, onOpen, t }) {
  if (!items?.length) return jsx6(Note, { text: t("similar.empty") });
  return jsx6("div", {
    style: { display: "grid", gap: "6px" },
    children: items.map(
      (game) => jsxs6(
        "button",
        {
          type: "button",
          onClick: () => onOpen?.(game),
          style: {
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "4px 6px",
            border: "1px solid var(--border)",
            borderRadius: "4px",
            background: "transparent",
            color: "var(--foreground)",
            cursor: "pointer",
            textAlign: "left"
          },
          children: [
            game.cover ? jsx6("img", {
              src: game.cover,
              alt: "",
              loading: "lazy",
              style: { width: "28px", height: "38px", objectFit: "cover", borderRadius: "3px" }
            }) : null,
            jsx6("span", {
              style: {
                fontSize: "12px",
                flex: 1,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap"
              },
              children: game.title
            }),
            game.rating !== null && game.rating !== void 0 ? jsx6(Badge, { variant: "secondary", children: `${game.rating}/10` }) : null
          ]
        },
        game.slug
      )
    )
  });
}

// desktop/src/components/blocks/SimilarBlock.js
import { Badge as Badge2 } from "@hermes/plugin-sdk";
import { jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";

// desktop/src/lib/blocks.js
var BLOCKS = [
  "backloggd",
  "screenshots",
  "metacritic",
  "hltb",
  "steam",
  "similar",
  "series"
];
function visibleBlocks(config) {
  const toggles = config?.blocks ?? {};
  return BLOCKS.filter((id) => toggles[id] !== false);
}
function similarGroups(items) {
  const fresh = [];
  const played = [];
  for (const item of items ?? []) {
    if (item.played) played.push(item);
    else fresh.push(item);
  }
  return { fresh, played };
}
function confidenceLabel(match) {
  const value = Number(match);
  if (!Number.isFinite(value)) return "low";
  if (value >= 0.8) return "high";
  if (value >= 0.5) return "medium";
  return "low";
}
function money(amount, currency, locale) {
  if (!currency) return String(amount);
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      currencyDisplay: "narrowSymbol"
    }).format(amount);
  } catch {
    return String(amount);
  }
}
function priceParts(steam, locale = "en-US") {
  if (!steam || steam.price === null || steam.price === void 0) {
    return { native: null, converted: null };
  }
  return {
    native: money(steam.price, steam.currency, locale),
    converted: steam.fx ? money(steam.fx.amount, steam.fx.currency, locale) : null
  };
}

// desktop/src/components/blocks/SimilarBlock.js
function SimilarBlock({ error, items, loading, onOpen, t }) {
  if (loading) return jsx7(Skeleton, {});
  if (error) return jsx7(Note, { text: t("errors.unknown") });
  if (!items?.length) return jsx7(Note, { text: t("similar.empty") });
  const groups = similarGroups(items);
  return jsxs7("div", {
    style: { display: "grid", gap: "12px" },
    children: [group(t("similar.fresh"), groups.fresh), group(t("similar.played"), groups.played)]
  });
  function group(label, list) {
    if (!list.length) return null;
    return jsxs7("div", {
      style: { display: "grid", gap: "6px" },
      children: [
        jsx7("div", {
          style: {
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            color: "var(--muted-foreground)"
          },
          children: label
        }),
        ...list.map(
          (item) => jsxs7(
            "button",
            {
              type: "button",
              onClick: () => onOpen?.(item),
              style: {
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "4px 6px",
                border: "1px solid var(--border)",
                borderRadius: "4px",
                background: "transparent",
                color: "var(--foreground)",
                cursor: "pointer",
                textAlign: "left"
              },
              children: [
                item.cover ? jsx7("img", {
                  src: item.cover,
                  alt: "",
                  loading: "lazy",
                  style: {
                    width: "28px",
                    height: "38px",
                    objectFit: "cover",
                    borderRadius: "3px"
                  }
                }) : null,
                jsxs7("div", {
                  style: { display: "grid", gap: "2px", minWidth: 0, flex: 1 },
                  children: [
                    jsx7("span", {
                      style: {
                        fontSize: "12px",
                        fontWeight: 500,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap"
                      },
                      children: item.title
                    }),
                    jsxs7("div", {
                      style: { display: "flex", gap: "3px", flexWrap: "wrap" },
                      children: [
                        ...(item.signals ?? []).map(
                          (signal) => jsx7(Chip, { children: signal }, signal)
                        )
                      ]
                    })
                  ]
                }),
                jsx7(Badge2, {
                  variant: "secondary",
                  children: t("similar.score", { score: item.score })
                })
              ]
            },
            item.slug
          )
        )
      ]
    });
  }
}

// desktop/src/components/blocks/SteamBlock.js
import { Badge as Badge3, Button as Button4, host } from "@hermes/plugin-sdk";
import { jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
function SteamBlock({ data, error, loading, locale, onOpenShot, onRefine, t }) {
  if (loading) return jsx8(Skeleton, {});
  if (error) return jsx8(Note, { text: t("errors.steam_unavailable") });
  if (!data || !data.available) return jsx8(Note, { text: t("steam.empty") });
  const { native, converted } = priceParts(data, locale);
  const level = confidenceLabel(data.match);
  const reviews = data.reviews ?? {};
  const total = Number(reviews.total_reviews ?? 0);
  const positive = Number(reviews.total_positive ?? 0);
  return jsxs8("div", {
    style: { display: "grid", gap: "10px" },
    children: [
      jsxs8("div", {
        style: { display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center" },
        children: [
          jsx8("strong", { style: { fontSize: "13px" }, children: data.name }),
          jsx8(Badge3, { variant: "outline", children: t("steam.appid", { appid: data.appid }) }),
          jsx8(Badge3, {
            variant: "secondary",
            children: t("steam.region", { region: data.region })
          }),
          jsx8(Badge3, {
            variant: level === "high" ? "secondary" : "outline",
            title: t("steam.confidence", { level: t(`steam.confidence_${level}`) }),
            children: t(`steam.confidence_${level}`)
          })
        ]
      }),
      jsxs8("div", {
        style: { display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "baseline" },
        children: [
          data.price === 0 ? jsx8("span", { style: { fontWeight: 600 }, children: t("steam.free") }) : native ? jsx8("span", { style: { fontWeight: 600 }, children: native }) : null,
          data.discount ? jsx8(Badge3, {
            variant: "secondary",
            children: t("steam.discount", { percent: data.discount })
          }) : null,
          converted ? jsx8("span", {
            style: { fontSize: "11px", color: "var(--muted-foreground)" },
            children: t("steam.converted", {
              amount: converted,
              rate: data.fx.rate,
              date: data.fx.date,
              source: data.fx.source
            })
          }) : null
        ]
      }),
      jsxs8("div", {
        style: { display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "12px" },
        children: [
          total ? jsx8("span", {
            children: t("steam.reviews", {
              percent: Math.round(positive / total * 100),
              total
            })
          }) : null,
          data.metacritic ? jsx8("span", { children: t("steam.metacritic", { score: data.metacritic }) }) : null,
          data.release ? jsx8("span", { children: t("steam.release", { date: data.release }) }) : null,
          data.developer ? jsx8("span", { children: t("steam.developer", { name: data.developer }) }) : null,
          data.owners ? jsx8("span", { children: t("steam.owners", { range: data.owners }) }) : null,
          data.average_playtime ? jsx8("span", {
            children: t("steam.playtime", { hours: Math.round(data.average_playtime / 60) })
          }) : null
        ]
      }),
      data.description ? jsx8("p", {
        style: { margin: 0, fontSize: "12px", color: "var(--muted-foreground)" },
        children: data.description
      }) : null,
      data.genres?.length || data.categories?.length || data.tags?.length ? jsxs8("div", {
        style: { display: "flex", gap: "4px", flexWrap: "wrap" },
        children: [
          ...(data.genres ?? []).map((item) => jsx8(Chip, { children: item }, `g:${item}`)),
          ...(data.categories ?? []).map((item) => jsx8(Chip, { children: item }, `c:${item}`)),
          ...(data.tags ?? []).slice(0, 12).map((item) => jsx8(Chip, { children: item }, `t:${item}`))
        ]
      }) : null,
      data.screenshots?.length ? jsx8("div", {
        style: {
          display: "grid",
          gap: "6px",
          gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))"
        },
        children: data.screenshots.slice(0, 6).map(
          (shot, index) => jsx8(
            "img",
            {
              src: shot.thumbnail,
              alt: "",
              loading: "lazy",
              onClick: () => onOpenShot ? onOpenShot(index) : host.openExternal(shot.full),
              style: {
                width: "100%",
                aspectRatio: "16 / 9",
                objectFit: "cover",
                borderRadius: "4px",
                cursor: "zoom-in"
              }
            },
            index
          )
        )
      }) : null,
      onRefine ? jsx8(Button4, {
        variant: "ghost",
        size: "xs",
        onClick: onRefine,
        children: t("steam.refine")
      }) : null
    ]
  });
}

// desktop/src/pages/GamePage.js
function GamePage({ config, ctx, game, locale, onBack, onOpenGame }) {
  const t = makeT(usePluginI18n(ID));
  const api = getApi();
  const blocks = visibleBlocks(config);
  const [shotIndex, setShotIndex] = useState2(null);
  const detail = useQuery({
    queryKey: [ID, "game", game.id],
    queryFn: () => api.game(game.id),
    staleTime: 6e4
  });
  const row = detail.data?.game ?? game;
  const series = detail.data?.series ?? [];
  const meta = useQuery({
    queryKey: [ID, "game-meta", row.slug],
    queryFn: () => api.meta([row.slug]),
    enabled: blocks.includes("metacritic"),
    staleTime: 10 * 6e4
  });
  const hltb = useQuery({
    queryKey: [ID, "game-hltb", row.title],
    queryFn: () => api.hltb([row.title]),
    enabled: blocks.includes("hltb"),
    staleTime: 10 * 6e4
  });
  const steam = useQuery({
    queryKey: [ID, "game-steam", row.title],
    queryFn: () => api.steamGame(row.title),
    enabled: blocks.includes("steam"),
    staleTime: 10 * 6e4
  });
  const similar = useQuery({
    queryKey: [ID, "game-similar", row.id],
    queryFn: () => api.similar(row.id),
    enabled: blocks.includes("similar"),
    staleTime: 6e4
  });
  const refine = useCallback2(async () => {
    const titles = (similar.data?.items ?? []).map((item) => item.title);
    if (!titles.length) return;
    try {
      await api.steamPrefetch(titles, 8);
    } finally {
      similar.refetch?.();
    }
  }, [api, similar]);
  const copyTitle = async () => {
    const ok = await ctx?.os?.writeClipboard?.(row.title);
    host2.notify({ kind: ok ? "info" : "error", message: ok ? t("game.copied") : row.title });
  };
  if (detail.error) {
    return jsx9(ErrorView, {
      error: detail.error,
      onRetry: () => detail.refetch?.(),
      t,
      titleKey: "game.not_found"
    });
  }
  return jsxs9("div", {
    style: { display: "grid", gridTemplateRows: "auto 1fr", minHeight: 0 },
    children: [
      jsxs9("header", {
        style: { display: "grid", gap: "12px", padding: "0 20px 10px" },
        children: [
          jsx9(Button5, {
            variant: "ghost",
            size: "xs",
            onClick: onBack,
            children: [jsx9(Codicon3, { name: "arrow-left" }), t("game.back")]
          }),
          jsxs9("div", {
            style: { display: "flex", gap: "14px", alignItems: "flex-start", flexWrap: "wrap" },
            children: [
              row.cover ? jsx9("img", {
                src: row.cover,
                alt: "",
                style: {
                  width: "96px",
                  height: "128px",
                  objectFit: "cover",
                  borderRadius: "6px",
                  border: "1px solid var(--border)"
                }
              }) : null,
              jsxs9("div", {
                style: { display: "grid", gap: "6px", minWidth: 0, flex: 1 },
                children: [
                  jsx9("h2", {
                    style: { margin: 0, fontSize: "18px", fontWeight: 600 },
                    children: row.title
                  }),
                  jsxs9("div", {
                    style: { display: "flex", gap: "4px", flexWrap: "wrap" },
                    children: [
                      row.rating !== null && row.rating !== void 0 ? jsx9(Badge4, {
                        variant: "secondary",
                        children: t("library.card_rating", { value: row.rating })
                      }) : null,
                      ...(row.statuses ?? []).map(
                        (status) => jsx9(Badge4, { variant: "outline", children: t(`status.${status}`) }, status)
                      ),
                      row.favorite ? jsx9(Badge4, { variant: "secondary", children: t("library.favorite") }) : null
                    ]
                  }),
                  jsxs9("div", {
                    style: { display: "flex", gap: "6px", flexWrap: "wrap" },
                    children: [
                      jsx9(Button5, {
                        variant: "secondary",
                        size: "xs",
                        onClick: () => host2.openExternal(row.url),
                        children: [jsx9(Codicon3, { name: "link-external" }), t("game.open")]
                      }),
                      jsx9(Button5, {
                        variant: "ghost",
                        size: "xs",
                        onClick: copyTitle,
                        children: [jsx9(Codicon3, { name: "copy" }), t("game.copy")]
                      })
                    ]
                  })
                ]
              })
            ]
          })
        ]
      }),
      jsx9(ScrollArea, {
        style: { minHeight: 0, padding: "0 20px 24px" },
        children: jsxs9("div", {
          style: { display: "grid", gap: "18px", maxWidth: "880px" },
          children: [
            section(
              "blocks.backloggd",
              "metacritic",
              () => jsx9(MetaBlock, {
                error: meta.error,
                loading: blocks.includes("metacritic") && meta.isPending,
                meta: meta.data?.[row.slug],
                t
              })
            ),
            section(
              "blocks.hltb",
              "hltb",
              () => jsx9(HltbBlock, {
                data: hltb.data?.[row.title],
                error: hltb.error,
                loading: blocks.includes("hltb") && hltb.isPending,
                t
              })
            ),
            section(
              "blocks.steam",
              "steam",
              () => jsx9(SteamBlock, {
                data: steam.data,
                error: steam.error,
                loading: blocks.includes("steam") && steam.isPending,
                locale,
                onOpenShot: setShotIndex,
                onRefine: refine,
                t
              })
            ),
            section(
              "blocks.similar",
              "similar",
              () => jsx9(SimilarBlock, {
                error: similar.error,
                items: similar.data?.items,
                loading: blocks.includes("similar") && similar.isPending,
                onOpen: onOpenGame,
                t
              })
            ),
            section(
              "blocks.series",
              "series",
              () => jsx9(SeriesBlock, { items: series, onOpen: onOpenGame, t })
            ),
            shotIndex !== null && steam.data?.screenshots?.length ? jsx9(ScreenshotViewer, {
              ctx,
              index: shotIndex,
              onClose: () => setShotIndex(null),
              onIndex: setShotIndex,
              shots: steam.data.screenshots.map((shot) => ({ ...shot, alt: row.title })),
              t
            }) : null
          ]
        })
      })
    ]
  });
  function section(labelKey, id, render) {
    if (!blocks.includes(id)) return null;
    return jsxs9("section", {
      style: { display: "grid", gap: "8px" },
      children: [
        jsx9("h3", {
          style: {
            margin: 0,
            fontSize: "11px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            color: "var(--muted-foreground)"
          },
          children: t(labelKey)
        }),
        render()
      ]
    });
  }
}

// desktop/src/pages/LibraryPage.js
import { Button as Button9, Codicon as Codicon9, usePluginI18n as usePluginI18n2, useQuery as useQuery2 } from "@hermes/plugin-sdk";
import { useCallback as useCallback3, useEffect as useEffect2, useMemo, useState as useState3 } from "react";
import { jsx as jsx16, jsxs as jsxs16 } from "react/jsx-runtime";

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
import { Button as Button6, Codicon as Codicon4, EmptyState } from "@hermes/plugin-sdk";
import { jsx as jsx10, jsxs as jsxs10 } from "react/jsx-runtime";
function EmptyLibrary({ onClear, t, variant }) {
  const noMatch = variant === "no-match";
  return jsxs10("div", {
    style: { display: "grid", gap: "10px", placeItems: "center", padding: "48px 0" },
    children: [
      jsx10(EmptyState, {
        title: noMatch ? t("library.no_match_title") : t("library.empty_title"),
        description: noMatch ? t("library.no_match_body") : t("library.empty_body"),
        icon: jsx10(Codicon4, { name: noMatch ? "search" : "library" })
      }),
      noMatch ? jsx10(Button6, {
        variant: "secondary",
        onClick: onClear,
        children: t("library.clear_filters")
      }) : null
    ]
  });
}

// desktop/src/components/FilterSidebar.js
import { Codicon as Codicon5 } from "@hermes/plugin-sdk";
import { jsx as jsx11, jsxs as jsxs11 } from "react/jsx-runtime";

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
  return jsxs11("nav", {
    "aria-label": t("a11y.filters"),
    style: { display: "grid", gap: "14px", alignContent: "start", padding: "4px 0" },
    children: [
      jsxs11("div", {
        style: { display: "grid", gap: "2px" },
        children: SECTIONS.map((id) => {
          const active = filters.section === id;
          const count = counts.get(id) ?? 0;
          return jsxs11("button", {
            type: "button",
            "aria-pressed": active,
            onClick: () => onChange({ section: id }),
            style: rowStyle(active),
            children: [
              jsx11("span", { children: t(`sections.${id}`) }),
              jsx11("span", {
                style: { color: "var(--muted-foreground)", fontSize: "11px" },
                children: count
              })
            ]
          });
        })
      }),
      jsx11("div", { style: sectionTitleStyle, children: t("filters.rating") }),
      jsxs11("div", {
        style: { display: "flex", flexWrap: "wrap", gap: "4px" },
        children: [
          ...Array.from({ length: 10 }, (_, index) => 10 - index).map(
            (value) => jsx11(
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
          jsx11("button", {
            type: "button",
            "aria-pressed": filters.rating === NO_RATING,
            onClick: () => onChange({ rating: filters.rating === NO_RATING ? null : NO_RATING }),
            style: pillStyle(filters.rating === NO_RATING),
            children: t("filters.no_rating")
          })
        ]
      }),
      jsxs11("button", {
        type: "button",
        "aria-pressed": filters.favorites,
        onClick: () => onChange({ favorites: !filters.favorites }),
        style: rowStyle(filters.favorites),
        children: [
          jsx11(Codicon5, { name: "star-full" }),
          jsx11("span", { children: t("filters.favorites") })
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
import { Badge as Badge5, Codicon as Codicon6, host as host3 } from "@hermes/plugin-sdk";
import { jsx as jsx12, jsxs as jsxs12 } from "react/jsx-runtime";
function statusLabel(game, t) {
  const first = game.statuses?.[0];
  return first ? t(`status.${first}`) : null;
}
function GameCard({ game, meta, onOpen, t }) {
  const community = meta?.[game.slug]?.community_rating;
  const open = () => onOpen ? onOpen(game) : host3.openExternal(game.url);
  return jsxs12("article", {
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
      jsxs12("div", {
        style: {
          position: "relative",
          aspectRatio: "3 / 4",
          borderRadius: "6px",
          overflow: "hidden",
          background: "var(--muted)",
          border: "1px solid var(--border)"
        },
        children: [
          game.cover ? jsx12("img", {
            src: game.cover,
            alt: "",
            loading: "lazy",
            style: { width: "100%", height: "100%", objectFit: "cover" }
          }) : jsx12("div", {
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
          game.favorite ? jsx12(Codicon6, {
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
          game.rating !== null && game.rating !== void 0 ? jsx12("span", {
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
      jsx12("div", {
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
      jsxs12("div", {
        style: { display: "flex", gap: "4px", flexWrap: "wrap", alignItems: "center" },
        children: [
          statusLabel(game, t) ? jsx12(Badge5, { variant: "secondary", children: statusLabel(game, t) }) : null,
          community ? jsx12(Badge5, {
            variant: "outline",
            children: t("library.community", { value: community })
          }) : null
        ]
      })
    ]
  });
}
function GameCardSkeleton() {
  return jsxs12("div", {
    style: { display: "grid", gap: "6px" },
    children: [
      jsx12("div", {
        style: {
          aspectRatio: "3 / 4",
          borderRadius: "6px",
          background: "var(--muted)",
          animation: "pulse 1.6s ease-in-out infinite"
        }
      }),
      jsx12("div", {
        style: { height: "12px", width: "80%", borderRadius: "3px", background: "var(--muted)" }
      })
    ]
  });
}

// desktop/src/components/GameRow.js
import { Badge as Badge6, Codicon as Codicon7, host as host4 } from "@hermes/plugin-sdk";
import { jsx as jsx13, jsxs as jsxs13 } from "react/jsx-runtime";
function GameRow({ game, meta, onOpen, t }) {
  const community = meta?.[game.slug]?.community_rating;
  const open = () => onOpen ? onOpen(game) : host4.openExternal(game.url);
  const status = game.statuses?.[0];
  return jsxs13("div", {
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
      game.cover ? jsx13("img", {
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
      }) : jsx13("div", {
        style: {
          width: "36px",
          height: "48px",
          borderRadius: "4px",
          background: "var(--muted)",
          flex: "none"
        }
      }),
      jsxs13("div", {
        style: { display: "grid", gap: "2px", minWidth: 0, flex: 1 },
        children: [
          jsxs13("div", {
            style: { display: "flex", alignItems: "center", gap: "6px", minWidth: 0 },
            children: [
              jsx13("span", {
                style: {
                  fontSize: "13px",
                  fontWeight: 500,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap"
                },
                children: game.title
              }),
              game.favorite ? jsx13(Codicon7, { name: "star-full", title: t("library.favorite") }) : null
            ]
          }),
          jsxs13("div", {
            style: { display: "flex", gap: "4px", flexWrap: "wrap" },
            children: [
              status ? jsx13(Badge6, { variant: "secondary", children: t(`status.${status}`) }) : null,
              community ? jsx13(Badge6, {
                variant: "outline",
                children: t("library.community", { value: community })
              }) : null
            ]
          })
        ]
      }),
      game.rating !== null && game.rating !== void 0 ? jsx13("span", {
        style: { fontSize: "12px", fontWeight: 600, color: "var(--muted-foreground)" },
        children: t("library.card_rating", { value: game.rating })
      }) : null
    ]
  });
}

// desktop/src/components/Pagination.js
import { Button as Button7 } from "@hermes/plugin-sdk";
import { jsx as jsx14, jsxs as jsxs14 } from "react/jsx-runtime";
function Pagination({ limit, offset, onChange, t, total }) {
  const { from, to } = pageLabel(offset, limit, total);
  const prev = Math.max(0, offset - limit);
  const next = offset + limit;
  return jsxs14("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      flexWrap: "wrap",
      padding: "14px 0 4px"
    },
    children: [
      jsxs14("span", {
        style: { fontSize: "11px", color: "var(--muted-foreground)" },
        children: [t("library.page_size"), " "]
      }),
      jsx14("select", {
        value: limit,
        "aria-label": t("library.page_size"),
        onChange: (event) => onChange({ limit: Number(event.target.value), offset: 0 }),
        style: selectStyle,
        children: PAGE_SIZES.map((size) => jsx14("option", { value: size, children: size }, size))
      }),
      jsx14("div", { style: { flex: 1 } }),
      jsx14("span", {
        style: { fontSize: "11px", color: "var(--muted-foreground)" },
        children: t("library.results", { from, to, total })
      }),
      jsx14(Button7, {
        variant: "secondary",
        size: "xs",
        disabled: offset <= 0,
        onClick: () => onChange({ offset: prev }),
        children: t("library.prev")
      }),
      jsx14(Button7, {
        variant: "secondary",
        size: "xs",
        disabled: next >= total,
        onClick: () => onChange({ offset: next }),
        children: t("library.next")
      }),
      next < total ? jsx14(Button7, {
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
  Button as Button8,
  Codicon as Codicon8,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  SegmentedControl
} from "@hermes/plugin-sdk";
import { jsx as jsx15, jsxs as jsxs15 } from "react/jsx-runtime";
function Toolbar({ filters, onChange, onOpenFilters, onViewChange, t, total, view }) {
  const chips = filterChips(filters, t);
  const options = sortOptions();
  const clear = (key) => {
    if (key === "section") onChange({ section: "all" });
    if (key === "rating") onChange({ rating: null });
    if (key === "favorites") onChange({ favorites: false });
    if (key === "q") onChange({ q: "" });
  };
  return jsxs15("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      flexWrap: "wrap",
      padding: "4px 0 10px"
    },
    children: [
      jsx15(Button8, {
        variant: "ghost",
        size: "xs",
        onClick: onOpenFilters,
        children: [jsx15(Codicon8, { name: "filter" }), jsx15("span", { children: t("filters.show") })]
      }),
      ...chips.map(
        (chip) => jsxs15(
          "button",
          {
            type: "button",
            onClick: () => clear(chip.key),
            style: chipStyle,
            children: [jsx15("span", { children: chip.label }), jsx15(Codicon8, { name: "close" })]
          },
          chip.key
        )
      ),
      chips.length ? jsx15(Button8, {
        variant: "text",
        size: "xs",
        onClick: () => onChange({ section: "all", rating: null, favorites: false, q: "", offset: 0 }),
        children: t("filters.clear")
      }) : null,
      jsx15("div", { style: { flex: 1 } }),
      jsx15("span", {
        style: { fontSize: "11px", color: "var(--muted-foreground)" },
        children: String(total ?? 0)
      }),
      jsx15(DropdownMenu, {
        children: [
          jsx15(DropdownMenuTrigger, {
            asChild: true,
            children: jsx15(Button8, {
              variant: "secondary",
              size: "xs",
              children: [
                jsx15(Codicon8, { name: "sort-precedence" }),
                jsx15("span", { children: t(`sort.${filters.sort}`) })
              ]
            })
          }),
          jsx15(DropdownMenuContent, {
            align: "end",
            children: options.map(
              (option) => jsx15(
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
      jsx15(SegmentedControl, {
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
  const t = makeT(usePluginI18n2(ID));
  const api = getApi();
  const storage = ctx?.storage;
  const [filters, setFilters] = useState3(() => ({
    ...defaultFilters(config),
    ...loadPrefs(storage)
  }));
  const [drawer, setDrawer] = useState3(false);
  const [narrow, setNarrow] = useState3(false);
  useEffect2(() => {
    const onResize = () => setNarrow(typeof window !== "undefined" && window.innerWidth < 900);
    onResize();
    if (typeof window === "undefined") return void 0;
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  useEffect2(() => {
    setFilters(
      (current) => current.q === query ? current : { ...current, q: query ?? "", offset: 0 }
    );
  }, [query]);
  const update = useCallback3((patch) => {
    setFilters((current) => {
      const next = { ...current, ...patch };
      if (!("offset" in patch)) next.offset = 0;
      return next;
    });
  }, []);
  useEffect2(() => {
    savePrefs(storage, filters);
  }, [filters, storage]);
  const overview = useQuery2({
    queryKey: [ID, "overview"],
    queryFn: () => api.overview(),
    staleTime: 3e4
  });
  const games = useQuery2({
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
  const meta = useQuery2({
    queryKey: [ID, "meta", slugs.join(",")],
    queryFn: () => api.meta(slugs),
    enabled: slugs.length > 0,
    staleTime: 10 * 6e4
  });
  const clear = () => update({ section: "all", rating: null, favorites: false, q: "", offset: 0 });
  if (games.error) {
    return jsx16(ErrorView, { error: games.error, onRetry: () => games.refetch?.(), t });
  }
  const total = games.data?.total ?? 0;
  const libraryTotal = overview.data?.total ?? 0;
  const loading = games.isPending;
  const cardWidth = Number(config?.appearance?.cardWidth ?? 150);
  const sidebar = jsx16(FilterSidebar, {
    filters,
    onChange: update,
    sections: overview.data?.sections,
    t
  });
  return jsxs16("div", {
    style: {
      display: "grid",
      gridTemplateColumns: narrow ? "1fr" : "200px 1fr",
      gap: "20px",
      minHeight: 0,
      padding: "0 20px 24px"
    },
    children: [
      narrow ? null : sidebar,
      jsxs16("div", {
        style: { minWidth: 0 },
        children: [
          jsx16(Toolbar, {
            filters,
            onChange: update,
            onOpenFilters: () => setDrawer((open) => !open),
            onViewChange: (view) => update({ view }),
            t,
            total,
            view: filters.view
          }),
          narrow && drawer ? jsxs16("div", {
            style: {
              border: "1px solid var(--border)",
              borderRadius: "6px",
              padding: "10px",
              marginBottom: "10px",
              position: "relative"
            },
            children: [
              jsx16(Button9, {
                variant: "ghost",
                size: "icon-xs",
                "aria-label": t("filters.clear"),
                onClick: () => setDrawer(false),
                style: { position: "absolute", top: "6px", right: "6px" },
                children: jsx16(Codicon9, { name: "close" })
              }),
              sidebar
            ]
          }) : null,
          body(),
          total ? jsx16(Pagination, {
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
      return jsx16(EmptyLibrary, {
        variant: libraryTotal > 0 || filters.q ? "no-match" : "empty",
        onClear: clear,
        t
      });
    }
    if (filters.view === "list") {
      return jsx16("div", {
        style: { display: "grid", gap: "2px" },
        children: items.map(
          (game) => jsx16(GameRow, { game, meta: meta.data, onOpen, t }, game.slug)
        )
      });
    }
    return jsx16("div", {
      style: {
        display: "grid",
        gap: "12px",
        gridTemplateColumns: `repeat(auto-fill, minmax(${cardWidth}px, 1fr))`
      },
      children: items.map((game) => jsx16(GameCard, { game, meta: meta.data, onOpen, t }, game.slug))
    });
  }
  function skeletons(width) {
    return jsx16("div", {
      "aria-label": t("a11y.loading"),
      style: {
        display: "grid",
        gap: "12px",
        gridTemplateColumns: `repeat(auto-fill, minmax(${width}px, 1fr))`
      },
      children: Array.from({ length: 12 }, (_, index) => jsx16(GameCardSkeleton, {}, index))
    });
  }
}

// desktop/src/pages/StatsPage.js
import { Badge as Badge7, Codicon as Codicon10, EmptyState as EmptyState2, usePluginI18n as usePluginI18n3, useQuery as useQuery3 } from "@hermes/plugin-sdk";
import { jsx as jsx21, jsxs as jsxs21 } from "react/jsx-runtime";

// desktop/src/components/charts/BarChart.js
import { jsx as jsx17, jsxs as jsxs17 } from "react/jsx-runtime";

// desktop/src/lib/charts.js
function donutSegments(partition) {
  const items = (partition ?? []).filter((item) => Number(item.count) > 0);
  const total = items.reduce((sum, item) => sum + Number(item.count), 0);
  if (!total) return [];
  let offset = 0;
  return items.map((item) => {
    const pct = round(Number(item.count) / total * 100);
    const segment = { id: item.id, count: Number(item.count), pct, offset };
    offset = round(offset + pct);
    return segment;
  });
}
function barScale(values) {
  const numbers = (values ?? []).map((value) => Number(value) || 0);
  const max = Math.max(1, ...numbers);
  return { max, bars: numbers.map((value) => value / max) };
}
function round(value) {
  return Math.round(value * 10) / 10;
}

// desktop/src/components/charts/BarChart.js
function BarChart({ items }) {
  const { bars } = barScale(items.map((item) => item.value));
  return jsx17("div", {
    style: { display: "grid", gap: "5px" },
    children: items.map(
      (item, index) => jsxs17(
        "div",
        {
          style: {
            display: "grid",
            gridTemplateColumns: "110px 1fr 34px",
            gap: "6px",
            alignItems: "center"
          },
          children: [
            jsx17("span", {
              style: {
                fontSize: "11px",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap"
              },
              title: item.label,
              children: item.label
            }),
            jsx17("div", {
              style: { height: "8px", borderRadius: "4px", background: "var(--muted)" },
              children: jsx17("div", {
                style: {
                  width: `${Math.round(bars[index] * 100)}%`,
                  height: "100%",
                  borderRadius: "4px",
                  background: item.color ?? "var(--primary)"
                }
              })
            }),
            jsx17("span", {
              style: { fontSize: "11px", color: "var(--muted-foreground)", textAlign: "right" },
              children: item.value
            })
          ]
        },
        item.key ?? item.label
      )
    )
  });
}

// desktop/src/components/charts/Donut.js
import { jsx as jsx18, jsxs as jsxs18 } from "react/jsx-runtime";
var PALETTE = [
  "var(--chart-1, #4e79a7)",
  "var(--chart-2, #f28e2b)",
  "var(--chart-3, #59a14f)",
  "var(--chart-4, #e15759)",
  "var(--chart-5, #b07aa1)",
  "var(--chart-6, #76b7b2)"
];
function Donut({ labels, segments, size = 148 }) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((sum, item) => sum + item.count, 0);
  return jsxs18("figure", {
    style: { display: "flex", gap: "14px", alignItems: "center", margin: 0, flexWrap: "wrap" },
    children: [
      jsxs18("svg", {
        width: size,
        height: size,
        viewBox: "0 0 120 120",
        role: "img",
        "aria-label": labels.aria,
        children: [
          jsx18("circle", {
            cx: 60,
            cy: 60,
            r: radius,
            fill: "none",
            stroke: "var(--muted)",
            strokeWidth: 14
          }),
          ...segments.map(
            (segment, index) => jsx18(
              "circle",
              {
                cx: 60,
                cy: 60,
                r: radius,
                fill: "none",
                stroke: PALETTE[index % PALETTE.length],
                strokeWidth: 14,
                strokeDasharray: `${segment.pct / 100 * circumference} ${circumference}`,
                strokeDashoffset: `${-(segment.offset / 100) * circumference}`,
                transform: "rotate(-90 60 60)"
              },
              segment.id
            )
          ),
          jsx18("text", {
            x: 60,
            y: 58,
            textAnchor: "middle",
            fontSize: "16",
            fontWeight: "600",
            fill: "var(--foreground)",
            children: total
          }),
          jsx18("text", {
            x: 60,
            y: 72,
            textAnchor: "middle",
            fontSize: "8",
            fill: "var(--muted-foreground)",
            children: labels.total
          })
        ]
      }),
      jsx18("figcaption", {
        style: { display: "grid", gap: "3px", fontSize: "11px" },
        children: segments.map(
          (segment, index) => jsxs18(
            "div",
            {
              style: { display: "flex", alignItems: "center", gap: "6px" },
              children: [
                jsx18("span", {
                  style: {
                    width: "8px",
                    height: "8px",
                    borderRadius: "2px",
                    background: PALETTE[index % PALETTE.length],
                    flex: "none"
                  }
                }),
                jsx18("span", { children: labels.byId[segment.id] ?? segment.id }),
                jsx18("span", {
                  style: { color: "var(--muted-foreground)" },
                  children: `${segment.count} \xB7 ${segment.pct}%`
                })
              ]
            },
            segment.id
          )
        )
      })
    ]
  });
}

// desktop/src/components/charts/Histogram.js
import { jsx as jsx19, jsxs as jsxs19 } from "react/jsx-runtime";
function Histogram({ items, label }) {
  const values = items.map((item) => item.count);
  const { max } = barScale(values);
  const height = 72;
  return jsx19("figure", {
    style: { margin: 0 },
    children: jsxs19("div", {
      style: {
        display: "flex",
        alignItems: "flex-end",
        gap: "4px",
        height: `${height + 18}px`,
        borderBottom: "1px solid var(--border)",
        paddingBottom: "2px"
      },
      role: "img",
      "aria-label": label,
      children: items.map(
        (item) => jsxs19(
          "div",
          {
            style: { display: "grid", gap: "2px", justifyItems: "center", flex: 1 },
            children: [
              jsx19("div", {
                title: `${item.rating}: ${item.count}`,
                style: {
                  width: "100%",
                  height: `${Math.round(item.count / max * height)}px`,
                  minHeight: item.count ? "2px" : "0",
                  borderRadius: "2px 2px 0 0",
                  background: "var(--primary)",
                  opacity: 0.85
                }
              }),
              jsx19("span", {
                style: { fontSize: "9px", color: "var(--muted-foreground)" },
                children: item.rating === "unrated" ? "\u2014" : item.rating
              })
            ]
          },
          item.rating
        )
      )
    })
  });
}

// desktop/src/components/charts/StatTile.js
import { jsx as jsx20, jsxs as jsxs20 } from "react/jsx-runtime";
function StatTile({ hint, label, value }) {
  return jsxs20("div", {
    style: {
      display: "grid",
      gap: "2px",
      padding: "10px 12px",
      border: "1px solid var(--border)",
      borderRadius: "6px",
      minWidth: "96px"
    },
    children: [
      jsx20("span", {
        style: { fontSize: "11px", color: "var(--muted-foreground)" },
        children: label
      }),
      jsx20("span", {
        style: { fontSize: "20px", fontWeight: 600, lineHeight: 1.1 },
        children: value
      }),
      hint ? jsx20("span", {
        style: { fontSize: "10px", color: "var(--muted-foreground)" },
        children: hint
      }) : null
    ]
  });
}

// desktop/src/pages/StatsPage.js
function StatsPage({ onOpenGame }) {
  const t = makeT(usePluginI18n3(ID));
  const api = getApi();
  const stats = useQuery3({
    queryKey: [ID, "stats"],
    queryFn: () => api.stats(),
    staleTime: 3e4
  });
  if (stats.error) {
    return jsx21(ErrorView, {
      error: stats.error,
      onRetry: () => stats.refetch?.(),
      t,
      titleKey: "stats.error_title"
    });
  }
  if (stats.isPending) {
    return jsx21("div", {
      style: { padding: "32px 20px", color: "var(--muted-foreground)", fontSize: "12px" },
      children: t("app.loading")
    });
  }
  const data = stats.data ?? {};
  const totals = data.totals ?? {};
  if (!totals.total) {
    return jsx21("div", {
      style: { padding: "32px 20px" },
      children: jsx21(EmptyState2, {
        title: t("stats.empty"),
        description: t("stats.empty_body"),
        icon: jsx21(Codicon10, { name: "graph" })
      })
    });
  }
  const dropped = (data.status_partition ?? []).find((item) => item.id === "dropped")?.count ?? 0;
  const segments = donutSegments(data.status_partition);
  const bandItems = [
    { key: "high", label: t("stats.high"), value: data.rating_bands?.high ?? 0 },
    { key: "mid", label: t("stats.mid"), value: data.rating_bands?.mid ?? 0 },
    { key: "low", label: t("stats.low"), value: data.rating_bands?.low ?? 0 }
  ];
  return jsxs21("div", {
    style: { display: "grid", gap: "20px", padding: "0 20px 28px", maxWidth: "1000px" },
    children: [
      jsxs21("div", {
        style: { display: "flex", gap: "8px", flexWrap: "wrap" },
        children: [
          tile("stats.total", totals.total),
          tile("stats.rated", totals.rated, t("stats.unrated", { count: totals.unrated })),
          tile("stats.average", t("stats.avg_rating", { value: totals.average_rating ?? 0 })),
          tile("stats.favorites", totals.favorites),
          tile("stats.completed", totals.completed),
          tile("stats.dropped", dropped)
        ]
      }),
      section(
        "stats.partition",
        jsx21(Donut, {
          segments,
          labels: {
            aria: t("stats.partition"),
            total: t("stats.partition_total"),
            byId: Object.fromEntries(
              (data.status_partition ?? []).map((item) => [item.id, t(`sections.${item.id}`)])
            )
          }
        })
      ),
      section(
        "stats.bands",
        jsx21(BarChart, {
          items: bandItems.map((item) => ({ key: item.key, label: item.label, value: item.value }))
        })
      ),
      section(
        "stats.histogram",
        jsx21(Histogram, { items: data.rating_histogram ?? [], label: t("stats.histogram") })
      ),
      section(
        "stats.genres",
        jsxs21("div", {
          style: { display: "grid", gap: "8px" },
          children: [
            jsx21(BarChart, {
              items: (data.genres ?? []).slice(0, 12).map((item) => ({
                key: item.name,
                label: item.name,
                value: item.count
              }))
            }),
            jsx21("div", {
              style: { fontSize: "11px", color: "var(--muted-foreground)" },
              children: t("stats.coverage", {
                count: data.coverage?.meta ?? 0,
                total: data.coverage?.total ?? totals.total
              })
            })
          ]
        })
      ),
      section("stats.series", seriesTable(data.series ?? [])),
      section("stats.top", topPodium(data.top_games ?? [])),
      section(
        "stats.recent",
        jsx21("div", {
          style: { display: "flex", gap: "4px", flexWrap: "wrap" },
          children: (data.recent ?? []).map(
            (game) => jsx21(Badge7, { variant: "outline", children: game.title }, game.slug)
          )
        })
      ),
      section(
        "stats.lengths",
        jsx21(BarChart, {
          items: (data.lengths ?? []).map((item) => ({
            key: item.id,
            label: t(`stats.${item.id}`),
            value: item.count
          }))
        })
      ),
      section(
        "stats.years",
        jsx21(BarChart, {
          items: (data.years ?? []).slice(0, 12).map((item) => ({
            key: String(item.year),
            label: String(item.year),
            value: item.count
          }))
        })
      ),
      data.dropped?.length ? section(
        "stats.dropped_title",
        jsx21("div", {
          style: { display: "flex", gap: "4px", flexWrap: "wrap" },
          children: data.dropped.map(
            (game) => jsx21(
              "button",
              {
                type: "button",
                onClick: () => onOpenGame?.({ slug: game.slug, title: game.title, id: game.slug }),
                style: {
                  border: "1px solid var(--border)",
                  borderRadius: "4px",
                  background: "transparent",
                  color: "var(--foreground)",
                  fontSize: "11px",
                  padding: "2px 6px",
                  cursor: "pointer"
                },
                children: game.title
              },
              game.slug
            )
          )
        })
      ) : null
    ]
  });
  function tile(labelKey, value, hint) {
    return jsx21(StatTile, { label: t(labelKey), value, hint }, labelKey);
  }
  function section(labelKey, children) {
    return jsxs21(
      "section",
      {
        style: { display: "grid", gap: "8px" },
        children: [
          jsx21("h3", {
            style: {
              margin: 0,
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              color: "var(--muted-foreground)"
            },
            children: t(labelKey)
          }),
          children
        ]
      },
      labelKey
    );
  }
  function seriesTable(rows) {
    if (!rows.length)
      return jsx21("span", {
        style: { fontSize: "12px", color: "var(--muted-foreground)" },
        children: "\u2014"
      });
    return jsx21("div", {
      style: { display: "grid", gap: "4px" },
      children: rows.slice(0, 12).map(
        (row) => jsxs21(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "1fr 48px 48px 60px",
              gap: "6px",
              fontSize: "12px",
              alignItems: "center"
            },
            children: [
              jsx21("span", {
                style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
                children: row.name
              }),
              jsx21("span", { style: { color: "var(--muted-foreground)" }, children: row.count }),
              jsx21("span", { style: { color: "var(--muted-foreground)" }, children: row.completed }),
              jsx21("span", {
                style: { color: "var(--muted-foreground)" },
                children: row.avg ? `${row.avg}/10` : "\u2014"
              })
            ]
          },
          row.name
        )
      )
    });
  }
  function topPodium(games) {
    return jsx21("div", {
      style: {
        display: "grid",
        gap: "8px",
        gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))"
      },
      children: games.slice(0, 6).map(
        (game) => jsxs21(
          "button",
          {
            type: "button",
            onClick: () => onOpenGame?.(game),
            style: {
              display: "grid",
              gap: "4px",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              background: "transparent",
              color: "var(--foreground)",
              padding: "6px",
              cursor: "pointer",
              textAlign: "left"
            },
            children: [
              game.cover ? jsx21("img", {
                src: game.cover,
                alt: "",
                loading: "lazy",
                style: {
                  width: "100%",
                  aspectRatio: "3 / 4",
                  objectFit: "cover",
                  borderRadius: "4px"
                }
              }) : null,
              jsx21("span", {
                style: {
                  fontSize: "11px",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap"
                },
                children: game.title
              }),
              jsx21("span", {
                style: { fontSize: "11px", color: "var(--muted-foreground)" },
                children: t("library.card_rating", { value: game.rating })
              })
            ]
          },
          game.slug
        )
      )
    });
  }
}

// desktop/src/pages/Onboarding.js
import { Badge as Badge8, Button as Button10, Input } from "@hermes/plugin-sdk";
import { useCallback as useCallback4, useEffect as useEffect3, useState as useState4 } from "react";
import { jsx as jsx22, jsxs as jsxs22 } from "react/jsx-runtime";
function Onboarding({ ctx, onDone, step: initialStep, t, username }) {
  const api = getApi();
  const [step, setStep] = useState4(initialStep ?? "connect");
  const [value, setValue] = useState4("");
  const [profile, setProfile] = useState4(null);
  const [busy, setBusy] = useState4(false);
  const [error, setError] = useState4(null);
  const [syncing, setSyncing] = useState4(false);
  const [progress, setProgress] = useState4(null);
  const valid = validateAccountInput(value);
  const connect = useCallback4(async () => {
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
  const startSync = useCallback4(async () => {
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
  useEffect3(() => {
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
    return jsxs22("section", {
      style: screenStyle,
      children: [
        jsx22("h2", { style: titleStyle, children: t("onboarding.sync_title") }),
        jsx22("p", {
          style: mutedStyle,
          children: t("onboarding.sync_body")
        }),
        jsxs22("div", {
          style: cardStyle,
          children: [
            profile?.avatar ? jsx22("img", { src: profile.avatar, alt: "", style: avatarStyle }) : null,
            jsxs22("div", {
              children: [
                jsx22("div", { style: { fontWeight: 600 }, children: profile?.display_name || name }),
                jsx22("div", { style: mutedStyle, children: `@${name}` }),
                total ? jsx22(Badge8, { variant: "secondary", children: String(total) }) : null
              ]
            })
          ]
        }),
        error ? jsx22("p", { role: "alert", style: errorStyle, children: error }) : null,
        syncing ? jsxs22("div", {
          role: "status",
          "aria-live": "polite",
          style: mutedStyle,
          children: [
            jsx22("div", {
              children: progress?.phase ? format(t("library.sync_progress"), { phase: progress.phase }) : t("library.sync_running")
            }),
            progress?.games ? jsx22("div", {
              children: format(t("onboarding.sync_games"), { count: progress.games })
            }) : null
          ]
        }) : null,
        jsxs22("div", {
          style: { display: "flex", gap: "8px" },
          children: [
            jsx22(Button10, {
              onClick: startSync,
              disabled: busy || syncing,
              children: syncing ? t("library.sync_running") : t("onboarding.start_sync")
            }),
            step === "sync" && profile ? jsx22(Button10, {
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
  return jsxs22("section", {
    style: screenStyle,
    children: [
      jsx22("h2", { style: titleStyle, children: t("onboarding.title") }),
      jsx22("p", { style: mutedStyle, children: t("onboarding.body") }),
      jsxs22("form", {
        style: { display: "flex", gap: "8px", width: "100%", maxWidth: "420px" },
        onSubmit: (event) => {
          event.preventDefault();
          connect();
        },
        children: [
          jsx22(Input, {
            value,
            placeholder: t("onboarding.placeholder"),
            "aria-label": t("onboarding.placeholder"),
            onChange: (event) => setValue(event.target.value),
            autoFocus: true
          }),
          jsx22(Button10, {
            type: "submit",
            disabled: !valid || busy,
            children: t("onboarding.connect")
          })
        ]
      }),
      error ? jsx22("p", { role: "alert", style: errorStyle, children: error }) : null,
      jsx22("p", { style: mutedStyle, children: t("onboarding.hint") })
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
  const t = makeT(usePluginI18n4(ID));
  const { locale } = useI18n();
  const api = getApi();
  const [tab, setTab] = useState5("library");
  const [search, setSearch] = useState5("");
  const [debounced, setDebounced] = useState5("");
  const [forceConnect, setForceConnect] = useState5(false);
  const [openGame, setOpenGame] = useState5(null);
  const health = useQuery4({
    queryKey: [ID, "health"],
    queryFn: () => api.health(),
    staleTime: 15e3
  });
  const config = useQuery4({ queryKey: [ID, "config"], queryFn: () => api.config() });
  useEffect4(() => {
    if (health.data) $health.set(health.data);
  }, [health.data]);
  useEffect4(() => {
    if (config.data) $config.set(config.data);
  }, [config.data]);
  useEffect4(() => {
    api.setClientLocale(locale).catch(() => {
    });
  }, [api, locale]);
  useEffect4(() => {
    const id = setTimeout(() => setDebounced(search.trim()), 250);
    return () => clearTimeout(id);
  }, [search]);
  const refresh = useCallback5(async () => {
    await Promise.all([health.refetch?.(), config.refetch?.()]);
    await queryClient.invalidateQueries?.({ queryKey: [ID] });
  }, [health, config]);
  if (health.isPending || config.isPending) {
    return jsxs23("div", {
      style: { display: "grid", gap: "10px", padding: "32px", maxWidth: "720px" },
      children: [
        jsx23(Skeleton2, { style: { height: "28px", width: "220px" } }),
        jsx23(Skeleton2, { style: { height: "120px" } }),
        jsx23(Skeleton2, { style: { height: "120px" } })
      ]
    });
  }
  if (health.error || config.error) {
    return jsxs23("div", {
      style: { padding: "32px" },
      children: [
        jsx23(ErrorState2, {
          title: t("app.error_title"),
          description: String((health.error || config.error)?.message ?? "")
        }),
        jsx23(Button11, { onClick: refresh, children: t("app.retry") })
      ]
    });
  }
  const configured = Boolean(config.data?.account?.username);
  const hasLibrary = Boolean(health.data?.has_library);
  const step = nextOnboardingStep({ configured, hasLibrary });
  if (forceConnect || step !== "ready") {
    return jsx23(Onboarding, {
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
  return jsxs23("div", {
    style: { display: "grid", gridTemplateRows: "auto auto 1fr", height: "100%", minHeight: 0 },
    children: [
      header(),
      jsx23("div", { style: { padding: "0 20px 8px" }, children: banner() }),
      jsx23(ScrollArea2, { style: { minHeight: 0 }, children: content() })
    ]
  });
  function header() {
    return jsxs23("header", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        flexWrap: "wrap",
        padding: "16px 20px 12px"
      },
      children: [
        jsx23(Codicon11, { name: "game" }),
        jsx23("h1", {
          style: { fontSize: "16px", fontWeight: 600, margin: 0 },
          children: t("app.title")
        }),
        jsx23(Badge9, { variant: "secondary", children: config.data?.account?.username }),
        jsx23("span", {
          style: { color: "var(--muted-foreground)", fontSize: "12px" },
          children: t("app.games_total", { count: health.data?.games ?? 0 })
        }),
        jsx23("div", { style: { flex: 1 } }),
        jsx23(SearchField, {
          placeholder: t("app.search"),
          value: search,
          onChange: setSearch,
          onClear: () => setSearch(""),
          "aria-label": t("app.search")
        }),
        jsx23(SegmentedControl2, {
          value: tab,
          onChange: setTab,
          options: TABS.map((item) => ({ id: item.id, label: t(item.labelKey) }))
        }),
        jsx23(Button11, {
          variant: "secondary",
          size: "sm",
          onClick: () => setTab("library"),
          children: t("app.what_to_play")
        }),
        jsx23(DropdownMenu2, {
          children: [
            jsx23(DropdownMenuTrigger2, {
              asChild: true,
              children: jsx23(Button11, {
                variant: "ghost",
                size: "icon-sm",
                "aria-label": t("app.more"),
                children: jsx23(Codicon11, { name: "ellipsis" })
              })
            }),
            jsxs23(DropdownMenuContent2, {
              align: "end",
              children: [
                jsx23(DropdownMenuItem2, { onSelect: syncNow, children: t("app.menu_sync") }),
                jsx23(DropdownMenuItem2, { onSelect: refresh, children: t("app.menu_reload") }),
                jsx23(DropdownMenuSeparator, {}),
                jsx23(DropdownMenuItem2, {
                  onSelect: () => host5.navigate(pluginSettingsHref(ID)),
                  children: t("app.menu_settings")
                }),
                jsx23(DropdownMenuItem2, {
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
    return jsx23(SyncBanner, {
      t,
      stale,
      syncedAt,
      running: false,
      phase: null,
      onRefresh: syncNow
    });
  }
  function content() {
    if (openGame) {
      return jsx23(GamePage, {
        config: config.data,
        ctx,
        game: openGame,
        locale,
        onBack: () => setOpenGame(null),
        onOpenGame: setOpenGame
      });
    }
    if (tab === "stats") {
      return jsx23(StatsPage, { onOpenGame: setOpenGame });
    }
    return jsx23(LibraryPage, {
      config: config.data,
      ctx,
      onOpen: setOpenGame,
      query: debounced
    });
  }
}

// desktop/src/pages/SettingsPage.js
import { usePluginI18n as usePluginI18n5, useQuery as useQuery7, queryClient as queryClient2 } from "@hermes/plugin-sdk";
import { useCallback as useCallback6, useEffect as useEffect5, useRef as useRef2, useState as useState8 } from "react";
import { jsx as jsx30, jsxs as jsxs30 } from "react/jsx-runtime";

// desktop/src/lib/settings.js
var PRESETS = {
  default: { cardWidth: 160, gap: 12, pageSize: 48 },
  compact: { cardWidth: 120, gap: 8, pageSize: 72 },
  large: { cardWidth: 220, gap: 16, pageSize: 36 },
  quiet: { cardWidth: 150, gap: 10, pageSize: 48 }
};
function presetValues(preset) {
  const values = PRESETS[preset];
  return values ? { ...values } : null;
}
var SECTION_IDS = ["account", "appearance", "game", "prices", "data", "about"];
var STORE_REGIONS = [
  "auto",
  "us",
  "gb",
  "de",
  "fr",
  "es",
  "it",
  "pt",
  "br",
  "pl",
  "ru",
  "tr",
  "ua",
  "jp",
  "kr",
  "cn",
  "au",
  "ca"
];
var CURRENCIES = [
  "USD",
  "EUR",
  "GBP",
  "RUB",
  "UAH",
  "TRY",
  "PLN",
  "BRL",
  "JPY",
  "KRW",
  "CNY",
  "AUD",
  "CAD"
];
var PRESET_IDS = ["default", "compact", "large", "quiet", "custom"];
var AUTO_SYNC = ["off", "6h", "daily", "weekly"];
var SUGGEST_SOURCES = ["backlog", "wishlist", "both"];
var PAGE_SIZES2 = [24, 36, 48, 72, 96];
var BLOCK_KEYS = [
  "backloggd",
  "hltb",
  "steam",
  "screenshots",
  "metacritic",
  "similar",
  "series",
  "chatButton"
];
var SORT_IDS = [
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

// desktop/src/pages/settings/AccountSection.js
import { Button as Button12, ConfirmDialog, Input as Input2, ListRow, host as host6 } from "@hermes/plugin-sdk";
import { useState as useState6 } from "react";
import { jsx as jsx24, jsxs as jsxs24 } from "react/jsx-runtime";
function AccountSection({ api, config, t }) {
  const [open, setOpen] = useState6(false);
  const [value, setValue] = useState6("");
  const [error, setError] = useState6(null);
  const account = config?.account ?? {};
  const confirm = async () => {
    const next = value.trim();
    if (!next) return;
    setError(null);
    try {
      await api.setAccount(next);
      await api.clearCache("library");
      await api.sync();
      setOpen(false);
      setValue("");
    } catch (exc) {
      setError(String(exc?.message ?? exc));
    }
  };
  return jsxs24("div", {
    style: { display: "grid", gap: "4px" },
    children: [
      jsx24(ListRow, {
        title: account.username || "\u2014",
        description: account.display_name || t("onboarding.title"),
        action: jsxs24("div", {
          style: { display: "flex", gap: "6px", flexWrap: "wrap" },
          children: [
            account.profile_url ? jsx24(Button12, {
              variant: "secondary",
              size: "xs",
              onClick: () => host6.openExternal(account.profile_url),
              children: t("settings.open_profile")
            }) : null,
            jsx24(Button12, {
              variant: "secondary",
              size: "xs",
              onClick: () => api.sync().catch(() => {
              }),
              children: t("settings.resync")
            }),
            jsx24(Button12, {
              variant: "ghost",
              size: "xs",
              onClick: () => setOpen(true),
              children: t("settings.change_account")
            })
          ]
        })
      }),
      jsx24(ConfirmDialog, {
        open,
        onClose: () => setOpen(false),
        onConfirm: confirm,
        title: t("settings.change_account"),
        description: t("settings.change_account_body"),
        confirmLabel: t("settings.change_account"),
        busyLabel: t("settings.saving"),
        destructive: true,
        children: jsxs24("div", {
          style: { display: "grid", gap: "6px" },
          children: [
            jsx24(Input2, {
              value,
              autoFocus: true,
              placeholder: t("onboarding.placeholder"),
              onChange: (event) => setValue(event.target.value)
            }),
            error ? jsx24("p", {
              style: { color: "var(--destructive)", fontSize: "12px", margin: 0 },
              children: error
            }) : null
          ]
        })
      })
    ]
  });
}

// desktop/src/pages/settings/AppearanceSection.js
import {
  Input as Input3,
  ListRow as ListRow2,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SegmentedControl as SegmentedControl3,
  ToggleRow
} from "@hermes/plugin-sdk";
import { jsx as jsx25, jsxs as jsxs25 } from "react/jsx-runtime";
function AppearanceSection({ config, save, t }) {
  const appearance = config?.appearance ?? {};
  const blocks = config?.blocks ?? {};
  const patch = (values) => save({ appearance: { ...appearance, ...values } });
  const number = (key, lo, hi) => (event) => {
    const value = Number(event.target.value);
    if (!Number.isFinite(value)) return;
    patch({ [key]: Math.max(lo, Math.min(hi, Math.round(value))) });
  };
  const choosePreset = (preset) => {
    const values = presetValues(preset);
    patch(values ? { preset, ...values } : { preset });
  };
  return jsxs25("div", {
    style: { display: "grid", gap: "2px" },
    children: [
      jsx25(ListRow2, {
        title: t("settings.preset"),
        action: jsx25(SegmentedControl3, {
          value: appearance.preset ?? "default",
          onChange: choosePreset,
          options: PRESET_IDS.map((id) => ({ id, label: t(`settings.preset_${id}`) }))
        })
      }),
      jsx25(ListRow2, {
        title: t("settings.card_width"),
        action: jsx25(Input3, {
          type: "number",
          min: 120,
          max: 240,
          value: appearance.cardWidth ?? 160,
          onChange: number("cardWidth", 120, 240),
          style: { width: "90px" }
        })
      }),
      jsx25(ListRow2, {
        title: t("settings.gap"),
        action: jsx25(Input3, {
          type: "number",
          min: 0,
          max: 32,
          value: appearance.gap ?? 12,
          onChange: number("gap", 0, 32),
          style: { width: "90px" }
        })
      }),
      jsx25(ListRow2, {
        title: t("settings.page_size"),
        action: select(
          String(appearance.pageSize ?? 48),
          PAGE_SIZES2.map((size) => [String(size), String(size)]),
          (value) => patch({ pageSize: Number(value) })
        )
      }),
      jsx25(ListRow2, {
        title: t("settings.default_sort"),
        action: select(
          appearance.defaultSort ?? "played",
          SORT_IDS.map((id) => [id, t(`sort.${id}`)]),
          (value) => patch({ defaultSort: value })
        )
      }),
      jsx25(ListRow2, {
        title: t("settings.default_view"),
        action: jsx25(SegmentedControl3, {
          value: appearance.defaultView ?? "grid",
          onChange: (value) => patch({ defaultView: value }),
          options: [
            { id: "grid", label: t("library.view_grid") },
            { id: "list", label: t("library.view_list") }
          ]
        })
      }),
      jsx25(ToggleRow, {
        label: t("settings.chat_button"),
        checked: blocks.chatButton !== false,
        onChange: (checked) => save({ blocks: { ...blocks, chatButton: checked } })
      })
    ]
  });
}
function select(value, options, onChange) {
  return jsxs25(Select, {
    value,
    onValueChange: onChange,
    children: [
      jsx25(SelectTrigger, { style: { minWidth: "150px" }, children: jsx25(SelectValue, {}) }),
      jsx25(SelectContent, {
        children: options.map(([id, label]) => jsx25(SelectItem, { value: id, children: label }, id))
      })
    ]
  });
}

// desktop/src/pages/settings/AboutSection.js
import { Button as Button13, ListRow as ListRow3, host as host7, useQuery as useQuery5 } from "@hermes/plugin-sdk";
import { jsx as jsx26, jsxs as jsxs26 } from "react/jsx-runtime";
var REPO = "https://github.com/NemoKing1210/hermes-backloggd";
function AboutSection({ api, t }) {
  const diagnostics = useQuery5({
    queryKey: [ID, "diagnostics"],
    queryFn: () => api.diagnostics(),
    staleTime: 3e4
  });
  const data = diagnostics.data;
  return jsxs26("div", {
    style: { display: "grid", gap: "2px" },
    children: [
      jsx26(ListRow3, {
        title: t("settings.version", { version: data?.version ?? "\u2014" }),
        description: t("settings.license"),
        action: jsx26(Button13, {
          variant: "secondary",
          size: "xs",
          onClick: () => host7.openExternal(REPO),
          children: t("settings.repo")
        })
      }),
      jsx26(ListRow3, {
        title: t("settings.data_path", { path: data?.data_dir ?? "\u2014" })
      }),
      jsx26(ListRow3, {
        title: t("settings.diagnostics"),
        below: jsx26("pre", {
          style: {
            margin: 0,
            padding: "8px",
            borderRadius: "6px",
            background: "var(--muted)",
            fontSize: "10px",
            overflow: "auto",
            maxHeight: "220px"
          },
          children: JSON.stringify(data ?? {}, null, 2)
        })
      })
    ]
  });
}

// desktop/src/pages/settings/DataSection.js
import { Button as Button14, ConfirmDialog as ConfirmDialog2, Input as Input4, ListRow as ListRow4, useQuery as useQuery6 } from "@hermes/plugin-sdk";
import { useState as useState7 } from "react";
import { jsx as jsx27, jsxs as jsxs27 } from "react/jsx-runtime";
var CACHE_KINDS = [
  ["library", "settings.clear_library"],
  ["meta", "settings.clear_meta"],
  ["steam", "settings.clear_steam"],
  ["hltb", "settings.clear_hltb"],
  ["all", "settings.clear_all"]
];
function DataSection({ api, config, save, t }) {
  const data = config?.data ?? {};
  const [confirm, setConfirm] = useState7(null);
  const diagnostics = useQuery6({
    queryKey: [ID, "diagnostics"],
    queryFn: () => api.diagnostics(),
    staleTime: 3e4
  });
  const patch = (values) => save({ data: { ...data, ...values } });
  const number = (key, lo, hi) => (event) => {
    const value = Number(event.target.value);
    if (!Number.isFinite(value)) return;
    patch({ [key]: Math.max(lo, Math.min(hi, Math.round(value))) });
  };
  const legacy = diagnostics.data?.legacy_plugin;
  return jsxs27("div", {
    style: { display: "grid", gap: "2px" },
    children: [
      jsx27(ListRow4, {
        title: t("settings.auto_sync"),
        action: select(
          data.autoSync ?? "daily",
          AUTO_SYNC.map((id) => [id, t(`settings.auto_${id}`)]),
          (value) => patch({ autoSync: value })
        )
      }),
      jsx27(ListRow4, {
        title: t("settings.stale_hours"),
        action: jsx27(Input4, {
          type: "number",
          min: 1,
          max: 8760,
          value: data.staleAfterHours ?? 168,
          onChange: number("staleAfterHours", 1, 8760),
          style: { width: "90px" }
        })
      }),
      jsx27(ListRow4, {
        title: t("settings.meta_batch"),
        action: jsx27(Input4, {
          type: "number",
          min: 1,
          max: 48,
          value: data.metaBatch ?? 24,
          onChange: number("metaBatch", 1, 48),
          style: { width: "90px" }
        })
      }),
      jsxs27(ListRow4, {
        title: t("settings.cache"),
        action: jsxs27("div", {
          style: { display: "flex", gap: "4px", flexWrap: "wrap" },
          children: CACHE_KINDS.map(
            ([kind, labelKey]) => jsx27(
              Button14,
              {
                variant: "secondary",
                size: "xs",
                onClick: () => setConfirm(kind),
                children: t(labelKey)
              },
              kind
            )
          )
        })
      }),
      jsx27(ListRow4, {
        title: t("settings.export_json"),
        action: jsxs27("div", {
          style: { display: "flex", gap: "4px" },
          children: [
            jsx27(Button14, {
              variant: "secondary",
              size: "xs",
              onClick: () => window.open(api.exportUrl("json"), "_blank", "noopener,noreferrer"),
              children: "JSON"
            }),
            jsx27(Button14, {
              variant: "secondary",
              size: "xs",
              onClick: () => window.open(api.exportUrl("csv"), "_blank", "noopener,noreferrer"),
              children: "CSV"
            })
          ]
        })
      }),
      legacy?.present ? jsx27("p", {
        role: "status",
        style: { fontSize: "12px", color: "var(--muted-foreground)", margin: "8px 0 0" },
        children: t("settings.legacy", { path: legacy.path })
      }) : null,
      jsx27(ConfirmDialog2, {
        open: confirm !== null,
        onClose: () => setConfirm(null),
        onConfirm: async () => {
          await api.clearCache(confirm);
          setConfirm(null);
        },
        title: t("settings.confirm_clear", { kind: confirm ?? "" }),
        description: t("settings.confirm_clear_body"),
        confirmLabel: t("settings.clear"),
        destructive: true
      })
    ]
  });
}

// desktop/src/pages/settings/GamePageSection.js
import { Input as Input5, ListRow as ListRow5, ToggleRow as ToggleRow2 } from "@hermes/plugin-sdk";
import { jsx as jsx28, jsxs as jsxs28 } from "react/jsx-runtime";
var BLOCK_LABELS = {
  backloggd: "blocks.backloggd",
  hltb: "blocks.hltb",
  steam: "blocks.steam",
  screenshots: "blocks.screenshots",
  metacritic: "blocks.metacritic",
  similar: "blocks.similar",
  series: "blocks.series"
};
function GamePageSection({ config, save, t }) {
  const blocks = config?.blocks ?? {};
  const similar = config?.similar ?? {};
  const suggest = config?.suggest ?? {};
  const setBlock = (key, checked) => save({ blocks: { ...blocks, [key]: checked } });
  const setSimilar = (key, value) => save({
    similar: { ...similar, [key]: Math.max(1, Math.min(key === "limit" ? 24 : 100, value)) }
  });
  const setSuggest = (values) => save({ suggest: { ...suggest, ...values } });
  return jsxs28("div", {
    style: { display: "grid", gap: "2px" },
    children: [
      ...BLOCK_KEYS.filter((key) => BLOCK_LABELS[key]).map(
        (key) => jsx28(
          ToggleRow2,
          {
            label: t(BLOCK_LABELS[key]),
            checked: blocks[key] !== false,
            onChange: (checked) => setBlock(key, checked)
          },
          key
        )
      ),
      jsx28(ListRow5, {
        title: t("settings.similar_limit"),
        action: jsx28(Input5, {
          type: "number",
          min: 1,
          max: 24,
          value: similar.limit ?? 8,
          onChange: (event) => setSimilar("limit", Number(event.target.value)),
          style: { width: "90px" }
        })
      }),
      jsx28(ListRow5, {
        title: t("settings.similar_min"),
        action: jsx28(Input5, {
          type: "number",
          min: 1,
          max: 100,
          value: similar.minScore ?? 10,
          onChange: (event) => setSimilar("minScore", Number(event.target.value)),
          style: { width: "90px" }
        })
      }),
      jsx28(ListRow5, {
        title: t("settings.suggest_source"),
        action: select(
          suggest.source ?? "both",
          SUGGEST_SOURCES.map((id) => [id, t(`settings.source_${id}`)]),
          (value) => setSuggest({ source: value })
        )
      }),
      jsx28(ListRow5, {
        title: t("settings.suggest_limit"),
        action: jsx28(Input5, {
          type: "number",
          min: 1,
          max: 10,
          value: suggest.limit ?? 5,
          onChange: (event) => setSuggest({ limit: Number(event.target.value) }),
          style: { width: "90px" }
        })
      })
    ]
  });
}

// desktop/src/pages/settings/PricesSection.js
import { ListRow as ListRow6, ToggleRow as ToggleRow3 } from "@hermes/plugin-sdk";
import { jsx as jsx29, jsxs as jsxs29 } from "react/jsx-runtime";
var LANGUAGES = ["en", "ru", "es", "pt", "de", "fr", "it", "uk", "tr", "zh", "ja", "ko", "ar"];
function PricesSection({ config, save, t }) {
  const prices = config?.prices ?? {};
  const patch = (values) => save({ prices: { ...prices, ...values } });
  return jsxs29("div", {
    style: { display: "grid", gap: "2px" },
    children: [
      jsx29(ToggleRow3, {
        label: t("settings.show_native"),
        checked: prices.showNative !== false,
        onChange: (checked) => patch({ showNative: checked })
      }),
      jsx29(ListRow6, {
        title: t("settings.store_region"),
        action: select(
          prices.storeRegion ?? "auto",
          STORE_REGIONS.map((id) => [
            id,
            id === "auto" ? t("settings.language_auto") : id.toUpperCase()
          ]),
          (value) => patch({ storeRegion: value })
        )
      }),
      jsx29(ListRow6, {
        title: t("settings.store_language"),
        action: select(
          prices.storeLanguage ?? "auto",
          [["auto", t("settings.language_auto")], ...LANGUAGES.map((id) => [id, id])],
          (value) => patch({ storeLanguage: value })
        )
      }),
      jsx29(ToggleRow3, {
        label: t("settings.convert"),
        checked: Boolean(prices.convert),
        onChange: (checked) => patch({ convert: checked })
      }),
      jsx29(ListRow6, {
        title: t("settings.currency"),
        action: select(
          prices.currency ?? "USD",
          CURRENCIES.map((id) => [id, id]),
          (value) => patch({ currency: value })
        )
      })
    ]
  });
}

// desktop/src/pages/SettingsPage.js
var TITLES = {
  account: "settings.account",
  appearance: "settings.appearance",
  game: "settings.game",
  prices: "settings.prices",
  data: "settings.data",
  about: "settings.about"
};
function mergeDeep(base, patch) {
  const result = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    const previous = result[key];
    result[key] = previous && typeof previous === "object" && value && typeof value === "object" ? mergeDeep(previous, value) : value;
  }
  return result;
}
function SettingsPage({ section = "account" }) {
  const t = makeT(usePluginI18n5(ID));
  const api = getApi();
  const config = useQuery7({ queryKey: [ID, "config"], queryFn: () => api.config() });
  const pending = useRef2({});
  const timer = useRef2(null);
  const [status, setStatus] = useState8("idle");
  const flush = useCallback6(async () => {
    const patch = pending.current;
    pending.current = {};
    if (!Object.keys(patch).length) return;
    try {
      const updated = await api.saveConfig(patch);
      queryClient2.setQueryData?.([ID, "config"], updated);
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  }, [api]);
  const save = useCallback6(
    (patch) => {
      pending.current = mergeDeep(pending.current, patch);
      setStatus("saving");
      clearTimeout(timer.current);
      timer.current = setTimeout(flush, 400);
    },
    [flush]
  );
  useEffect5(() => {
    return () => {
      clearTimeout(timer.current);
      if (Object.keys(pending.current).length) flush();
    };
  }, [flush]);
  if (config.error) {
    return jsx30(ErrorView, { error: config.error, onRetry: () => config.refetch?.(), t });
  }
  return jsxs30("div", {
    style: { display: "grid", gap: "10px", padding: "4px 0 24px" },
    children: [
      status !== "idle" ? jsx30("div", {
        role: "status",
        "aria-live": "polite",
        style: {
          fontSize: "11px",
          color: status === "error" ? "var(--destructive)" : "var(--muted-foreground)"
        },
        children: status === "error" ? t("settings.save_failed") : status === "saving" ? t("settings.saving") : t("settings.saved")
      }) : null,
      body()
    ]
  });
  function body() {
    if (config.isPending) {
      return jsx30("div", {
        style: { fontSize: "12px", color: "var(--muted-foreground)" },
        children: t("app.loading")
      });
    }
    const shared = { api, config: config.data, save, t };
    if (section === "appearance") return jsx30(AppearanceSection, shared);
    if (section === "game") return jsx30(GamePageSection, shared);
    if (section === "prices") return jsx30(PricesSection, shared);
    if (section === "data") return jsx30(DataSection, shared);
    if (section === "about") return jsx30(AboutSection, { api, t });
    return jsx30(AccountSection, shared);
  }
}
function settingsPage(ctx, pick) {
  return {
    id: "settings",
    title: pick("settings.title", "Backloggd"),
    icon: "game",
    order: 41,
    render: () => jsx30(SettingsPage, { section: "account" }),
    children: SECTION_IDS.map((id) => ({
      id,
      title: pick(TITLES[id], id),
      render: () => jsx30(SettingsPage, { section: id })
    }))
  };
}

// desktop/src/index.js
function ComposerButton({ label }) {
  const config = useValue($config);
  if (config?.blocks?.chatButton === false) return null;
  return jsx31(Button15, {
    variant: "ghost",
    size: "icon-sm",
    "aria-label": label,
    title: label,
    onClick: () => host8.navigate(PAGE_PATH),
    children: jsx31(Codicon12, { name: "game" })
  });
}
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
      render: () => jsx31(App, { ctx })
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
        run: () => host8.navigate(PAGE_PATH)
      }
    },
    {
      id: "suggest",
      area: PALETTE_AREA,
      data: {
        id: "hermes-backloggd.suggest",
        label: pick("palette.suggest", "Games: what to play"),
        keywords: ["suggest", "play"],
        run: () => host8.navigate(PAGE_PATH)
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
        run: () => host8.navigate("/settings?tab=plugins&plugin=hermes-backloggd")
      }
    },
    {
      id: "composer",
      area: COMPOSER_AREAS.actions,
      render: () => jsx31(ComposerButton, { label: pick("composer.games", "Games") })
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
      disposeSettings = ctx.registerSettingsPage?.(settingsPage(ctx, translate(ctx)));
    };
    contribute();
    ctx.i18n?.onLocaleChange?.(contribute);
  }
};
export {
  index_default as default
};
