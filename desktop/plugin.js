// desktop/src/index.js
import {
  Button as Button17,
  Codicon as Codicon10,
  COMPOSER_AREAS,
  PALETTE_AREA,
  ROUTES_AREA,
  SIDEBAR_NAV_AREA,
  host as host8,
  useValue
} from "@hermes/plugin-sdk";
import { jsx as jsx39 } from "react/jsx-runtime";

// desktop/src/styles.css
var styles_default = "/* Hermes Backloggd \u2014 desktop surfaces.\n   Every colour, stroke and surface comes from the app's theme tokens, so the\n   plugin follows light/dark and custom themes. Disk plugins are not scanned by\n   Tailwind; this file is bundled into plugin.js and injected at register time. */\n\n.hg-page {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n  overflow: hidden;\n  background: var(--ui-surface-background);\n  color: var(--ui-text-primary);\n  container-type: inline-size;\n}\n\n.hg-body {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-height: 0;\n}\n\n.hg-scroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n\n.hg-content {\n  padding: 12px 16px 24px;\n}\n\n.hg-stack {\n  display: grid;\n  gap: 16px;\n}\n\n.hg-stack--sm {\n  gap: 8px;\n}\n\n.hg-stack--xs {\n  gap: 4px;\n}\n\n.hg-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.hg-row--wrap {\n  flex-wrap: wrap;\n}\n\n.hg-grow {\n  flex: 1;\n  min-width: 0;\n}\n\n.hg-label {\n  margin: 0;\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--ui-text-quaternary);\n}\n\n.hg-note {\n  margin: 0;\n  font-size: 12px;\n  color: var(--ui-text-tertiary);\n}\n\n.hg-error {\n  margin: 0;\n  font-size: 13px;\n  color: var(--dt-destructive);\n}\n\n.hg-num {\n  font-variant-numeric: tabular-nums;\n}\n\n/* ---- page header cluster ------------------------------------------------ */\n\n/* The host paints page-owned controls inside a tab slot capped at 12rem,\n   which clips a real header. While a page route shows the band belongs to\n   the page, so let that one slot span it. */\n[data-panel-page-header] > [data-slot='pane-tab'] {\n  flex: 1 1 auto;\n  max-width: none;\n}\n\n.hg-page-header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  padding: 0 8px;\n  color: var(--ui-text-secondary);\n  container-type: inline-size;\n}\n\n.hg-page-header--inline {\n  height: auto;\n  flex-shrink: 0;\n  padding: 6px 16px;\n  border-bottom: 1px solid var(--ui-stroke-secondary);\n}\n\n.hg-page-header__icon {\n  display: flex;\n  flex-shrink: 0;\n  color: var(--ui-text-tertiary);\n}\n\n.hg-page-header__title {\n  min-width: 0;\n  overflow: hidden;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--ui-text-primary);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* ---- toolbar and banner ------------------------------------------------- */\n\n.hg-toolbar {\n  display: flex;\n  flex-shrink: 0;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 16px;\n  border-bottom: 1px solid var(--ui-stroke-secondary);\n  background: var(--ui-surface-background);\n}\n\n.hg-toolbar__search {\n  flex: 1 1 220px;\n  max-width: 320px;\n  min-width: 160px;\n}\n\n.hg-banner {\n  display: flex;\n  flex-shrink: 0;\n  align-items: center;\n  gap: 8px;\n  padding: 5px 16px;\n  border-bottom: 1px solid var(--ui-stroke-secondary);\n  background: var(--ui-bg-secondary);\n  color: var(--ui-text-secondary);\n  font-size: 12px;\n}\n\n.hg-banner--stale {\n  background: color-mix(in srgb, var(--ui-yellow) 10%, transparent);\n  color: var(--ui-text-primary);\n}\n\n.hg-banner__text {\n  min-width: 0;\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-banner__loader {\n  flex: none;\n  width: 14px;\n  height: 14px;\n}\n\n.hg-banner__dot {\n  flex: none;\n  width: 7px;\n  height: 7px;\n  border-radius: 999px;\n  background: var(--ui-yellow);\n}\n\n.hg-progress {\n  position: relative;\n  flex: 0 1 160px;\n  height: 3px;\n  border-radius: 999px;\n  background: var(--ui-bg-quaternary);\n  overflow: hidden;\n}\n\n.hg-progress::after {\n  position: absolute;\n  inset-block: 0;\n  width: 35%;\n  border-radius: 999px;\n  background: var(--ui-accent);\n  content: '';\n  animation: hg-indeterminate 1.2s ease-in-out infinite;\n}\n\n@keyframes hg-indeterminate {\n  from {\n    inset-inline-start: -35%;\n  }\n  to {\n    inset-inline-start: 100%;\n  }\n}\n\n/* ---- library ------------------------------------------------------------ */\n\n.hg-library {\n  display: grid;\n  flex: 1;\n  grid-template-columns: 200px minmax(0, 1fr);\n  min-height: 0;\n}\n\n.hg-rail {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 8px;\n  overflow-y: auto;\n  border-inline-end: 1px solid var(--ui-stroke-secondary);\n  background: var(--ui-sidebar-surface-background);\n}\n\n.hg-rail__group {\n  display: grid;\n  gap: 1px;\n}\n\n.hg-sidebar {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.hg-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 6px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: 999px;\n  background: var(--ui-bg-tertiary);\n  color: var(--ui-text-secondary);\n  font: inherit;\n  font-size: 11px;\n  cursor: pointer;\n}\n\n.hg-chip:hover {\n  border-color: var(--ui-stroke-tertiary);\n  color: var(--ui-text-primary);\n}\n\n.hg-chip:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: 1px;\n}\n\n.hg-filters-popover {\n  width: min(280px, 80vw);\n}\n\n.hg-rail__title {\n  padding: 2px 8px;\n}\n\n.hg-rail-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  min-height: 26px;\n  padding: 3px 8px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--ui-text-secondary);\n  font: inherit;\n  font-size: 12px;\n  text-align: start;\n  cursor: pointer;\n  transition:\n    background-color 0.12s,\n    color 0.12s;\n}\n\n.hg-rail-row:hover {\n  background: var(--ui-row-hover-background);\n  color: var(--ui-text-primary);\n}\n\n.hg-rail-row[aria-pressed='true'] {\n  background: color-mix(in srgb, var(--ui-accent) 12%, transparent);\n  color: var(--ui-text-primary);\n}\n\n.hg-rail-row:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: -1px;\n}\n\n.hg-rail-row__count {\n  margin-inline-start: auto;\n  color: var(--ui-text-quaternary);\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-pills {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  padding: 0 8px;\n}\n\n.hg-pill {\n  min-width: 26px;\n  padding: 2px 6px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--ui-text-secondary);\n  font: inherit;\n  font-size: 11px;\n  cursor: pointer;\n  transition:\n    background-color 0.12s,\n    color 0.12s;\n}\n\n.hg-pill:hover {\n  background: var(--ui-row-hover-background);\n  color: var(--ui-text-primary);\n}\n\n.hg-pill[aria-pressed='true'] {\n  border-color: transparent;\n  background: var(--ui-accent);\n  color: var(--dt-primary-foreground);\n}\n\n.hg-pill:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: 1px;\n}\n\n.hg-library__main {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n}\n\n.hg-library__scroll {\n  flex: 1;\n  min-height: 0;\n  padding: 12px 16px 24px;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n\n.hg-library__filters {\n  display: none;\n}\n\n.hg-grid {\n  display: grid;\n  gap: calc(var(--hg-gap, 12px) + 2px) var(--hg-gap, 12px);\n  grid-template-columns: repeat(auto-fill, minmax(var(--hg-card-width, 150px), 1fr));\n}\n\n.hg-card {\n  display: grid;\n  gap: 6px;\n  min-width: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--ui-text-primary);\n  font: inherit;\n  text-align: start;\n  cursor: pointer;\n}\n\n.hg-card__poster {\n  position: relative;\n  aspect-ratio: 3 / 4;\n  overflow: hidden;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--hg-card-radius, var(--radius-md));\n  background: var(--ui-bg-tertiary);\n  transition:\n    border-color 0.12s,\n    transform 0.12s,\n    box-shadow 0.12s;\n}\n\n.hg-card__poster--poster {\n  aspect-ratio: 3 / 4;\n}\n\n.hg-card__poster--square {\n  aspect-ratio: 1 / 1;\n}\n\n.hg-card__poster--wide {\n  aspect-ratio: 16 / 9;\n}\n\n.hg-card:hover .hg-card__poster {\n  border-color: var(--ui-stroke-tertiary);\n  box-shadow: var(--shadow-sm);\n  transform: translateY(-1px);\n}\n\n.hg-card:focus-visible {\n  outline: 2px solid var(--ui-accent);\n  outline-offset: 2px;\n  border-radius: var(--radius-md);\n}\n\n.hg-card__img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  border-radius: var(--hg-cover-radius, 0);\n  object-fit: cover;\n}\n\n.hg-card__fallback {\n  display: grid;\n  place-items: center;\n  height: 100%;\n  padding: 8px;\n  color: var(--ui-text-quaternary);\n  font-size: 11px;\n  text-align: center;\n}\n\n/* Covers fade in once decoded; the fallback keeps the same box. */\n.hg-cover {\n  opacity: 0;\n  transition: opacity 0.18s ease-out;\n}\n\n.hg-cover--loaded {\n  opacity: 1;\n}\n\n.hg-list-row__cover.hg-cover-fallback,\n.hg-hero__cover.hg-cover-fallback,\n.hg-choice__cover.hg-cover-fallback,\n.hg-similar__cover.hg-cover-fallback,\n.hg-series-row__cover.hg-cover-fallback,\n.hg-top__cover.hg-cover-fallback {\n  display: block;\n}\n\n.hg-card__fav {\n  position: absolute;\n  top: 4px;\n  inset-inline-end: 4px;\n  display: grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  color: var(--ui-yellow);\n  filter: drop-shadow(\n    0 1px 2px\n      light-dark(\n        color-mix(in srgb, var(--ui-base) 85%, transparent),\n        color-mix(in srgb, var(--ui-bg-primary) 95%, transparent)\n      )\n  );\n}\n\n.hg-card__fav .codicon {\n  font-size: 20px;\n}\n\n.hg-card__rating {\n  position: absolute;\n  bottom: 6px;\n  inset-inline-start: 6px;\n  padding: 2px 7px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: 999px;\n  background: var(--ui-bg-elevated);\n  box-shadow: var(--shadow-xs);\n  color: var(--ui-text-primary);\n  font-size: 11px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-card__title {\n  display: -webkit-box;\n  overflow: hidden;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 1.3;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n}\n\n.hg-card__badges {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n\n.hg-list {\n  display: grid;\n  gap: 2px;\n}\n\n.hg-list-row {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 4px 8px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--ui-text-primary);\n  font: inherit;\n  font-size: 12px;\n  text-align: start;\n  cursor: pointer;\n}\n\n.hg-list-row:hover {\n  background: var(--ui-row-hover-background);\n}\n\n.hg-list-row:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: -1px;\n}\n\n.hg-list-row__cover {\n  width: 32px;\n  height: 43px;\n  border-radius: 3px;\n  background: var(--ui-bg-tertiary);\n  object-fit: cover;\n}\n\n.hg-list-row__main {\n  display: grid;\n  gap: 2px;\n  min-width: 0;\n}\n\n.hg-list-row__title {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n  font-size: 13px;\n  font-weight: 500;\n}\n\n.hg-list-row__title > span:first-child {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-list-row__rating {\n  color: var(--ui-text-tertiary);\n  font-size: 12px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n/* A dot carries the band; the number keeps full text contrast. */\n.hg-card__rating::before,\n.hg-list-row__rating::before {\n  display: inline-block;\n  width: 6px;\n  height: 6px;\n  margin-inline-end: 4px;\n  border-radius: 999px;\n  background: var(--ui-text-quaternary);\n  content: '';\n  vertical-align: 1px;\n}\n\n.hg-rating--high::before {\n  background: var(--ui-green);\n}\n\n.hg-rating--mid::before {\n  background: var(--ui-yellow);\n}\n\n.hg-rating--low::before {\n  background: var(--ui-red);\n}\n\n.hg-pagination {\n  display: flex;\n  flex-shrink: 0;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 16px;\n  border-top: 1px solid var(--ui-stroke-secondary);\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n}\n\n.hg-pagination__spacer {\n  flex: 1;\n}\n\n.hg-empty {\n  display: grid;\n  place-items: center;\n  gap: 12px;\n  min-height: 240px;\n  padding: 24px;\n  text-align: center;\n}\n\n.hg-skeleton {\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-tertiary);\n}\n\n.hg-skeleton--poster {\n  aspect-ratio: 3 / 4;\n  width: 100%;\n}\n\n.hg-skeleton--line {\n  height: 12px;\n  width: 80%;\n  border-radius: 3px;\n}\n\n/* ---- shared card sections ---------------------------------------------- */\n\n.hg-section {\n  display: grid;\n  gap: 8px;\n  min-width: 0;\n}\n\n.hg-section__head {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 20px;\n}\n\n.hg-section__head .hg-label {\n  flex: 1;\n}\n\n.hg-panel {\n  min-width: 0;\n  padding: 12px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-elevated);\n}\n\n.hg-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n\n/* ---- game detail -------------------------------------------------------- */\n\n.hg-game {\n  display: grid;\n  gap: 16px;\n  width: 100%;\n  min-width: 0;\n}\n\n.hg-game-page {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-height: 0;\n  container-type: inline-size;\n}\n\n.hg-game-page .hg-content {\n  padding: 16px clamp(16px, 2.5cqi, 36px) 32px;\n}\n\n.hg-hero {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  align-items: center;\n  gap: 16px;\n  min-width: 0;\n  padding: 16px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-lg);\n  background: linear-gradient(\n    135deg,\n    color-mix(in srgb, var(--ui-accent) 10%, var(--ui-bg-elevated)),\n    var(--ui-bg-elevated)\n  );\n  box-shadow: var(--shadow-sm);\n}\n\n.hg-hero__cover {\n  width: clamp(88px, 12cqi, 152px);\n  height: auto;\n  aspect-ratio: 3 / 4;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-tertiary);\n  object-fit: cover;\n}\n\n.hg-hero__main {\n  display: grid;\n  gap: 10px;\n  min-width: 0;\n}\n\n.hg-hero__title {\n  margin: 0;\n  font-size: clamp(20px, 2.4cqi, 30px);\n  font-weight: 600;\n  line-height: 1.2;\n  overflow-wrap: anywhere;\n}\n\n.hg-hero__facts {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n}\n\n.hg-hero__rating {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 8px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--ui-accent) 14%, transparent);\n  color: var(--ui-text-primary);\n  font-size: 13px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-hero__summary {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px 12px;\n  color: var(--ui-text-tertiary);\n  font-size: 12px;\n}\n\n.hg-bento {\n  display: grid;\n  gap: 16px;\n  grid-template-columns: minmax(0, 1fr);\n  grid-auto-flow: dense;\n}\n\n.hg-section--wide,\n.hg-section--narrow {\n  grid-column: span 1;\n  min-width: 0;\n}\n\n.hg-bento .hg-section {\n  grid-template-rows: auto 1fr;\n}\n\n.hg-bar {\n  display: grid;\n  grid-template-columns: 22px minmax(0, 1fr) 48px;\n  align-items: center;\n  gap: 8px;\n  font-size: 11px;\n}\n\n.hg-bar__label,\n.hg-bar__value {\n  color: var(--ui-text-quaternary);\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-bar__track {\n  height: 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--ui-bg-tertiary);\n}\n\n.hg-bar__fill {\n  height: 100%;\n  border-radius: 999px;\n  background: var(--ui-accent);\n}\n\n.hg-stats {\n  display: grid;\n  gap: 8px;\n  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));\n}\n\n.hg-hltb__grid {\n  display: grid;\n  gap: 8px;\n  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));\n}\n\n.hg-hltb__grid .hg-metric {\n  padding: 10px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-secondary);\n}\n\n.hg-metric {\n  display: grid;\n  gap: 2px;\n}\n\n.hg-metric__value {\n  font-size: 18px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-metric__label {\n  color: var(--ui-text-quaternary);\n  font-size: 11px;\n}\n\n.hg-price {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  gap: 10px;\n}\n\n.hg-price__native {\n  font-size: 18px;\n  font-weight: 600;\n}\n\n.hg-steam__top {\n  display: grid;\n  gap: 12px;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  align-items: start;\n}\n\n.hg-steam__price {\n  display: grid;\n  gap: 4px;\n  justify-items: start;\n}\n\n.hg-steam__reviews .hg-meter {\n  max-width: none;\n}\n\n.hg-steam__facts {\n  display: grid;\n  gap: 4px 12px;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  color: var(--ui-text-tertiary);\n  font-size: 12px;\n}\n\n.hg-meta__head {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  gap: 4px 12px;\n}\n\n.hg-meta__rating {\n  color: var(--ui-text-primary);\n  font-size: 16px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-meta__distribution {\n  display: grid;\n  gap: 4px;\n}\n\n.hg-meter {\n  display: grid;\n  gap: 4px;\n  max-width: 280px;\n}\n\n.hg-meter__track {\n  height: 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--ui-bg-tertiary);\n}\n\n.hg-meter__fill {\n  height: 100%;\n  border-radius: 999px;\n  background: var(--ui-green);\n}\n\n.hg-shots {\n  display: grid;\n  gap: 8px;\n  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));\n}\n\n.hg-shot {\n  display: block;\n  width: 100%;\n  aspect-ratio: 16 / 9;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  object-fit: cover;\n  transition: border-color 0.12s;\n}\n\n.hg-shot-button {\n  display: block;\n  width: 100%;\n  padding: 0;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  cursor: zoom-in;\n}\n\n.hg-shot-button:hover .hg-shot,\n.hg-shot-button:focus-visible .hg-shot {\n  border-color: var(--ui-stroke-tertiary);\n}\n\n.hg-shot-button:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: 2px;\n}\n\n.hg-choice {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 6px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--ui-text-primary);\n  font: inherit;\n  text-align: start;\n  cursor: pointer;\n}\n\n.hg-choice:hover {\n  background: var(--ui-row-hover-background);\n}\n\n.hg-choice:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: -1px;\n}\n\n.hg-choice__cover {\n  width: 40px;\n  height: 53px;\n  border-radius: 3px;\n  background: var(--ui-bg-tertiary);\n  object-fit: cover;\n}\n\n.hg-choice__title {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 500;\n}\n\n.hg-choice__meta {\n  display: block;\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n}\n\n.hg-similar__grid {\n  display: grid;\n  gap: 10px;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n}\n\n.hg-similar__group {\n  gap: 6px;\n}\n\n.hg-similar__group .hg-label {\n  padding-inline: 2px;\n}\n\n.hg-similar__card {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: start;\n  gap: 12px;\n  width: 100%;\n  padding: 10px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-secondary);\n  color: var(--ui-text-primary);\n  font: inherit;\n  text-align: start;\n  cursor: pointer;\n  transition:\n    border-color 0.12s,\n    background-color 0.12s,\n    box-shadow 0.12s,\n    transform 0.12s;\n}\n\n.hg-similar__card:hover {\n  border-color: var(--ui-stroke-tertiary);\n  background: var(--ui-bg-elevated);\n  box-shadow: var(--shadow-sm);\n  transform: translateY(-1px);\n}\n\n.hg-similar__card:focus-visible {\n  outline: 2px solid var(--ui-accent);\n  outline-offset: 1px;\n}\n\n.hg-similar__card .hg-choice__title {\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.3;\n  overflow-wrap: anywhere;\n}\n\n.hg-similar__cover {\n  width: 56px;\n  height: 75px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-tertiary);\n  object-fit: cover;\n}\n\n.hg-similar__score {\n  align-self: start;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-series-row {\n  display: grid;\n  grid-template-columns: 18px 28px minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  padding: 4px 6px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--ui-text-primary);\n  font: inherit;\n  font-size: 12px;\n  text-align: start;\n  cursor: pointer;\n}\n\n.hg-series-row__cover {\n  width: 28px;\n  height: 37px;\n  border-radius: 3px;\n  background: var(--ui-bg-tertiary);\n  object-fit: cover;\n}\n\n.hg-series-row:hover {\n  background: var(--ui-row-hover-background);\n}\n\n.hg-series-row:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: -1px;\n}\n\n.hg-series-row__index {\n  color: var(--ui-text-quaternary);\n  font-variant-numeric: tabular-nums;\n}\n\n/* ---- stats -------------------------------------------------------------- */\n\n.hg-tiles {\n  display: grid;\n  gap: 10px;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n}\n\n.hg-tile {\n  display: grid;\n  gap: 2px;\n  padding: 10px 12px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-elevated);\n}\n\n.hg-tile__label {\n  color: var(--ui-text-quaternary);\n  font-size: 11px;\n}\n\n.hg-tile__value {\n  font-size: 20px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-tile__hint {\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n}\n\n.hg-charts {\n  display: grid;\n  gap: 12px;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n}\n\n.hg-chart-card {\n  padding: 12px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-elevated);\n}\n\n.hg-chart {\n  display: grid;\n  gap: 5px;\n}\n\n.hg-chart__row {\n  display: grid;\n  grid-template-columns: minmax(56px, 34%) minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 8px;\n  font-size: 11px;\n}\n\n.hg-chart__label {\n  overflow: hidden;\n  color: var(--ui-text-secondary);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-chart__track {\n  height: 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--ui-bg-tertiary);\n}\n\n.hg-chart__fill {\n  height: 100%;\n  border-radius: 999px;\n  background: var(--ui-accent);\n}\n\n.hg-chart__value {\n  color: var(--ui-text-quaternary);\n  font-variant-numeric: tabular-nums;\n  text-align: end;\n}\n\n.hg-hist {\n  display: flex;\n  align-items: flex-end;\n  gap: 3px;\n  min-height: 92px;\n  margin: 0;\n  padding-bottom: 2px;\n  border-bottom: 1px solid var(--ui-stroke-secondary);\n}\n\n.hg-hist__col {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 2px;\n  min-width: 0;\n}\n\n.hg-hist__bar {\n  width: 100%;\n  border-radius: 2px 2px 0 0;\n  background: var(--ui-accent);\n  opacity: 0.85;\n  transition: opacity 0.12s;\n}\n\n.hg-hist__col:hover .hg-hist__bar {\n  opacity: 1;\n}\n\n.hg-hist__tick {\n  color: var(--ui-text-quaternary);\n  font-size: 9px;\n}\n\n.hg-donut {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 16px;\n  margin: 0;\n}\n\n.hg-donut__legend {\n  display: grid;\n  gap: 4px;\n  min-width: 0;\n  font-size: 11px;\n}\n\n.hg-donut__item {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.hg-donut__swatch {\n  flex: none;\n  width: 8px;\n  height: 8px;\n  border-radius: 2px;\n}\n\n.hg-donut__name {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-donut__count {\n  color: var(--ui-text-quaternary);\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-table {\n  display: grid;\n  gap: 2px;\n  font-size: 12px;\n}\n\n.hg-table__row {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 48px 48px 60px;\n  align-items: center;\n  gap: 6px;\n  padding: 3px 6px;\n  border-radius: var(--radius-sm);\n}\n\n.hg-table__row:hover {\n  background: var(--ui-row-hover-background);\n}\n\n.hg-table--series .hg-table__row {\n  grid-template-columns: minmax(0, 1.1fr) 40px 40px 48px minmax(0, 1.2fr);\n}\n\n.hg-table--series .hg-table__head {\n  padding-bottom: 4px;\n  border-bottom: 1px solid var(--ui-stroke-secondary);\n}\n\n.hg-table__head {\n  color: var(--ui-text-quaternary);\n  font-size: 11px;\n}\n\n.hg-table__name {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-table__num {\n  color: var(--ui-text-tertiary);\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-top {\n  display: grid;\n  gap: 10px;\n  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));\n}\n\n.hg-top__item {\n  display: grid;\n  gap: 4px;\n  padding: 6px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-elevated);\n  color: var(--ui-text-primary);\n  font: inherit;\n  text-align: start;\n  cursor: pointer;\n}\n\n.hg-top__item:hover {\n  border-color: var(--ui-stroke-tertiary);\n}\n\n.hg-top__item:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: 1px;\n}\n\n.hg-top__cover {\n  width: 100%;\n  aspect-ratio: 3 / 4;\n  border-radius: 3px;\n  background: var(--ui-bg-tertiary);\n  object-fit: cover;\n}\n\n.hg-top__title {\n  overflow: hidden;\n  font-size: 11px;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-top__meta {\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n}\n\n/* ---- onboarding --------------------------------------------------------- */\n\n.hg-onboard {\n  display: grid;\n  flex: 1;\n  place-items: center;\n  padding: 32px 16px;\n  overflow-y: auto;\n}\n\n.hg-onboard__card {\n  display: grid;\n  gap: 12px;\n  width: 100%;\n  max-width: 560px;\n  padding: 20px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-lg);\n  background: var(--ui-bg-elevated);\n  box-shadow: var(--shadow-sm);\n}\n\n.hg-onboard__icon {\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-tertiary);\n  color: var(--ui-text-secondary);\n}\n\n.hg-onboard__title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n}\n\n.hg-onboard__body {\n  margin: 0;\n  color: var(--ui-text-tertiary);\n  font-size: 13px;\n}\n\n.hg-onboard__form {\n  display: flex;\n  gap: 8px;\n  width: 100%;\n}\n\n.hg-onboard__account {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 12px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-secondary);\n}\n\n.hg-onboard__avatar {\n  width: 48px;\n  height: 48px;\n  border-radius: var(--radius-sm);\n  object-fit: cover;\n}\n\n.hg-onboard__progress {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--ui-text-tertiary);\n  font-size: 12px;\n}\n\n.hg-onboard__spinner {\n  flex: none;\n  width: 24px;\n  height: 24px;\n}\n\n/* ---- dialogs ------------------------------------------------------------ */\n\n.hg-dialog {\n  display: grid;\n  gap: 12px;\n}\n\n.hg-dialog__list {\n  display: grid;\n  gap: 2px;\n  max-height: min(60vh, 420px);\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n\n.hg-viewer {\n  display: grid;\n  grid-template-rows: minmax(0, 1fr) auto;\n  gap: 8px;\n  width: 92vw;\n  max-width: 92vw;\n  height: 90vh;\n  padding: 12px;\n}\n\n.hg-visually-hidden {\n  position: absolute;\n  inset-inline-start: -9999px;\n}\n\n.hg-viewer__tools {\n  position: absolute;\n  top: 8px;\n  inset-inline-end: 8px;\n  display: flex;\n  gap: 4px;\n}\n\n.hg-viewer__nav {\n  position: absolute;\n  top: 50%;\n  transform: translateY(-50%);\n}\n\n.hg-viewer__nav--prev {\n  inset-inline-start: 8px;\n}\n\n.hg-viewer__nav--next {\n  inset-inline-end: 8px;\n}\n\n.hg-viewer__thumb-img {\n  display: block;\n  width: 84px;\n  height: 48px;\n  object-fit: cover;\n}\n\n.hg-viewer__frame {\n  position: relative;\n  min-height: 0;\n  overflow: hidden;\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-tertiary);\n}\n\n.hg-viewer__image {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  transform-origin: center;\n}\n\n.hg-viewer__image img {\n  max-width: 100%;\n  max-height: 100%;\n  object-fit: contain;\n  user-select: none;\n}\n\n.hg-viewer__thumbs {\n  display: flex;\n  gap: 6px;\n  padding: 2px;\n  overflow-x: auto;\n}\n\n.hg-viewer__thumb {\n  flex: none;\n  padding: 0;\n  overflow: hidden;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: 4px;\n  background: transparent;\n  cursor: pointer;\n  opacity: 0.6;\n}\n\n.hg-viewer__thumb[aria-current='true'] {\n  border-color: var(--ui-accent);\n  opacity: 1;\n}\n\n.hg-viewer__thumb:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: 2px;\n  opacity: 1;\n}\n\n/* ---- settings ----------------------------------------------------------- */\n\n.hg-settings {\n  display: grid;\n  gap: 4px;\n  max-width: 720px;\n  padding: 4px 0 24px;\n}\n\n.hg-settings__status {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 18px;\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n}\n\n.hg-settings__error {\n  color: var(--dt-destructive);\n}\n\n.hg-settings-section {\n  display: grid;\n  gap: 2px;\n}\n\n.hg-settings-group {\n  display: grid;\n  gap: 2px;\n  margin-top: 12px;\n}\n\n.hg-settings-group__title {\n  margin: 0;\n  padding: 2px 0;\n}\n\n.hg-input--num {\n  width: 90px;\n}\n\n.hg-select-trigger {\n  min-width: 150px;\n}\n\n.hg-pre {\n  max-height: 220px;\n  margin: 0;\n  padding: 8px;\n  overflow: auto;\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-tertiary);\n  font-family: var(--font-mono);\n  font-size: 10px;\n}\n\n/* ---- responsive --------------------------------------------------------- */\n\n@container (max-width: 720px) {\n  .hg-library {\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .hg-rail {\n    display: none;\n  }\n\n  .hg-library__filters {\n    display: inline-flex;\n  }\n}\n\n@container (min-width: 560px) {\n  .hg-bento {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n\n  .hg-section--wide {\n    grid-column: span 2;\n  }\n}\n\n@container (min-width: 900px) {\n  .hg-bento {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n\n  .hg-section--wide {\n    grid-column: span 2;\n  }\n}\n\n@container (max-width: 520px) {\n  .hg-page-header__account {\n    display: none;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .hg-page *,\n  .hg-dialog *,\n  .hg-viewer * {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n";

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
    not_configured: "\u0644\u0645 \u064A\u062A\u0645 \u0625\u0639\u062F\u0627\u062F \u062D\u0633\u0627\u0628 Backloggd \u0628\u0639\u062F.",
    invalid_username: "\xAB{value}\xBB \u0644\u064A\u0633 \u0627\u0633\u0645 \u0645\u0633\u062A\u062E\u062F\u0645 \u0623\u0648 \u0631\u0627\u0628\u0637 \u0645\u0644\u0641 \u0634\u062E\u0635\u064A \u0635\u0627\u0644\u062D\u064B\u0627 \u0639\u0644\u0649 Backloggd.",
    profile_not_found: "\u0647\u0630\u0627 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A \u0639\u0644\u0649 Backloggd \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F.",
    profile_private: "\u0647\u0630\u0627 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A \u0639\u0644\u0649 Backloggd \u062E\u0627\u0635.",
    anubis_failed: "\u062A\u0639\u0630\u0651\u0631 \u0625\u0643\u0645\u0627\u0644 \u0641\u062D\u0635 \u0627\u0644\u0648\u0635\u0648\u0644 \u0627\u0644\u062E\u0627\u0635 \u0628\u0640 Backloggd. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649 \u0628\u0639\u062F \u062F\u0642\u064A\u0642\u0629.",
    network_error: "\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u062E\u0627\u062F\u0645. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u062A\u0635\u0627\u0644\u0643 \u0648\u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.",
    rate_limited: "\u0637\u0644\u0628\u062A \u0645\u0646\u0627 \u0627\u0644\u062E\u062F\u0645\u0629 \u0627\u0644\u0625\u0628\u0637\u0627\u0621. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649 \u0628\u0639\u062F \u0642\u0644\u064A\u0644.",
    parse_error: "\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u062A\u062E\u0637\u064A\u0637 \u0627\u0644\u0635\u0641\u062D\u0629. \u0631\u0628\u0645\u0627 \u062A\u063A\u064A\u0651\u0631 \u0627\u0644\u0645\u0648\u0642\u0639.",
    sync_in_progress: "\u0647\u0646\u0627\u0643 \u0645\u0632\u0627\u0645\u0646\u0629 \u0642\u064A\u062F \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0628\u0627\u0644\u0641\u0639\u0644.",
    sync_cancelled: "\u062A\u0645 \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629.",
    cache_missing: "\u0644\u0645 \u064A\u062A\u0645 \u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0645\u0643\u062A\u0628\u0629 \u0645\u0624\u0642\u062A\u064B\u0627 \u0628\u0639\u062F. \u0634\u063A\u0651\u0644 \u0645\u0632\u0627\u0645\u0646\u0629 \u0623\u0648\u0644\u064B\u0627.",
    cache_corrupt: "\u062A\u0639\u0630\u0651\u0631\u062A \u0642\u0631\u0627\u0621\u0629 \u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0645\u0624\u0642\u062A. \u0634\u063A\u0651\u0644 \u0645\u0632\u0627\u0645\u0646\u0629 \u0644\u0625\u0639\u0627\u062F\u0629 \u0628\u0646\u0627\u0626\u0647\u0627.",
    steam_not_found: "\u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0639\u0644\u0649 Steam.",
    steam_unavailable: "\u0628\u064A\u0627\u0646\u0627\u062A Steam \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646.",
    hltb_not_found: "\u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0639\u0644\u0649 How Long To Beat.",
    hltb_unavailable: "\u0628\u064A\u0627\u0646\u0627\u062A How Long To Beat \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646.",
    fx_unavailable: "\u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0635\u0631\u0641 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646.",
    meta_unavailable: "\u0628\u064A\u0627\u0646\u0627\u062A Backloggd \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646.",
    game_not_found: "\u0647\u0630\u0647 \u0627\u0644\u0644\u0639\u0628\u0629 \u0644\u064A\u0633\u062A \u0641\u064A \u0627\u0644\u0645\u0643\u062A\u0628\u0629.",
    bad_request: "\u0627\u0644\u0637\u0644\u0628 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D.",
    response_too_large: "\u0627\u0644\u0627\u0633\u062A\u062C\u0627\u0628\u0629 \u0643\u0628\u064A\u0631\u0629 \u062C\u062F\u064B\u0627.",
    unknown: "\u062D\u062F\u062B \u062E\u0637\u0623 \u0645\u0627.",
    validation_error: "\u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0627\u0644\u062D\u0642\u0644 \xAB{field}\xBB.",
    game_ambiguous: "\u0639\u062F\u0629 \u0623\u0644\u0639\u0627\u0628 \u062A\u0637\u0627\u0628\u0642 \xAB{query}\xBB: {names}. \u062D\u062F\u0651\u062F \u0639\u0646\u0648\u0627\u0646\u064B\u0627 \u0623\u0648 slug \u0623\u0643\u062B\u0631 \u062A\u062D\u062F\u064A\u062F\u064B\u0627.",
    storage_error: "\u062A\u0639\u0630\u0651\u0631\u062A \u0642\u0631\u0627\u0621\u0629 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0623\u0648 \u0643\u062A\u0627\u0628\u062A\u0647\u0627. \u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0642\u0631\u0635 \u0648\u0627\u0644\u0623\u0630\u0648\u0646\u0627\u062A \u0648\u0645\u062C\u0644\u062F \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A."
  },
  status: {
    completed: "\u0645\u0643\u062A\u0645\u0644\u0629",
    playing: "\u0642\u064A\u062F \u0627\u0644\u0644\u0639\u0628",
    backlog: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631",
    wishlist: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u063A\u0628\u0627\u062A",
    retired: "\u0645\u062A\u0642\u0627\u0639\u062F\u0629",
    shelved: "\u0645\u0624\u062C\u0644\u0629",
    abandoned: "\u0645\u062A\u0631\u0648\u0643\u0629",
    played: "\u062A\u0645 \u0644\u0639\u0628\u0647\u0627"
  },
  sections: {
    all: "\u0643\u0644 \u0627\u0644\u0623\u0644\u0639\u0627\u0628",
    playing: "\u0642\u064A\u062F \u0627\u0644\u0644\u0639\u0628",
    completed: "\u0645\u0643\u062A\u0645\u0644\u0629",
    backlog: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631",
    wishlist: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u063A\u0628\u0627\u062A",
    retired: "\u0645\u062A\u0642\u0627\u0639\u062F\u0629",
    shelved: "\u0645\u0624\u062C\u0644\u0629",
    abandoned: "\u0645\u062A\u0631\u0648\u0643\u0629",
    played_only: "\u0644\u0639\u0628\u062A \u062F\u0648\u0646 \u062D\u0627\u0644\u0629",
    favorites: "\u0627\u0644\u0645\u0641\u0636\u0644\u0629"
  },
  sort: {
    played: "\u0627\u0644\u0623\u062D\u062F\u062B \u0644\u0639\u0628\u064B\u0627",
    played_asc: "\u0627\u0644\u0623\u0642\u062F\u0645 \u0644\u0639\u0628\u064B\u0627",
    rating: "\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0642\u064A\u064A\u0645\u064B\u0627",
    rating_asc: "\u0627\u0644\u0623\u062F\u0646\u0649 \u062A\u0642\u064A\u064A\u0645\u064B\u0627",
    unrated: "\u063A\u064A\u0631 \u0627\u0644\u0645\u0642\u064A\u0651\u0645\u0629 \u0623\u0648\u0644\u064B\u0627",
    title: "\u0627\u0644\u0639\u0646\u0648\u0627\u0646 A\u2013Z",
    title_desc: "\u0627\u0644\u0639\u0646\u0648\u0627\u0646 Z\u2013A",
    status: "\u0627\u0644\u062D\u0627\u0644\u0629",
    favorites: "\u0627\u0644\u0645\u0641\u0636\u0644\u0629 \u0623\u0648\u0644\u064B\u0627",
    series: "\u0627\u0644\u0633\u0644\u0633\u0644\u0629",
    shuffle: "\u0639\u0634\u0648\u0627\u0626\u064A",
    label: "\u0627\u0644\u062A\u0631\u062A\u064A\u0628"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} \u0644\u0639\u0628\u0629 \xB7 \u0622\u062E\u0631 \u0645\u0632\u0627\u0645\u0646\u0629 {when}",
    not_configured: "\u0644\u0645 \u064A\u062A\u0645 \u0625\u0639\u062F\u0627\u062F Backloggd \u0628\u0639\u062F. \u0623\u0631\u0633\u0644 /games setup <\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0623\u0648 \u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A>.",
    status_ok: "\u0627\u0644\u062D\u0633\u0627\u0628: {username}\n\u0627\u0644\u0623\u0644\u0639\u0627\u0628: {total}\n\u0622\u062E\u0631 \u0645\u0632\u0627\u0645\u0646\u0629: {when}",
    status_sync: "\u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629: {phase}{list}",
    setup_started: "\u062A\u0645 \u062A\u0639\u064A\u064A\u0646 \u0627\u0644\u062D\u0633\u0627\u0628 \u0625\u0644\u0649 {username}. \u062A\u062C\u0631\u064A \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u0622\u0646 \u2014 \u064A\u0639\u0631\u0636 /games status \u0627\u0644\u062A\u0642\u062F\u0645.",
    sync_started: "\u0628\u062F\u0623\u062A \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629.",
    sync_running: "\u0647\u0646\u0627\u0643 \u0645\u0632\u0627\u0645\u0646\u0629 \u0642\u064A\u062F \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0628\u0627\u0644\u0641\u0639\u0644.",
    lang_set: "\u062A\u0645 \u062A\u0639\u064A\u064A\u0646 \u0644\u063A\u0629 \u0627\u0644\u062F\u0631\u062F\u0634\u0629 \u0625\u0644\u0649 {locale}.",
    lang_unsupported: "{locale} \u0644\u064A\u0633\u062A \u0644\u063A\u0629 \u0645\u062F\u0639\u0648\u0645\u0629.",
    top_header: "\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0642\u064A\u064A\u0645\u064B\u0627",
    suggest_header: "\u0645\u0627\u0630\u0627 \u062A\u0644\u0639\u0628",
    section_header: "{section} ({count})",
    empty: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u0644\u0639\u0627\u0628 \u0645\u0637\u0627\u0628\u0642\u0629.",
    more: "+{count} \u0627\u0644\u0645\u0632\u064A\u062F",
    no_library: "\u0627\u0644\u0645\u0643\u062A\u0628\u0629 \u0641\u0627\u0631\u063A\u0629. \u0634\u063A\u0651\u0644 /games sync.",
    games_count: {
      one: "{count} \u0644\u0639\u0628\u0629",
      few: "{count} \u0644\u0639\u0628\u0629",
      many: "{count} \u0644\u0639\u0628\u0629",
      other: "{count} \u0644\u0639\u0628\u0629"
    },
    help: "/games \u2014 \u0645\u0644\u062E\u0635 \u0627\u0644\u0645\u0643\u062A\u0628\u0629\n/games help \u2014 \u0647\u0630\u0647 \u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629\n/games status \u2014 \u062D\u0627\u0644\u0629 \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629 \u0648\u0627\u0644\u062D\u0633\u0627\u0628\n/games setup <user> \u2014 \u0631\u0628\u0637 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A \u0648\u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629\n/games sync \u2014 \u0628\u062F\u0621 \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629\n/games lang <code> \u2014 \u0644\u063A\u0629 \u0631\u062F\u0648\u062F \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629\n/games top [N] \u2014 \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0642\u064A\u064A\u0645\u064B\u0627\n/games suggest [N] \u2014 \u0645\u0627\u0630\u0627 \u062A\u0644\u0639\u0628 \u0628\u0639\u062F \u0630\u0644\u0643\n/games playing|backlog|wishlist|completed|dropped \u2014 \u0639\u0631\u0636 \u0642\u0633\u0645\n/games <\u0646\u0635> \u2014 \u0627\u0644\u0628\u062D\u062B \u0641\u064A \u0645\u0643\u062A\u0628\u062A\u0643"
  },
  onboarding: {
    title: "\u0627\u0631\u0628\u0637 \u0645\u0644\u0641\u0643 \u0627\u0644\u0634\u062E\u0635\u064A \u0639\u0644\u0649 Backloggd",
    body: "\u0623\u062F\u062E\u0644 \u0644\u0642\u0628\u0643 \u0623\u0648 \u0631\u0627\u0628\u0637 \u0645\u0644\u0641\u0643 \u0627\u0644\u0634\u062E\u0635\u064A \u0639\u0644\u0649 Backloggd. \u0644\u0627 \u064A\u063A\u0627\u062F\u0631 \u0623\u064A \u0634\u064A\u0621 \u062C\u0647\u0627\u0632\u0643 \u2014 \u064A\u0642\u0631\u0623 \u0627\u0644\u0645\u0644\u062D\u0642 \u0645\u0644\u0641\u0643 \u0627\u0644\u0639\u0627\u0645 \u0645\u0628\u0627\u0634\u0631\u0629.",
    placeholder: "\u0627\u0644\u0644\u0642\u0628 \u0623\u0648 https://backloggd.com/u/\u2026",
    connect: "\u0645\u062A\u0627\u0628\u0639\u0629",
    hint: "\u064A\u062C\u0628 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0645\u0644\u0641\u0643 \u0627\u0644\u0634\u062E\u0635\u064A \u0639\u0627\u0645\u064B\u0627.",
    sync_title: "\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0627\u0644\u062D\u0633\u0627\u0628",
    sync_body: "\u0627\u0628\u062F\u0623 \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u0644\u062A\u0646\u0632\u064A\u0644 \u0645\u0643\u062A\u0628\u062A\u0643. \u062A\u0633\u062A\u063A\u0631\u0642 \u062F\u0642\u064A\u0642\u0629 \u0623\u0648 \u062F\u0642\u064A\u0642\u062A\u064A\u0646.",
    start_sync: "\u0628\u062F\u0621 \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629",
    back: "\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u062D\u0633\u0627\u0628 \u0622\u062E\u0631",
    sync_games: "{count} \u0644\u0639\u0628\u0629 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646"
  },
  library: {
    sync_progress: "\u062C\u0627\u0631\u064D \u0645\u0632\u0627\u0645\u0646\u0629 {phase}\u2026",
    sync_running: "\u062C\u0627\u0631\u064D \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629\u2026",
    refresh: "\u062A\u062D\u062F\u064A\u062B",
    stale: "\u062A\u0645\u062A \u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u0645\u0643\u062A\u0628\u0629 {when}",
    stale_unknown: "\u0642\u062F \u062A\u0643\u0648\u0646 \u0627\u0644\u0645\u0643\u062A\u0628\u0629 \u0642\u062F\u064A\u0645\u0629",
    placeholder_title: "\u0639\u0631\u0636 \u0627\u0644\u0645\u0643\u062A\u0628\u0629 \u0642\u0627\u062F\u0645 \u0642\u0631\u064A\u0628\u064B\u0627",
    placeholder_body: "\u0627\u0644\u0631\u0641 \u0648\u0627\u0644\u0641\u0644\u0627\u062A\u0631 \u0648\u0627\u0644\u0628\u062D\u062B \u0633\u062A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629.",
    results: "{from}\u2013{to} \u0645\u0646 {total}",
    empty_title: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u0644\u0639\u0627\u0628 \u0647\u0646\u0627 \u0628\u0639\u062F",
    empty_body: "\u0632\u0627\u0645\u0646 \u0645\u0644\u0641\u0643 \u0627\u0644\u0634\u062E\u0635\u064A \u0644\u0645\u0644\u0621 \u0627\u0644\u0631\u0641.",
    no_match_title: "\u0644\u0627 \u0634\u064A\u0621 \u064A\u0637\u0627\u0628\u0642",
    no_match_body: "\u062C\u0631\u0651\u0628 \u0628\u062D\u062B\u064B\u0627 \u0645\u062E\u062A\u0644\u0641\u064B\u0627 \u0623\u0648 \u0627\u0645\u0633\u062D \u0627\u0644\u0641\u0644\u0627\u062A\u0631.",
    clear_filters: "\u0645\u0633\u062D \u0627\u0644\u0641\u0644\u0627\u062A\u0631",
    load_more: "\u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0632\u064A\u062F",
    prev: "\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",
    next: "\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",
    page_size: "\u0644\u0643\u0644 \u0635\u0641\u062D\u0629",
    view_grid: "\u0634\u0628\u0643\u0629",
    view_list: "\u0642\u0627\u0626\u0645\u0629",
    error_title: "\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0645\u0643\u062A\u0628\u062A\u0643",
    card_rating: "{value}/10",
    community: "{value}/10 \u0645\u0646 \u0627\u0644\u0645\u062C\u062A\u0645\u0639",
    favorite: "\u0645\u0641\u0636\u0644\u0629",
    cancel_sync: "\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629"
  },
  game: {
    back: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0643\u062A\u0628\u0629",
    open: "\u0641\u062A\u062D \u0639\u0644\u0649 Backloggd",
    copy: "\u0646\u0633\u062E \u0627\u0644\u0639\u0646\u0648\u0627\u0646",
    copied: "\u062A\u0645 \u0646\u0633\u062E \u0627\u0644\u0639\u0646\u0648\u0627\u0646",
    not_found: "\u0647\u0630\u0647 \u0627\u0644\u0644\u0639\u0628\u0629 \u0644\u064A\u0633\u062A \u0641\u064A \u0627\u0644\u0645\u0643\u062A\u0628\u0629.",
    series: "\u0627\u0644\u0645\u0632\u064A\u062F \u0645\u0646 \u0647\u0630\u0647 \u0627\u0644\u0633\u0644\u0633\u0644\u0629",
    community: "{value}/10 \u0645\u0646 \u0627\u0644\u0645\u062C\u062A\u0645\u0639 \u0628\u0646\u0627\u0621\u064B \u0639\u0644\u0649 {count} \u062A\u0642\u064A\u064A\u0645\u064B\u0627",
    year: "\u0635\u062F\u0631\u062A \u0641\u064A {year}",
    plays: "{count} \u0644\u0627\u0639\u0628\u064B\u0627",
    distribution: "\u062A\u0648\u0632\u064A\u0639 \u0627\u0644\u062A\u0642\u064A\u064A\u0645\u0627\u062A",
    no_meta: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0628\u064A\u0627\u0646\u0627\u062A \u0645\u062C\u062A\u0645\u0639 \u0628\u0639\u062F."
  },
  stats: {
    placeholder_title: "\u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0642\u0627\u062F\u0645\u0629 \u0642\u0631\u064A\u0628\u064B\u0627",
    placeholder_body: "\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u0628\u064A\u0627\u0646\u064A\u0629 \u0648\u0627\u0644\u0623\u0628\u0631\u0632 \u0633\u062A\u0638\u0647\u0631 \u0641\u064A \u062E\u0637\u0648\u0629 \u0644\u0627\u062D\u0642\u0629.",
    total: "\u0627\u0644\u0623\u0644\u0639\u0627\u0628",
    rated: "\u0645\u0642\u064A\u0651\u0645\u0629",
    unrated: "\u063A\u064A\u0631 \u0645\u0642\u064A\u0651\u0645\u0629",
    average: "\u0627\u0644\u0645\u062A\u0648\u0633\u0637",
    favorites: "\u0627\u0644\u0645\u0641\u0636\u0644\u0629",
    completed: "\u0645\u0643\u062A\u0645\u0644\u0629",
    dropped: "\u0645\u062A\u0631\u0648\u0643\u0629",
    partition: "\u0645\u0632\u064A\u062C \u0627\u0644\u062D\u0627\u0644\u0627\u062A",
    partition_total: "\u0623\u0644\u0639\u0627\u0628",
    bands: "\u0646\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u062A\u0642\u064A\u064A\u0645",
    high: "8\u201310",
    mid: "6\u20137",
    low: "1\u20135",
    histogram: "\u0627\u0644\u062A\u0642\u064A\u064A\u0645\u0627\u062A \u0645\u0646 10 \u0625\u0644\u0649 1",
    genres: "\u0623\u0643\u062B\u0631 \u0627\u0644\u0623\u0646\u0648\u0627\u0639",
    coverage: "\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062C\u062A\u0645\u0639 \u0644\u0640 {count} \u0645\u0646 {total}",
    series: "\u0627\u0644\u0633\u0644\u0633\u0644\u0629",
    series_count: "\u0627\u0644\u0623\u0644\u0639\u0627\u0628",
    series_completed: "\u0645\u0643\u062A\u0645\u0644\u0629",
    series_avg: "\u0627\u0644\u0645\u062A\u0648\u0633\u0637",
    series_best: "\u0627\u0644\u0623\u0641\u0636\u0644",
    top: "\u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0642\u064A\u064A\u0645\u064B\u0627",
    recent: "\u0627\u0644\u0623\u062D\u062F\u062B \u0644\u0639\u0628\u064B\u0627",
    lengths: "How Long To Beat",
    short: "\u0623\u0642\u0644 \u0645\u0646 10 \u0633\u0627\u0639\u0627\u062A",
    medium: "10\u201320 \u0633\u0627\u0639\u0629",
    long: "\u0623\u0643\u062B\u0631 \u0645\u0646 20 \u0633\u0627\u0639\u0629",
    years: "\u0633\u0646\u0648\u0627\u062A \u0627\u0644\u0625\u0635\u062F\u0627\u0631",
    dropped_title: "\u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0645\u062A\u0631\u0648\u0643\u0629",
    empty: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0628\u0639\u062F",
    empty_body: "\u0632\u0627\u0645\u0646 \u0645\u0643\u062A\u0628\u062A\u0643 \u0644\u0631\u0624\u064A\u0629 \u0627\u0644\u0623\u0631\u0642\u0627\u0645.",
    error_title: "\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A",
    avg_rating: "{value}/10",
    all_hidden: "\u0643\u0644 \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0645\u062E\u0641\u064A\u0629. \u0623\u0639\u062F \u062A\u0634\u063A\u064A\u0644 \u0628\u0639\u0636\u0647\u0627 \u0645\u0646 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u2190 \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A."
  },
  settings: {
    title: "Backloggd",
    account: "\u0627\u0644\u062D\u0633\u0627\u0628",
    appearance: "\u0627\u0644\u0645\u0638\u0647\u0631",
    game: "\u0635\u0641\u062D\u0629 \u0627\u0644\u0644\u0639\u0628\u0629",
    prices: "\u0627\u0644\u0623\u0633\u0639\u0627\u0631",
    data: "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629",
    about: "\u062D\u0648\u0644",
    saved: "\u062A\u0645 \u0627\u0644\u062D\u0641\u0638",
    saving: "\u062C\u0627\u0631\u064D \u0627\u0644\u062D\u0641\u0638\u2026",
    save_failed: "\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u062D\u0641\u0638",
    current_account: "\u0627\u0644\u062D\u0633\u0627\u0628 \u0627\u0644\u062D\u0627\u0644\u064A",
    change_account: "\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u062D\u0633\u0627\u0628",
    change_account_body: "\u0623\u062F\u062E\u0644 \u0644\u0642\u0628\u064B\u0627 \u0622\u062E\u0631 \u0623\u0648 \u0631\u0627\u0628\u0637 \u0645\u0644\u0641 \u0634\u062E\u0635\u064A \u0639\u0644\u0649 Backloggd. \u062A\u064F\u0645\u0633\u062D \u0627\u0644\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0645\u062E\u0632\u0651\u0646\u0629 \u0645\u0624\u0642\u062A\u064B\u0627 \u0648\u064A\u064F\u0639\u0627\u062F \u0645\u0632\u0627\u0645\u0646\u062A\u0647\u0627.",
    resync: "\u0625\u0639\u0627\u062F\u0629 \u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u0645\u0643\u062A\u0628\u0629",
    open_profile: "\u0641\u062A\u062D \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A",
    preset: "\u0625\u0639\u062F\u0627\u062F \u0645\u0633\u0628\u0642",
    preset_default: "\u0627\u0641\u062A\u0631\u0627\u0636\u064A",
    preset_compact: "\u0645\u062F\u0645\u062C",
    preset_large: "\u0643\u0628\u064A\u0631",
    preset_quiet: "\u0647\u0627\u062F\u0626",
    preset_custom: "\u0645\u062E\u0635\u0635",
    card_width: "\u0639\u0631\u0636 \u0627\u0644\u0628\u0637\u0627\u0642\u0629",
    gap: "\u062A\u0628\u0627\u0639\u062F \u0627\u0644\u0634\u0628\u0643\u0629",
    page_size: "\u062D\u062C\u0645 \u0627\u0644\u0635\u0641\u062D\u0629",
    default_sort: "\u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A",
    default_view: "\u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A",
    chat_button: "\u0625\u0638\u0647\u0627\u0631 \u0632\u0631 \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0641\u0648\u0642 \u062D\u0642\u0644 \u0627\u0644\u0643\u062A\u0627\u0628\u0629",
    blocks: "\u0627\u0644\u0643\u062A\u0644 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0644\u0639\u0628\u0629",
    similar_limit: "\u0639\u062F\u062F \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0645\u0634\u0627\u0628\u0647\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629",
    similar_min: "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u062F\u0646\u0649 \u0644\u062F\u0631\u062C\u0629 \u0627\u0644\u062A\u0634\u0627\u0628\u0647",
    suggest_source: "\u0645\u0635\u062F\u0631 \xAB\u0645\u0627\u0630\u0627 \u062A\u0644\u0639\u0628\xBB",
    suggest_limit: "\u0639\u062F\u062F \u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \xAB\u0645\u0627\u0630\u0627 \u062A\u0644\u0639\u0628\xBB",
    source_backlog: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631",
    source_wishlist: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u063A\u0628\u0627\u062A",
    source_both: "\u0643\u0644\u0627\u0647\u0645\u0627",
    show_native: "\u0625\u0638\u0647\u0627\u0631 \u0633\u0639\u0631 \u0627\u0644\u0645\u062A\u062C\u0631",
    store_region: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u062A\u062C\u0631",
    store_language: "\u0644\u063A\u0629 \u0627\u0644\u0645\u062A\u062C\u0631",
    convert: "\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0625\u0644\u0649 \u0639\u0645\u0644\u0629 \u0623\u062E\u0631\u0649",
    currency: "\u0627\u0644\u0639\u0645\u0644\u0629 \u0627\u0644\u0645\u0633\u062A\u0647\u062F\u0641\u0629",
    auto_sync: "\u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u062A\u0644\u0642\u0627\u0626\u064A\u0629",
    stale_hours: "\u0627\u0639\u062A\u0628\u0627\u0631 \u0627\u0644\u0645\u0643\u062A\u0628\u0629 \u0642\u062F\u064A\u0645\u0629 \u0628\u0639\u062F (\u0633\u0627\u0639\u0627\u062A)",
    meta_batch: "\u062D\u062C\u0645 \u062F\u0641\u0639\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629",
    cache: "\u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0645\u0624\u0642\u062A",
    clear_library: "\u0645\u0633\u062D \u0630\u0627\u0643\u0631\u0629 \u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0645\u0624\u0642\u062A\u0629",
    clear_meta: "\u0645\u0633\u062D \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0648\u0635\u0641\u064A\u0629 \u0644\u0640 Backloggd",
    clear_steam: "\u0645\u0633\u062D \u0628\u064A\u0627\u0646\u0627\u062A Steam",
    clear_hltb: "\u0645\u0633\u062D \u0628\u064A\u0627\u0646\u0627\u062A How Long To Beat",
    clear_all: "\u0645\u0633\u062D \u0643\u0644 \u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0645\u0624\u0642\u062A",
    clear: "\u0645\u0633\u062D",
    export_json: "\u062A\u0635\u062F\u064A\u0631 JSON",
    export_csv: "\u062A\u0635\u062F\u064A\u0631 CSV",
    legacy: "\u0644\u0627 \u064A\u0632\u0627\u0644 \u0627\u0644\u0645\u0644\u062D\u0642 \u0627\u0644\u0642\u062F\u064A\u0645 backloggd-games \u0645\u062B\u0628\u062A\u064B\u0627 \u0641\u064A {path}. \u064A\u0645\u0643\u0646\u0643 \u0625\u0632\u0627\u0644\u062A\u0647.",
    version: "\u0627\u0644\u0625\u0635\u062F\u0627\u0631 {version}",
    license: "\u0631\u062E\u0635\u0629 MIT",
    repo: "\u0641\u062A\u062D \u0627\u0644\u0645\u0633\u062A\u0648\u062F\u0639",
    data_path: "\u0645\u062C\u0644\u062F \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A: {path}",
    diagnostics: "\u0627\u0644\u062A\u0634\u062E\u064A\u0635",
    confirm_clear: "\u0645\u0633\u062D {kind}\u061F",
    confirm_clear_body: "\u064A\u064F\u0639\u0627\u062F \u0628\u0646\u0627\u0621 \u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0645\u0624\u0642\u062A \u0641\u064A \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629 \u0623\u0648 \u0639\u0646\u062F \u0632\u064A\u0627\u0631\u0629 \u0627\u0644\u0635\u0641\u062D\u0629.",
    confirm_change: "\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u062D\u0633\u0627\u0628\u061F",
    auto_off: "\u0625\u064A\u0642\u0627\u0641",
    auto_6h: "\u0643\u0644 6 \u0633\u0627\u0639\u0627\u062A",
    auto_daily: "\u064A\u0648\u0645\u064A\u064B\u0627",
    auto_weekly: "\u0623\u0633\u0628\u0648\u0639\u064A\u064B\u0627",
    language_auto: "\u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u063A\u0629 \u0627\u0644\u062A\u0637\u0628\u064A\u0642",
    library: "\u0627\u0644\u0645\u0643\u062A\u0628\u0629",
    stats: "\u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A",
    group_layout: "\u0627\u0644\u062A\u062E\u0637\u064A\u0637",
    group_cards: "\u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A",
    group_sidebar: "\u0627\u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u062C\u0627\u0646\u0628\u064A",
    group_defaults: "\u0627\u0644\u0642\u064A\u0645 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629",
    group_block_details: "\u062F\u0627\u062E\u0644 \u0627\u0644\u0643\u062A\u0644",
    group_limits: "\u0627\u0644\u062D\u062F\u0648\u062F",
    card_radius: "\u0632\u0648\u0627\u064A\u0627 \u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A",
    cover_radius: "\u0632\u0648\u0627\u064A\u0627 \u0627\u0644\u0623\u063A\u0644\u0641\u0629",
    cover_ratio: "\u0634\u0643\u0644 \u0627\u0644\u063A\u0644\u0627\u0641",
    cover_poster: "\u0645\u0644\u0635\u0642",
    cover_square: "\u0645\u0631\u0628\u0639",
    cover_wide: "\u0639\u0631\u064A\u0636",
    show_title: "\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0639\u0646\u0627\u0648\u064A\u0646",
    show_rating: "\u0625\u0638\u0647\u0627\u0631 \u062A\u0642\u064A\u064A\u0645\u0643",
    show_favorite: "\u0625\u0638\u0647\u0627\u0631 \u0646\u062C\u0645\u0629 \u0627\u0644\u0645\u0641\u0636\u0644\u0629",
    show_status: "\u0625\u0638\u0647\u0627\u0631 \u0634\u0627\u0631\u0627\u062A \u0627\u0644\u062D\u0627\u0644\u0629",
    show_community: "\u0625\u0638\u0647\u0627\u0631 \u062A\u0642\u064A\u064A\u0645 \u0627\u0644\u0645\u062C\u062A\u0645\u0639",
    show_counts: "\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0623\u0639\u062F\u0627\u062F \u0628\u062C\u0627\u0646\u0628 \u0627\u0644\u0623\u0642\u0633\u0627\u0645",
    hide_empty: "\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0623\u0642\u0633\u0627\u0645 \u0627\u0644\u062A\u064A \u0644\u0627 \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0623\u0644\u0639\u0627\u0628",
    sections_title: "\u0627\u0644\u0623\u0642\u0633\u0627\u0645",
    sections_hint: "\u0623\u0638\u0647\u0631 \u0627\u0644\u0642\u0633\u0645 \u0623\u0648 \u0623\u062E\u0641\u0647 \u0648\u063A\u064A\u0651\u0631 \u062A\u0631\u062A\u064A\u0628\u0647. \u062A\u0628\u0642\u0649 \xAB\u0643\u0644 \u0627\u0644\u0623\u0644\u0639\u0627\u0628\xBB \u0641\u064A \u0627\u0644\u0645\u0642\u062F\u0645\u0629 \u062F\u0627\u0626\u0645\u064B\u0627.",
    default_section: "\u0627\u0644\u0642\u0633\u0645 \u0639\u0646\u062F \u0641\u062A\u062D \u0627\u0644\u0645\u0643\u062A\u0628\u0629",
    defaults_hint: "\u064A\u064F\u0637\u0628\u064E\u0651\u0642 \u0641\u064A \u0627\u0644\u0645\u0631\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629 \u0627\u0644\u062A\u064A \u062A\u064F\u0641\u062A\u062D \u0641\u064A\u0647\u0627 \u0627\u0644\u0645\u0643\u062A\u0628\u0629. \u064A\u062D\u062A\u0641\u0638 \u0634\u0631\u064A\u0637 \u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0628\u0627\u062E\u062A\u064A\u0627\u0631\u0647 \u0627\u0644\u062E\u0627\u0635 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632.",
    move_up: "\u0646\u0642\u0644 \u0644\u0623\u0639\u0644\u0649",
    move_down: "\u0646\u0642\u0644 \u0644\u0623\u0633\u0641\u0644",
    show_section: "\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0642\u0633\u0645",
    hide_section: "\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0642\u0633\u0645",
    steam_reviews: "\u062F\u0631\u062C\u0629 \u062A\u0642\u064A\u064A\u0645\u0627\u062A Steam",
    steam_tags: "\u0648\u0633\u0648\u0645 Steam \u0648\u0623\u0646\u0648\u0627\u0639\u0647",
    steam_description: "\u0648\u0635\u0641 Steam",
    meta_genres: "\u0627\u0644\u0623\u0646\u0648\u0627\u0639",
    meta_distribution: "\u062A\u0648\u0632\u064A\u0639 \u0627\u0644\u062A\u0642\u064A\u064A\u0645\u0627\u062A",
    similar_played: "\u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u062A\u064A \u0644\u0639\u0628\u062A\u0647\u0627 \u0628\u0627\u0644\u0641\u0639\u0644",
    series_limit: "\u0625\u062F\u062E\u0627\u0644\u0627\u062A \u0627\u0644\u0633\u0644\u0633\u0644\u0629 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 (0 = \u0627\u0644\u0643\u0644)",
    stats_tiles: "\u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0644\u062E\u0635",
    stats_top_count: "\u0627\u0644\u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0623\u0639\u0644\u0649 \u062A\u0642\u064A\u064A\u0645\u064B\u0627 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629",
    stats_genre_count: "\u0627\u0644\u0623\u0646\u0648\u0627\u0639 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629",
    stats_year_count: "\u0633\u0646\u0648\u0627\u062A \u0627\u0644\u0625\u0635\u062F\u0627\u0631 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629",
    stats_series_count: "\u0635\u0641\u0648\u0641 \u0627\u0644\u0633\u0644\u0627\u0633\u0644 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629",
    request_delay: "\u0627\u0644\u062A\u0623\u062E\u064A\u0631 \u0628\u064A\u0646 \u0627\u0644\u0637\u0644\u0628\u0627\u062A (\u0645\u0644\u0644\u064A \u062B\u0627\u0646\u064A\u0629)",
    max_pages: "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0644\u0643\u0644 \u0645\u0632\u0627\u0645\u0646\u0629"
  },
  a11y: {
    loading: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0623\u0644\u0639\u0627\u0628",
    filters: "\u0641\u0644\u0627\u062A\u0631 \u0627\u0644\u0645\u0643\u062A\u0628\u0629"
  },
  nav: {
    games: "\u0627\u0644\u0623\u0644\u0639\u0627\u0628"
  },
  palette: {
    open: "\u0627\u0644\u0623\u0644\u0639\u0627\u0628: \u0641\u062A\u062D \u0627\u0644\u0645\u0643\u062A\u0628\u0629",
    suggest: "\u0627\u0644\u0623\u0644\u0639\u0627\u0628: \u0645\u0627\u0630\u0627 \u062A\u0644\u0639\u0628",
    sync: "\u0627\u0644\u0623\u0644\u0639\u0627\u0628: \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u0622\u0646",
    settings: "\u0627\u0644\u0623\u0644\u0639\u0627\u0628: \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A"
  },
  composer: {
    games: "\u0627\u0644\u0623\u0644\u0639\u0627\u0628"
  },
  app: {
    title: "Backloggd",
    account: "\u0627\u0644\u062D\u0633\u0627\u0628",
    search: "\u0627\u0628\u062D\u062B \u0641\u064A \u0645\u0643\u062A\u0628\u062A\u0643",
    tab_library: "\u0627\u0644\u0645\u0643\u062A\u0628\u0629",
    tab_stats: "\u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A",
    what_to_play: "\u0645\u0627\u0630\u0627 \u062A\u0644\u0639\u0628",
    menu_sync: "\u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u0622\u0646",
    menu_reload: "\u0625\u0639\u0627\u062F\u0629 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A",
    menu_settings: "\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",
    menu_change_account: "\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u062D\u0633\u0627\u0628",
    games_total: "{count} \u0644\u0639\u0628\u0629",
    loading: "\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0645\u064A\u0644\u2026",
    error_title: "\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0644\u062D\u0642",
    retry: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629",
    more: "\u0645\u0632\u064A\u062F \u0645\u0646 \u0627\u0644\u0625\u062C\u0631\u0627\u0621\u0627\u062A"
  },
  filters: {
    no_rating: "\u0628\u0644\u0627 \u062A\u0642\u064A\u064A\u0645",
    rating: "\u0627\u0644\u062A\u0642\u064A\u064A\u0645",
    favorites: "\u0627\u0644\u0645\u0641\u0636\u0644\u0629 \u0641\u0642\u0637",
    title: "\u0627\u0644\u0641\u0644\u0627\u062A\u0631",
    show: "\u0627\u0644\u0641\u0644\u0627\u062A\u0631",
    clear: "\u0645\u0633\u062D \u0627\u0644\u0643\u0644"
  },
  blocks: {
    backloggd: "Backloggd",
    screenshots: "\u0644\u0642\u0637\u0627\u062A \u0627\u0644\u0634\u0627\u0634\u0629",
    metacritic: "Metacritic",
    hltb: "How Long To Beat",
    steam: "Steam",
    similar: "\u0623\u0644\u0639\u0627\u0628 \u0645\u0634\u0627\u0628\u0647\u0629",
    series: "\u0627\u0644\u0633\u0644\u0633\u0644\u0629"
  },
  hltb: {
    main: "\u0627\u0644\u0642\u0635\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",
    main_extra: "\u0627\u0644\u0642\u0635\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 + \u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062A",
    completionist: "\u0625\u0643\u0645\u0627\u0644 \u0643\u0627\u0645\u0644",
    hours: "{hours} \u0633",
    empty: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0642\u062A \u0644\u0639\u0628 \u0644\u0647\u0630\u0627 \u0627\u0644\u0639\u0646\u0648\u0627\u0646."
  },
  steam: {
    appid: "\u0627\u0644\u062A\u0637\u0628\u064A\u0642 {appid}",
    region: "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0645\u062A\u062C\u0631 {region}",
    confidence: "\u062A\u0637\u0627\u0628\u0642 \u0628\u062B\u0642\u0629 {level}",
    confidence_high: "\u0639\u0627\u0644\u064A\u0629",
    confidence_medium: "\u0645\u062A\u0648\u0633\u0637\u0629",
    confidence_low: "\u0645\u0646\u062E\u0641\u0636\u0629",
    price: "\u0627\u0644\u0633\u0639\u0631",
    free: "\u0645\u062C\u0627\u0646\u064A",
    discount: "\u2212{percent}%",
    converted: "{amount} \u0628\u0633\u0639\u0631 {rate} ({date}\u060C {source})",
    metacritic: "Metacritic {score}",
    release: "\u0635\u062F\u0631 \u0641\u064A {date}",
    developer: "\u0627\u0644\u0645\u0637\u0648\u0651\u0631: {name}",
    reviews: "{percent}% \u0625\u064A\u062C\u0627\u0628\u064A\u0629 \u0645\u0646 {total} \u0645\u0631\u0627\u062C\u0639\u0629",
    owners: "\u0627\u0644\u0645\u0627\u0644\u0643\u0648\u0646: {range}",
    playtime: "\u0645\u062A\u0648\u0633\u0637 \u0648\u0642\u062A \u0627\u0644\u0644\u0639\u0628: {hours} \u0633",
    tags: "\u0627\u0644\u0648\u0633\u0648\u0645",
    empty: "\u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0639\u0644\u0649 Steam.",
    refine: "\u062A\u062D\u0633\u064A\u0646 \u0627\u0644\u062A\u0637\u0627\u0628\u0642"
  },
  similar: {
    score: "\u062A\u0637\u0627\u0628\u0642 {score}",
    fresh: "\u062C\u062F\u064A\u062F \u0639\u0644\u064A\u0643",
    played: "\u0644\u0642\u062F \u0644\u0639\u0628\u062A\u0647\u0627",
    empty: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u0644\u0639\u0627\u0628 \u0645\u0634\u0627\u0628\u0647\u0629 \u0628\u0639\u062F.",
    signal_series: "\u0627\u0644\u0633\u0644\u0633\u0644\u0629",
    signal_title: "\u0627\u0644\u0639\u0646\u0648\u0627\u0646",
    signal_tags: "\u0627\u0644\u0648\u0633\u0648\u0645",
    signal_genres: "\u0627\u0644\u0623\u0646\u0648\u0627\u0639"
  },
  viewer: {
    hint: "\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0623\u0633\u0647\u0645 \u062A\u0628\u062F\u0651\u0644 \u0644\u0642\u0637\u0627\u062A \u0627\u0644\u0634\u0627\u0634\u0629\u060C \u06480 \u064A\u0639\u064A\u062F \u0636\u0628\u0637 \u0627\u0644\u062A\u0643\u0628\u064A\u0631\u060C \u0648Esc \u064A\u063A\u0644\u0642.",
    open_original: "\u0641\u062A\u062D \u0627\u0644\u0623\u0635\u0644",
    reset: "\u0625\u0639\u0627\u062F\u0629 \u0636\u0628\u0637 \u0627\u0644\u062A\u0643\u0628\u064A\u0631",
    close: "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0639\u0627\u0631\u0636",
    prev: "\u0644\u0642\u0637\u0629 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",
    next: "\u0644\u0642\u0637\u0629 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",
    go_to: "\u0644\u0642\u0637\u0629 \u0627\u0644\u0634\u0627\u0634\u0629 {index}"
  },
  play: {
    title: "\u0645\u0627\u0630\u0627 \u062A\u0644\u0639\u0628",
    body: "\u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631 \u0648\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u063A\u0628\u0627\u062A.",
    empty: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u0628\u0639\u062F \u2014 \u0623\u0636\u0641 \u0623\u0644\u0639\u0627\u0628\u064B\u0627 \u0625\u0644\u0649 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631 \u0623\u0648 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u063A\u0628\u0627\u062A.",
    another: "\u0627\u0642\u062A\u0631\u0627\u062D \u0622\u062E\u0631",
    close: "\u0625\u063A\u0644\u0627\u0642",
    reason_series_played: "\u0627\u0644\u0645\u0632\u064A\u062F \u0645\u0646 {title}",
    reason_series_planned: "\u062A\u062E\u0637\u0637 \u0644\u0644\u0639\u0628 {title}",
    reason_series_dropped: "\u062A\u062E\u0644\u0651\u064A\u062A \u0639\u0646 {title}",
    reason_wishlist: "\u0641\u064A \u0642\u0627\u0626\u0645\u0629 \u0631\u063A\u0628\u0627\u062A\u0643",
    reason_new_series: "\u0634\u064A\u0621 \u062C\u062F\u064A\u062F"
  }
};

// locales/de.json
var de_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "Es ist noch kein Backloggd-Konto eingerichtet.",
    invalid_username: "\u201E{value}\u201C ist kein g\xFCltiger Backloggd-Benutzername und kein g\xFCltiger Profillink.",
    profile_not_found: "Dieses Backloggd-Profil existiert nicht.",
    profile_private: "Dieses Backloggd-Profil ist privat.",
    anubis_failed: "Die Zugriffspr\xFCfung von Backloggd konnte nicht abgeschlossen werden. Versuche es in einer Minute erneut.",
    network_error: "Der Server konnte nicht erreicht werden. Pr\xFCfe deine Verbindung und versuche es erneut.",
    rate_limited: "Der Dienst hat uns gebeten, langsamer zu machen. Versuche es gleich noch einmal.",
    parse_error: "Das Seitenlayout wurde nicht erkannt. Die Website hat sich m\xF6glicherweise ge\xE4ndert.",
    sync_in_progress: "Es l\xE4uft bereits eine Synchronisierung.",
    sync_cancelled: "Die Synchronisierung wurde abgebrochen.",
    cache_missing: "Es ist noch keine Bibliothek zwischengespeichert. F\xFChre zuerst eine Synchronisierung aus.",
    cache_corrupt: "Der Cache konnte nicht gelesen werden. F\xFChre eine Synchronisierung aus, um ihn neu aufzubauen.",
    steam_not_found: "Auf Steam nicht gefunden.",
    steam_unavailable: "Steam-Daten sind derzeit nicht verf\xFCgbar.",
    hltb_not_found: "Auf How Long To Beat nicht gefunden.",
    hltb_unavailable: "Daten von How Long To Beat sind derzeit nicht verf\xFCgbar.",
    fx_unavailable: "Wechselkurse sind derzeit nicht verf\xFCgbar.",
    meta_unavailable: "Backloggd-Metadaten sind derzeit nicht verf\xFCgbar.",
    game_not_found: "Dieses Spiel ist nicht in der Bibliothek.",
    bad_request: "Die Anfrage war ung\xFCltig.",
    response_too_large: "Die Antwort war zu gro\xDF.",
    unknown: "Etwas ist schiefgelaufen.",
    validation_error: "Pr\xFCfe das Feld \u201E{field}\u201C.",
    game_ambiguous: "Mehrere Spiele passen zu \u201E{query}\u201C: {names}. Gib einen genaueren Titel oder Slug an.",
    storage_error: "Plugin-Daten konnten nicht gelesen oder geschrieben werden. Pr\xFCfe Speicherplatz, Berechtigungen und den Datenordner."
  },
  status: {
    completed: "Abgeschlossen",
    playing: "Am Spielen",
    backlog: "Backlog",
    wishlist: "Wunschliste",
    retired: "Ausgemustert",
    shelved: "Auf Eis",
    abandoned: "Abgebrochen",
    played: "Gespielt"
  },
  sections: {
    all: "Alle Spiele",
    playing: "Am Spielen",
    completed: "Abgeschlossen",
    backlog: "Backlog",
    wishlist: "Wunschliste",
    retired: "Ausgemustert",
    shelved: "Auf Eis",
    abandoned: "Abgebrochen",
    played_only: "Gespielt ohne Status",
    favorites: "Favoriten"
  },
  sort: {
    played: "Zuletzt gespielt",
    played_asc: "Am \xE4ltesten gespielt",
    rating: "Beste Bewertung",
    rating_asc: "Schlechteste Bewertung",
    unrated: "Unbewertete zuerst",
    title: "Titel A\u2013Z",
    title_desc: "Titel Z\u2013A",
    status: "Status",
    favorites: "Favoriten zuerst",
    series: "Reihe",
    shuffle: "Zuf\xE4llig",
    label: "Sortieren"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} Spiele \xB7 synchronisiert {when}",
    not_configured: "Backloggd ist noch nicht eingerichtet. Sende /games setup <Benutzername oder Profillink>.",
    status_ok: "Konto: {username}\nSpiele: {total}\nLetzte Synchronisierung: {when}",
    status_sync: "Synchronisierung: {phase}{list}",
    setup_started: "Konto auf {username} gesetzt. Synchronisierung l\xE4uft \u2014 /games status zeigt den Fortschritt.",
    sync_started: "Synchronisierung gestartet.",
    sync_running: "Es l\xE4uft bereits eine Synchronisierung.",
    lang_set: "Chat-Sprache auf {locale} gesetzt.",
    lang_unsupported: "{locale} ist keine unterst\xFCtzte Sprache.",
    top_header: "Bestbewertet",
    suggest_header: "Was spielen",
    section_header: "{section} ({count})",
    empty: "Keine Spiele gefunden.",
    more: "+{count} weitere",
    no_library: "Die Bibliothek ist leer. F\xFChre /games sync aus.",
    games_count: {
      one: "{count} Spiel",
      few: "{count} Spiele",
      many: "{count} Spiele",
      other: "{count} Spiele"
    },
    help: "/games \u2014 Bibliotheks\xFCbersicht\n/games help \u2014 diese Hilfe\n/games status \u2014 Sync-Status und Konto\n/games setup <user> \u2014 Profil verbinden und synchronisieren\n/games sync \u2014 Synchronisierung starten\n/games lang <code> \u2014 Sprache der Chat-Antworten\n/games top [N] \u2014 bestbewertete Spiele\n/games suggest [N] \u2014 was als N\xE4chstes spielen\n/games playing|backlog|wishlist|completed|dropped \u2014 Abschnitt auflisten\n/games <text> \u2014 Bibliothek durchsuchen"
  },
  onboarding: {
    title: "Verbinde dein Backloggd-Profil",
    body: "Gib deinen Backloggd-Nicknamen oder deinen Profillink ein. Nichts verl\xE4sst deinen Rechner \u2014 das Plugin liest dein \xF6ffentliches Profil direkt.",
    placeholder: "Nickname oder https://backloggd.com/u/\u2026",
    connect: "Weiter",
    hint: "Dein Profil muss \xF6ffentlich sein.",
    sync_title: "Konto gefunden",
    sync_body: "Starte die erste Synchronisierung, um deine Bibliothek herunterzuladen. Das dauert ein bis zwei Minuten.",
    start_sync: "Synchronisierung starten",
    back: "Anderes Konto verwenden",
    sync_games: "Bisher {count} Spiele"
  },
  library: {
    sync_progress: "Synchronisiere {phase}\u2026",
    sync_running: "Synchronisiere\u2026",
    refresh: "Aktualisieren",
    stale: "Bibliothek synchronisiert {when}",
    stale_unknown: "Bibliothek ist m\xF6glicherweise veraltet",
    placeholder_title: "Bibliotheksansicht kommt bald",
    placeholder_body: "Regal, Filter und Suche folgen im n\xE4chsten Schritt.",
    results: "{from}\u2013{to} von {total}",
    empty_title: "Hier sind noch keine Spiele",
    empty_body: "Synchronisiere dein Profil, um das Regal zu f\xFCllen.",
    no_match_title: "Keine Treffer",
    no_match_body: "Versuche eine andere Suche oder setze die Filter zur\xFCck.",
    clear_filters: "Filter zur\xFCcksetzen",
    load_more: "Mehr laden",
    prev: "Vorherige Seite",
    next: "N\xE4chste Seite",
    page_size: "Pro Seite",
    view_grid: "Raster",
    view_list: "Liste",
    error_title: "Deine Bibliothek konnte nicht geladen werden",
    card_rating: "{value}/10",
    community: "{value}/10 Community",
    favorite: "Favorit",
    cancel_sync: "Sync abbrechen"
  },
  game: {
    back: "Zur\xFCck zur Bibliothek",
    open: "Auf Backloggd \xF6ffnen",
    copy: "Titel kopieren",
    copied: "Titel kopiert",
    not_found: "Dieses Spiel ist nicht in der Bibliothek.",
    series: "Mehr aus dieser Reihe",
    community: "Community {value}/10 aus {count} Bewertungen",
    year: "Erschienen {year}",
    plays: "{count} Spieler",
    distribution: "Bewertungsverteilung",
    no_meta: "Noch keine Community-Daten."
  },
  stats: {
    placeholder_title: "Statistiken kommen bald",
    placeholder_body: "Diagramme und Highlights folgen in einem sp\xE4teren Schritt.",
    total: "Spiele",
    rated: "Bewertet",
    unrated: "Unbewertet",
    average: "Durchschnitt",
    favorites: "Favoriten",
    completed: "Abgeschlossen",
    dropped: "Abgebrochen",
    partition: "Statusverteilung",
    partition_total: "Spiele",
    bands: "Bewertungsstufen",
    high: "8\u201310",
    mid: "6\u20137",
    low: "1\u20135",
    histogram: "Bewertungen 10 bis 1",
    genres: "Top-Genres",
    coverage: "Community-Daten f\xFCr {count} von {total}",
    series: "Reihen",
    series_count: "Spiele",
    series_completed: "Fertig",
    series_avg: "\xD8",
    series_best: "Bestes",
    top: "Bestbewertet",
    recent: "Zuletzt gespielt",
    lengths: "Spieldauer",
    short: "Unter 10 Std.",
    medium: "10\u201320 Std.",
    long: "\xDCber 20 Std.",
    years: "Erscheinungsjahre",
    dropped_title: "Abgebrochene Spiele",
    empty: "Noch keine Statistiken",
    empty_body: "Synchronisiere deine Bibliothek, um die Zahlen zu sehen.",
    error_title: "Statistiken konnten nicht geladen werden",
    avg_rating: "{value}/10",
    all_hidden: "Alle Statistik-Karten sind ausgeblendet. Aktiviere einige unter Einstellungen \u2192 Statistiken wieder."
  },
  settings: {
    title: "Backloggd",
    account: "Konto",
    appearance: "Darstellung",
    game: "Spielseite",
    prices: "Preise",
    data: "Daten & Synchronisierung",
    about: "\xDCber",
    saved: "Gespeichert",
    saving: "Speichern\u2026",
    save_failed: "Speichern fehlgeschlagen",
    current_account: "Aktuelles Konto",
    change_account: "Konto wechseln",
    change_account_body: "Gib einen anderen Backloggd-Nicknamen oder Profillink ein. Die zwischengespeicherte Bibliothek wird gel\xF6scht und neu synchronisiert.",
    resync: "Bibliothek neu synchronisieren",
    open_profile: "Profil \xF6ffnen",
    preset: "Voreinstellung",
    preset_default: "Standard",
    preset_compact: "Kompakt",
    preset_large: "Gro\xDF",
    preset_quiet: "Ruhig",
    preset_custom: "Benutzerdefiniert",
    card_width: "Kartenbreite",
    gap: "Rasterabstand",
    page_size: "Seitengr\xF6\xDFe",
    default_sort: "Standardsortierung",
    default_view: "Standardansicht",
    chat_button: "Eine Spiele-Schaltfl\xE4che \xFCber dem Eingabefeld anzeigen",
    blocks: "Bl\xF6cke auf der Spielseite",
    similar_limit: "Angezeigte \xE4hnliche Spiele",
    similar_min: "Mindest\xE4hnlichkeitswert",
    suggest_source: "Quelle f\xFCr \u201EWas spielen\u201C",
    suggest_limit: "Vorschl\xE4ge f\xFCr \u201EWas spielen\u201C",
    source_backlog: "Backlog",
    source_wishlist: "Wunschliste",
    source_both: "Beides",
    show_native: "Ladenpreis anzeigen",
    store_region: "Store-Region",
    store_language: "Store-Sprache",
    convert: "Preise in eine andere W\xE4hrung umrechnen",
    currency: "Zielw\xE4hrung",
    auto_sync: "Automatische Synchronisierung",
    stale_hours: "Bibliothek als veraltet markieren nach (Stunden)",
    meta_batch: "Metadaten-Stapelgr\xF6\xDFe",
    cache: "Cache",
    clear_library: "Bibliotheks-Cache leeren",
    clear_meta: "Backloggd-Metadaten leeren",
    clear_steam: "Steam-Daten leeren",
    clear_hltb: "How Long To Beat-Daten leeren",
    clear_all: "Alle Caches leeren",
    clear: "Leeren",
    export_json: "JSON exportieren",
    export_csv: "CSV exportieren",
    legacy: "Das alte Plugin backloggd-games ist noch installiert unter {path}. Du kannst es entfernen.",
    version: "Version {version}",
    license: "MIT-Lizenz",
    repo: "Repository \xF6ffnen",
    data_path: "Datenordner: {path}",
    diagnostics: "Diagnose",
    confirm_clear: "{kind} leeren?",
    confirm_clear_body: "Der Cache wird bei der n\xE4chsten Synchronisierung oder beim n\xE4chsten Seitenaufruf neu aufgebaut.",
    confirm_change: "Konto wechseln?",
    auto_off: "Aus",
    auto_6h: "Alle 6 Stunden",
    auto_daily: "T\xE4glich",
    auto_weekly: "W\xF6chentlich",
    language_auto: "App-Sprache \xFCbernehmen",
    library: "Bibliothek",
    stats: "Statistiken",
    group_layout: "Anordnung",
    group_cards: "Karten",
    group_sidebar: "Seitenleiste",
    group_defaults: "Standardwerte",
    group_block_details: "In den Bl\xF6cken",
    group_limits: "Grenzen",
    card_radius: "Kartenecken",
    cover_radius: "Cover-Ecken",
    cover_ratio: "Cover-Form",
    cover_poster: "Hochformat",
    cover_square: "Quadrat",
    cover_wide: "Breit",
    show_title: "Titel anzeigen",
    show_rating: "Eigene Bewertung anzeigen",
    show_favorite: "Favoritenstern anzeigen",
    show_status: "Status-Abzeichen anzeigen",
    show_community: "Community-Bewertung anzeigen",
    show_counts: "Anzahlen neben den Abschnitten anzeigen",
    hide_empty: "Abschnitte ohne Spiele ausblenden",
    sections_title: "Abschnitte",
    sections_hint: "Blende einen Abschnitt ein oder aus und \xE4ndere seine Reihenfolge. \u201EAlle Spiele\u201C bleibt immer an erster Stelle.",
    default_section: "Abschnitt beim \xD6ffnen der Bibliothek",
    defaults_hint: "Gilt beim n\xE4chsten \xD6ffnen der Bibliothek. Die Symbolleiste beh\xE4lt ihre eigene Auswahl auf diesem Ger\xE4t.",
    move_up: "Nach oben",
    move_down: "Nach unten",
    show_section: "Abschnitt anzeigen",
    hide_section: "Abschnitt ausblenden",
    steam_reviews: "Steam-Nutzerbewertung",
    steam_tags: "Steam-Tags und -Genres",
    steam_description: "Steam-Beschreibung",
    meta_genres: "Genres",
    meta_distribution: "Bewertungsverteilung",
    similar_played: "Bereits gespielte Spiele anzeigen",
    series_limit: "Angezeigte Serieneintr\xE4ge (0 = alle)",
    stats_tiles: "\xDCbersichtskacheln",
    stats_top_count: "Angezeigte bestbewertete Spiele",
    stats_genre_count: "Angezeigte Genres",
    stats_year_count: "Angezeigte Erscheinungsjahre",
    stats_series_count: "Angezeigte Serienzeilen",
    request_delay: "Verz\xF6gerung zwischen Anfragen (ms)",
    max_pages: "Maximale Listenseiten pro Synchronisierung"
  },
  a11y: {
    loading: "Spiele werden geladen",
    filters: "Bibliotheksfilter"
  },
  nav: {
    games: "Spiele"
  },
  palette: {
    open: "Spiele: Bibliothek \xF6ffnen",
    suggest: "Spiele: Was spielen",
    sync: "Spiele: Jetzt synchronisieren",
    settings: "Spiele: Einstellungen"
  },
  composer: {
    games: "Spiele"
  },
  app: {
    title: "Backloggd",
    account: "Konto",
    search: "Bibliothek durchsuchen",
    tab_library: "Bibliothek",
    tab_stats: "Statistiken",
    what_to_play: "Was spielen",
    menu_sync: "Jetzt synchronisieren",
    menu_reload: "Daten neu laden",
    menu_settings: "Einstellungen",
    menu_change_account: "Konto wechseln",
    games_total: "{count} Spiele",
    loading: "Laden\u2026",
    error_title: "Plugin konnte nicht geladen werden",
    retry: "Erneut versuchen",
    more: "Weitere Aktionen"
  },
  filters: {
    no_rating: "Keine Bewertung",
    rating: "Bewertung",
    favorites: "Nur Favoriten",
    title: "Filter",
    show: "Filter",
    clear: "Alle zur\xFCcksetzen"
  },
  blocks: {
    backloggd: "Backloggd",
    screenshots: "Screenshots",
    metacritic: "Metacritic",
    hltb: "How long to beat",
    steam: "Steam",
    similar: "\xC4hnliche Spiele",
    series: "Reihe"
  },
  hltb: {
    main: "Hauptgeschichte",
    main_extra: "Haupt + Extras",
    completionist: "Komplettist",
    hours: "{hours} Std.",
    empty: "Keine Spieldauer-Daten f\xFCr diesen Titel."
  },
  steam: {
    appid: "App {appid}",
    region: "Store-Region {region}",
    confidence: "\xDCbereinstimmung: {level}",
    confidence_high: "Hoch",
    confidence_medium: "Mittel",
    confidence_low: "Niedrig",
    price: "Preis",
    free: "Kostenlos",
    discount: "\u2212{percent} %",
    converted: "{amount} zu {rate} ({date}, {source})",
    metacritic: "Metacritic {score}",
    release: "Erschienen {date}",
    developer: "Entwickler: {name}",
    reviews: "{percent} % positiv von {total} Bewertungen",
    owners: "Besitzer: {range}",
    playtime: "Durchschnittliche Spielzeit: {hours} Std.",
    tags: "Tags",
    empty: "Auf Steam nicht gefunden.",
    refine: "\xDCbereinstimmung verfeinern"
  },
  similar: {
    score: "\xDCbereinstimmung {score}",
    fresh: "Neu f\xFCr dich",
    played: "Hast du gespielt",
    empty: "Noch keine \xE4hnlichen Spiele.",
    signal_series: "Serie",
    signal_title: "Titel",
    signal_tags: "Tags",
    signal_genres: "Genres"
  },
  viewer: {
    hint: "Pfeiltasten wechseln Screenshots, 0 setzt den Zoom zur\xFCck, Esc schlie\xDFt.",
    open_original: "Original \xF6ffnen",
    reset: "Zoom zur\xFCcksetzen",
    close: "Viewer schlie\xDFen",
    prev: "Vorheriger Screenshot",
    next: "N\xE4chster Screenshot",
    go_to: "Screenshot {index}"
  },
  play: {
    title: "Was spielen",
    body: "Vorschl\xE4ge aus deinem Backlog und deiner Wunschliste.",
    empty: "Noch nichts vorzuschlagen \u2014 f\xFCge Spiele zu Backlog oder Wunschliste hinzu.",
    another: "Anderer Vorschlag",
    close: "Schlie\xDFen",
    reason_series_played: "Mehr aus {title}",
    reason_series_planned: "Du planst {title}",
    reason_series_dropped: "Du hast {title} abgebrochen",
    reason_wishlist: "Auf deiner Wunschliste",
    reason_new_series: "Etwas Neues"
  }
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
    unknown: "Something went wrong.",
    validation_error: "Check the \u201C{field}\u201D field.",
    game_ambiguous: "Several games match \u201C{query}\u201D: {names}. Use a more specific title or slug.",
    storage_error: "Could not read or write plugin data. Check disk space, permissions and the data folder."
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
    shuffle: "Shuffle",
    label: "Sort"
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
    },
    help: "/games \u2014 library summary\n/games help \u2014 this help\n/games status \u2014 sync state and account\n/games setup <user> \u2014 connect a profile and sync\n/games sync \u2014 start a sync\n/games lang <code> \u2014 set the chat language\n/games top [N] \u2014 highest-rated games\n/games suggest [N] \u2014 what to play next\n/games playing|backlog|wishlist|completed|dropped \u2014 list a section\n/games <text> \u2014 search your library"
  },
  onboarding: {
    title: "Connect your Backloggd profile",
    body: "Enter your Backloggd nickname or profile link. Nothing leaves your machine \u2014 the plugin reads your public profile directly.",
    placeholder: "Nickname or https://backloggd.com/u/\u2026",
    connect: "Continue",
    hint: "Your profile must be public.",
    sync_title: "Account found",
    sync_body: "Start the first sync to download your library. It takes a minute or two.",
    start_sync: "Start sync",
    back: "Use another account",
    sync_games: "{count} games so far"
  },
  library: {
    sync_progress: "Syncing {phase}\u2026",
    sync_running: "Syncing\u2026",
    refresh: "Refresh",
    stale: "Library synced {when}",
    stale_unknown: "Library may be out of date",
    placeholder_title: "Library view is on its way",
    placeholder_body: "The shelf, filters and search land in the next step.",
    results: "{from}\u2013{to} of {total}",
    empty_title: "No games here yet",
    empty_body: "Sync your profile to fill the shelf.",
    no_match_title: "Nothing matches",
    no_match_body: "Try a different search or clear the filters.",
    clear_filters: "Clear filters",
    load_more: "Load more",
    prev: "Previous page",
    next: "Next page",
    page_size: "Per page",
    view_grid: "Grid",
    view_list: "List",
    error_title: "Could not load your library",
    card_rating: "{value}/10",
    community: "{value}/10 community",
    favorite: "Favorite",
    cancel_sync: "Cancel sync"
  },
  game: {
    back: "Back to library",
    open: "Open on Backloggd",
    copy: "Copy title",
    copied: "Title copied",
    not_found: "That game is not in the library.",
    series: "More from this series",
    community: "Community {value}/10 from {count} ratings",
    year: "Released {year}",
    plays: "{count} players",
    distribution: "Rating distribution",
    no_meta: "No community data yet."
  },
  stats: {
    placeholder_title: "Stats are on their way",
    placeholder_body: "Charts and highlights land in a later step.",
    total: "Games",
    rated: "Rated",
    unrated: "Unrated",
    average: "Average",
    favorites: "Favorites",
    completed: "Completed",
    dropped: "Dropped",
    partition: "Status mix",
    partition_total: "games",
    bands: "Rating bands",
    high: "8\u201310",
    mid: "6\u20137",
    low: "1\u20135",
    histogram: "Ratings 10 to 1",
    genres: "Top genres",
    coverage: "Community data for {count} of {total}",
    series: "Series",
    series_count: "Games",
    series_completed: "Done",
    series_avg: "Avg",
    series_best: "Best",
    top: "Top rated",
    recent: "Recently played",
    lengths: "How long to beat",
    short: "Under 10 h",
    medium: "10\u201320 h",
    long: "Over 20 h",
    years: "Release years",
    dropped_title: "Dropped games",
    empty: "No statistics yet",
    empty_body: "Sync your library to see the numbers.",
    error_title: "Could not load statistics",
    avg_rating: "{value}/10",
    all_hidden: "Every statistics card is hidden. Turn some back on in Settings \u2192 Statistics."
  },
  settings: {
    title: "Backloggd",
    account: "Account",
    appearance: "Appearance",
    game: "Game page",
    prices: "Prices",
    data: "Data & sync",
    about: "About",
    saved: "Saved",
    saving: "Saving\u2026",
    save_failed: "Could not save",
    current_account: "Current account",
    change_account: "Change account",
    change_account_body: "Enter another Backloggd nickname or profile link. The cached library is cleared and re-synced.",
    resync: "Resync library",
    open_profile: "Open profile",
    preset: "Preset",
    preset_default: "Default",
    preset_compact: "Compact",
    preset_large: "Large",
    preset_quiet: "Quiet",
    preset_custom: "Custom",
    card_width: "Card width",
    gap: "Grid gap",
    page_size: "Page size",
    default_sort: "Default sort",
    default_view: "Default view",
    chat_button: "Show a Games button above the composer",
    blocks: "Blocks on the game page",
    similar_limit: "Similar games shown",
    similar_min: "Minimum similarity score",
    suggest_source: "What-to-play source",
    suggest_limit: "What-to-play suggestions",
    source_backlog: "Backlog",
    source_wishlist: "Wishlist",
    source_both: "Both",
    show_native: "Show the store price",
    store_region: "Store region",
    store_language: "Store language",
    convert: "Convert prices to another currency",
    currency: "Target currency",
    auto_sync: "Automatic sync",
    stale_hours: "Mark the library stale after (hours)",
    meta_batch: "Metadata batch size",
    cache: "Cache",
    clear_library: "Clear the library cache",
    clear_meta: "Clear Backloggd metadata",
    clear_steam: "Clear Steam data",
    clear_hltb: "Clear How Long To Beat data",
    clear_all: "Clear every cache",
    clear: "Clear",
    export_json: "Export JSON",
    export_csv: "Export CSV",
    legacy: "The old backloggd-games plugin is still installed at {path}. You can remove it.",
    version: "Version {version}",
    license: "MIT license",
    repo: "Open the repository",
    data_path: "Data folder: {path}",
    diagnostics: "Diagnostics",
    confirm_clear: "Clear {kind}?",
    confirm_clear_body: "The cache is rebuilt on the next sync or page visit.",
    confirm_change: "Switch account?",
    auto_off: "Off",
    auto_6h: "Every 6 hours",
    auto_daily: "Daily",
    auto_weekly: "Weekly",
    language_auto: "Match the app language",
    library: "Library",
    stats: "Statistics",
    group_layout: "Layout",
    group_cards: "Cards",
    group_sidebar: "Sidebar",
    group_defaults: "Defaults",
    group_block_details: "Inside the blocks",
    group_limits: "Limits",
    card_radius: "Card corners",
    cover_radius: "Cover corners",
    cover_ratio: "Cover shape",
    cover_poster: "Poster",
    cover_square: "Square",
    cover_wide: "Wide",
    show_title: "Show titles",
    show_rating: "Show your rating",
    show_favorite: "Show the favorite star",
    show_status: "Show status badges",
    show_community: "Show community rating",
    show_counts: "Show counts next to sections",
    hide_empty: "Hide sections with no games",
    sections_title: "Sections",
    sections_hint: "Show or hide a section and change its order. \u201CAll games\u201D always stays first.",
    default_section: "Section when the library opens",
    defaults_hint: "Applies the next time the library opens. The toolbar keeps its own choice on this device.",
    move_up: "Move up",
    move_down: "Move down",
    show_section: "Show section",
    hide_section: "Hide section",
    steam_reviews: "Steam review score",
    steam_tags: "Steam tags and genres",
    steam_description: "Steam description",
    meta_genres: "Genres",
    meta_distribution: "Rating distribution",
    similar_played: "Show games you have already played",
    series_limit: "Series entries shown (0 = all)",
    stats_tiles: "Summary tiles",
    stats_top_count: "Top-rated games shown",
    stats_genre_count: "Genres shown",
    stats_year_count: "Release years shown",
    stats_series_count: "Series rows shown",
    request_delay: "Delay between requests (ms)",
    max_pages: "Maximum list pages per sync"
  },
  a11y: {
    loading: "Loading games",
    filters: "Library filters"
  },
  nav: {
    games: "Games"
  },
  palette: {
    open: "Games: open library",
    suggest: "Games: what to play",
    sync: "Games: sync now",
    settings: "Games: settings"
  },
  composer: {
    games: "Games"
  },
  app: {
    title: "Backloggd",
    account: "Account",
    search: "Search your library",
    tab_library: "Library",
    tab_stats: "Stats",
    what_to_play: "What to play",
    menu_sync: "Sync now",
    menu_reload: "Reload data",
    menu_settings: "Settings",
    menu_change_account: "Change account",
    games_total: "{count} games",
    loading: "Loading\u2026",
    error_title: "Could not load the plugin",
    retry: "Retry",
    more: "More actions"
  },
  filters: {
    no_rating: "No rating",
    rating: "Rating",
    favorites: "Favorites only",
    title: "Filters",
    show: "Filters",
    clear: "Clear all"
  },
  blocks: {
    backloggd: "Backloggd",
    screenshots: "Screenshots",
    metacritic: "Metacritic",
    hltb: "How long to beat",
    steam: "Steam",
    similar: "Similar games",
    series: "Series"
  },
  hltb: {
    main: "Main story",
    main_extra: "Main + extras",
    completionist: "Completionist",
    hours: "{hours} h",
    empty: "No playtime data for this title."
  },
  steam: {
    appid: "App {appid}",
    region: "Store region {region}",
    confidence: "{level} confidence match",
    confidence_high: "High",
    confidence_medium: "Medium",
    confidence_low: "Low",
    price: "Price",
    free: "Free",
    discount: "\u2212{percent}%",
    converted: "{amount} at {rate} ({date}, {source})",
    metacritic: "Metacritic {score}",
    release: "Released {date}",
    developer: "Developer: {name}",
    reviews: "{percent}% positive of {total} reviews",
    owners: "Owners: {range}",
    playtime: "Average playtime: {hours} h",
    tags: "Tags",
    empty: "Not found on Steam.",
    refine: "Refine match"
  },
  similar: {
    score: "Match {score}",
    fresh: "New to you",
    played: "You have played",
    empty: "No similar games yet.",
    signal_series: "Series",
    signal_title: "Title",
    signal_tags: "Tags",
    signal_genres: "Genres"
  },
  viewer: {
    hint: "Arrow keys switch screenshots, 0 resets zoom, Esc closes.",
    open_original: "Open original",
    reset: "Reset zoom",
    close: "Close viewer",
    prev: "Previous screenshot",
    next: "Next screenshot",
    go_to: "Screenshot {index}"
  },
  play: {
    title: "What to play",
    body: "Suggestions from your backlog and wishlist.",
    empty: "Nothing to suggest yet \u2014 add games to your backlog or wishlist.",
    another: "Try another",
    close: "Close",
    reason_series_played: "More from {title}",
    reason_series_planned: "You plan to play {title}",
    reason_series_dropped: "You dropped {title}",
    reason_wishlist: "On your wishlist",
    reason_new_series: "Something new"
  }
};

// locales/es.json
var es_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "Todav\xEDa no hay ninguna cuenta de Backloggd configurada.",
    invalid_username: "\xAB{value}\xBB no es un nombre de usuario ni un enlace de perfil de Backloggd v\xE1lido.",
    profile_not_found: "Ese perfil de Backloggd no existe.",
    profile_private: "Ese perfil de Backloggd es privado.",
    anubis_failed: "No se pudo completar la comprobaci\xF3n de acceso de Backloggd. Int\xE9ntalo de nuevo en un minuto.",
    network_error: "No se pudo contactar con el servidor. Comprueba tu conexi\xF3n e int\xE9ntalo de nuevo.",
    rate_limited: "El servicio nos pidi\xF3 que reduj\xE9ramos el ritmo. Int\xE9ntalo de nuevo en breve.",
    parse_error: "No se reconoci\xF3 el dise\xF1o de la p\xE1gina. Puede que el sitio haya cambiado.",
    sync_in_progress: "Ya hay una sincronizaci\xF3n en curso.",
    sync_cancelled: "La sincronizaci\xF3n se cancel\xF3.",
    cache_missing: "Todav\xEDa no hay ninguna biblioteca en cach\xE9. Ejecuta una sincronizaci\xF3n primero.",
    cache_corrupt: "No se pudo leer la cach\xE9. Ejecuta una sincronizaci\xF3n para reconstruirla.",
    steam_not_found: "No se encontr\xF3 en Steam.",
    steam_unavailable: "Los datos de Steam no est\xE1n disponibles ahora mismo.",
    hltb_not_found: "No se encontr\xF3 en How Long To Beat.",
    hltb_unavailable: "Los datos de How Long To Beat no est\xE1n disponibles ahora mismo.",
    fx_unavailable: "Los tipos de cambio no est\xE1n disponibles ahora mismo.",
    meta_unavailable: "Los metadatos de Backloggd no est\xE1n disponibles ahora mismo.",
    game_not_found: "Ese juego no est\xE1 en la biblioteca.",
    bad_request: "La solicitud no era v\xE1lida.",
    response_too_large: "La respuesta era demasiado grande.",
    unknown: "Algo sali\xF3 mal.",
    validation_error: "Revisa el campo \xAB{field}\xBB.",
    game_ambiguous: "Varios juegos coinciden con \xAB{query}\xBB: {names}. Indica un t\xEDtulo o slug m\xE1s concreto.",
    storage_error: "No se pudieron leer ni guardar los datos del plugin. Comprueba el espacio en disco, los permisos y la carpeta de datos."
  },
  status: {
    completed: "Completado",
    playing: "Jugando",
    backlog: "Pendientes",
    wishlist: "Lista de deseos",
    retired: "Retirado",
    shelved: "Aparcado",
    abandoned: "Abandonado",
    played: "Jugado"
  },
  sections: {
    all: "Todos los juegos",
    playing: "Jugando",
    completed: "Completados",
    backlog: "Pendientes",
    wishlist: "Lista de deseos",
    retired: "Retirados",
    shelved: "Aparcados",
    abandoned: "Abandonados",
    played_only: "Jugados sin estado",
    favorites: "Favoritos"
  },
  sort: {
    played: "Jugados recientemente",
    played_asc: "Jugados hace m\xE1s tiempo",
    rating: "Mejor valorados",
    rating_asc: "Peor valorados",
    unrated: "Sin valorar primero",
    title: "T\xEDtulo A\u2013Z",
    title_desc: "T\xEDtulo Z\u2013A",
    status: "Estado",
    favorites: "Favoritos primero",
    series: "Saga",
    shuffle: "Mezclar",
    label: "Ordenar"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} juegos \xB7 sincronizado {when}",
    not_configured: "Backloggd a\xFAn no est\xE1 configurado. Env\xEDa /games setup <nombre de usuario o enlace de perfil>.",
    status_ok: "Cuenta: {username}\nJuegos: {total}\n\xDAltima sincronizaci\xF3n: {when}",
    status_sync: "Sincronizaci\xF3n: {phase}{list}",
    setup_started: "Cuenta establecida en {username}. Sincronizando ahora: /games status muestra el progreso.",
    sync_started: "Sincronizaci\xF3n iniciada.",
    sync_running: "Ya hay una sincronizaci\xF3n en curso.",
    lang_set: "Idioma del chat establecido en {locale}.",
    lang_unsupported: "{locale} no es un idioma compatible.",
    top_header: "Mejor valorados",
    suggest_header: "Qu\xE9 jugar",
    section_header: "{section} ({count})",
    empty: "Ning\xFAn juego coincide.",
    more: "+{count} m\xE1s",
    no_library: "La biblioteca est\xE1 vac\xEDa. Ejecuta /games sync.",
    games_count: {
      one: "{count} juego",
      few: "{count} juegos",
      many: "{count} juegos",
      other: "{count} juegos"
    },
    help: "/games \u2014 resumen de la biblioteca\n/games help \u2014 esta ayuda\n/games status \u2014 estado de sincronizaci\xF3n y cuenta\n/games setup <user> \u2014 conectar un perfil y sincronizar\n/games sync \u2014 iniciar una sincronizaci\xF3n\n/games lang <code> \u2014 idioma de las respuestas del chat\n/games top [N] \u2014 juegos mejor valorados\n/games suggest [N] \u2014 qu\xE9 jugar despu\xE9s\n/games playing|backlog|wishlist|completed|dropped \u2014 listar una secci\xF3n\n/games <texto> \u2014 buscar en tu biblioteca"
  },
  onboarding: {
    title: "Conecta tu perfil de Backloggd",
    body: "Introduce tu apodo o enlace de perfil de Backloggd. Nada sale de tu equipo: el plugin lee tu perfil p\xFAblico directamente.",
    placeholder: "Apodo o https://backloggd.com/u/\u2026",
    connect: "Continuar",
    hint: "Tu perfil debe ser p\xFAblico.",
    sync_title: "Cuenta encontrada",
    sync_body: "Inicia la primera sincronizaci\xF3n para descargar tu biblioteca. Tarda un minuto o dos.",
    start_sync: "Iniciar sincronizaci\xF3n",
    back: "Usar otra cuenta",
    sync_games: "{count} juegos hasta ahora"
  },
  library: {
    sync_progress: "Sincronizando {phase}\u2026",
    sync_running: "Sincronizando\u2026",
    refresh: "Actualizar",
    stale: "Biblioteca sincronizada {when}",
    stale_unknown: "Puede que la biblioteca est\xE9 desactualizada",
    placeholder_title: "La vista de biblioteca est\xE1 en camino",
    placeholder_body: "La estanter\xEDa, los filtros y la b\xFAsqueda llegan en el pr\xF3ximo paso.",
    results: "{from}\u2013{to} de {total}",
    empty_title: "A\xFAn no hay juegos aqu\xED",
    empty_body: "Sincroniza tu perfil para llenar la estanter\xEDa.",
    no_match_title: "Nada coincide",
    no_match_body: "Prueba otra b\xFAsqueda o borra los filtros.",
    clear_filters: "Borrar filtros",
    load_more: "Cargar m\xE1s",
    prev: "P\xE1gina anterior",
    next: "P\xE1gina siguiente",
    page_size: "Por p\xE1gina",
    view_grid: "Cuadr\xEDcula",
    view_list: "Lista",
    error_title: "No se pudo cargar tu biblioteca",
    card_rating: "{value}/10",
    community: "{value}/10 de la comunidad",
    favorite: "Favorito",
    cancel_sync: "Cancelar sincronizaci\xF3n"
  },
  game: {
    back: "Volver a la biblioteca",
    open: "Abrir en Backloggd",
    copy: "Copiar t\xEDtulo",
    copied: "T\xEDtulo copiado",
    not_found: "Ese juego no est\xE1 en la biblioteca.",
    series: "M\xE1s de esta saga",
    community: "Comunidad {value}/10 de {count} valoraciones",
    year: "Publicado en {year}",
    plays: "{count} jugadores",
    distribution: "Distribuci\xF3n de valoraciones",
    no_meta: "A\xFAn no hay datos de la comunidad."
  },
  stats: {
    placeholder_title: "Las estad\xEDsticas est\xE1n en camino",
    placeholder_body: "Los gr\xE1ficos y los destacados llegan en un paso posterior.",
    total: "Juegos",
    rated: "Valorados",
    unrated: "Sin valorar",
    average: "Media",
    favorites: "Favoritos",
    completed: "Completados",
    dropped: "Abandonados",
    partition: "Distribuci\xF3n por estado",
    partition_total: "juegos",
    bands: "Franjas de valoraci\xF3n",
    high: "8\u201310",
    mid: "6\u20137",
    low: "1\u20135",
    histogram: "Valoraciones de 10 a 1",
    genres: "G\xE9neros principales",
    coverage: "Datos de la comunidad para {count} de {total}",
    series: "Sagas",
    series_count: "Juegos",
    series_completed: "Completados",
    series_avg: "Media",
    series_best: "Mejor",
    top: "Mejor valorados",
    recent: "Jugados recientemente",
    lengths: "Duraci\xF3n",
    short: "Menos de 10 h",
    medium: "10\u201320 h",
    long: "M\xE1s de 20 h",
    years: "A\xF1os de lanzamiento",
    dropped_title: "Juegos abandonados",
    empty: "A\xFAn no hay estad\xEDsticas",
    empty_body: "Sincroniza tu biblioteca para ver los n\xFAmeros.",
    error_title: "No se pudieron cargar las estad\xEDsticas",
    avg_rating: "{value}/10",
    all_hidden: "Todas las tarjetas de estad\xEDsticas est\xE1n ocultas. Vuelve a activar algunas en Ajustes \u2192 Estad\xEDsticas."
  },
  settings: {
    title: "Backloggd",
    account: "Cuenta",
    appearance: "Apariencia",
    game: "P\xE1gina del juego",
    prices: "Precios",
    data: "Datos y sincronizaci\xF3n",
    about: "Acerca de",
    saved: "Guardado",
    saving: "Guardando\u2026",
    save_failed: "No se pudo guardar",
    current_account: "Cuenta actual",
    change_account: "Cambiar de cuenta",
    change_account_body: "Introduce otro apodo o enlace de perfil de Backloggd. La biblioteca en cach\xE9 se borra y se vuelve a sincronizar.",
    resync: "Resincronizar biblioteca",
    open_profile: "Abrir perfil",
    preset: "Preajuste",
    preset_default: "Predeterminado",
    preset_compact: "Compacto",
    preset_large: "Grande",
    preset_quiet: "Discreto",
    preset_custom: "Personalizado",
    card_width: "Ancho de la tarjeta",
    gap: "Espacio de la cuadr\xEDcula",
    page_size: "Tama\xF1o de p\xE1gina",
    default_sort: "Orden predeterminado",
    default_view: "Vista predeterminada",
    chat_button: "Mostrar un bot\xF3n Juegos encima del compositor",
    blocks: "Bloques en la p\xE1gina del juego",
    similar_limit: "Juegos similares mostrados",
    similar_min: "Puntuaci\xF3n m\xEDnima de similitud",
    suggest_source: "Origen de las sugerencias",
    suggest_limit: "Sugerencias de qu\xE9 jugar",
    source_backlog: "Pendientes",
    source_wishlist: "Lista de deseos",
    source_both: "Ambos",
    show_native: "Mostrar el precio de la tienda",
    store_region: "Regi\xF3n de la tienda",
    store_language: "Idioma de la tienda",
    convert: "Convertir precios a otra moneda",
    currency: "Moneda de destino",
    auto_sync: "Sincronizaci\xF3n autom\xE1tica",
    stale_hours: "Marcar la biblioteca como desactualizada tras (horas)",
    meta_batch: "Tama\xF1o de lote de metadatos",
    cache: "Cach\xE9",
    clear_library: "Borrar la cach\xE9 de la biblioteca",
    clear_meta: "Borrar metadatos de Backloggd",
    clear_steam: "Borrar datos de Steam",
    clear_hltb: "Borrar datos de How Long To Beat",
    clear_all: "Borrar todas las cach\xE9s",
    clear: "Borrar",
    export_json: "Exportar JSON",
    export_csv: "Exportar CSV",
    legacy: "El antiguo plugin backloggd-games sigue instalado en {path}. Puedes eliminarlo.",
    version: "Versi\xF3n {version}",
    license: "Licencia MIT",
    repo: "Abrir el repositorio",
    data_path: "Carpeta de datos: {path}",
    diagnostics: "Diagn\xF3stico",
    confirm_clear: "\xBFBorrar {kind}?",
    confirm_clear_body: "La cach\xE9 se reconstruye en la pr\xF3xima sincronizaci\xF3n o visita a la p\xE1gina.",
    confirm_change: "\xBFCambiar de cuenta?",
    auto_off: "Desactivado",
    auto_6h: "Cada 6 horas",
    auto_daily: "Diariamente",
    auto_weekly: "Semanalmente",
    language_auto: "Igualar el idioma de la aplicaci\xF3n",
    library: "Biblioteca",
    stats: "Estad\xEDsticas",
    group_layout: "Dise\xF1o",
    group_cards: "Tarjetas",
    group_sidebar: "Panel lateral",
    group_defaults: "Valores predeterminados",
    group_block_details: "Dentro de los bloques",
    group_limits: "L\xEDmites",
    card_radius: "Esquinas de las tarjetas",
    cover_radius: "Esquinas de las portadas",
    cover_ratio: "Forma de la portada",
    cover_poster: "P\xF3ster",
    cover_square: "Cuadrada",
    cover_wide: "Ancha",
    show_title: "Mostrar t\xEDtulos",
    show_rating: "Mostrar tu valoraci\xF3n",
    show_favorite: "Mostrar la estrella de favorito",
    show_status: "Mostrar distintivos de estado",
    show_community: "Mostrar la valoraci\xF3n de la comunidad",
    show_counts: "Mostrar recuentos junto a las secciones",
    hide_empty: "Ocultar secciones sin juegos",
    sections_title: "Secciones",
    sections_hint: "Muestra u oculta una secci\xF3n y cambia su orden. \xABTodos los juegos\xBB siempre queda primero.",
    default_section: "Secci\xF3n al abrir la biblioteca",
    defaults_hint: "Se aplica la pr\xF3xima vez que se abra la biblioteca. La barra de herramientas conserva su propia elecci\xF3n en este dispositivo.",
    move_up: "Subir",
    move_down: "Bajar",
    show_section: "Mostrar secci\xF3n",
    hide_section: "Ocultar secci\xF3n",
    steam_reviews: "Puntuaci\xF3n de rese\xF1as de Steam",
    steam_tags: "Etiquetas y g\xE9neros de Steam",
    steam_description: "Descripci\xF3n de Steam",
    meta_genres: "G\xE9neros",
    meta_distribution: "Distribuci\xF3n de valoraciones",
    similar_played: "Mostrar juegos que ya has jugado",
    series_limit: "Entradas de saga mostradas (0 = todas)",
    stats_tiles: "Tarjetas resumen",
    stats_top_count: "Juegos mejor valorados mostrados",
    stats_genre_count: "G\xE9neros mostrados",
    stats_year_count: "A\xF1os de lanzamiento mostrados",
    stats_series_count: "Filas de sagas mostradas",
    request_delay: "Retardo entre solicitudes (ms)",
    max_pages: "M\xE1ximo de p\xE1ginas de lista por sincronizaci\xF3n"
  },
  a11y: {
    loading: "Cargando juegos",
    filters: "Filtros de la biblioteca"
  },
  nav: {
    games: "Juegos"
  },
  palette: {
    open: "Juegos: abrir biblioteca",
    suggest: "Juegos: qu\xE9 jugar",
    sync: "Juegos: sincronizar ahora",
    settings: "Juegos: ajustes"
  },
  composer: {
    games: "Juegos"
  },
  app: {
    title: "Backloggd",
    account: "Cuenta",
    search: "Busca en tu biblioteca",
    tab_library: "Biblioteca",
    tab_stats: "Estad\xEDsticas",
    what_to_play: "Qu\xE9 jugar",
    menu_sync: "Sincronizar ahora",
    menu_reload: "Recargar datos",
    menu_settings: "Ajustes",
    menu_change_account: "Cambiar de cuenta",
    games_total: "{count} juegos",
    loading: "Cargando\u2026",
    error_title: "No se pudo cargar el plugin",
    retry: "Reintentar",
    more: "M\xE1s acciones"
  },
  filters: {
    no_rating: "Sin valoraci\xF3n",
    rating: "Valoraci\xF3n",
    favorites: "Solo favoritos",
    title: "Filtros",
    show: "Filtros",
    clear: "Borrar todo"
  },
  blocks: {
    backloggd: "Backloggd",
    screenshots: "Capturas de pantalla",
    metacritic: "Metacritic",
    hltb: "Duraci\xF3n",
    steam: "Steam",
    similar: "Juegos similares",
    series: "Saga"
  },
  hltb: {
    main: "Historia principal",
    main_extra: "Principal + extras",
    completionist: "Completista",
    hours: "{hours} h",
    empty: "No hay datos de duraci\xF3n para este t\xEDtulo."
  },
  steam: {
    appid: "App {appid}",
    region: "Regi\xF3n de la tienda {region}",
    confidence: "Coincidencia de confianza {level}",
    confidence_high: "Alta",
    confidence_medium: "Media",
    confidence_low: "Baja",
    price: "Precio",
    free: "Gratis",
    discount: "\u2212{percent}%",
    converted: "{amount} a {rate} ({date}, {source})",
    metacritic: "Metacritic {score}",
    release: "Publicado el {date}",
    developer: "Desarrollador: {name}",
    reviews: "{percent}% de valoraciones positivas de {total}",
    owners: "Propietarios: {range}",
    playtime: "Duraci\xF3n media: {hours} h",
    tags: "Etiquetas",
    empty: "No se encontr\xF3 en Steam.",
    refine: "Ajustar coincidencia"
  },
  similar: {
    score: "Coincidencia {score}",
    fresh: "Nuevo para ti",
    played: "Ya lo has jugado",
    empty: "A\xFAn no hay juegos similares.",
    signal_series: "Serie",
    signal_title: "T\xEDtulo",
    signal_tags: "Etiquetas",
    signal_genres: "G\xE9neros"
  },
  viewer: {
    hint: "Las flechas cambian de captura, 0 restablece el zoom, Esc cierra.",
    open_original: "Abrir original",
    reset: "Restablecer zoom",
    close: "Cerrar visor",
    prev: "Captura anterior",
    next: "Captura siguiente",
    go_to: "Captura {index}"
  },
  play: {
    title: "A qu\xE9 jugar",
    body: "Sugerencias de tu backlog y lista de deseos.",
    empty: "A\xFAn no hay sugerencias: a\xF1ade juegos a tu backlog o lista de deseos.",
    another: "Otro",
    close: "Cerrar",
    reason_series_played: "M\xE1s de {title}",
    reason_series_planned: "Planeas jugar a {title}",
    reason_series_dropped: "Dejaste {title}",
    reason_wishlist: "En tu lista de deseos",
    reason_new_series: "Algo nuevo"
  }
};

// locales/fr.json
var fr_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "Aucun compte Backloggd n'est encore configur\xE9.",
    invalid_username: "\xAB {value} \xBB n'est pas un nom d'utilisateur ou un lien de profil Backloggd valide.",
    profile_not_found: "Ce profil Backloggd n'existe pas.",
    profile_private: "Ce profil Backloggd est priv\xE9.",
    anubis_failed: "La v\xE9rification d'acc\xE8s de Backloggd n'a pas pu \xEAtre effectu\xE9e. R\xE9essayez dans une minute.",
    network_error: "Impossible de joindre le serveur. V\xE9rifiez votre connexion et r\xE9essayez.",
    rate_limited: "Le service nous a demand\xE9 de ralentir. R\xE9essayez dans un instant.",
    parse_error: "La mise en page n'a pas \xE9t\xE9 reconnue. Le site a peut-\xEAtre chang\xE9.",
    sync_in_progress: "Une synchronisation est d\xE9j\xE0 en cours.",
    sync_cancelled: "La synchronisation a \xE9t\xE9 annul\xE9e.",
    cache_missing: "Aucune biblioth\xE8que n'est encore en cache. Lancez d'abord une synchronisation.",
    cache_corrupt: "Le cache n'a pas pu \xEAtre lu. Lancez une synchronisation pour le reconstruire.",
    steam_not_found: "Introuvable sur Steam.",
    steam_unavailable: "Les donn\xE9es Steam sont indisponibles pour le moment.",
    hltb_not_found: "Introuvable sur How Long To Beat.",
    hltb_unavailable: "Les donn\xE9es How Long To Beat sont indisponibles pour le moment.",
    fx_unavailable: "Les taux de change sont indisponibles pour le moment.",
    meta_unavailable: "Les m\xE9tadonn\xE9es Backloggd sont indisponibles pour le moment.",
    game_not_found: "Ce jeu n'est pas dans la biblioth\xE8que.",
    bad_request: "La requ\xEAte \xE9tait invalide.",
    response_too_large: "La r\xE9ponse \xE9tait trop volumineuse.",
    unknown: "Une erreur s'est produite.",
    validation_error: "V\xE9rifiez le champ \xAB {field} \xBB.",
    game_ambiguous: "Plusieurs jeux correspondent \xE0 \xAB {query} \xBB : {names}. Pr\xE9cisez le titre ou le slug.",
    storage_error: "Impossible de lire ou d\u2019\xE9crire les donn\xE9es du plugin. V\xE9rifiez l\u2019espace disque, les autorisations et le dossier de donn\xE9es."
  },
  status: {
    completed: "Termin\xE9",
    playing: "En cours",
    backlog: "Backlog",
    wishlist: "Liste de souhaits",
    retired: "Retir\xE9",
    shelved: "Mis de c\xF4t\xE9",
    abandoned: "Abandonn\xE9",
    played: "Jou\xE9"
  },
  sections: {
    all: "Tous les jeux",
    playing: "En cours",
    completed: "Termin\xE9s",
    backlog: "Backlog",
    wishlist: "Liste de souhaits",
    retired: "Retir\xE9s",
    shelved: "Mis de c\xF4t\xE9",
    abandoned: "Abandonn\xE9s",
    played_only: "Jou\xE9s sans statut",
    favorites: "Favoris"
  },
  sort: {
    played: "Jou\xE9s r\xE9cemment",
    played_asc: "Jou\xE9s il y a longtemps",
    rating: "Mieux not\xE9s",
    rating_asc: "Moins bien not\xE9s",
    unrated: "Non not\xE9s d'abord",
    title: "Titre A\u2013Z",
    title_desc: "Titre Z\u2013A",
    status: "Statut",
    favorites: "Favoris d'abord",
    series: "S\xE9rie",
    shuffle: "Al\xE9atoire",
    label: "Trier"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} jeux \xB7 synchronis\xE9 {when}",
    not_configured: "Backloggd n'est pas encore configur\xE9. Envoyez /games setup <nom d'utilisateur ou lien de profil>.",
    status_ok: "Compte : {username}\nJeux : {total}\nDerni\xE8re synchronisation : {when}",
    status_sync: "Synchronisation : {phase}{list}",
    setup_started: "Compte d\xE9fini sur {username}. Synchronisation en cours \u2014 /games status affiche la progression.",
    sync_started: "Synchronisation lanc\xE9e.",
    sync_running: "Une synchronisation est d\xE9j\xE0 en cours.",
    lang_set: "Langue du chat d\xE9finie sur {locale}.",
    lang_unsupported: "{locale} n'est pas une langue prise en charge.",
    top_header: "Les mieux not\xE9s",
    suggest_header: "\xC0 quoi jouer",
    section_header: "{section} ({count})",
    empty: "Aucun jeu trouv\xE9.",
    more: "+{count} de plus",
    no_library: "La biblioth\xE8que est vide. Lancez /games sync.",
    games_count: {
      one: "{count} jeu",
      few: "{count} jeux",
      many: "{count} jeux",
      other: "{count} jeux"
    },
    help: "/games \u2014 r\xE9sum\xE9 de la biblioth\xE8que\n/games help \u2014 cette aide\n/games status \u2014 \xE9tat de la synchronisation et compte\n/games setup <user> \u2014 connecter un profil et synchroniser\n/games sync \u2014 lancer une synchronisation\n/games lang <code> \u2014 langue des r\xE9ponses du chat\n/games top [N] \u2014 jeux les mieux not\xE9s\n/games suggest [N] \u2014 quoi jouer ensuite\n/games playing|backlog|wishlist|completed|dropped \u2014 lister une section\n/games <texte> \u2014 rechercher dans votre biblioth\xE8que"
  },
  onboarding: {
    title: "Connectez votre profil Backloggd",
    body: "Saisissez votre pseudo Backloggd ou le lien de votre profil. Rien ne quitte votre machine \u2014 le plugin lit directement votre profil public.",
    placeholder: "Pseudo ou https://backloggd.com/u/\u2026",
    connect: "Continuer",
    hint: "Votre profil doit \xEAtre public.",
    sync_title: "Compte trouv\xE9",
    sync_body: "Lancez la premi\xE8re synchronisation pour t\xE9l\xE9charger votre biblioth\xE8que. Cela prend une minute ou deux.",
    start_sync: "Lancer la synchronisation",
    back: "Utiliser un autre compte",
    sync_games: "{count} jeux pour l'instant"
  },
  library: {
    sync_progress: "Synchronisation : {phase}\u2026",
    sync_running: "Synchronisation\u2026",
    refresh: "Actualiser",
    stale: "Biblioth\xE8que synchronis\xE9e {when}",
    stale_unknown: "La biblioth\xE8que est peut-\xEAtre obsol\xE8te",
    placeholder_title: "La vue de la biblioth\xE8que arrive bient\xF4t",
    placeholder_body: "L'\xE9tag\xE8re, les filtres et la recherche arrivent \xE0 la prochaine \xE9tape.",
    results: "{from}\u2013{to} sur {total}",
    empty_title: "Aucun jeu ici pour l'instant",
    empty_body: "Synchronisez votre profil pour remplir l'\xE9tag\xE8re.",
    no_match_title: "Aucun r\xE9sultat",
    no_match_body: "Essayez une autre recherche ou effacez les filtres.",
    clear_filters: "Effacer les filtres",
    load_more: "Charger plus",
    prev: "Page pr\xE9c\xE9dente",
    next: "Page suivante",
    page_size: "Par page",
    view_grid: "Grille",
    view_list: "Liste",
    error_title: "Impossible de charger votre biblioth\xE8que",
    card_rating: "{value}/10",
    community: "{value}/10 communaut\xE9",
    favorite: "Favori",
    cancel_sync: "Annuler la synchronisation"
  },
  game: {
    back: "Retour \xE0 la biblioth\xE8que",
    open: "Ouvrir sur Backloggd",
    copy: "Copier le titre",
    copied: "Titre copi\xE9",
    not_found: "Ce jeu n'est pas dans la biblioth\xE8que.",
    series: "Plus de cette s\xE9rie",
    community: "Communaut\xE9 {value}/10 sur {count} notes",
    year: "Sorti en {year}",
    plays: "{count} joueurs",
    distribution: "R\xE9partition des notes",
    no_meta: "Pas encore de donn\xE9es communautaires."
  },
  stats: {
    placeholder_title: "Les statistiques arrivent bient\xF4t",
    placeholder_body: "Graphiques et faits marquants arrivent \xE0 une \xE9tape ult\xE9rieure.",
    total: "Jeux",
    rated: "Not\xE9s",
    unrated: "Non not\xE9s",
    average: "Moyenne",
    favorites: "Favoris",
    completed: "Termin\xE9s",
    dropped: "Abandonn\xE9s",
    partition: "R\xE9partition des statuts",
    partition_total: "jeux",
    bands: "Tranches de notes",
    high: "8\u201310",
    mid: "6\u20137",
    low: "1\u20135",
    histogram: "Notes de 10 \xE0 1",
    genres: "Principaux genres",
    coverage: "Donn\xE9es communautaires pour {count} sur {total}",
    series: "S\xE9ries",
    series_count: "Jeux",
    series_completed: "Termin\xE9s",
    series_avg: "Moy.",
    series_best: "Meilleur",
    top: "Les mieux not\xE9s",
    recent: "Jou\xE9s r\xE9cemment",
    lengths: "Temps de jeu",
    short: "Moins de 10 h",
    medium: "10\u201320 h",
    long: "Plus de 20 h",
    years: "Ann\xE9es de sortie",
    dropped_title: "Jeux abandonn\xE9s",
    empty: "Pas encore de statistiques",
    empty_body: "Synchronisez votre biblioth\xE8que pour voir les chiffres.",
    error_title: "Impossible de charger les statistiques",
    avg_rating: "{value}/10",
    all_hidden: "Toutes les cartes de statistiques sont masqu\xE9es. R\xE9activez-en certaines dans Param\xE8tres \u2192 Statistiques."
  },
  settings: {
    title: "Backloggd",
    account: "Compte",
    appearance: "Apparence",
    game: "Page du jeu",
    prices: "Prix",
    data: "Donn\xE9es et synchronisation",
    about: "\xC0 propos",
    saved: "Enregistr\xE9",
    saving: "Enregistrement\u2026",
    save_failed: "Impossible d'enregistrer",
    current_account: "Compte actuel",
    change_account: "Changer de compte",
    change_account_body: "Saisissez un autre pseudo ou lien de profil Backloggd. La biblioth\xE8que en cache est effac\xE9e et resynchronis\xE9e.",
    resync: "Resynchroniser la biblioth\xE8que",
    open_profile: "Ouvrir le profil",
    preset: "Pr\xE9r\xE9glage",
    preset_default: "Par d\xE9faut",
    preset_compact: "Compact",
    preset_large: "Grand",
    preset_quiet: "Discret",
    preset_custom: "Personnalis\xE9",
    card_width: "Largeur des cartes",
    gap: "Espacement de la grille",
    page_size: "Taille de page",
    default_sort: "Tri par d\xE9faut",
    default_view: "Vue par d\xE9faut",
    chat_button: "Afficher un bouton Jeux au-dessus du champ de saisie",
    blocks: "Blocs sur la page du jeu",
    similar_limit: "Jeux similaires affich\xE9s",
    similar_min: "Score de similarit\xE9 minimum",
    suggest_source: "Source de \xAB \xC0 quoi jouer \xBB",
    suggest_limit: "Suggestions \xAB \xC0 quoi jouer \xBB",
    source_backlog: "Backlog",
    source_wishlist: "Liste de souhaits",
    source_both: "Les deux",
    show_native: "Afficher le prix en boutique",
    store_region: "R\xE9gion de la boutique",
    store_language: "Langue de la boutique",
    convert: "Convertir les prix dans une autre devise",
    currency: "Devise cible",
    auto_sync: "Synchronisation automatique",
    stale_hours: "Marquer la biblioth\xE8que comme obsol\xE8te apr\xE8s (heures)",
    meta_batch: "Taille du lot de m\xE9tadonn\xE9es",
    cache: "Cache",
    clear_library: "Vider le cache de la biblioth\xE8que",
    clear_meta: "Vider les m\xE9tadonn\xE9es Backloggd",
    clear_steam: "Vider les donn\xE9es Steam",
    clear_hltb: "Vider les donn\xE9es How Long To Beat",
    clear_all: "Vider tous les caches",
    clear: "Vider",
    export_json: "Exporter en JSON",
    export_csv: "Exporter en CSV",
    legacy: "L'ancien plugin backloggd-games est encore install\xE9 \xE0 l'emplacement {path}. Vous pouvez le supprimer.",
    version: "Version {version}",
    license: "Licence MIT",
    repo: "Ouvrir le d\xE9p\xF4t",
    data_path: "Dossier de donn\xE9es : {path}",
    diagnostics: "Diagnostics",
    confirm_clear: "Vider {kind} ?",
    confirm_clear_body: "Le cache sera reconstruit \xE0 la prochaine synchronisation ou visite de page.",
    confirm_change: "Changer de compte ?",
    auto_off: "D\xE9sactiv\xE9",
    auto_6h: "Toutes les 6 heures",
    auto_daily: "Quotidien",
    auto_weekly: "Hebdomadaire",
    language_auto: "Utiliser la langue de l'application",
    library: "Biblioth\xE8que",
    stats: "Statistiques",
    group_layout: "Disposition",
    group_cards: "Cartes",
    group_sidebar: "Panneau lat\xE9ral",
    group_defaults: "Valeurs par d\xE9faut",
    group_block_details: "\xC0 l'int\xE9rieur des blocs",
    group_limits: "Limites",
    card_radius: "Coins des cartes",
    cover_radius: "Coins des jaquettes",
    cover_ratio: "Forme de la jaquette",
    cover_poster: "Affiche",
    cover_square: "Carr\xE9e",
    cover_wide: "Large",
    show_title: "Afficher les titres",
    show_rating: "Afficher votre note",
    show_favorite: "Afficher l'\xE9toile des favoris",
    show_status: "Afficher les badges de statut",
    show_community: "Afficher la note de la communaut\xE9",
    show_counts: "Afficher les nombres \xE0 c\xF4t\xE9 des sections",
    hide_empty: "Masquer les sections sans jeux",
    sections_title: "Sections",
    sections_hint: "Affichez ou masquez une section et modifiez son ordre. \xAB Tous les jeux \xBB reste toujours en premier.",
    default_section: "Section \xE0 l'ouverture de la biblioth\xE8que",
    defaults_hint: "S'applique \xE0 la prochaine ouverture de la biblioth\xE8que. La barre d'outils conserve son propre choix sur cet appareil.",
    move_up: "Monter",
    move_down: "Descendre",
    show_section: "Afficher la section",
    hide_section: "Masquer la section",
    steam_reviews: "Note des \xE9valuations Steam",
    steam_tags: "\xC9tiquettes et genres Steam",
    steam_description: "Description Steam",
    meta_genres: "Genres",
    meta_distribution: "R\xE9partition des notes",
    similar_played: "Afficher les jeux auxquels vous avez d\xE9j\xE0 jou\xE9",
    series_limit: "Entr\xE9es de s\xE9rie affich\xE9es (0 = toutes)",
    stats_tiles: "Tuiles de synth\xE8se",
    stats_top_count: "Jeux les mieux not\xE9s affich\xE9s",
    stats_genre_count: "Genres affich\xE9s",
    stats_year_count: "Ann\xE9es de sortie affich\xE9es",
    stats_series_count: "Lignes de s\xE9ries affich\xE9es",
    request_delay: "D\xE9lai entre les requ\xEAtes (ms)",
    max_pages: "Nombre maximal de pages de liste par synchronisation"
  },
  a11y: {
    loading: "Chargement des jeux",
    filters: "Filtres de la biblioth\xE8que"
  },
  nav: {
    games: "Jeux"
  },
  palette: {
    open: "Jeux : ouvrir la biblioth\xE8que",
    suggest: "Jeux : \xE0 quoi jouer",
    sync: "Jeux : synchroniser maintenant",
    settings: "Jeux : param\xE8tres"
  },
  composer: {
    games: "Jeux"
  },
  app: {
    title: "Backloggd",
    account: "Compte",
    search: "Rechercher dans votre biblioth\xE8que",
    tab_library: "Biblioth\xE8que",
    tab_stats: "Statistiques",
    what_to_play: "\xC0 quoi jouer",
    menu_sync: "Synchroniser maintenant",
    menu_reload: "Recharger les donn\xE9es",
    menu_settings: "Param\xE8tres",
    menu_change_account: "Changer de compte",
    games_total: "{count} jeux",
    loading: "Chargement\u2026",
    error_title: "Impossible de charger le plugin",
    retry: "R\xE9essayer",
    more: "Plus d'actions"
  },
  filters: {
    no_rating: "Sans note",
    rating: "Note",
    favorites: "Favoris uniquement",
    title: "Filtres",
    show: "Filtres",
    clear: "Tout effacer"
  },
  blocks: {
    backloggd: "Backloggd",
    screenshots: "Captures d'\xE9cran",
    metacritic: "Metacritic",
    hltb: "How long to beat",
    steam: "Steam",
    similar: "Jeux similaires",
    series: "S\xE9rie"
  },
  hltb: {
    main: "Histoire principale",
    main_extra: "Principale + extras",
    completionist: "Compl\xE9tiste",
    hours: "{hours} h",
    empty: "Aucune donn\xE9e de dur\xE9e pour ce titre."
  },
  steam: {
    appid: "App {appid}",
    region: "R\xE9gion de la boutique {region}",
    confidence: "Correspondance {level}",
    confidence_high: "\xC9lev\xE9e",
    confidence_medium: "Moyenne",
    confidence_low: "Faible",
    price: "Prix",
    free: "Gratuit",
    discount: "\u2212{percent} %",
    converted: "{amount} \xE0 {rate} ({date}, {source})",
    metacritic: "Metacritic {score}",
    release: "Sorti le {date}",
    developer: "D\xE9veloppeur : {name}",
    reviews: "{percent} % d'avis positifs sur {total}",
    owners: "Propri\xE9taires : {range}",
    playtime: "Dur\xE9e de jeu moyenne : {hours} h",
    tags: "Tags",
    empty: "Introuvable sur Steam.",
    refine: "Affiner la correspondance"
  },
  similar: {
    score: "Correspondance {score}",
    fresh: "Nouveau pour vous",
    played: "Vous y avez jou\xE9",
    empty: "Pas encore de jeux similaires.",
    signal_series: "S\xE9rie",
    signal_title: "Titre",
    signal_tags: "Tags",
    signal_genres: "Genres"
  },
  viewer: {
    hint: "Les fl\xE8ches changent de capture, 0 r\xE9initialise le zoom, \xC9chap ferme.",
    open_original: "Ouvrir l'original",
    reset: "R\xE9initialiser le zoom",
    close: "Fermer la visionneuse",
    prev: "Capture pr\xE9c\xE9dente",
    next: "Capture suivante",
    go_to: "Capture {index}"
  },
  play: {
    title: "\xC0 quoi jouer",
    body: "Des suggestions de votre backlog et de votre liste de souhaits.",
    empty: "Rien \xE0 sugg\xE9rer pour l'instant \u2014 ajoutez des jeux \xE0 votre backlog ou liste de souhaits.",
    another: "Un autre",
    close: "Fermer",
    reason_series_played: "Plus de {title}",
    reason_series_planned: "Vous pr\xE9voyez {title}",
    reason_series_dropped: "Vous avez abandonn\xE9 {title}",
    reason_wishlist: "Dans votre liste de souhaits",
    reason_new_series: "Quelque chose de nouveau"
  }
};

// locales/it.json
var it_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "Nessun account Backloggd \xE8 ancora configurato.",
    invalid_username: "\xAB{value}\xBB non \xE8 un nome utente n\xE9 un link al profilo Backloggd valido.",
    profile_not_found: "Quel profilo Backloggd non esiste.",
    profile_private: "Quel profilo Backloggd \xE8 privato.",
    anubis_failed: "Non \xE8 stato possibile completare il controllo di accesso di Backloggd. Riprova tra un minuto.",
    network_error: "Impossibile raggiungere il server. Controlla la connessione e riprova.",
    rate_limited: "Il servizio ci ha chiesto di rallentare. Riprova tra poco.",
    parse_error: "Il layout della pagina non \xE8 stato riconosciuto. Il sito potrebbe essere cambiato.",
    sync_in_progress: "\xC8 gi\xE0 in corso una sincronizzazione.",
    sync_cancelled: "La sincronizzazione \xE8 stata annullata.",
    cache_missing: "Nessuna libreria \xE8 ancora in cache. Esegui prima una sincronizzazione.",
    cache_corrupt: "Impossibile leggere la cache. Esegui una sincronizzazione per ricostruirla.",
    steam_not_found: "Non trovato su Steam.",
    steam_unavailable: "I dati di Steam non sono disponibili al momento.",
    hltb_not_found: "Non trovato su How Long To Beat.",
    hltb_unavailable: "I dati di How Long To Beat non sono disponibili al momento.",
    fx_unavailable: "I tassi di cambio non sono disponibili al momento.",
    meta_unavailable: "I metadati di Backloggd non sono disponibili al momento.",
    game_not_found: "Quel gioco non \xE8 nella libreria.",
    bad_request: "La richiesta non era valida.",
    response_too_large: "La risposta era troppo grande.",
    unknown: "Qualcosa \xE8 andato storto.",
    validation_error: "Controlla il campo \xAB{field}\xBB.",
    game_ambiguous: "Pi\xF9 giochi corrispondono a \xAB{query}\xBB: {names}. Indica un titolo o uno slug pi\xF9 specifico.",
    storage_error: "Impossibile leggere o scrivere i dati del plugin. Controlla spazio su disco, autorizzazioni e cartella dati."
  },
  status: {
    completed: "Completato",
    playing: "In corso",
    backlog: "Da giocare",
    wishlist: "Lista dei desideri",
    retired: "Ritirato",
    shelved: "Messo da parte",
    abandoned: "Abbandonato",
    played: "Giocato"
  },
  sections: {
    all: "Tutti i giochi",
    playing: "In corso",
    completed: "Completati",
    backlog: "Da giocare",
    wishlist: "Lista dei desideri",
    retired: "Ritirati",
    shelved: "Messi da parte",
    abandoned: "Abbandonati",
    played_only: "Giocati senza stato",
    favorites: "Preferiti"
  },
  sort: {
    played: "Giocati di recente",
    played_asc: "Giocati meno di recente",
    rating: "Voto pi\xF9 alto",
    rating_asc: "Voto pi\xF9 basso",
    unrated: "Prima i non votati",
    title: "Titolo A\u2013Z",
    title_desc: "Titolo Z\u2013A",
    status: "Stato",
    favorites: "Prima i preferiti",
    series: "Serie",
    shuffle: "Mescola",
    label: "Ordina"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} giochi \xB7 sincronizzato {when}",
    not_configured: "Backloggd non \xE8 ancora configurato. Invia /games setup <nome utente o link al profilo>.",
    status_ok: "Account: {username}\nGiochi: {total}\nUltima sincronizzazione: {when}",
    status_sync: "Sincronizzazione: {phase}{list}",
    setup_started: "Account impostato su {username}. Sincronizzazione in corso \u2014 /games status mostra i progressi.",
    sync_started: "Sincronizzazione avviata.",
    sync_running: "\xC8 gi\xE0 in corso una sincronizzazione.",
    lang_set: "Lingua della chat impostata su {locale}.",
    lang_unsupported: "{locale} non \xE8 una lingua supportata.",
    top_header: "Pi\xF9 votati",
    suggest_header: "Cosa giocare",
    section_header: "{section} ({count})",
    empty: "Nessun gioco corrisponde.",
    more: "+{count} altri",
    no_library: "La libreria \xE8 vuota. Esegui /games sync.",
    games_count: {
      one: "{count} gioco",
      few: "{count} giochi",
      many: "{count} giochi",
      other: "{count} giochi"
    },
    help: "/games \u2014 riepilogo della libreria\n/games help \u2014 questo aiuto\n/games status \u2014 stato della sincronizzazione e account\n/games setup <user> \u2014 collega un profilo e sincronizza\n/games sync \u2014 avvia una sincronizzazione\n/games lang <code> \u2014 lingua delle risposte in chat\n/games top [N] \u2014 giochi con il voto pi\xF9 alto\n/games suggest [N] \u2014 a cosa giocare dopo\n/games playing|backlog|wishlist|completed|dropped \u2014 elenca una sezione\n/games <testo> \u2014 cerca nella libreria"
  },
  onboarding: {
    title: "Collega il tuo profilo Backloggd",
    body: "Inserisci il tuo nickname o il link al profilo Backloggd. Niente esce dal tuo computer: il plugin legge direttamente il tuo profilo pubblico.",
    placeholder: "Nickname o https://backloggd.com/u/\u2026",
    connect: "Continua",
    hint: "Il tuo profilo deve essere pubblico.",
    sync_title: "Account trovato",
    sync_body: "Avvia la prima sincronizzazione per scaricare la tua libreria. Richiede un paio di minuti.",
    start_sync: "Avvia sincronizzazione",
    back: "Usa un altro account",
    sync_games: "{count} giochi finora"
  },
  library: {
    sync_progress: "Sincronizzazione in corso: {phase}\u2026",
    sync_running: "Sincronizzazione in corso\u2026",
    refresh: "Aggiorna",
    stale: "Libreria sincronizzata {when}",
    stale_unknown: "La libreria potrebbe non essere aggiornata",
    placeholder_title: "La vista della libreria sta arrivando",
    placeholder_body: "Lo scaffale, i filtri e la ricerca arrivano nel prossimo passaggio.",
    results: "{from}\u2013{to} di {total}",
    empty_title: "Ancora nessun gioco qui",
    empty_body: "Sincronizza il tuo profilo per riempire lo scaffale.",
    no_match_title: "Nessun risultato",
    no_match_body: "Prova una ricerca diversa o cancella i filtri.",
    clear_filters: "Cancella filtri",
    load_more: "Carica altri",
    prev: "Pagina precedente",
    next: "Pagina successiva",
    page_size: "Per pagina",
    view_grid: "Griglia",
    view_list: "Elenco",
    error_title: "Impossibile caricare la libreria",
    card_rating: "{value}/10",
    community: "{value}/10 dalla community",
    favorite: "Preferito",
    cancel_sync: "Annulla sincronizzazione"
  },
  game: {
    back: "Torna alla libreria",
    open: "Apri su Backloggd",
    copy: "Copia titolo",
    copied: "Titolo copiato",
    not_found: "Quel gioco non \xE8 nella libreria.",
    series: "Altro da questa serie",
    community: "Community {value}/10 su {count} valutazioni",
    year: "Uscito nel {year}",
    plays: "{count} giocatori",
    distribution: "Distribuzione dei voti",
    no_meta: "Ancora nessun dato della community."
  },
  stats: {
    placeholder_title: "Le statistiche stanno arrivando",
    placeholder_body: "Grafici e momenti salienti arrivano in un passaggio successivo.",
    total: "Giochi",
    rated: "Votati",
    unrated: "Non votati",
    average: "Media",
    favorites: "Preferiti",
    completed: "Completati",
    dropped: "Abbandonati",
    partition: "Composizione per stato",
    partition_total: "giochi",
    bands: "Fasce di voto",
    high: "8\u201310",
    mid: "6\u20137",
    low: "1\u20135",
    histogram: "Voti da 10 a 1",
    genres: "Generi principali",
    coverage: "Dati della community per {count} su {total}",
    series: "Serie",
    series_count: "Giochi",
    series_completed: "Completati",
    series_avg: "Media",
    series_best: "Migliore",
    top: "Pi\xF9 votati",
    recent: "Giocati di recente",
    lengths: "Durata",
    short: "Meno di 10 h",
    medium: "10\u201320 h",
    long: "Oltre 20 h",
    years: "Anni di uscita",
    dropped_title: "Giochi abbandonati",
    empty: "Ancora nessuna statistica",
    empty_body: "Sincronizza la libreria per vedere i numeri.",
    error_title: "Impossibile caricare le statistiche",
    avg_rating: "{value}/10",
    all_hidden: "Tutte le schede delle statistiche sono nascoste. Riattivane alcune in Impostazioni \u2192 Statistiche."
  },
  settings: {
    title: "Backloggd",
    account: "Account",
    appearance: "Aspetto",
    game: "Pagina del gioco",
    prices: "Prezzi",
    data: "Dati e sincronizzazione",
    about: "Informazioni",
    saved: "Salvato",
    saving: "Salvataggio\u2026",
    save_failed: "Impossibile salvare",
    current_account: "Account attuale",
    change_account: "Cambia account",
    change_account_body: "Inserisci un altro nickname o link al profilo Backloggd. La libreria in cache viene cancellata e risincronizzata.",
    resync: "Risincronizza libreria",
    open_profile: "Apri profilo",
    preset: "Preset",
    preset_default: "Predefinito",
    preset_compact: "Compatto",
    preset_large: "Grande",
    preset_quiet: "Discreto",
    preset_custom: "Personalizzato",
    card_width: "Larghezza scheda",
    gap: "Spaziatura griglia",
    page_size: "Dimensione pagina",
    default_sort: "Ordinamento predefinito",
    default_view: "Vista predefinita",
    chat_button: "Mostra un pulsante Giochi sopra il compositore",
    blocks: "Blocchi nella pagina del gioco",
    similar_limit: "Giochi simili mostrati",
    similar_min: "Punteggio minimo di somiglianza",
    suggest_source: "Origine del cosa giocare",
    suggest_limit: "Suggerimenti su cosa giocare",
    source_backlog: "Da giocare",
    source_wishlist: "Lista dei desideri",
    source_both: "Entrambi",
    show_native: "Mostra il prezzo dello store",
    store_region: "Regione dello store",
    store_language: "Lingua dello store",
    convert: "Converti i prezzi in un'altra valuta",
    currency: "Valuta di destinazione",
    auto_sync: "Sincronizzazione automatica",
    stale_hours: "Segna la libreria come non aggiornata dopo (ore)",
    meta_batch: "Dimensione del lotto di metadati",
    cache: "Cache",
    clear_library: "Cancella la cache della libreria",
    clear_meta: "Cancella i metadati di Backloggd",
    clear_steam: "Cancella i dati di Steam",
    clear_hltb: "Cancella i dati di How Long To Beat",
    clear_all: "Cancella tutte le cache",
    clear: "Cancella",
    export_json: "Esporta JSON",
    export_csv: "Esporta CSV",
    legacy: "Il vecchio plugin backloggd-games \xE8 ancora installato in {path}. Puoi rimuoverlo.",
    version: "Versione {version}",
    license: "Licenza MIT",
    repo: "Apri il repository",
    data_path: "Cartella dati: {path}",
    diagnostics: "Diagnostica",
    confirm_clear: "Cancellare {kind}?",
    confirm_clear_body: "La cache viene ricostruita alla prossima sincronizzazione o visita della pagina.",
    confirm_change: "Cambiare account?",
    auto_off: "Disattivata",
    auto_6h: "Ogni 6 ore",
    auto_daily: "Ogni giorno",
    auto_weekly: "Ogni settimana",
    language_auto: "Usa la lingua dell'app",
    library: "Libreria",
    stats: "Statistiche",
    group_layout: "Disposizione",
    group_cards: "Schede",
    group_sidebar: "Barra laterale",
    group_defaults: "Valori predefiniti",
    group_block_details: "Dentro i blocchi",
    group_limits: "Limiti",
    card_radius: "Angoli delle schede",
    cover_radius: "Angoli delle copertine",
    cover_ratio: "Forma della copertina",
    cover_poster: "Locandina",
    cover_square: "Quadrata",
    cover_wide: "Larga",
    show_title: "Mostra i titoli",
    show_rating: "Mostra il tuo voto",
    show_favorite: "Mostra la stella dei preferiti",
    show_status: "Mostra i badge di stato",
    show_community: "Mostra il voto della community",
    show_counts: "Mostra i conteggi accanto alle sezioni",
    hide_empty: "Nascondi le sezioni senza giochi",
    sections_title: "Sezioni",
    sections_hint: "Mostra o nascondi una sezione e cambiane l'ordine. \xABTutti i giochi\xBB resta sempre per primo.",
    default_section: "Sezione all'apertura della libreria",
    defaults_hint: "Si applica alla prossima apertura della libreria. La barra degli strumenti mantiene la propria scelta su questo dispositivo.",
    move_up: "Sposta su",
    move_down: "Sposta gi\xF9",
    show_section: "Mostra sezione",
    hide_section: "Nascondi sezione",
    steam_reviews: "Punteggio delle recensioni Steam",
    steam_tags: "Tag e generi Steam",
    steam_description: "Descrizione Steam",
    meta_genres: "Generi",
    meta_distribution: "Distribuzione dei voti",
    similar_played: "Mostra i giochi che hai gi\xE0 giocato",
    series_limit: "Voci della serie mostrate (0 = tutte)",
    stats_tiles: "Riquadri riepilogativi",
    stats_top_count: "Giochi pi\xF9 votati mostrati",
    stats_genre_count: "Generi mostrati",
    stats_year_count: "Anni di uscita mostrati",
    stats_series_count: "Righe delle serie mostrate",
    request_delay: "Ritardo tra le richieste (ms)",
    max_pages: "Numero massimo di pagine elenco per sincronizzazione"
  },
  a11y: {
    loading: "Caricamento giochi",
    filters: "Filtri della libreria"
  },
  nav: {
    games: "Giochi"
  },
  palette: {
    open: "Giochi: apri libreria",
    suggest: "Giochi: cosa giocare",
    sync: "Giochi: sincronizza ora",
    settings: "Giochi: impostazioni"
  },
  composer: {
    games: "Giochi"
  },
  app: {
    title: "Backloggd",
    account: "Account",
    search: "Cerca nella tua libreria",
    tab_library: "Libreria",
    tab_stats: "Statistiche",
    what_to_play: "Cosa giocare",
    menu_sync: "Sincronizza ora",
    menu_reload: "Ricarica dati",
    menu_settings: "Impostazioni",
    menu_change_account: "Cambia account",
    games_total: "{count} giochi",
    loading: "Caricamento\u2026",
    error_title: "Impossibile caricare il plugin",
    retry: "Riprova",
    more: "Altre azioni"
  },
  filters: {
    no_rating: "Nessun voto",
    rating: "Voto",
    favorites: "Solo preferiti",
    title: "Filtri",
    show: "Filtri",
    clear: "Cancella tutto"
  },
  blocks: {
    backloggd: "Backloggd",
    screenshots: "Screenshot",
    metacritic: "Metacritic",
    hltb: "Durata",
    steam: "Steam",
    similar: "Giochi simili",
    series: "Serie"
  },
  hltb: {
    main: "Storia principale",
    main_extra: "Principale + extra",
    completionist: "Completista",
    hours: "{hours} h",
    empty: "Nessun dato di durata per questo titolo."
  },
  steam: {
    appid: "App {appid}",
    region: "Regione dello store {region}",
    confidence: "Corrispondenza con affidabilit\xE0 {level}",
    confidence_high: "Alta",
    confidence_medium: "Media",
    confidence_low: "Bassa",
    price: "Prezzo",
    free: "Gratis",
    discount: "\u2212{percent}%",
    converted: "{amount} a {rate} ({date}, {source})",
    metacritic: "Metacritic {score}",
    release: "Uscito il {date}",
    developer: "Sviluppatore: {name}",
    reviews: "{percent}% di recensioni positive su {total}",
    owners: "Proprietari: {range}",
    playtime: "Durata media: {hours} h",
    tags: "Tag",
    empty: "Non trovato su Steam.",
    refine: "Affina la corrispondenza"
  },
  similar: {
    score: "Corrispondenza {score}",
    fresh: "Nuovo per te",
    played: "L'hai gi\xE0 giocato",
    empty: "Ancora nessun gioco simile.",
    signal_series: "Serie",
    signal_title: "Titolo",
    signal_tags: "Tag",
    signal_genres: "Generi"
  },
  viewer: {
    hint: "Le frecce cambiano screenshot, 0 reimposta lo zoom, Esc chiude.",
    open_original: "Apri originale",
    reset: "Reimposta zoom",
    close: "Chiudi visualizzatore",
    prev: "Screenshot precedente",
    next: "Screenshot successivo",
    go_to: "Screenshot {index}"
  },
  play: {
    title: "A cosa giocare",
    body: "Suggerimenti dal tuo backlog e dalla lista dei desideri.",
    empty: "Ancora niente da suggerire: aggiungi giochi al backlog o alla lista dei desideri.",
    another: "Un altro",
    close: "Chiudi",
    reason_series_played: "Altro da {title}",
    reason_series_planned: "Hai in programma {title}",
    reason_series_dropped: "Hai abbandonato {title}",
    reason_wishlist: "Nella tua lista dei desideri",
    reason_new_series: "Qualcosa di nuovo"
  }
};

// locales/ja.json
var ja_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "Backloggd \u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u307E\u3060\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002",
    invalid_username: "\u300C{value}\u300D\u306F\u6709\u52B9\u306A Backloggd \u30E6\u30FC\u30B6\u30FC\u540D\u307E\u305F\u306F\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u30EA\u30F3\u30AF\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    profile_not_found: "\u305D\u306E Backloggd \u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306F\u5B58\u5728\u3057\u307E\u305B\u3093\u3002",
    profile_private: "\u305D\u306E Backloggd \u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306F\u975E\u516C\u958B\u3067\u3059\u3002",
    anubis_failed: "Backloggd \u306E\u30A2\u30AF\u30BB\u30B9\u30C1\u30A7\u30C3\u30AF\u3092\u5B8C\u4E86\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u30021 \u5206\u307B\u3069\u5F85\u3063\u3066\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    network_error: "\u30B5\u30FC\u30D0\u30FC\u306B\u63A5\u7D9A\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u63A5\u7D9A\u3092\u78BA\u8A8D\u3057\u3066\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    rate_limited: "\u30B5\u30FC\u30D3\u30B9\u304B\u3089\u901F\u5EA6\u3092\u843D\u3068\u3059\u3088\u3046\u6C42\u3081\u3089\u308C\u307E\u3057\u305F\u3002\u3057\u3070\u3089\u304F\u3057\u3066\u304B\u3089\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    parse_error: "\u30DA\u30FC\u30B8\u306E\u30EC\u30A4\u30A2\u30A6\u30C8\u3092\u8A8D\u8B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u30B5\u30A4\u30C8\u304C\u5909\u66F4\u3055\u308C\u305F\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002",
    sync_in_progress: "\u540C\u671F\u306F\u3059\u3067\u306B\u5B9F\u884C\u4E2D\u3067\u3059\u3002",
    sync_cancelled: "\u540C\u671F\u306F\u30AD\u30E3\u30F3\u30BB\u30EB\u3055\u308C\u307E\u3057\u305F\u3002",
    cache_missing: "\u30E9\u30A4\u30D6\u30E9\u30EA\u304C\u307E\u3060\u30AD\u30E3\u30C3\u30B7\u30E5\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002\u5148\u306B\u540C\u671F\u3092\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    cache_corrupt: "\u30AD\u30E3\u30C3\u30B7\u30E5\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u540C\u671F\u3092\u5B9F\u884C\u3057\u3066\u518D\u69CB\u7BC9\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    steam_not_found: "Steam \u3067\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002",
    steam_unavailable: "Steam \u30C7\u30FC\u30BF\u306F\u73FE\u5728\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002",
    hltb_not_found: "How Long To Beat \u3067\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002",
    hltb_unavailable: "How Long To Beat \u30C7\u30FC\u30BF\u306F\u73FE\u5728\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002",
    fx_unavailable: "\u70BA\u66FF\u30EC\u30FC\u30C8\u306F\u73FE\u5728\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002",
    meta_unavailable: "Backloggd \u306E\u30E1\u30BF\u30C7\u30FC\u30BF\u306F\u73FE\u5728\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002",
    game_not_found: "\u305D\u306E\u30B2\u30FC\u30E0\u306F\u30E9\u30A4\u30D6\u30E9\u30EA\u306B\u3042\u308A\u307E\u305B\u3093\u3002",
    bad_request: "\u30EA\u30AF\u30A8\u30B9\u30C8\u304C\u7121\u52B9\u3067\u3059\u3002",
    response_too_large: "\u30EC\u30B9\u30DD\u30F3\u30B9\u304C\u5927\u304D\u3059\u304E\u307E\u3059\u3002",
    unknown: "\u554F\u984C\u304C\u767A\u751F\u3057\u307E\u3057\u305F\u3002",
    validation_error: "\u300C{field}\u300D\u30D5\u30A3\u30FC\u30EB\u30C9\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    game_ambiguous: "\u300C{query}\u300D\u306B\u8907\u6570\u306E\u30B2\u30FC\u30E0\u304C\u4E00\u81F4\u3057\u307E\u3057\u305F: {names}\u3002\u3088\u308A\u5177\u4F53\u7684\u306A\u30BF\u30A4\u30C8\u30EB\u304B slug \u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    storage_error: "\u30D7\u30E9\u30B0\u30A4\u30F3\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u66F8\u304D\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u30C7\u30A3\u30B9\u30AF\u5BB9\u91CF\u3001\u6A29\u9650\u3001\u30C7\u30FC\u30BF\u30D5\u30A9\u30EB\u30C0\u30FC\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
  },
  status: {
    completed: "\u5B8C\u4E86",
    playing: "\u30D7\u30EC\u30A4\u4E2D",
    backlog: "\u30D0\u30C3\u30AF\u30ED\u30B0",
    wishlist: "\u30A6\u30A3\u30C3\u30B7\u30E5\u30EA\u30B9\u30C8",
    retired: "\u5F15\u9000",
    shelved: "\u68DA\u4E0A\u3052",
    abandoned: "\u4E2D\u65AD",
    played: "\u30D7\u30EC\u30A4\u6E08\u307F"
  },
  sections: {
    all: "\u3059\u3079\u3066\u306E\u30B2\u30FC\u30E0",
    playing: "\u30D7\u30EC\u30A4\u4E2D",
    completed: "\u5B8C\u4E86",
    backlog: "\u30D0\u30C3\u30AF\u30ED\u30B0",
    wishlist: "\u30A6\u30A3\u30C3\u30B7\u30E5\u30EA\u30B9\u30C8",
    retired: "\u5F15\u9000",
    shelved: "\u68DA\u4E0A\u3052",
    abandoned: "\u4E2D\u65AD",
    played_only: "\u30B9\u30C6\u30FC\u30BF\u30B9\u306A\u3057\u3067\u30D7\u30EC\u30A4\u6E08\u307F",
    favorites: "\u304A\u6C17\u306B\u5165\u308A"
  },
  sort: {
    played: "\u6700\u8FD1\u30D7\u30EC\u30A4\u3057\u305F\u9806",
    played_asc: "\u53E4\u304F\u306B\u30D7\u30EC\u30A4\u3057\u305F\u9806",
    rating: "\u8A55\u4FA1\u304C\u9AD8\u3044\u9806",
    rating_asc: "\u8A55\u4FA1\u304C\u4F4E\u3044\u9806",
    unrated: "\u672A\u8A55\u4FA1\u3092\u5148\u306B",
    title: "\u30BF\u30A4\u30C8\u30EB A\u2013Z",
    title_desc: "\u30BF\u30A4\u30C8\u30EB Z\u2013A",
    status: "\u30B9\u30C6\u30FC\u30BF\u30B9",
    favorites: "\u304A\u6C17\u306B\u5165\u308A\u3092\u5148\u306B",
    series: "\u30B7\u30EA\u30FC\u30BA",
    shuffle: "\u30B7\u30E3\u30C3\u30D5\u30EB",
    label: "\u4E26\u3073\u66FF\u3048"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} \u672C\u306E\u30B2\u30FC\u30E0 \xB7 {when} \u306B\u540C\u671F",
    not_configured: "Backloggd \u304C\u307E\u3060\u8A2D\u5B9A\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002/games setup <\u30E6\u30FC\u30B6\u30FC\u540D\u307E\u305F\u306F\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u30EA\u30F3\u30AF> \u3092\u9001\u4FE1\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    status_ok: "\u30A2\u30AB\u30A6\u30F3\u30C8: {username}\n\u30B2\u30FC\u30E0: {total}\n\u6700\u7D42\u540C\u671F: {when}",
    status_sync: "\u540C\u671F: {phase}{list}",
    setup_started: "\u30A2\u30AB\u30A6\u30F3\u30C8\u3092 {username} \u306B\u8A2D\u5B9A\u3057\u307E\u3057\u305F\u3002\u540C\u671F\u4E2D\u3067\u3059 \u2014 /games status \u3067\u9032\u884C\u72B6\u6CC1\u3092\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002",
    sync_started: "\u540C\u671F\u3092\u958B\u59CB\u3057\u307E\u3057\u305F\u3002",
    sync_running: "\u540C\u671F\u306F\u3059\u3067\u306B\u5B9F\u884C\u4E2D\u3067\u3059\u3002",
    lang_set: "\u30C1\u30E3\u30C3\u30C8\u8A00\u8A9E\u3092 {locale} \u306B\u8A2D\u5B9A\u3057\u307E\u3057\u305F\u3002",
    lang_unsupported: "{locale} \u306F\u30B5\u30DD\u30FC\u30C8\u3055\u308C\u3066\u3044\u308B\u8A00\u8A9E\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    top_header: "\u9AD8\u8A55\u4FA1",
    suggest_header: "\u4F55\u3092\u30D7\u30EC\u30A4\u3059\u308B\uFF1F",
    section_header: "{section}\uFF08{count}\uFF09",
    empty: "\u4E00\u81F4\u3059\u308B\u30B2\u30FC\u30E0\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    more: "\u4ED6 {count} \u4EF6",
    no_library: "\u30E9\u30A4\u30D6\u30E9\u30EA\u304C\u7A7A\u3067\u3059\u3002/games sync \u3092\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    games_count: {
      one: "{count} \u672C\u306E\u30B2\u30FC\u30E0",
      few: "{count} \u672C\u306E\u30B2\u30FC\u30E0",
      many: "{count} \u672C\u306E\u30B2\u30FC\u30E0",
      other: "{count} \u672C\u306E\u30B2\u30FC\u30E0"
    },
    help: "/games \u2014 \u30E9\u30A4\u30D6\u30E9\u30EA\u306E\u6982\u8981\n/games help \u2014 \u3053\u306E\u30D8\u30EB\u30D7\n/games status \u2014 \u540C\u671F\u72B6\u614B\u3068\u30A2\u30AB\u30A6\u30F3\u30C8\n/games setup <user> \u2014 \u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u3092\u63A5\u7D9A\u3057\u3066\u540C\u671F\n/games sync \u2014 \u540C\u671F\u3092\u958B\u59CB\n/games lang <code> \u2014 \u30C1\u30E3\u30C3\u30C8\u306E\u8FD4\u4FE1\u8A00\u8A9E\n/games top [N] \u2014 \u8A55\u4FA1\u306E\u9AD8\u3044\u30B2\u30FC\u30E0\n/games suggest [N] \u2014 \u6B21\u306B\u904A\u3076\u3082\u306E\n/games playing|backlog|wishlist|completed|dropped \u2014 \u30BB\u30AF\u30B7\u30E7\u30F3\u3092\u4E00\u89A7\u8868\u793A\n/games <\u30C6\u30AD\u30B9\u30C8> \u2014 \u30E9\u30A4\u30D6\u30E9\u30EA\u3092\u691C\u7D22"
  },
  onboarding: {
    title: "Backloggd \u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u3092\u9023\u643A",
    body: "Backloggd \u306E\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u307E\u305F\u306F\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u30EA\u30F3\u30AF\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u30C7\u30FC\u30BF\u306F\u7AEF\u672B\u304B\u3089\u51FA\u307E\u305B\u3093 \u2014 \u30D7\u30E9\u30B0\u30A4\u30F3\u304C\u516C\u958B\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u3092\u76F4\u63A5\u8AAD\u307F\u53D6\u308A\u307E\u3059\u3002",
    placeholder: "\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u307E\u305F\u306F https://backloggd.com/u/\u2026",
    connect: "\u7D9A\u884C",
    hint: "\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u306F\u516C\u958B\u3055\u308C\u3066\u3044\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059\u3002",
    sync_title: "\u30A2\u30AB\u30A6\u30F3\u30C8\u304C\u898B\u3064\u304B\u308A\u307E\u3057\u305F",
    sync_body: "\u6700\u521D\u306E\u540C\u671F\u3092\u958B\u59CB\u3057\u3066\u30E9\u30A4\u30D6\u30E9\u30EA\u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\u3057\u307E\u3059\u30021\u301C2 \u5206\u307B\u3069\u304B\u304B\u308A\u307E\u3059\u3002",
    start_sync: "\u540C\u671F\u3092\u958B\u59CB",
    back: "\u5225\u306E\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u4F7F\u3046",
    sync_games: "\u73FE\u5728 {count} \u672C\u306E\u30B2\u30FC\u30E0"
  },
  library: {
    sync_progress: "{phase}\u3092\u540C\u671F\u4E2D\u2026",
    sync_running: "\u540C\u671F\u4E2D\u2026",
    refresh: "\u66F4\u65B0",
    stale: "\u30E9\u30A4\u30D6\u30E9\u30EA\u306F {when} \u306B\u540C\u671F\u3055\u308C\u307E\u3057\u305F",
    stale_unknown: "\u30E9\u30A4\u30D6\u30E9\u30EA\u304C\u53E4\u3044\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059",
    placeholder_title: "\u30E9\u30A4\u30D6\u30E9\u30EA\u30D3\u30E5\u30FC\u306F\u8FD1\u65E5\u516C\u958B",
    placeholder_body: "\u68DA\u3001\u30D5\u30A3\u30EB\u30BF\u30FC\u3001\u691C\u7D22\u306F\u6B21\u306E\u30B9\u30C6\u30C3\u30D7\u3067\u767B\u5834\u3057\u307E\u3059\u3002",
    results: "{from}\u301C{to} / {total}",
    empty_title: "\u3053\u3053\u306B\u306F\u307E\u3060\u30B2\u30FC\u30E0\u304C\u3042\u308A\u307E\u305B\u3093",
    empty_body: "\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u3092\u540C\u671F\u3057\u3066\u68DA\u3092\u57CB\u3081\u307E\u3057\u3087\u3046\u3002",
    no_match_title: "\u4E00\u81F4\u3059\u308B\u3082\u306E\u304C\u3042\u308A\u307E\u305B\u3093",
    no_match_body: "\u5225\u306E\u691C\u7D22\u8A9E\u3092\u8A66\u3059\u304B\u3001\u30D5\u30A3\u30EB\u30BF\u30FC\u3092\u89E3\u9664\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    clear_filters: "\u30D5\u30A3\u30EB\u30BF\u30FC\u3092\u89E3\u9664",
    load_more: "\u3055\u3089\u306B\u8AAD\u307F\u8FBC\u3080",
    prev: "\u524D\u306E\u30DA\u30FC\u30B8",
    next: "\u6B21\u306E\u30DA\u30FC\u30B8",
    page_size: "1 \u30DA\u30FC\u30B8\u3042\u305F\u308A",
    view_grid: "\u30B0\u30EA\u30C3\u30C9",
    view_list: "\u30EA\u30B9\u30C8",
    error_title: "\u30E9\u30A4\u30D6\u30E9\u30EA\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F",
    card_rating: "{value}/10",
    community: "\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3 {value}/10",
    favorite: "\u304A\u6C17\u306B\u5165\u308A",
    cancel_sync: "\u540C\u671F\u3092\u30AD\u30E3\u30F3\u30BB\u30EB"
  },
  game: {
    back: "\u30E9\u30A4\u30D6\u30E9\u30EA\u306B\u623B\u308B",
    open: "Backloggd \u3067\u958B\u304F",
    copy: "\u30BF\u30A4\u30C8\u30EB\u3092\u30B3\u30D4\u30FC",
    copied: "\u30BF\u30A4\u30C8\u30EB\u3092\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",
    not_found: "\u305D\u306E\u30B2\u30FC\u30E0\u306F\u30E9\u30A4\u30D6\u30E9\u30EA\u306B\u3042\u308A\u307E\u305B\u3093\u3002",
    series: "\u3053\u306E\u30B7\u30EA\u30FC\u30BA\u306E\u4ED6\u306E\u30B2\u30FC\u30E0",
    community: "\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3\u8A55\u4FA1 {value}/10\uFF08{count} \u4EF6\uFF09",
    year: "{year} \u5E74\u767A\u58F2",
    plays: "\u30D7\u30EC\u30A4\u30E4\u30FC {count} \u4EBA",
    distribution: "\u8A55\u4FA1\u5206\u5E03",
    no_meta: "\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3\u30C7\u30FC\u30BF\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002"
  },
  stats: {
    placeholder_title: "\u7D71\u8A08\u306F\u8FD1\u65E5\u516C\u958B",
    placeholder_body: "\u30B0\u30E9\u30D5\u3068\u30CF\u30A4\u30E9\u30A4\u30C8\u306F\u5F8C\u306E\u30B9\u30C6\u30C3\u30D7\u3067\u767B\u5834\u3057\u307E\u3059\u3002",
    total: "\u30B2\u30FC\u30E0",
    rated: "\u8A55\u4FA1\u6E08\u307F",
    unrated: "\u672A\u8A55\u4FA1",
    average: "\u5E73\u5747",
    favorites: "\u304A\u6C17\u306B\u5165\u308A",
    completed: "\u5B8C\u4E86",
    dropped: "\u4E2D\u65AD",
    partition: "\u30B9\u30C6\u30FC\u30BF\u30B9\u69CB\u6210",
    partition_total: "\u672C\u306E\u30B2\u30FC\u30E0",
    bands: "\u8A55\u4FA1\u5E2F",
    high: "8\u201310",
    mid: "6\u20137",
    low: "1\u20135",
    histogram: "\u8A55\u4FA1 10 \u304B\u3089 1",
    genres: "\u4EBA\u6C17\u30B8\u30E3\u30F3\u30EB",
    coverage: "{total} \u672C\u4E2D {count} \u672C\u306E\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3\u30C7\u30FC\u30BF",
    series: "\u30B7\u30EA\u30FC\u30BA",
    series_count: "\u30B2\u30FC\u30E0",
    series_completed: "\u30AF\u30EA\u30A2",
    series_avg: "\u5E73\u5747",
    series_best: "\u6700\u9AD8",
    top: "\u9AD8\u8A55\u4FA1",
    recent: "\u6700\u8FD1\u30D7\u30EC\u30A4\u3057\u305F",
    lengths: "How Long To Beat",
    short: "10 \u6642\u9593\u672A\u6E80",
    medium: "10\u301C20 \u6642\u9593",
    long: "20 \u6642\u9593\u8D85",
    years: "\u767A\u58F2\u5E74",
    dropped_title: "\u4E2D\u65AD\u3057\u305F\u30B2\u30FC\u30E0",
    empty: "\u7D71\u8A08\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
    empty_body: "\u30E9\u30A4\u30D6\u30E9\u30EA\u3092\u540C\u671F\u3057\u3066\u6570\u5024\u3092\u78BA\u8A8D\u3057\u307E\u3057\u3087\u3046\u3002",
    error_title: "\u7D71\u8A08\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F",
    avg_rating: "{value}/10",
    all_hidden: "\u3059\u3079\u3066\u306E\u7D71\u8A08\u30AB\u30FC\u30C9\u304C\u975E\u8868\u793A\u3067\u3059\u3002\u300C\u8A2D\u5B9A \u2192 \u7D71\u8A08\u300D\u3067\u3044\u304F\u3064\u304B\u3092\u30AA\u30F3\u306B\u623B\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
  },
  settings: {
    title: "Backloggd",
    account: "\u30A2\u30AB\u30A6\u30F3\u30C8",
    appearance: "\u5916\u89B3",
    game: "\u30B2\u30FC\u30E0\u30DA\u30FC\u30B8",
    prices: "\u4FA1\u683C",
    data: "\u30C7\u30FC\u30BF\u3068\u540C\u671F",
    about: "\u6982\u8981",
    saved: "\u4FDD\u5B58\u3057\u307E\u3057\u305F",
    saving: "\u4FDD\u5B58\u4E2D\u2026",
    save_failed: "\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",
    current_account: "\u73FE\u5728\u306E\u30A2\u30AB\u30A6\u30F3\u30C8",
    change_account: "\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5909\u66F4",
    change_account_body: "\u5225\u306E Backloggd \u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u307E\u305F\u306F\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u30EA\u30F3\u30AF\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u30AD\u30E3\u30C3\u30B7\u30E5\u3055\u308C\u305F\u30E9\u30A4\u30D6\u30E9\u30EA\u306F\u6D88\u53BB\u3055\u308C\u3001\u518D\u540C\u671F\u3055\u308C\u307E\u3059\u3002",
    resync: "\u30E9\u30A4\u30D6\u30E9\u30EA\u3092\u518D\u540C\u671F",
    open_profile: "\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u3092\u958B\u304F",
    preset: "\u30D7\u30EA\u30BB\u30C3\u30C8",
    preset_default: "\u30C7\u30D5\u30A9\u30EB\u30C8",
    preset_compact: "\u30B3\u30F3\u30D1\u30AF\u30C8",
    preset_large: "\u30E9\u30FC\u30B8",
    preset_quiet: "\u63A7\u3048\u3081",
    preset_custom: "\u30AB\u30B9\u30BF\u30E0",
    card_width: "\u30AB\u30FC\u30C9\u5E45",
    gap: "\u30B0\u30EA\u30C3\u30C9\u9593\u9694",
    page_size: "\u30DA\u30FC\u30B8\u30B5\u30A4\u30BA",
    default_sort: "\u65E2\u5B9A\u306E\u4E26\u3073\u66FF\u3048",
    default_view: "\u65E2\u5B9A\u306E\u8868\u793A",
    chat_button: "\u5165\u529B\u6B04\u306E\u4E0A\u306B\u30B2\u30FC\u30E0\u30DC\u30BF\u30F3\u3092\u8868\u793A",
    blocks: "\u30B2\u30FC\u30E0\u30DA\u30FC\u30B8\u306E\u30D6\u30ED\u30C3\u30AF",
    similar_limit: "\u8868\u793A\u3059\u308B\u985E\u4F3C\u30B2\u30FC\u30E0\u6570",
    similar_min: "\u985E\u4F3C\u5EA6\u306E\u6700\u5C0F\u30B9\u30B3\u30A2",
    suggest_source: "\u300C\u4F55\u3092\u30D7\u30EC\u30A4\u3059\u308B\uFF1F\u300D\u306E\u30BD\u30FC\u30B9",
    suggest_limit: "\u300C\u4F55\u3092\u30D7\u30EC\u30A4\u3059\u308B\uFF1F\u300D\u306E\u63D0\u6848\u6570",
    source_backlog: "\u30D0\u30C3\u30AF\u30ED\u30B0",
    source_wishlist: "\u30A6\u30A3\u30C3\u30B7\u30E5\u30EA\u30B9\u30C8",
    source_both: "\u4E21\u65B9",
    show_native: "\u30B9\u30C8\u30A2\u4FA1\u683C\u3092\u8868\u793A",
    store_region: "\u30B9\u30C8\u30A2\u5730\u57DF",
    store_language: "\u30B9\u30C8\u30A2\u8A00\u8A9E",
    convert: "\u4FA1\u683C\u3092\u5225\u306E\u901A\u8CA8\u306B\u63DB\u7B97",
    currency: "\u63DB\u7B97\u5148\u306E\u901A\u8CA8",
    auto_sync: "\u81EA\u52D5\u540C\u671F",
    stale_hours: "\u30E9\u30A4\u30D6\u30E9\u30EA\u3092\u53E4\u3044\u3068\u898B\u306A\u3059\u307E\u3067\u306E\u6642\u9593\uFF08\u6642\u9593\uFF09",
    meta_batch: "\u30E1\u30BF\u30C7\u30FC\u30BF\u306E\u30D0\u30C3\u30C1\u30B5\u30A4\u30BA",
    cache: "\u30AD\u30E3\u30C3\u30B7\u30E5",
    clear_library: "\u30E9\u30A4\u30D6\u30E9\u30EA\u306E\u30AD\u30E3\u30C3\u30B7\u30E5\u3092\u6D88\u53BB",
    clear_meta: "Backloggd \u306E\u30E1\u30BF\u30C7\u30FC\u30BF\u3092\u6D88\u53BB",
    clear_steam: "Steam \u30C7\u30FC\u30BF\u3092\u6D88\u53BB",
    clear_hltb: "How Long To Beat \u30C7\u30FC\u30BF\u3092\u6D88\u53BB",
    clear_all: "\u3059\u3079\u3066\u306E\u30AD\u30E3\u30C3\u30B7\u30E5\u3092\u6D88\u53BB",
    clear: "\u6D88\u53BB",
    export_json: "JSON \u3067\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8",
    export_csv: "CSV \u3067\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8",
    legacy: "\u53E4\u3044 backloggd-games \u30D7\u30E9\u30B0\u30A4\u30F3\u304C {path} \u306B\u307E\u3060\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u3055\u308C\u3066\u3044\u307E\u3059\u3002\u524A\u9664\u3067\u304D\u307E\u3059\u3002",
    version: "\u30D0\u30FC\u30B8\u30E7\u30F3 {version}",
    license: "MIT \u30E9\u30A4\u30BB\u30F3\u30B9",
    repo: "\u30EA\u30DD\u30B8\u30C8\u30EA\u3092\u958B\u304F",
    data_path: "\u30C7\u30FC\u30BF\u30D5\u30A9\u30EB\u30C0: {path}",
    diagnostics: "\u8A3A\u65AD",
    confirm_clear: "{kind}\u3092\u6D88\u53BB\u3057\u307E\u3059\u304B\uFF1F",
    confirm_clear_body: "\u30AD\u30E3\u30C3\u30B7\u30E5\u306F\u6B21\u56DE\u306E\u540C\u671F\u307E\u305F\u306F\u30DA\u30FC\u30B8\u8868\u793A\u6642\u306B\u518D\u69CB\u7BC9\u3055\u308C\u307E\u3059\u3002",
    confirm_change: "\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5207\u308A\u66FF\u3048\u307E\u3059\u304B\uFF1F",
    auto_off: "\u30AA\u30D5",
    auto_6h: "6 \u6642\u9593\u3054\u3068",
    auto_daily: "\u6BCE\u65E5",
    auto_weekly: "\u6BCE\u9031",
    language_auto: "\u30A2\u30D7\u30EA\u306E\u8A00\u8A9E\u306B\u5408\u308F\u305B\u308B",
    library: "\u30E9\u30A4\u30D6\u30E9\u30EA",
    stats: "\u7D71\u8A08",
    group_layout: "\u30EC\u30A4\u30A2\u30A6\u30C8",
    group_cards: "\u30AB\u30FC\u30C9",
    group_sidebar: "\u30B5\u30A4\u30C9\u30D0\u30FC",
    group_defaults: "\u65E2\u5B9A\u5024",
    group_block_details: "\u30D6\u30ED\u30C3\u30AF\u5185",
    group_limits: "\u4E0A\u9650",
    card_radius: "\u30AB\u30FC\u30C9\u306E\u89D2",
    cover_radius: "\u30AB\u30D0\u30FC\u306E\u89D2",
    cover_ratio: "\u30AB\u30D0\u30FC\u306E\u5F62\u72B6",
    cover_poster: "\u30DD\u30B9\u30BF\u30FC",
    cover_square: "\u6B63\u65B9\u5F62",
    cover_wide: "\u30EF\u30A4\u30C9",
    show_title: "\u30BF\u30A4\u30C8\u30EB\u3092\u8868\u793A",
    show_rating: "\u3042\u306A\u305F\u306E\u8A55\u4FA1\u3092\u8868\u793A",
    show_favorite: "\u304A\u6C17\u306B\u5165\u308A\u30B9\u30BF\u30FC\u3092\u8868\u793A",
    show_status: "\u30B9\u30C6\u30FC\u30BF\u30B9\u30D0\u30C3\u30B8\u3092\u8868\u793A",
    show_community: "\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3\u8A55\u4FA1\u3092\u8868\u793A",
    show_counts: "\u30BB\u30AF\u30B7\u30E7\u30F3\u306E\u6A2A\u306B\u4EF6\u6570\u3092\u8868\u793A",
    hide_empty: "\u30B2\u30FC\u30E0\u306E\u306A\u3044\u30BB\u30AF\u30B7\u30E7\u30F3\u3092\u96A0\u3059",
    sections_title: "\u30BB\u30AF\u30B7\u30E7\u30F3",
    sections_hint: "\u30BB\u30AF\u30B7\u30E7\u30F3\u306E\u8868\u793A\uFF0F\u975E\u8868\u793A\u3068\u9806\u5E8F\u3092\u5909\u66F4\u3067\u304D\u307E\u3059\u3002\u300C\u3059\u3079\u3066\u306E\u30B2\u30FC\u30E0\u300D\u306F\u5E38\u306B\u5148\u982D\u306B\u56FA\u5B9A\u3055\u308C\u307E\u3059\u3002",
    default_section: "\u30E9\u30A4\u30D6\u30E9\u30EA\u3092\u958B\u3044\u305F\u3068\u304D\u306E\u30BB\u30AF\u30B7\u30E7\u30F3",
    defaults_hint: "\u6B21\u56DE\u30E9\u30A4\u30D6\u30E9\u30EA\u3092\u958B\u3044\u305F\u3068\u304D\u306B\u9069\u7528\u3055\u308C\u307E\u3059\u3002\u30C4\u30FC\u30EB\u30D0\u30FC\u306F\u3053\u306E\u30C7\u30D0\u30A4\u30B9\u4E0A\u306E\u72EC\u81EA\u306E\u9078\u629E\u3092\u4FDD\u3061\u307E\u3059\u3002",
    move_up: "\u4E0A\u3078\u79FB\u52D5",
    move_down: "\u4E0B\u3078\u79FB\u52D5",
    show_section: "\u30BB\u30AF\u30B7\u30E7\u30F3\u3092\u8868\u793A",
    hide_section: "\u30BB\u30AF\u30B7\u30E7\u30F3\u3092\u96A0\u3059",
    steam_reviews: "Steam \u30EC\u30D3\u30E5\u30FC\u30B9\u30B3\u30A2",
    steam_tags: "Steam \u30BF\u30B0\u3068\u30B8\u30E3\u30F3\u30EB",
    steam_description: "Steam \u306E\u8AAC\u660E",
    meta_genres: "\u30B8\u30E3\u30F3\u30EB",
    meta_distribution: "\u8A55\u4FA1\u5206\u5E03",
    similar_played: "\u3059\u3067\u306B\u30D7\u30EC\u30A4\u3057\u305F\u30B2\u30FC\u30E0\u3092\u8868\u793A",
    series_limit: "\u8868\u793A\u3059\u308B\u30B7\u30EA\u30FC\u30BA\u9805\u76EE\uFF080 = \u3059\u3079\u3066\uFF09",
    stats_tiles: "\u6982\u8981\u30BF\u30A4\u30EB",
    stats_top_count: "\u8868\u793A\u3059\u308B\u9AD8\u8A55\u4FA1\u30B2\u30FC\u30E0\u6570",
    stats_genre_count: "\u8868\u793A\u3059\u308B\u30B8\u30E3\u30F3\u30EB\u6570",
    stats_year_count: "\u8868\u793A\u3059\u308B\u767A\u58F2\u5E74\u6570",
    stats_series_count: "\u8868\u793A\u3059\u308B\u30B7\u30EA\u30FC\u30BA\u884C\u6570",
    request_delay: "\u30EA\u30AF\u30A8\u30B9\u30C8\u9593\u306E\u9045\u5EF6\uFF08\u30DF\u30EA\u79D2\uFF09",
    max_pages: "\u540C\u671F\u3042\u305F\u308A\u306E\u6700\u5927\u30EA\u30B9\u30C8\u30DA\u30FC\u30B8\u6570"
  },
  a11y: {
    loading: "\u30B2\u30FC\u30E0\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D",
    filters: "\u30E9\u30A4\u30D6\u30E9\u30EA\u306E\u30D5\u30A3\u30EB\u30BF\u30FC"
  },
  nav: {
    games: "\u30B2\u30FC\u30E0"
  },
  palette: {
    open: "\u30B2\u30FC\u30E0: \u30E9\u30A4\u30D6\u30E9\u30EA\u3092\u958B\u304F",
    suggest: "\u30B2\u30FC\u30E0: \u4F55\u3092\u30D7\u30EC\u30A4\u3059\u308B\uFF1F",
    sync: "\u30B2\u30FC\u30E0: \u4ECA\u3059\u3050\u540C\u671F",
    settings: "\u30B2\u30FC\u30E0: \u8A2D\u5B9A"
  },
  composer: {
    games: "\u30B2\u30FC\u30E0"
  },
  app: {
    title: "Backloggd",
    account: "\u30A2\u30AB\u30A6\u30F3\u30C8",
    search: "\u30E9\u30A4\u30D6\u30E9\u30EA\u3092\u691C\u7D22",
    tab_library: "\u30E9\u30A4\u30D6\u30E9\u30EA",
    tab_stats: "\u7D71\u8A08",
    what_to_play: "\u4F55\u3092\u30D7\u30EC\u30A4\u3059\u308B\uFF1F",
    menu_sync: "\u4ECA\u3059\u3050\u540C\u671F",
    menu_reload: "\u30C7\u30FC\u30BF\u3092\u518D\u8AAD\u307F\u8FBC\u307F",
    menu_settings: "\u8A2D\u5B9A",
    menu_change_account: "\u30A2\u30AB\u30A6\u30F3\u30C8\u3092\u5909\u66F4",
    games_total: "{count} \u672C\u306E\u30B2\u30FC\u30E0",
    loading: "\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026",
    error_title: "\u30D7\u30E9\u30B0\u30A4\u30F3\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F",
    retry: "\u518D\u8A66\u884C",
    more: "\u305D\u306E\u4ED6\u306E\u64CD\u4F5C"
  },
  filters: {
    no_rating: "\u8A55\u4FA1\u306A\u3057",
    rating: "\u8A55\u4FA1",
    favorites: "\u304A\u6C17\u306B\u5165\u308A\u306E\u307F",
    title: "\u30D5\u30A3\u30EB\u30BF\u30FC",
    show: "\u30D5\u30A3\u30EB\u30BF\u30FC",
    clear: "\u3059\u3079\u3066\u89E3\u9664"
  },
  blocks: {
    backloggd: "Backloggd",
    screenshots: "\u30B9\u30AF\u30EA\u30FC\u30F3\u30B7\u30E7\u30C3\u30C8",
    metacritic: "Metacritic",
    hltb: "How Long To Beat",
    steam: "Steam",
    similar: "\u985E\u4F3C\u30B2\u30FC\u30E0",
    series: "\u30B7\u30EA\u30FC\u30BA"
  },
  hltb: {
    main: "\u30E1\u30A4\u30F3\u30B9\u30C8\u30FC\u30EA\u30FC",
    main_extra: "\u30E1\u30A4\u30F3 + \u30A8\u30AF\u30B9\u30C8\u30E9",
    completionist: "\u30B3\u30F3\u30D7\u30EA\u30FC\u30C8",
    hours: "{hours} \u6642\u9593",
    empty: "\u3053\u306E\u30BF\u30A4\u30C8\u30EB\u306E\u30D7\u30EC\u30A4\u6642\u9593\u30C7\u30FC\u30BF\u306F\u3042\u308A\u307E\u305B\u3093\u3002"
  },
  steam: {
    appid: "\u30A2\u30D7\u30EA {appid}",
    region: "\u30B9\u30C8\u30A2\u5730\u57DF {region}",
    confidence: "\u4E00\u81F4\u4FE1\u983C\u5EA6: {level}",
    confidence_high: "\u9AD8",
    confidence_medium: "\u4E2D",
    confidence_low: "\u4F4E",
    price: "\u4FA1\u683C",
    free: "\u7121\u6599",
    discount: "\u2212{percent}%",
    converted: "{amount}\uFF08{rate}\u3001{date}\u3001{source}\uFF09",
    metacritic: "Metacritic {score}",
    release: "{date} \u767A\u58F2",
    developer: "\u958B\u767A\u5143: {name}",
    reviews: "{total} \u4EF6\u306E\u30EC\u30D3\u30E5\u30FC\u306E\u3046\u3061 {percent}% \u304C\u597D\u8A55",
    owners: "\u6240\u6709\u8005: {range}",
    playtime: "\u5E73\u5747\u30D7\u30EC\u30A4\u6642\u9593: {hours} \u6642\u9593",
    tags: "\u30BF\u30B0",
    empty: "Steam \u3067\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002",
    refine: "\u4E00\u81F4\u3092\u8ABF\u6574"
  },
  similar: {
    score: "\u4E00\u81F4\u5EA6 {score}",
    fresh: "\u65B0\u767A\u898B",
    played: "\u30D7\u30EC\u30A4\u6E08\u307F",
    empty: "\u985E\u4F3C\u30B2\u30FC\u30E0\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",
    signal_series: "\u30B7\u30EA\u30FC\u30BA",
    signal_title: "\u30BF\u30A4\u30C8\u30EB",
    signal_tags: "\u30BF\u30B0",
    signal_genres: "\u30B8\u30E3\u30F3\u30EB"
  },
  viewer: {
    hint: "\u77E2\u5370\u30AD\u30FC\u3067\u30B9\u30AF\u30EA\u30FC\u30F3\u30B7\u30E7\u30C3\u30C8\u3092\u5207\u308A\u66FF\u3048\u30010 \u3067\u30BA\u30FC\u30E0\u3092\u30EA\u30BB\u30C3\u30C8\u3001Esc \u3067\u9589\u3058\u307E\u3059\u3002",
    open_original: "\u5143\u306E\u753B\u50CF\u3092\u958B\u304F",
    reset: "\u30BA\u30FC\u30E0\u3092\u30EA\u30BB\u30C3\u30C8",
    close: "\u30D3\u30E5\u30FC\u30A2\u3092\u9589\u3058\u308B",
    prev: "\u524D\u306E\u30B9\u30AF\u30EA\u30FC\u30F3\u30B7\u30E7\u30C3\u30C8",
    next: "\u6B21\u306E\u30B9\u30AF\u30EA\u30FC\u30F3\u30B7\u30E7\u30C3\u30C8",
    go_to: "\u30B9\u30AF\u30EA\u30FC\u30F3\u30B7\u30E7\u30C3\u30C8 {index}"
  },
  play: {
    title: "\u4F55\u3092\u904A\u3076\u304B",
    body: "\u30D0\u30C3\u30AF\u30ED\u30B0\u3068\u30A6\u30A3\u30C3\u30B7\u30E5\u30EA\u30B9\u30C8\u304B\u3089\u306E\u63D0\u6848\u3067\u3059\u3002",
    empty: "\u307E\u3060\u63D0\u6848\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u30D0\u30C3\u30AF\u30ED\u30B0\u304B\u30A6\u30A3\u30C3\u30B7\u30E5\u30EA\u30B9\u30C8\u306B\u30B2\u30FC\u30E0\u3092\u8FFD\u52A0\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    another: "\u5225\u306E\u5019\u88DC",
    close: "\u9589\u3058\u308B",
    reason_series_played: "{title} \u304B\u3089\u3082\u3063\u3068",
    reason_series_planned: "{title} \u3092\u30D7\u30EC\u30A4\u4E88\u5B9A",
    reason_series_dropped: "{title} \u3092\u4E2D\u65AD\u3057\u307E\u3057\u305F",
    reason_wishlist: "\u30A6\u30A3\u30C3\u30B7\u30E5\u30EA\u30B9\u30C8\u306B\u3042\u308A\u307E\u3059",
    reason_new_series: "\u65B0\u3057\u3044\u4F53\u9A13"
  }
};

// locales/ko.json
var ko_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "\uC544\uC9C1 Backloggd \uACC4\uC815\uC774 \uC124\uC815\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4.",
    invalid_username: "\u201C{value}\u201D\uC740(\uB294) \uC720\uD6A8\uD55C Backloggd \uC0AC\uC6A9\uC790 \uC774\uB984 \uB610\uB294 \uD504\uB85C\uD544 \uB9C1\uD06C\uAC00 \uC544\uB2D9\uB2C8\uB2E4.",
    profile_not_found: "\uD574\uB2F9 Backloggd \uD504\uB85C\uD544\uC774 \uC874\uC7AC\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
    profile_private: "\uD574\uB2F9 Backloggd \uD504\uB85C\uD544\uC740 \uBE44\uACF5\uAC1C\uC785\uB2C8\uB2E4.",
    anubis_failed: "Backloggd\uC758 \uC811\uADFC \uD655\uC778\uC744 \uC644\uB8CC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.",
    network_error: "\uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC5F0\uACB0\uC744 \uD655\uC778\uD558\uACE0 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.",
    rate_limited: "\uC11C\uBE44\uC2A4\uC5D0\uC11C \uC18D\uB3C4\uB97C \uB2A6\uCDB0 \uB2EC\uB77C\uACE0 \uC694\uCCAD\uD588\uC2B5\uB2C8\uB2E4. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uC138\uC694.",
    parse_error: "\uD398\uC774\uC9C0 \uB808\uC774\uC544\uC6C3\uC744 \uC778\uC2DD\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uC0AC\uC774\uD2B8\uAC00 \uBCC0\uACBD\uB418\uC5C8\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    sync_in_progress: "\uB3D9\uAE30\uD654\uAC00 \uC774\uBBF8 \uC2E4\uD589 \uC911\uC785\uB2C8\uB2E4.",
    sync_cancelled: "\uB3D9\uAE30\uD654\uAC00 \uCDE8\uC18C\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
    cache_missing: "\uC544\uC9C1 \uB77C\uC774\uBE0C\uB7EC\uB9AC\uAC00 \uCE90\uC2DC\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uBA3C\uC800 \uB3D9\uAE30\uD654\uB97C \uC2E4\uD589\uD558\uC138\uC694.",
    cache_corrupt: "\uCE90\uC2DC\uB97C \uC77D\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uB3D9\uAE30\uD654\uB97C \uC2E4\uD589\uD558\uC5EC \uB2E4\uC2DC \uBE4C\uB4DC\uD558\uC138\uC694.",
    steam_not_found: "Steam\uC5D0\uC11C \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    steam_unavailable: "Steam \uB370\uC774\uD130\uB97C \uC9C0\uAE08 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    hltb_not_found: "How Long To Beat\uC5D0\uC11C \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    hltb_unavailable: "How Long To Beat \uB370\uC774\uD130\uB97C \uC9C0\uAE08 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    fx_unavailable: "\uD658\uC728\uC744 \uC9C0\uAE08 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    meta_unavailable: "Backloggd \uBA54\uD0C0\uB370\uC774\uD130\uB97C \uC9C0\uAE08 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    game_not_found: "\uD574\uB2F9 \uAC8C\uC784\uC774 \uB77C\uC774\uBE0C\uB7EC\uB9AC\uC5D0 \uC5C6\uC2B5\uB2C8\uB2E4.",
    bad_request: "\uC694\uCCAD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
    response_too_large: "\uC751\uB2F5\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4.",
    unknown: "\uBB38\uC81C\uAC00 \uBC1C\uC0DD\uD588\uC2B5\uB2C8\uB2E4.",
    validation_error: "{field} \uD544\uB4DC\uB97C \uD655\uC778\uD558\uC138\uC694.",
    game_ambiguous: "\u201C{query}\u201D\uC640 \uC77C\uCE58\uD558\uB294 \uAC8C\uC784\uC774 \uC5EC\uB7EC \uAC1C \uC788\uC2B5\uB2C8\uB2E4: {names}. \uB354 \uAD6C\uCCB4\uC801\uC778 \uC81C\uBAA9\uC774\uB098 slug\uB97C \uC785\uB825\uD558\uC138\uC694.",
    storage_error: "\uD50C\uB7EC\uADF8\uC778 \uB370\uC774\uD130\uB97C \uC77D\uAC70\uB098 \uC4F8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uB514\uC2A4\uD06C \uACF5\uAC04, \uAD8C\uD55C \uBC0F \uB370\uC774\uD130 \uD3F4\uB354\uB97C \uD655\uC778\uD558\uC138\uC694."
  },
  status: {
    completed: "\uC644\uB8CC",
    playing: "\uD50C\uB808\uC774 \uC911",
    backlog: "\uBC31\uB85C\uADF8",
    wishlist: "\uC704\uC2DC\uB9AC\uC2A4\uD2B8",
    retired: "\uC740\uD1F4",
    shelved: "\uBCF4\uB958",
    abandoned: "\uC911\uB2E8",
    played: "\uD50C\uB808\uC774\uD568"
  },
  sections: {
    all: "\uBAA8\uB4E0 \uAC8C\uC784",
    playing: "\uD50C\uB808\uC774 \uC911",
    completed: "\uC644\uB8CC",
    backlog: "\uBC31\uB85C\uADF8",
    wishlist: "\uC704\uC2DC\uB9AC\uC2A4\uD2B8",
    retired: "\uC740\uD1F4",
    shelved: "\uBCF4\uB958",
    abandoned: "\uC911\uB2E8",
    played_only: "\uC0C1\uD0DC \uC5C6\uC774 \uD50C\uB808\uC774\uD568",
    favorites: "\uC990\uACA8\uCC3E\uAE30"
  },
  sort: {
    played: "\uCD5C\uADFC \uD50C\uB808\uC774\uC21C",
    played_asc: "\uC624\uB798\uC804 \uD50C\uB808\uC774\uC21C",
    rating: "\uD3C9\uC810 \uB192\uC740\uC21C",
    rating_asc: "\uD3C9\uC810 \uB0AE\uC740\uC21C",
    unrated: "\uBBF8\uD3C9\uAC00 \uC6B0\uC120",
    title: "\uC81C\uBAA9 A\u2013Z",
    title_desc: "\uC81C\uBAA9 Z\u2013A",
    status: "\uC0C1\uD0DC",
    favorites: "\uC990\uACA8\uCC3E\uAE30 \uC6B0\uC120",
    series: "\uC2DC\uB9AC\uC988",
    shuffle: "\uC11E\uAE30",
    label: "\uC815\uB82C"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n\uAC8C\uC784 {total}\uAC1C \xB7 {when} \uB3D9\uAE30\uD654",
    not_configured: "Backloggd\uAC00 \uC544\uC9C1 \uC124\uC815\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. /games setup <\uC0AC\uC6A9\uC790 \uC774\uB984 \uB610\uB294 \uD504\uB85C\uD544 \uB9C1\uD06C>\uB97C \uBCF4\uB0B4\uC138\uC694.",
    status_ok: "\uACC4\uC815: {username}\n\uAC8C\uC784: {total}\n\uB9C8\uC9C0\uB9C9 \uB3D9\uAE30\uD654: {when}",
    status_sync: "\uB3D9\uAE30\uD654: {phase}{list}",
    setup_started: "\uACC4\uC815\uC774 {username}(\uC73C)\uB85C \uC124\uC815\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC9C0\uAE08 \uB3D9\uAE30\uD654 \uC911\uC785\uB2C8\uB2E4 \u2014 /games status\uB85C \uC9C4\uD589 \uC0C1\uD669\uC744 \uD655\uC778\uD558\uC138\uC694.",
    sync_started: "\uB3D9\uAE30\uD654\uB97C \uC2DC\uC791\uD588\uC2B5\uB2C8\uB2E4.",
    sync_running: "\uB3D9\uAE30\uD654\uAC00 \uC774\uBBF8 \uC2E4\uD589 \uC911\uC785\uB2C8\uB2E4.",
    lang_set: "\uCC44\uD305 \uC5B8\uC5B4\uAC00 {locale}(\uC73C)\uB85C \uC124\uC815\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
    lang_unsupported: "{locale}\uC740(\uB294) \uC9C0\uC6D0\uB418\uB294 \uC5B8\uC5B4\uAC00 \uC544\uB2D9\uB2C8\uB2E4.",
    top_header: "\uCD5C\uACE0 \uD3C9\uC810",
    suggest_header: "\uBB34\uC5C7\uC744 \uD50C\uB808\uC774\uD560\uAE4C\uC694",
    section_header: "{section} ({count})",
    empty: "\uC77C\uCE58\uD558\uB294 \uAC8C\uC784\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
    more: "{count}\uAC1C \uB354",
    no_library: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uAC00 \uBE44\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. /games sync\uB97C \uC2E4\uD589\uD558\uC138\uC694.",
    games_count: {
      one: "\uAC8C\uC784 {count}\uAC1C",
      few: "\uAC8C\uC784 {count}\uAC1C",
      many: "\uAC8C\uC784 {count}\uAC1C",
      other: "\uAC8C\uC784 {count}\uAC1C"
    },
    help: "/games \u2014 \uB77C\uC774\uBE0C\uB7EC\uB9AC \uC694\uC57D\n/games help \u2014 \uC774 \uB3C4\uC6C0\uB9D0\n/games status \u2014 \uB3D9\uAE30\uD654 \uC0C1\uD0DC \uBC0F \uACC4\uC815\n/games setup <user> \u2014 \uD504\uB85C\uD544 \uC5F0\uACB0 \uBC0F \uB3D9\uAE30\uD654\n/games sync \u2014 \uB3D9\uAE30\uD654 \uC2DC\uC791\n/games lang <code> \u2014 \uCC44\uD305 \uC751\uB2F5 \uC5B8\uC5B4\n/games top [N] \u2014 \uD3C9\uC810\uC774 \uB192\uC740 \uAC8C\uC784\n/games suggest [N] \u2014 \uB2E4\uC74C\uC5D0 \uD560 \uAC8C\uC784\n/games playing|backlog|wishlist|completed|dropped \u2014 \uC139\uC158 \uBAA9\uB85D\n/games <\uD14D\uC2A4\uD2B8> \u2014 \uB77C\uC774\uBE0C\uB7EC\uB9AC \uAC80\uC0C9"
  },
  onboarding: {
    title: "Backloggd \uD504\uB85C\uD544 \uC5F0\uACB0",
    body: "Backloggd \uB2C9\uB124\uC784 \uB610\uB294 \uD504\uB85C\uD544 \uB9C1\uD06C\uB97C \uC785\uB825\uD558\uC138\uC694. \uB370\uC774\uD130\uB294 \uAE30\uAE30\uB97C \uB5A0\uB098\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4 \u2014 \uD50C\uB7EC\uADF8\uC778\uC774 \uACF5\uAC1C \uD504\uB85C\uD544\uC744 \uC9C1\uC811 \uC77D\uC2B5\uB2C8\uB2E4.",
    placeholder: "\uB2C9\uB124\uC784 \uB610\uB294 https://backloggd.com/u/\u2026",
    connect: "\uACC4\uC18D",
    hint: "\uD504\uB85C\uD544\uC740 \uACF5\uAC1C \uC0C1\uD0DC\uC5EC\uC57C \uD569\uB2C8\uB2E4.",
    sync_title: "\uACC4\uC815\uC744 \uCC3E\uC558\uC2B5\uB2C8\uB2E4",
    sync_body: "\uCCAB \uB3D9\uAE30\uD654\uB97C \uC2DC\uC791\uD558\uC5EC \uB77C\uC774\uBE0C\uB7EC\uB9AC\uB97C \uB2E4\uC6B4\uB85C\uB4DC\uD558\uC138\uC694. 1~2\uBD84 \uC815\uB3C4 \uAC78\uB9BD\uB2C8\uB2E4.",
    start_sync: "\uB3D9\uAE30\uD654 \uC2DC\uC791",
    back: "\uB2E4\uB978 \uACC4\uC815 \uC0AC\uC6A9",
    sync_games: "\uC9C0\uAE08\uAE4C\uC9C0 \uAC8C\uC784 {count}\uAC1C"
  },
  library: {
    sync_progress: "{phase} \uB3D9\uAE30\uD654 \uC911\u2026",
    sync_running: "\uB3D9\uAE30\uD654 \uC911\u2026",
    refresh: "\uC0C8\uB85C\uACE0\uCE68",
    stale: "\uB77C\uC774\uBE0C\uB7EC\uB9AC \uB3D9\uAE30\uD654: {when}",
    stale_unknown: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uAC00 \uC624\uB798\uB418\uC5C8\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4",
    placeholder_title: "\uB77C\uC774\uBE0C\uB7EC\uB9AC \uBCF4\uAE30\uAC00 \uACE7 \uC81C\uACF5\uB429\uB2C8\uB2E4",
    placeholder_body: "\uC120\uBC18, \uD544\uD130, \uAC80\uC0C9\uC740 \uB2E4\uC74C \uB2E8\uACC4\uC5D0\uC11C \uC81C\uACF5\uB429\uB2C8\uB2E4.",
    results: "{total}\uAC1C \uC911 {from}\u2013{to}",
    empty_title: "\uC544\uC9C1 \uC5EC\uAE30\uC5D0 \uAC8C\uC784\uC774 \uC5C6\uC2B5\uB2C8\uB2E4",
    empty_body: "\uD504\uB85C\uD544\uC744 \uB3D9\uAE30\uD654\uD558\uC5EC \uC120\uBC18\uC744 \uCC44\uC6B0\uC138\uC694.",
    no_match_title: "\uC77C\uCE58\uD558\uB294 \uD56D\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4",
    no_match_body: "\uB2E4\uB978 \uAC80\uC0C9\uC5B4\uB97C \uC0AC\uC6A9\uD558\uAC70\uB098 \uD544\uD130\uB97C \uD574\uC81C\uD558\uC138\uC694.",
    clear_filters: "\uD544\uD130 \uD574\uC81C",
    load_more: "\uB354 \uBCF4\uAE30",
    prev: "\uC774\uC804 \uD398\uC774\uC9C0",
    next: "\uB2E4\uC74C \uD398\uC774\uC9C0",
    page_size: "\uD398\uC774\uC9C0\uB2F9",
    view_grid: "\uADF8\uB9AC\uB4DC",
    view_list: "\uBAA9\uB85D",
    error_title: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uB97C \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
    card_rating: "{value}/10",
    community: "\uCEE4\uBBA4\uB2C8\uD2F0 {value}/10",
    favorite: "\uC990\uACA8\uCC3E\uAE30",
    cancel_sync: "\uB3D9\uAE30\uD654 \uCDE8\uC18C"
  },
  game: {
    back: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uB85C \uB3CC\uC544\uAC00\uAE30",
    open: "Backloggd\uC5D0\uC11C \uC5F4\uAE30",
    copy: "\uC81C\uBAA9 \uBCF5\uC0AC",
    copied: "\uC81C\uBAA9\uC744 \uBCF5\uC0AC\uD588\uC2B5\uB2C8\uB2E4",
    not_found: "\uD574\uB2F9 \uAC8C\uC784\uC774 \uB77C\uC774\uBE0C\uB7EC\uB9AC\uC5D0 \uC5C6\uC2B5\uB2C8\uB2E4.",
    series: "\uC774 \uC2DC\uB9AC\uC988\uC758 \uB2E4\uB978 \uAC8C\uC784",
    community: "\uCEE4\uBBA4\uB2C8\uD2F0 \uD3C9\uC810 {value}/10 (\uD3C9\uAC00 {count}\uAC1C)",
    year: "{year}\uB144 \uCD9C\uC2DC",
    plays: "\uD50C\uB808\uC774\uC5B4 {count}\uBA85",
    distribution: "\uD3C9\uC810 \uBD84\uD3EC",
    no_meta: "\uC544\uC9C1 \uCEE4\uBBA4\uB2C8\uD2F0 \uB370\uC774\uD130\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4."
  },
  stats: {
    placeholder_title: "\uD1B5\uACC4\uAC00 \uACE7 \uC81C\uACF5\uB429\uB2C8\uB2E4",
    placeholder_body: "\uCC28\uD2B8\uC640 \uD558\uC774\uB77C\uC774\uD2B8\uB294 \uC774\uD6C4 \uB2E8\uACC4\uC5D0\uC11C \uC81C\uACF5\uB429\uB2C8\uB2E4.",
    total: "\uAC8C\uC784",
    rated: "\uD3C9\uAC00\uD568",
    unrated: "\uBBF8\uD3C9\uAC00",
    average: "\uD3C9\uADE0",
    favorites: "\uC990\uACA8\uCC3E\uAE30",
    completed: "\uC644\uB8CC",
    dropped: "\uC911\uB2E8",
    partition: "\uC0C1\uD0DC \uAD6C\uC131",
    partition_total: "\uAC1C \uAC8C\uC784",
    bands: "\uD3C9\uC810 \uAD6C\uAC04",
    high: "8\u201310",
    mid: "6\u20137",
    low: "1\u20135",
    histogram: "\uD3C9\uC810 10\uC5D0\uC11C 1",
    genres: "\uC778\uAE30 \uC7A5\uB974",
    coverage: "{total}\uAC1C \uC911 {count}\uAC1C\uC758 \uCEE4\uBBA4\uB2C8\uD2F0 \uB370\uC774\uD130",
    series: "\uC2DC\uB9AC\uC988",
    series_count: "\uAC8C\uC784",
    series_completed: "\uC644\uB8CC",
    series_avg: "\uD3C9\uADE0",
    series_best: "\uCD5C\uACE0",
    top: "\uCD5C\uACE0 \uD3C9\uC810",
    recent: "\uCD5C\uADFC \uD50C\uB808\uC774",
    lengths: "How Long To Beat",
    short: "10\uC2DC\uAC04 \uBBF8\uB9CC",
    medium: "10\u201320\uC2DC\uAC04",
    long: "20\uC2DC\uAC04 \uCD08\uACFC",
    years: "\uCD9C\uC2DC \uC5F0\uB3C4",
    dropped_title: "\uC911\uB2E8\uD55C \uAC8C\uC784",
    empty: "\uC544\uC9C1 \uD1B5\uACC4\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4",
    empty_body: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uB97C \uB3D9\uAE30\uD654\uD558\uC5EC \uC218\uCE58\uB97C \uD655\uC778\uD558\uC138\uC694.",
    error_title: "\uD1B5\uACC4\uB97C \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
    avg_rating: "{value}/10",
    all_hidden: "\uBAA8\uB4E0 \uD1B5\uACC4 \uCE74\uB4DC\uAC00 \uC228\uACA8\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC124\uC815 \u2192 \uD1B5\uACC4\uC5D0\uC11C \uC77C\uBD80\uB97C \uB2E4\uC2DC \uCF1C\uC138\uC694."
  },
  settings: {
    title: "Backloggd",
    account: "\uACC4\uC815",
    appearance: "\uBAA8\uC591",
    game: "\uAC8C\uC784 \uD398\uC774\uC9C0",
    prices: "\uAC00\uACA9",
    data: "\uB370\uC774\uD130 \uBC0F \uB3D9\uAE30\uD654",
    about: "\uC815\uBCF4",
    saved: "\uC800\uC7A5\uB428",
    saving: "\uC800\uC7A5 \uC911\u2026",
    save_failed: "\uC800\uC7A5\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
    current_account: "\uD604\uC7AC \uACC4\uC815",
    change_account: "\uACC4\uC815 \uBCC0\uACBD",
    change_account_body: "\uB2E4\uB978 Backloggd \uB2C9\uB124\uC784 \uB610\uB294 \uD504\uB85C\uD544 \uB9C1\uD06C\uB97C \uC785\uB825\uD558\uC138\uC694. \uCE90\uC2DC\uB41C \uB77C\uC774\uBE0C\uB7EC\uB9AC\uAC00 \uC9C0\uC6CC\uC9C0\uACE0 \uB2E4\uC2DC \uB3D9\uAE30\uD654\uB429\uB2C8\uB2E4.",
    resync: "\uB77C\uC774\uBE0C\uB7EC\uB9AC \uB2E4\uC2DC \uB3D9\uAE30\uD654",
    open_profile: "\uD504\uB85C\uD544 \uC5F4\uAE30",
    preset: "\uD504\uB9AC\uC14B",
    preset_default: "\uAE30\uBCF8",
    preset_compact: "\uCEF4\uD329\uD2B8",
    preset_large: "\uD06C\uAC8C",
    preset_quiet: "\uCC28\uBD84\uD558\uAC8C",
    preset_custom: "\uC0AC\uC6A9\uC790 \uC9C0\uC815",
    card_width: "\uCE74\uB4DC \uB108\uBE44",
    gap: "\uADF8\uB9AC\uB4DC \uAC04\uACA9",
    page_size: "\uD398\uC774\uC9C0 \uD06C\uAE30",
    default_sort: "\uAE30\uBCF8 \uC815\uB82C",
    default_view: "\uAE30\uBCF8 \uBCF4\uAE30",
    chat_button: "\uC785\uB825\uCC3D \uC704\uC5D0 \uAC8C\uC784 \uBC84\uD2BC \uD45C\uC2DC",
    blocks: "\uAC8C\uC784 \uD398\uC774\uC9C0 \uBE14\uB85D",
    similar_limit: "\uD45C\uC2DC\uD560 \uC720\uC0AC \uAC8C\uC784 \uC218",
    similar_min: "\uCD5C\uC18C \uC720\uC0AC\uB3C4 \uC810\uC218",
    suggest_source: "\u201C\uBB34\uC5C7\uC744 \uD50C\uB808\uC774\uD560\uAE4C\uC694\u201D \uC18C\uC2A4",
    suggest_limit: "\u201C\uBB34\uC5C7\uC744 \uD50C\uB808\uC774\uD560\uAE4C\uC694\u201D \uC81C\uC548 \uC218",
    source_backlog: "\uBC31\uB85C\uADF8",
    source_wishlist: "\uC704\uC2DC\uB9AC\uC2A4\uD2B8",
    source_both: "\uB458 \uB2E4",
    show_native: "\uC2A4\uD1A0\uC5B4 \uAC00\uACA9 \uD45C\uC2DC",
    store_region: "\uC2A4\uD1A0\uC5B4 \uC9C0\uC5ED",
    store_language: "\uC2A4\uD1A0\uC5B4 \uC5B8\uC5B4",
    convert: "\uAC00\uACA9\uC744 \uB2E4\uB978 \uD1B5\uD654\uB85C \uBCC0\uD658",
    currency: "\uB300\uC0C1 \uD1B5\uD654",
    auto_sync: "\uC790\uB3D9 \uB3D9\uAE30\uD654",
    stale_hours: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uB97C \uC624\uB798\uB41C \uAC83\uC73C\uB85C \uD45C\uC2DC\uD560 \uC2DC\uAC04(\uC2DC\uAC04)",
    meta_batch: "\uBA54\uD0C0\uB370\uC774\uD130 \uBC30\uCE58 \uD06C\uAE30",
    cache: "\uCE90\uC2DC",
    clear_library: "\uB77C\uC774\uBE0C\uB7EC\uB9AC \uCE90\uC2DC \uC9C0\uC6B0\uAE30",
    clear_meta: "Backloggd \uBA54\uD0C0\uB370\uC774\uD130 \uC9C0\uC6B0\uAE30",
    clear_steam: "Steam \uB370\uC774\uD130 \uC9C0\uC6B0\uAE30",
    clear_hltb: "How Long To Beat \uB370\uC774\uD130 \uC9C0\uC6B0\uAE30",
    clear_all: "\uBAA8\uB4E0 \uCE90\uC2DC \uC9C0\uC6B0\uAE30",
    clear: "\uC9C0\uC6B0\uAE30",
    export_json: "JSON \uB0B4\uBCF4\uB0B4\uAE30",
    export_csv: "CSV \uB0B4\uBCF4\uB0B4\uAE30",
    legacy: "\uC774\uC804 backloggd-games \uD50C\uB7EC\uADF8\uC778\uC774 {path}\uC5D0 \uC544\uC9C1 \uC124\uCE58\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4. \uC81C\uAC70\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    version: "\uBC84\uC804 {version}",
    license: "MIT \uB77C\uC774\uC120\uC2A4",
    repo: "\uC800\uC7A5\uC18C \uC5F4\uAE30",
    data_path: "\uB370\uC774\uD130 \uD3F4\uB354: {path}",
    diagnostics: "\uC9C4\uB2E8",
    confirm_clear: "{kind}\uC744(\uB97C) \uC9C0\uC6B0\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?",
    confirm_clear_body: "\uCE90\uC2DC\uB294 \uB2E4\uC74C \uB3D9\uAE30\uD654 \uB610\uB294 \uD398\uC774\uC9C0 \uBC29\uBB38 \uC2DC \uB2E4\uC2DC \uBE4C\uB4DC\uB429\uB2C8\uB2E4.",
    confirm_change: "\uACC4\uC815\uC744 \uC804\uD658\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?",
    auto_off: "\uB054",
    auto_6h: "6\uC2DC\uAC04\uB9C8\uB2E4",
    auto_daily: "\uB9E4\uC77C",
    auto_weekly: "\uB9E4\uC8FC",
    language_auto: "\uC571 \uC5B8\uC5B4 \uB530\uB974\uAE30",
    library: "\uB77C\uC774\uBE0C\uB7EC\uB9AC",
    stats: "\uD1B5\uACC4",
    group_layout: "\uB808\uC774\uC544\uC6C3",
    group_cards: "\uCE74\uB4DC",
    group_sidebar: "\uC0AC\uC774\uB4DC\uBC14",
    group_defaults: "\uAE30\uBCF8\uAC12",
    group_block_details: "\uBE14\uB85D \uB0B4\uBD80",
    group_limits: "\uC81C\uD55C",
    card_radius: "\uCE74\uB4DC \uBAA8\uC11C\uB9AC",
    cover_radius: "\uD45C\uC9C0 \uBAA8\uC11C\uB9AC",
    cover_ratio: "\uD45C\uC9C0 \uBAA8\uC591",
    cover_poster: "\uD3EC\uC2A4\uD130",
    cover_square: "\uC815\uC0AC\uAC01\uD615",
    cover_wide: "\uC640\uC774\uB4DC",
    show_title: "\uC81C\uBAA9 \uD45C\uC2DC",
    show_rating: "\uB0B4 \uD3C9\uC810 \uD45C\uC2DC",
    show_favorite: "\uC990\uACA8\uCC3E\uAE30 \uBCC4 \uD45C\uC2DC",
    show_status: "\uC0C1\uD0DC \uBC30\uC9C0 \uD45C\uC2DC",
    show_community: "\uCEE4\uBBA4\uB2C8\uD2F0 \uD3C9\uC810 \uD45C\uC2DC",
    show_counts: "\uC139\uC158 \uC606\uC5D0 \uAC1C\uC218 \uD45C\uC2DC",
    hide_empty: "\uAC8C\uC784\uC774 \uC5C6\uB294 \uC139\uC158 \uC228\uAE30\uAE30",
    sections_title: "\uC139\uC158",
    sections_hint: "\uC139\uC158\uC744 \uD45C\uC2DC\uD558\uAC70\uB098 \uC228\uAE30\uACE0 \uC21C\uC11C\uB97C \uBCC0\uACBD\uD558\uC138\uC694. \u201C\uBAA8\uB4E0 \uAC8C\uC784\u201D\uC740 \uD56D\uC0C1 \uB9E8 \uC55E\uC5D0 \uC720\uC9C0\uB429\uB2C8\uB2E4.",
    default_section: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uB97C \uC5F4 \uB54C \uD45C\uC2DC\uD560 \uC139\uC158",
    defaults_hint: "\uB2E4\uC74C\uC5D0 \uB77C\uC774\uBE0C\uB7EC\uB9AC\uB97C \uC5F4 \uB54C \uC801\uC6A9\uB429\uB2C8\uB2E4. \uB3C4\uAD6C \uBAA8\uC74C\uC740 \uC774 \uAE30\uAE30\uC5D0\uC11C \uC790\uCCB4 \uC120\uD0DD\uC744 \uC720\uC9C0\uD569\uB2C8\uB2E4.",
    move_up: "\uC704\uB85C \uC774\uB3D9",
    move_down: "\uC544\uB798\uB85C \uC774\uB3D9",
    show_section: "\uC139\uC158 \uD45C\uC2DC",
    hide_section: "\uC139\uC158 \uC228\uAE30\uAE30",
    steam_reviews: "Steam \uB9AC\uBDF0 \uC810\uC218",
    steam_tags: "Steam \uD0DC\uADF8 \uBC0F \uC7A5\uB974",
    steam_description: "Steam \uC124\uBA85",
    meta_genres: "\uC7A5\uB974",
    meta_distribution: "\uD3C9\uC810 \uBD84\uD3EC",
    similar_played: "\uC774\uBBF8 \uD50C\uB808\uC774\uD55C \uAC8C\uC784 \uD45C\uC2DC",
    series_limit: "\uD45C\uC2DC\uD560 \uC2DC\uB9AC\uC988 \uD56D\uBAA9 (0 = \uC804\uCCB4)",
    stats_tiles: "\uC694\uC57D \uD0C0\uC77C",
    stats_top_count: "\uD45C\uC2DC\uD560 \uCD5C\uACE0 \uD3C9\uC810 \uAC8C\uC784 \uC218",
    stats_genre_count: "\uD45C\uC2DC\uD560 \uC7A5\uB974 \uC218",
    stats_year_count: "\uD45C\uC2DC\uD560 \uCD9C\uC2DC \uC5F0\uB3C4 \uC218",
    stats_series_count: "\uD45C\uC2DC\uD560 \uC2DC\uB9AC\uC988 \uD589 \uC218",
    request_delay: "\uC694\uCCAD \uAC04 \uC9C0\uC5F0(ms)",
    max_pages: "\uB3D9\uAE30\uD654\uB2F9 \uCD5C\uB300 \uBAA9\uB85D \uD398\uC774\uC9C0 \uC218"
  },
  a11y: {
    loading: "\uAC8C\uC784 \uBD88\uB7EC\uC624\uB294 \uC911",
    filters: "\uB77C\uC774\uBE0C\uB7EC\uB9AC \uD544\uD130"
  },
  nav: {
    games: "\uAC8C\uC784"
  },
  palette: {
    open: "\uAC8C\uC784: \uB77C\uC774\uBE0C\uB7EC\uB9AC \uC5F4\uAE30",
    suggest: "\uAC8C\uC784: \uBB34\uC5C7\uC744 \uD50C\uB808\uC774\uD560\uAE4C\uC694",
    sync: "\uAC8C\uC784: \uC9C0\uAE08 \uB3D9\uAE30\uD654",
    settings: "\uAC8C\uC784: \uC124\uC815"
  },
  composer: {
    games: "\uAC8C\uC784"
  },
  app: {
    title: "Backloggd",
    account: "\uACC4\uC815",
    search: "\uB77C\uC774\uBE0C\uB7EC\uB9AC \uAC80\uC0C9",
    tab_library: "\uB77C\uC774\uBE0C\uB7EC\uB9AC",
    tab_stats: "\uD1B5\uACC4",
    what_to_play: "\uBB34\uC5C7\uC744 \uD50C\uB808\uC774\uD560\uAE4C\uC694",
    menu_sync: "\uC9C0\uAE08 \uB3D9\uAE30\uD654",
    menu_reload: "\uB370\uC774\uD130 \uB2E4\uC2DC \uBD88\uB7EC\uC624\uAE30",
    menu_settings: "\uC124\uC815",
    menu_change_account: "\uACC4\uC815 \uBCC0\uACBD",
    games_total: "\uAC8C\uC784 {count}\uAC1C",
    loading: "\uBD88\uB7EC\uC624\uB294 \uC911\u2026",
    error_title: "\uD50C\uB7EC\uADF8\uC778\uC744 \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
    retry: "\uB2E4\uC2DC \uC2DC\uB3C4",
    more: "\uCD94\uAC00 \uC791\uC5C5"
  },
  filters: {
    no_rating: "\uD3C9\uAC00 \uC5C6\uC74C",
    rating: "\uD3C9\uC810",
    favorites: "\uC990\uACA8\uCC3E\uAE30\uB9CC",
    title: "\uD544\uD130",
    show: "\uD544\uD130",
    clear: "\uBAA8\uB450 \uD574\uC81C"
  },
  blocks: {
    backloggd: "Backloggd",
    screenshots: "\uC2A4\uD06C\uB9B0\uC0F7",
    metacritic: "Metacritic",
    hltb: "How Long To Beat",
    steam: "Steam",
    similar: "\uC720\uC0AC \uAC8C\uC784",
    series: "\uC2DC\uB9AC\uC988"
  },
  hltb: {
    main: "\uBA54\uC778 \uC2A4\uD1A0\uB9AC",
    main_extra: "\uBA54\uC778 + \uCD94\uAC00",
    completionist: "\uC644\uC804 \uD074\uB9AC\uC5B4",
    hours: "{hours}\uC2DC\uAC04",
    empty: "\uC774 \uD0C0\uC774\uD2C0\uC758 \uD50C\uB808\uC774 \uC2DC\uAC04 \uB370\uC774\uD130\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4."
  },
  steam: {
    appid: "\uC571 {appid}",
    region: "\uC2A4\uD1A0\uC5B4 \uC9C0\uC5ED {region}",
    confidence: "\uC77C\uCE58 \uC2E0\uB8B0\uB3C4 {level}",
    confidence_high: "\uB192\uC74C",
    confidence_medium: "\uBCF4\uD1B5",
    confidence_low: "\uB0AE\uC74C",
    price: "\uAC00\uACA9",
    free: "\uBB34\uB8CC",
    discount: "\u2212{percent}%",
    converted: "{amount} ({rate}, {date}, {source})",
    metacritic: "Metacritic {score}",
    release: "{date} \uCD9C\uC2DC",
    developer: "\uAC1C\uBC1C\uC0AC: {name}",
    reviews: "\uB9AC\uBDF0 {total}\uAC1C \uC911 {percent}% \uAE0D\uC815\uC801",
    owners: "\uC18C\uC720\uC790: {range}",
    playtime: "\uD3C9\uADE0 \uD50C\uB808\uC774 \uC2DC\uAC04: {hours}\uC2DC\uAC04",
    tags: "\uD0DC\uADF8",
    empty: "Steam\uC5D0\uC11C \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    refine: "\uC77C\uCE58 \uD56D\uBAA9 \uC870\uC815"
  },
  similar: {
    score: "\uC77C\uCE58\uB3C4 {score}",
    fresh: "\uC0C8\uB85C\uC6B4 \uBC1C\uACAC",
    played: "\uD50C\uB808\uC774\uD568",
    empty: "\uC544\uC9C1 \uC720\uC0AC \uAC8C\uC784\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
    signal_series: "\uC2DC\uB9AC\uC988",
    signal_title: "\uC81C\uBAA9",
    signal_tags: "\uD0DC\uADF8",
    signal_genres: "\uC7A5\uB974"
  },
  viewer: {
    hint: "\uD654\uC0B4\uD45C \uD0A4\uB85C \uC2A4\uD06C\uB9B0\uC0F7\uC744 \uC804\uD658\uD558\uACE0, 0\uC73C\uB85C \uD655\uB300/\uCD95\uC18C\uB97C \uCD08\uAE30\uD654\uD558\uACE0, Esc\uB85C \uB2EB\uC2B5\uB2C8\uB2E4.",
    open_original: "\uC6D0\uBCF8 \uC5F4\uAE30",
    reset: "\uD655\uB300/\uCD95\uC18C \uCD08\uAE30\uD654",
    close: "\uBDF0\uC5B4 \uB2EB\uAE30",
    prev: "\uC774\uC804 \uC2A4\uD06C\uB9B0\uC0F7",
    next: "\uB2E4\uC74C \uC2A4\uD06C\uB9B0\uC0F7",
    go_to: "\uC2A4\uD06C\uB9B0\uC0F7 {index}"
  },
  play: {
    title: "\uBB34\uC5C7\uC744 \uD50C\uB808\uC774\uD560\uAE4C",
    body: "\uBC31\uB85C\uADF8\uC640 \uC704\uC2DC\uB9AC\uC2A4\uD2B8\uC5D0\uC11C \uACE0\uB978 \uC81C\uC548\uC785\uB2C8\uB2E4.",
    empty: "\uC544\uC9C1 \uC81C\uC548\uD560 \uAC8C \uC5C6\uC2B5\uB2C8\uB2E4. \uBC31\uB85C\uADF8\uB098 \uC704\uC2DC\uB9AC\uC2A4\uD2B8\uC5D0 \uAC8C\uC784\uC744 \uCD94\uAC00\uD558\uC138\uC694.",
    another: "\uB2E4\uB978 \uC81C\uC548",
    close: "\uB2EB\uAE30",
    reason_series_played: "{title} \uC2DC\uB9AC\uC988 \uB354 \uBCF4\uAE30",
    reason_series_planned: "{title} \uD50C\uB808\uC774 \uC608\uC815",
    reason_series_dropped: "{title} \uC911\uB2E8\uD568",
    reason_wishlist: "\uC704\uC2DC\uB9AC\uC2A4\uD2B8\uC5D0 \uC788\uC74C",
    reason_new_series: "\uC0C8\uB85C\uC6B4 \uAC8C\uC784"
  }
};

// locales/pt.json
var pt_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "Nenhuma conta do Backloggd foi configurada ainda.",
    invalid_username: "\u201C{value}\u201D n\xE3o \xE9 um nome de usu\xE1rio nem um link de perfil v\xE1lido do Backloggd.",
    profile_not_found: "Esse perfil do Backloggd n\xE3o existe.",
    profile_private: "Esse perfil do Backloggd \xE9 privado.",
    anubis_failed: "N\xE3o foi poss\xEDvel concluir a verifica\xE7\xE3o de acesso do Backloggd. Tente novamente em um minuto.",
    network_error: "N\xE3o foi poss\xEDvel alcan\xE7ar o servidor. Verifique sua conex\xE3o e tente novamente.",
    rate_limited: "O servi\xE7o pediu para desacelerarmos. Tente novamente em instantes.",
    parse_error: "O layout da p\xE1gina n\xE3o foi reconhecido. O site pode ter mudado.",
    sync_in_progress: "J\xE1 existe uma sincroniza\xE7\xE3o em andamento.",
    sync_cancelled: "A sincroniza\xE7\xE3o foi cancelada.",
    cache_missing: "Nenhuma biblioteca em cache ainda. Execute uma sincroniza\xE7\xE3o primeiro.",
    cache_corrupt: "N\xE3o foi poss\xEDvel ler o cache. Execute uma sincroniza\xE7\xE3o para reconstru\xED-lo.",
    steam_not_found: "N\xE3o encontrado na Steam.",
    steam_unavailable: "Os dados da Steam n\xE3o est\xE3o dispon\xEDveis no momento.",
    hltb_not_found: "N\xE3o encontrado no How Long To Beat.",
    hltb_unavailable: "Os dados do How Long To Beat n\xE3o est\xE3o dispon\xEDveis no momento.",
    fx_unavailable: "As taxas de c\xE2mbio n\xE3o est\xE3o dispon\xEDveis no momento.",
    meta_unavailable: "Os metadados do Backloggd n\xE3o est\xE3o dispon\xEDveis no momento.",
    game_not_found: "Esse jogo n\xE3o est\xE1 na biblioteca.",
    bad_request: "A solicita\xE7\xE3o era inv\xE1lida.",
    response_too_large: "A resposta era grande demais.",
    unknown: "Algo deu errado.",
    validation_error: "Verifique o campo \u201C{field}\u201D.",
    game_ambiguous: "V\xE1rios jogos correspondem a \u201C{query}\u201D: {names}. Informe um t\xEDtulo ou slug mais espec\xEDfico.",
    storage_error: "N\xE3o foi poss\xEDvel ler ou gravar os dados do plugin. Verifique o espa\xE7o em disco, as permiss\xF5es e a pasta de dados."
  },
  status: {
    completed: "Conclu\xEDdo",
    playing: "Jogando",
    backlog: "Pendentes",
    wishlist: "Lista de desejos",
    retired: "Aposentado",
    shelved: "Engavetado",
    abandoned: "Abandonado",
    played: "Jogado"
  },
  sections: {
    all: "Todos os jogos",
    playing: "Jogando",
    completed: "Conclu\xEDdos",
    backlog: "Pendentes",
    wishlist: "Lista de desejos",
    retired: "Aposentados",
    shelved: "Engavetados",
    abandoned: "Abandonados",
    played_only: "Jogados sem status",
    favorites: "Favoritos"
  },
  sort: {
    played: "Jogados recentemente",
    played_asc: "Jogados h\xE1 mais tempo",
    rating: "Mais bem avaliados",
    rating_asc: "Pior avaliados",
    unrated: "Sem avalia\xE7\xE3o primeiro",
    title: "T\xEDtulo A\u2013Z",
    title_desc: "T\xEDtulo Z\u2013A",
    status: "Status",
    favorites: "Favoritos primeiro",
    series: "S\xE9rie",
    shuffle: "Embaralhar",
    label: "Ordenar"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} jogos \xB7 sincronizado {when}",
    not_configured: "O Backloggd ainda n\xE3o est\xE1 configurado. Envie /games setup <nome de usu\xE1rio ou link de perfil>.",
    status_ok: "Conta: {username}\nJogos: {total}\n\xDAltima sincroniza\xE7\xE3o: {when}",
    status_sync: "Sincroniza\xE7\xE3o: {phase}{list}",
    setup_started: "Conta definida como {username}. Sincronizando agora \u2014 /games status mostra o progresso.",
    sync_started: "Sincroniza\xE7\xE3o iniciada.",
    sync_running: "J\xE1 existe uma sincroniza\xE7\xE3o em andamento.",
    lang_set: "Idioma do chat definido como {locale}.",
    lang_unsupported: "{locale} n\xE3o \xE9 um idioma compat\xEDvel.",
    top_header: "Mais bem avaliados",
    suggest_header: "O que jogar",
    section_header: "{section} ({count})",
    empty: "Nenhum jogo corresponde.",
    more: "+{count} a mais",
    no_library: "A biblioteca est\xE1 vazia. Execute /games sync.",
    games_count: {
      one: "{count} jogo",
      few: "{count} jogos",
      many: "{count} jogos",
      other: "{count} jogos"
    },
    help: "/games \u2014 resumo da biblioteca\n/games help \u2014 esta ajuda\n/games status \u2014 estado da sincroniza\xE7\xE3o e conta\n/games setup <user> \u2014 conectar um perfil e sincronizar\n/games sync \u2014 iniciar uma sincroniza\xE7\xE3o\n/games lang <code> \u2014 idioma das respostas do chat\n/games top [N] \u2014 jogos mais bem avaliados\n/games suggest [N] \u2014 o que jogar a seguir\n/games playing|backlog|wishlist|completed|dropped \u2014 listar uma se\xE7\xE3o\n/games <texto> \u2014 buscar na sua biblioteca"
  },
  onboarding: {
    title: "Conecte seu perfil do Backloggd",
    body: "Digite seu apelido ou link de perfil do Backloggd. Nada sai do seu computador \u2014 o plugin l\xEA seu perfil p\xFAblico diretamente.",
    placeholder: "Apelido ou https://backloggd.com/u/\u2026",
    connect: "Continuar",
    hint: "Seu perfil precisa ser p\xFAblico.",
    sync_title: "Conta encontrada",
    sync_body: "Inicie a primeira sincroniza\xE7\xE3o para baixar sua biblioteca. Leva um ou dois minutos.",
    start_sync: "Iniciar sincroniza\xE7\xE3o",
    back: "Usar outra conta",
    sync_games: "{count} jogos at\xE9 agora"
  },
  library: {
    sync_progress: "Sincronizando {phase}\u2026",
    sync_running: "Sincronizando\u2026",
    refresh: "Atualizar",
    stale: "Biblioteca sincronizada {when}",
    stale_unknown: "A biblioteca pode estar desatualizada",
    placeholder_title: "A visualiza\xE7\xE3o da biblioteca est\xE1 a caminho",
    placeholder_body: "A estante, os filtros e a busca chegam na pr\xF3xima etapa.",
    results: "{from}\u2013{to} de {total}",
    empty_title: "Ainda n\xE3o h\xE1 jogos aqui",
    empty_body: "Sincronize seu perfil para preencher a estante.",
    no_match_title: "Nada corresponde",
    no_match_body: "Tente outra busca ou limpe os filtros.",
    clear_filters: "Limpar filtros",
    load_more: "Carregar mais",
    prev: "P\xE1gina anterior",
    next: "Pr\xF3xima p\xE1gina",
    page_size: "Por p\xE1gina",
    view_grid: "Grade",
    view_list: "Lista",
    error_title: "N\xE3o foi poss\xEDvel carregar sua biblioteca",
    card_rating: "{value}/10",
    community: "{value}/10 da comunidade",
    favorite: "Favorito",
    cancel_sync: "Cancelar sincroniza\xE7\xE3o"
  },
  game: {
    back: "Voltar para a biblioteca",
    open: "Abrir no Backloggd",
    copy: "Copiar t\xEDtulo",
    copied: "T\xEDtulo copiado",
    not_found: "Esse jogo n\xE3o est\xE1 na biblioteca.",
    series: "Mais desta s\xE9rie",
    community: "Comunidade {value}/10 de {count} avalia\xE7\xF5es",
    year: "Lan\xE7ado em {year}",
    plays: "{count} jogadores",
    distribution: "Distribui\xE7\xE3o de avalia\xE7\xF5es",
    no_meta: "Ainda n\xE3o h\xE1 dados da comunidade."
  },
  stats: {
    placeholder_title: "As estat\xEDsticas est\xE3o a caminho",
    placeholder_body: "Gr\xE1ficos e destaques chegam em uma etapa posterior.",
    total: "Jogos",
    rated: "Avaliados",
    unrated: "Sem avalia\xE7\xE3o",
    average: "M\xE9dia",
    favorites: "Favoritos",
    completed: "Conclu\xEDdos",
    dropped: "Abandonados",
    partition: "Distribui\xE7\xE3o por status",
    partition_total: "jogos",
    bands: "Faixas de avalia\xE7\xE3o",
    high: "8\u201310",
    mid: "6\u20137",
    low: "1\u20135",
    histogram: "Avalia\xE7\xF5es de 10 a 1",
    genres: "Principais g\xEAneros",
    coverage: "Dados da comunidade para {count} de {total}",
    series: "S\xE9ries",
    series_count: "Jogos",
    series_completed: "Conclu\xEDdos",
    series_avg: "M\xE9dia",
    series_best: "Melhor",
    top: "Mais bem avaliados",
    recent: "Jogados recentemente",
    lengths: "Tempo de jogo",
    short: "Menos de 10 h",
    medium: "10\u201320 h",
    long: "Mais de 20 h",
    years: "Anos de lan\xE7amento",
    dropped_title: "Jogos abandonados",
    empty: "Ainda n\xE3o h\xE1 estat\xEDsticas",
    empty_body: "Sincronize sua biblioteca para ver os n\xFAmeros.",
    error_title: "N\xE3o foi poss\xEDvel carregar as estat\xEDsticas",
    avg_rating: "{value}/10",
    all_hidden: "Todos os cart\xF5es de estat\xEDsticas est\xE3o ocultos. Reative alguns em Configura\xE7\xF5es \u2192 Estat\xEDsticas."
  },
  settings: {
    title: "Backloggd",
    account: "Conta",
    appearance: "Apar\xEAncia",
    game: "P\xE1gina do jogo",
    prices: "Pre\xE7os",
    data: "Dados e sincroniza\xE7\xE3o",
    about: "Sobre",
    saved: "Salvo",
    saving: "Salvando\u2026",
    save_failed: "N\xE3o foi poss\xEDvel salvar",
    current_account: "Conta atual",
    change_account: "Trocar de conta",
    change_account_body: "Digite outro apelido ou link de perfil do Backloggd. A biblioteca em cache \xE9 limpa e sincronizada novamente.",
    resync: "Resincronizar biblioteca",
    open_profile: "Abrir perfil",
    preset: "Predefini\xE7\xE3o",
    preset_default: "Padr\xE3o",
    preset_compact: "Compacto",
    preset_large: "Grande",
    preset_quiet: "Discreto",
    preset_custom: "Personalizado",
    card_width: "Largura do cart\xE3o",
    gap: "Espa\xE7amento da grade",
    page_size: "Tamanho da p\xE1gina",
    default_sort: "Ordena\xE7\xE3o padr\xE3o",
    default_view: "Visualiza\xE7\xE3o padr\xE3o",
    chat_button: "Mostrar um bot\xE3o Jogos acima do compositor",
    blocks: "Blocos na p\xE1gina do jogo",
    similar_limit: "Jogos similares exibidos",
    similar_min: "Pontua\xE7\xE3o m\xEDnima de similaridade",
    suggest_source: "Origem do que jogar",
    suggest_limit: "Sugest\xF5es do que jogar",
    source_backlog: "Pendentes",
    source_wishlist: "Lista de desejos",
    source_both: "Ambos",
    show_native: "Mostrar o pre\xE7o da loja",
    store_region: "Regi\xE3o da loja",
    store_language: "Idioma da loja",
    convert: "Converter pre\xE7os para outra moeda",
    currency: "Moeda de destino",
    auto_sync: "Sincroniza\xE7\xE3o autom\xE1tica",
    stale_hours: "Marcar a biblioteca como desatualizada ap\xF3s (horas)",
    meta_batch: "Tamanho do lote de metadados",
    cache: "Cache",
    clear_library: "Limpar o cache da biblioteca",
    clear_meta: "Limpar metadados do Backloggd",
    clear_steam: "Limpar dados da Steam",
    clear_hltb: "Limpar dados do How Long To Beat",
    clear_all: "Limpar todos os caches",
    clear: "Limpar",
    export_json: "Exportar JSON",
    export_csv: "Exportar CSV",
    legacy: "O antigo plugin backloggd-games ainda est\xE1 instalado em {path}. Voc\xEA pode remov\xEA-lo.",
    version: "Vers\xE3o {version}",
    license: "Licen\xE7a MIT",
    repo: "Abrir o reposit\xF3rio",
    data_path: "Pasta de dados: {path}",
    diagnostics: "Diagn\xF3stico",
    confirm_clear: "Limpar {kind}?",
    confirm_clear_body: "O cache \xE9 reconstru\xEDdo na pr\xF3xima sincroniza\xE7\xE3o ou visita \xE0 p\xE1gina.",
    confirm_change: "Trocar de conta?",
    auto_off: "Desativado",
    auto_6h: "A cada 6 horas",
    auto_daily: "Diariamente",
    auto_weekly: "Semanalmente",
    language_auto: "Igualar o idioma do aplicativo",
    library: "Biblioteca",
    stats: "Estat\xEDsticas",
    group_layout: "Disposi\xE7\xE3o",
    group_cards: "Cart\xF5es",
    group_sidebar: "Barra lateral",
    group_defaults: "Valores padr\xE3o",
    group_block_details: "Dentro dos blocos",
    group_limits: "Limites",
    card_radius: "Cantos dos cart\xF5es",
    cover_radius: "Cantos das capas",
    cover_ratio: "Formato da capa",
    cover_poster: "P\xF4ster",
    cover_square: "Quadrada",
    cover_wide: "Larga",
    show_title: "Mostrar t\xEDtulos",
    show_rating: "Mostrar sua avalia\xE7\xE3o",
    show_favorite: "Mostrar a estrela de favorito",
    show_status: "Mostrar selos de status",
    show_community: "Mostrar avalia\xE7\xE3o da comunidade",
    show_counts: "Mostrar contagens ao lado das se\xE7\xF5es",
    hide_empty: "Ocultar se\xE7\xF5es sem jogos",
    sections_title: "Se\xE7\xF5es",
    sections_hint: "Mostre ou oculte uma se\xE7\xE3o e altere sua ordem. \u201CTodos os jogos\u201D fica sempre em primeiro.",
    default_section: "Se\xE7\xE3o ao abrir a biblioteca",
    defaults_hint: "Aplica-se na pr\xF3xima vez que a biblioteca abrir. A barra de ferramentas mant\xE9m sua pr\xF3pria escolha neste dispositivo.",
    move_up: "Mover para cima",
    move_down: "Mover para baixo",
    show_section: "Mostrar se\xE7\xE3o",
    hide_section: "Ocultar se\xE7\xE3o",
    steam_reviews: "Nota das an\xE1lises da Steam",
    steam_tags: "Tags e g\xEAneros da Steam",
    steam_description: "Descri\xE7\xE3o da Steam",
    meta_genres: "G\xEAneros",
    meta_distribution: "Distribui\xE7\xE3o das avalia\xE7\xF5es",
    similar_played: "Mostrar jogos que voc\xEA j\xE1 jogou",
    series_limit: "Entradas de s\xE9rie exibidas (0 = todas)",
    stats_tiles: "Blocos de resumo",
    stats_top_count: "Jogos mais bem avaliados exibidos",
    stats_genre_count: "G\xEAneros exibidos",
    stats_year_count: "Anos de lan\xE7amento exibidos",
    stats_series_count: "Linhas de s\xE9ries exibidas",
    request_delay: "Atraso entre solicita\xE7\xF5es (ms)",
    max_pages: "M\xE1ximo de p\xE1ginas de lista por sincroniza\xE7\xE3o"
  },
  a11y: {
    loading: "Carregando jogos",
    filters: "Filtros da biblioteca"
  },
  nav: {
    games: "Jogos"
  },
  palette: {
    open: "Jogos: abrir biblioteca",
    suggest: "Jogos: o que jogar",
    sync: "Jogos: sincronizar agora",
    settings: "Jogos: configura\xE7\xF5es"
  },
  composer: {
    games: "Jogos"
  },
  app: {
    title: "Backloggd",
    account: "Conta",
    search: "Buscar na sua biblioteca",
    tab_library: "Biblioteca",
    tab_stats: "Estat\xEDsticas",
    what_to_play: "O que jogar",
    menu_sync: "Sincronizar agora",
    menu_reload: "Recarregar dados",
    menu_settings: "Configura\xE7\xF5es",
    menu_change_account: "Trocar de conta",
    games_total: "{count} jogos",
    loading: "Carregando\u2026",
    error_title: "N\xE3o foi poss\xEDvel carregar o plugin",
    retry: "Tentar novamente",
    more: "Mais a\xE7\xF5es"
  },
  filters: {
    no_rating: "Sem avalia\xE7\xE3o",
    rating: "Avalia\xE7\xE3o",
    favorites: "Somente favoritos",
    title: "Filtros",
    show: "Filtros",
    clear: "Limpar tudo"
  },
  blocks: {
    backloggd: "Backloggd",
    screenshots: "Capturas de tela",
    metacritic: "Metacritic",
    hltb: "Tempo de jogo",
    steam: "Steam",
    similar: "Jogos similares",
    series: "S\xE9rie"
  },
  hltb: {
    main: "Hist\xF3ria principal",
    main_extra: "Principal + extras",
    completionist: "Completista",
    hours: "{hours} h",
    empty: "N\xE3o h\xE1 dados de tempo de jogo para este t\xEDtulo."
  },
  steam: {
    appid: "App {appid}",
    region: "Regi\xE3o da loja {region}",
    confidence: "Coincid\xEAncia com confian\xE7a {level}",
    confidence_high: "Alta",
    confidence_medium: "M\xE9dia",
    confidence_low: "Baixa",
    price: "Pre\xE7o",
    free: "Gr\xE1tis",
    discount: "\u2212{percent}%",
    converted: "{amount} a {rate} ({date}, {source})",
    metacritic: "Metacritic {score}",
    release: "Lan\xE7ado em {date}",
    developer: "Desenvolvedora: {name}",
    reviews: "{percent}% de avalia\xE7\xF5es positivas de {total}",
    owners: "Propriet\xE1rios: {range}",
    playtime: "Tempo m\xE9dio de jogo: {hours} h",
    tags: "Tags",
    empty: "N\xE3o encontrado na Steam.",
    refine: "Ajustar correspond\xEAncia"
  },
  similar: {
    score: "Correspond\xEAncia {score}",
    fresh: "Novo para voc\xEA",
    played: "Voc\xEA j\xE1 jogou",
    empty: "Ainda n\xE3o h\xE1 jogos similares.",
    signal_series: "S\xE9rie",
    signal_title: "T\xEDtulo",
    signal_tags: "Tags",
    signal_genres: "G\xEAneros"
  },
  viewer: {
    hint: "As setas trocam de captura, 0 redefine o zoom, Esc fecha.",
    open_original: "Abrir original",
    reset: "Redefinir zoom",
    close: "Fechar visualizador",
    prev: "Captura anterior",
    next: "Pr\xF3xima captura",
    go_to: "Captura {index}"
  },
  play: {
    title: "O que jogar",
    body: "Sugest\xF5es do seu backlog e lista de desejos.",
    empty: "Ainda n\xE3o h\xE1 sugest\xF5es \u2014 adicione jogos ao backlog ou \xE0 lista de desejos.",
    another: "Outro",
    close: "Fechar",
    reason_series_played: "Mais de {title}",
    reason_series_planned: "Voc\xEA planeja jogar {title}",
    reason_series_dropped: "Voc\xEA abandonou {title}",
    reason_wishlist: "Na sua lista de desejos",
    reason_new_series: "Algo novo"
  }
};

// locales/ru.json
var ru_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 Backloggd \u0435\u0449\u0451 \u043D\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D.",
    invalid_username: "\xAB{value}\xBB \u043D\u0435 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u043C \u0438\u043C\u0435\u043D\u0435\u043C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F \u0438\u043B\u0438 \u0441\u0441\u044B\u043B\u043A\u043E\u0439 \u043D\u0430 \u043F\u0440\u043E\u0444\u0438\u043B\u044C Backloggd.",
    profile_not_found: "\u0422\u0430\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044F Backloggd \u043D\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442.",
    profile_private: "\u042D\u0442\u043E\u0442 \u043F\u0440\u043E\u0444\u0438\u043B\u044C Backloggd \u0437\u0430\u043A\u0440\u044B\u0442.",
    anubis_failed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0439\u0442\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 Backloggd. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443 \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043D\u0443\u0442\u0443.",
    network_error: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u0432\u044F\u0437\u0430\u0442\u044C\u0441\u044F \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.",
    rate_limited: "\u0421\u0435\u0440\u0432\u0438\u0441 \u043F\u0440\u043E\u0441\u0438\u0442 \u0441\u043D\u0438\u0437\u0438\u0442\u044C \u0442\u0435\u043C\u043F. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443 \u0447\u0443\u0442\u044C \u043F\u043E\u0437\u0436\u0435.",
    parse_error: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0442\u043A\u0443 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0441\u0430\u0439\u0442 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F.",
    sync_in_progress: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0443\u0436\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F.",
    sync_cancelled: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430.",
    cache_missing: "\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0435\u0449\u0451 \u043D\u0435 \u043A\u044D\u0448\u0438\u0440\u043E\u0432\u0430\u043D\u0430. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044E.",
    cache_corrupt: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043A\u044D\u0448. \u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u043F\u0435\u0440\u0435\u0441\u043E\u0431\u0440\u0430\u0442\u044C \u0435\u0433\u043E.",
    steam_not_found: "\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0432 Steam.",
    steam_unavailable: "\u0414\u0430\u043D\u043D\u044B\u0435 Steam \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.",
    hltb_not_found: "\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0432 How Long To Beat.",
    hltb_unavailable: "\u0414\u0430\u043D\u043D\u044B\u0435 How Long To Beat \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.",
    fx_unavailable: "\u041A\u0443\u0440\u0441\u044B \u0432\u0430\u043B\u044E\u0442 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.",
    meta_unavailable: "\u041C\u0435\u0442\u0430\u0434\u0430\u043D\u043D\u044B\u0435 Backloggd \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.",
    game_not_found: "\u042D\u0442\u043E\u0439 \u0438\u0433\u0440\u044B \u043D\u0435\u0442 \u0432 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0435.",
    bad_request: "\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0437\u0430\u043F\u0440\u043E\u0441.",
    response_too_large: "\u041E\u0442\u0432\u0435\u0442 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0439.",
    unknown: "\u0427\u0442\u043E-\u0442\u043E \u043F\u043E\u0448\u043B\u043E \u043D\u0435 \u0442\u0430\u043A.",
    validation_error: "\u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043F\u043E\u043B\u0435 \xAB{field}\xBB.",
    game_ambiguous: "\u041F\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0443 \xAB{query}\xBB \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0438\u0433\u0440: {names}. \u0423\u0442\u043E\u0447\u043D\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0438\u043B\u0438 slug.",
    storage_error: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0438\u043B\u0438 \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u043B\u0430\u0433\u0438\u043D\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E, \u043F\u0440\u0430\u0432\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u0438 \u043F\u0430\u043F\u043A\u0443 \u0434\u0430\u043D\u043D\u044B\u0445."
  },
  status: {
    completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    playing: "\u0418\u0433\u0440\u0430\u044E",
    backlog: "\u0412 \u043F\u043B\u0430\u043D\u0430\u0445",
    wishlist: "\u0425\u043E\u0447\u0443",
    retired: "\u041E\u0442\u043B\u043E\u0436\u0435\u043D\u043E",
    shelved: "\u041D\u0430 \u043F\u043E\u043B\u043A\u0435",
    abandoned: "\u0411\u0440\u043E\u0448\u0435\u043D\u043E",
    played: "\u0418\u0433\u0440\u0430\u043B"
  },
  sections: {
    all: "\u0412\u0441\u0435 \u0438\u0433\u0440\u044B",
    playing: "\u0418\u0433\u0440\u0430\u044E",
    completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    backlog: "\u0412 \u043F\u043B\u0430\u043D\u0430\u0445",
    wishlist: "\u0425\u043E\u0447\u0443",
    retired: "\u041E\u0442\u043B\u043E\u0436\u0435\u043D\u043E",
    shelved: "\u041D\u0430 \u043F\u043E\u043B\u043A\u0435",
    abandoned: "\u0411\u0440\u043E\u0448\u0435\u043D\u043E",
    played_only: "\u0418\u0433\u0440\u0430\u043B \u0431\u0435\u0437 \u0441\u0442\u0430\u0442\u0443\u0441\u0430",
    favorites: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435"
  },
  sort: {
    played: "\u041D\u0435\u0434\u0430\u0432\u043D\u043E \u0438\u0433\u0440\u0430\u043B",
    played_asc: "\u0414\u0430\u0432\u043D\u043E \u0438\u0433\u0440\u0430\u043B",
    rating: "\u0412\u044B\u0441\u043E\u043A\u0430\u044F \u043E\u0446\u0435\u043D\u043A\u0430",
    rating_asc: "\u041D\u0438\u0437\u043A\u0430\u044F \u043E\u0446\u0435\u043D\u043A\u0430",
    unrated: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0431\u0435\u0437 \u043E\u0446\u0435\u043D\u043A\u0438",
    title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0410\u2013\u042F",
    title_desc: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u042F\u2013\u0410",
    status: "\u0421\u0442\u0430\u0442\u0443\u0441",
    favorites: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
    series: "\u0421\u0435\u0440\u0438\u0438",
    shuffle: "\u041F\u0435\u0440\u0435\u043C\u0435\u0448\u0430\u0442\u044C",
    label: "\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n\u0418\u0433\u0440: {total} \xB7 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u043E {when}",
    not_configured: "Backloggd \u0435\u0449\u0451 \u043D\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D. \u041E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 /games setup <\u0438\u043C\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F \u0438\u043B\u0438 \u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043F\u0440\u043E\u0444\u0438\u043B\u044C>.",
    status_ok: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442: {username}\n\u0418\u0433\u0440: {total}\n\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F: {when}",
    status_sync: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F: {phase}{list}",
    setup_started: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442: {username}. \u0418\u0434\u0451\u0442 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u2014 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0432 /games status.",
    sync_started: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u0430.",
    sync_running: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0443\u0436\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F.",
    lang_set: "\u042F\u0437\u044B\u043A \u0447\u0430\u0442\u0430: {locale}.",
    lang_unsupported: "\u042F\u0437\u044B\u043A {locale} \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F.",
    top_header: "\u041B\u0443\u0447\u0448\u0438\u0435 \u043E\u0446\u0435\u043D\u043A\u0438",
    suggest_header: "\u0412\u043E \u0447\u0442\u043E \u043F\u043E\u0438\u0433\u0440\u0430\u0442\u044C",
    section_header: "{section} \xB7 {count}",
    empty: "\u0418\u0433\u0440\u044B \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B.",
    more: "\u0435\u0449\u0451 +{count}",
    no_library: "\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043F\u0443\u0441\u0442\u0430. \u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 /games sync.",
    games_count: {
      one: "{count} \u0438\u0433\u0440\u0430",
      few: "{count} \u0438\u0433\u0440\u044B",
      many: "{count} \u0438\u0433\u0440",
      other: "{count} \u0438\u0433\u0440\u044B"
    },
    help: "/games \u2014 \u0441\u0432\u043E\u0434\u043A\u0430 \u043F\u043E \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0435\n/games help \u2014 \u044D\u0442\u0430 \u0441\u043F\u0440\u0430\u0432\u043A\u0430\n/games status \u2014 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u0438 \u0438 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\n/games setup <user> \u2014 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u0438 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044E\n/games sync \u2014 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044E\n/games lang <code> \u2014 \u044F\u0437\u044B\u043A \u043E\u0442\u0432\u0435\u0442\u043E\u0432 \u0432 \u0447\u0430\u0442\u0435\n/games top [N] \u2014 \u0438\u0433\u0440\u044B \u0441 \u043D\u0430\u0438\u0432\u044B\u0441\u0448\u0435\u0439 \u043E\u0446\u0435\u043D\u043A\u043E\u0439\n/games suggest [N] \u2014 \u0432\u043E \u0447\u0442\u043E \u043F\u043E\u0438\u0433\u0440\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435\n/games playing|backlog|wishlist|completed|dropped \u2014 \u0441\u043F\u0438\u0441\u043E\u043A \u0440\u0430\u0437\u0434\u0435\u043B\u0430\n/games <\u0442\u0435\u043A\u0441\u0442> \u2014 \u043F\u043E\u0438\u0441\u043A \u043F\u043E \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0435"
  },
  onboarding: {
    title: "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u044C Backloggd",
    body: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0441\u0432\u043E\u0439 \u043D\u0438\u043A \u0432 Backloggd \u0438\u043B\u0438 \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u043F\u0440\u043E\u0444\u0438\u043B\u044C. \u0414\u0430\u043D\u043D\u044B\u0435 \u043D\u0435 \u043F\u043E\u043A\u0438\u0434\u0430\u044E\u0442 \u0432\u0430\u0448 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440 \u2014 \u043F\u043B\u0430\u0433\u0438\u043D \u0447\u0438\u0442\u0430\u0435\u0442 \u043F\u0443\u0431\u043B\u0438\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E.",
    placeholder: "\u041D\u0438\u043A \u0438\u043B\u0438 https://backloggd.com/u/\u2026",
    connect: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",
    hint: "\u0412\u0430\u0448 \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u043C.",
    sync_title: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043D\u0430\u0439\u0434\u0435\u043D",
    sync_body: "\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u043F\u0435\u0440\u0432\u0443\u044E \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443. \u042D\u0442\u043E \u0437\u0430\u0439\u043C\u0451\u0442 \u043C\u0438\u043D\u0443\u0442\u0443-\u0434\u0440\u0443\u0433\u0443\u044E.",
    start_sync: "\u041D\u0430\u0447\u0430\u0442\u044C \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044E",
    back: "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0434\u0440\u0443\u0433\u043E\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442",
    sync_games: "\u0418\u0433\u0440 \u043D\u0430 \u0434\u0430\u043D\u043D\u044B\u0439 \u043C\u043E\u043C\u0435\u043D\u0442: {count}"
  },
  library: {
    sync_progress: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F: {phase}\u2026",
    sync_running: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F\u2026",
    refresh: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C",
    stale: "\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u0430 {when}",
    stale_unknown: "\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u0430",
    placeholder_title: "\u0420\u0430\u0437\u0434\u0435\u043B \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438 \u0441\u043A\u043E\u0440\u043E \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F",
    placeholder_body: "\u041F\u043E\u043B\u043A\u0430, \u0444\u0438\u043B\u044C\u0442\u0440\u044B \u0438 \u043F\u043E\u0438\u0441\u043A \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043D\u0430 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C \u0448\u0430\u0433\u0435.",
    results: "{from}\u2013{to} \u0438\u0437 {total}",
    empty_title: "\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0438\u0433\u0440",
    empty_body: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u0443\u0439\u0442\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u044C, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u043F\u043E\u043B\u043A\u0443.",
    no_match_title: "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E",
    no_match_body: "\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0434\u0440\u0443\u0433\u043E\u0439 \u0437\u0430\u043F\u0440\u043E\u0441 \u0438\u043B\u0438 \u0441\u0431\u0440\u043E\u0441\u044C\u0442\u0435 \u0444\u0438\u043B\u044C\u0442\u0440\u044B.",
    clear_filters: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440\u044B",
    load_more: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0435\u0449\u0451",
    prev: "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",
    next: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",
    page_size: "\u041D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435",
    view_grid: "\u0421\u0435\u0442\u043A\u0430",
    view_list: "\u0421\u043F\u0438\u0441\u043E\u043A",
    error_title: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443",
    card_rating: "{value} \u0438\u0437 10",
    community: "{value}/10 \u0432 \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0435",
    favorite: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
    cancel_sync: "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044E"
  },
  game: {
    back: "\u041D\u0430\u0437\u0430\u0434 \u0432 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443",
    open: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 Backloggd",
    copy: "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
    copied: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E",
    not_found: "\u042D\u0442\u043E\u0439 \u0438\u0433\u0440\u044B \u043D\u0435\u0442 \u0432 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0435.",
    series: "\u0415\u0449\u0451 \u0438\u0437 \u044D\u0442\u043E\u0439 \u0441\u0435\u0440\u0438\u0438",
    community: "\u041E\u0446\u0435\u043D\u043A\u0430 \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430 {value}/10, \u043E\u0446\u0435\u043D\u043E\u043A: {count}",
    year: "\u0413\u043E\u0434 \u0432\u044B\u0445\u043E\u0434\u0430: {year}",
    plays: "\u0418\u0433\u0440\u043E\u043A\u043E\u0432: {count}",
    distribution: "\u0420\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u043E\u0446\u0435\u043D\u043E\u043A",
    no_meta: "\u0414\u0430\u043D\u043D\u044B\u0445 \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442."
  },
  stats: {
    placeholder_title: "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0441\u043A\u043E\u0440\u043E \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F",
    placeholder_body: "\u0413\u0440\u0430\u0444\u0438\u043A\u0438 \u0438 \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0438 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043D\u0430 \u0431\u043E\u043B\u0435\u0435 \u043F\u043E\u0437\u0434\u043D\u0435\u043C \u0448\u0430\u0433\u0435.",
    total: "\u0418\u0433\u0440\u044B",
    rated: "\u0421 \u043E\u0446\u0435\u043D\u043A\u043E\u0439",
    unrated: "\u0411\u0435\u0437 \u043E\u0446\u0435\u043D\u043A\u0438",
    average: "\u0421\u0440\u0435\u0434\u043D\u044F\u044F",
    favorites: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
    completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    dropped: "\u0411\u0440\u043E\u0448\u0435\u043D\u043E",
    partition: "\u0421\u043E\u0441\u0442\u0430\u0432 \u043F\u043E \u0441\u0442\u0430\u0442\u0443\u0441\u0430\u043C",
    partition_total: "\u0438\u0433\u0440",
    bands: "\u0414\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u044B \u043E\u0446\u0435\u043D\u043E\u043A",
    high: "8\u201310",
    mid: "6\u20137",
    low: "1\u20135",
    histogram: "\u041E\u0446\u0435\u043D\u043A\u0438 \u043E\u0442 10 \u0434\u043E 1",
    genres: "\u041F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u044B\u0435 \u0436\u0430\u043D\u0440\u044B",
    coverage: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430 \u0434\u043B\u044F {count} \u0438\u0437 {total}",
    series: "\u0421\u0435\u0440\u0438\u0438",
    series_count: "\u0418\u0433\u0440",
    series_completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    series_avg: "\u0421\u0440\u0435\u0434.",
    series_best: "\u041B\u0443\u0447\u0448\u0430\u044F",
    top: "\u041B\u0443\u0447\u0448\u0438\u0435 \u043E\u0446\u0435\u043D\u043A\u0438",
    recent: "\u041D\u0435\u0434\u0430\u0432\u043D\u043E \u0438\u0433\u0440\u0430\u043B",
    lengths: "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442\u044C",
    short: "\u0414\u043E 10 \u0447",
    medium: "10\u201320 \u0447",
    long: "\u0421\u0432\u044B\u0448\u0435 20 \u0447",
    years: "\u0413\u043E\u0434\u044B \u0432\u044B\u0445\u043E\u0434\u0430",
    dropped_title: "\u0411\u0440\u043E\u0448\u0435\u043D\u043D\u044B\u0435 \u0438\u0433\u0440\u044B",
    empty: "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
    empty_body: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u0443\u0439\u0442\u0435 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0446\u0438\u0444\u0440\u044B.",
    error_title: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443",
    avg_rating: "{value} \u0438\u0437 10",
    all_hidden: "\u0412\u0441\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438 \u0441\u043A\u0440\u044B\u0442\u044B. \u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u043D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0432 \xAB\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u2192 \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430\xBB."
  },
  settings: {
    title: "Backloggd",
    account: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442",
    appearance: "\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",
    game: "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0438\u0433\u0440\u044B",
    prices: "\u0426\u0435\u043D\u044B",
    data: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0438 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F",
    about: "\u041E \u043F\u043B\u0430\u0433\u0438\u043D\u0435",
    saved: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",
    saving: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435\u2026",
    save_failed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
    current_account: "\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442",
    change_account: "\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442",
    change_account_body: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u043E\u0439 \u043D\u0438\u043A \u0432 Backloggd \u0438\u043B\u0438 \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u043F\u0440\u043E\u0444\u0438\u043B\u044C. \u041A\u044D\u0448 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438 \u0431\u0443\u0434\u0435\u0442 \u043E\u0447\u0438\u0449\u0435\u043D \u0438 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D \u0437\u0430\u043D\u043E\u0432\u043E.",
    resync: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443 \u0437\u0430\u043D\u043E\u0432\u043E",
    open_profile: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C",
    preset: "\u041F\u0440\u0435\u0441\u0435\u0442",
    preset_default: "\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    preset_compact: "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439",
    preset_large: "\u041A\u0440\u0443\u043F\u043D\u044B\u0439",
    preset_quiet: "\u0421\u0434\u0435\u0440\u0436\u0430\u043D\u043D\u044B\u0439",
    preset_custom: "\u0421\u0432\u043E\u0439",
    card_width: "\u0428\u0438\u0440\u0438\u043D\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438",
    gap: "\u041E\u0442\u0441\u0442\u0443\u043F \u0432 \u0441\u0435\u0442\u043A\u0435",
    page_size: "\u0420\u0430\u0437\u043C\u0435\u0440 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",
    default_sort: "\u0421\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0430 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    default_view: "\u0412\u0438\u0434 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    chat_button: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0443 \xAB\u0418\u0433\u0440\u044B\xBB \u043D\u0430\u0434 \u043F\u043E\u043B\u0435\u043C \u0432\u0432\u043E\u0434\u0430",
    blocks: "\u0411\u043B\u043E\u043A\u0438 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u0438\u0433\u0440\u044B",
    similar_limit: "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043F\u043E\u0445\u043E\u0436\u0438\u0445 \u0438\u0433\u0440",
    similar_min: "\u041C\u0438\u043D\u0438\u043C\u0430\u043B\u044C\u043D\u0430\u044F \u043E\u0446\u0435\u043D\u043A\u0430 \u0441\u0445\u043E\u0436\u0435\u0441\u0442\u0438",
    suggest_source: "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0439",
    suggest_limit: "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0439",
    source_backlog: "\u0412 \u043F\u043B\u0430\u043D\u0430\u0445",
    source_wishlist: "\u0425\u043E\u0447\u0443",
    source_both: "\u041E\u0431\u0430",
    show_native: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0446\u0435\u043D\u0443 \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0435",
    store_region: "\u0420\u0435\u0433\u0438\u043E\u043D \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0430",
    store_language: "\u042F\u0437\u044B\u043A \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0430",
    convert: "\u041F\u0435\u0440\u0435\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0442\u044C \u0446\u0435\u043D\u044B \u0432 \u0434\u0440\u0443\u0433\u0443\u044E \u0432\u0430\u043B\u044E\u0442\u0443",
    currency: "\u0426\u0435\u043B\u0435\u0432\u0430\u044F \u0432\u0430\u043B\u044E\u0442\u0430",
    auto_sync: "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F",
    stale_hours: "\u0421\u0447\u0438\u0442\u0430\u0442\u044C \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443 \u0443\u0441\u0442\u0430\u0440\u0435\u0432\u0448\u0435\u0439 \u0447\u0435\u0440\u0435\u0437 (\u0447\u0430\u0441\u043E\u0432)",
    meta_batch: "\u0420\u0430\u0437\u043C\u0435\u0440 \u043F\u0430\u043A\u0435\u0442\u0430 \u043C\u0435\u0442\u0430\u0434\u0430\u043D\u043D\u044B\u0445",
    cache: "\u041A\u044D\u0448",
    clear_library: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u043A\u044D\u0448 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438",
    clear_meta: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u043C\u0435\u0442\u0430\u0434\u0430\u043D\u043D\u044B\u0435 Backloggd",
    clear_steam: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 Steam",
    clear_hltb: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 How Long To Beat",
    clear_all: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0432\u0435\u0441\u044C \u043A\u044D\u0448",
    clear: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C",
    export_json: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 JSON",
    export_csv: "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 CSV",
    legacy: "\u0421\u0442\u0430\u0440\u044B\u0439 \u043F\u043B\u0430\u0433\u0438\u043D backloggd-games \u0432\u0441\u0451 \u0435\u0449\u0451 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D \u043F\u043E \u043F\u0443\u0442\u0438 {path}. \u0415\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u0443\u0434\u0430\u043B\u0438\u0442\u044C.",
    version: "\u0412\u0435\u0440\u0441\u0438\u044F {version}",
    license: "\u041B\u0438\u0446\u0435\u043D\u0437\u0438\u044F MIT",
    repo: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0440\u0435\u043F\u043E\u0437\u0438\u0442\u043E\u0440\u0438\u0439",
    data_path: "\u041F\u0430\u043F\u043A\u0430 \u0434\u0430\u043D\u043D\u044B\u0445: {path}",
    diagnostics: "\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430",
    confirm_clear: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C {kind}?",
    confirm_clear_body: "\u041A\u044D\u0448 \u0431\u0443\u0434\u0435\u0442 \u043F\u0435\u0440\u0435\u0441\u043E\u0431\u0440\u0430\u043D \u043F\u0440\u0438 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u0438 \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B.",
    confirm_change: "\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442?",
    auto_off: "\u0412\u044B\u043A\u043B.",
    auto_6h: "\u041A\u0430\u0436\u0434\u044B\u0435 6 \u0447\u0430\u0441\u043E\u0432",
    auto_daily: "\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u043E",
    auto_weekly: "\u0415\u0436\u0435\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u043E",
    language_auto: "\u041A\u0430\u043A \u044F\u0437\u044B\u043A \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F",
    library: "\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430",
    stats: "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430",
    group_layout: "\u041C\u0430\u043A\u0435\u0442",
    group_cards: "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0438",
    group_sidebar: "\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u043F\u0430\u043D\u0435\u043B\u044C",
    group_defaults: "\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    group_block_details: "\u0412\u043D\u0443\u0442\u0440\u0438 \u0431\u043B\u043E\u043A\u043E\u0432",
    group_limits: "\u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F",
    card_radius: "\u0423\u0433\u043B\u044B \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
    cover_radius: "\u0423\u0433\u043B\u044B \u043E\u0431\u043B\u043E\u0436\u0435\u043A",
    cover_ratio: "\u0424\u043E\u0440\u043C\u0430 \u043E\u0431\u043B\u043E\u0436\u043A\u0438",
    cover_poster: "\u041F\u043E\u0441\u0442\u0435\u0440",
    cover_square: "\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0430\u044F",
    cover_wide: "\u0428\u0438\u0440\u043E\u043A\u0430\u044F",
    show_title: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F",
    show_rating: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0432\u0430\u0448\u0443 \u043E\u0446\u0435\u043D\u043A\u0443",
    show_favorite: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0437\u0432\u0435\u0437\u0434\u0443 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E",
    show_status: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0437\u043D\u0430\u0447\u043A\u0438 \u0441\u0442\u0430\u0442\u0443\u0441\u0430",
    show_community: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043E\u0446\u0435\u043D\u043A\u0443 \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430",
    show_counts: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0440\u044F\u0434\u043E\u043C \u0441 \u0440\u0430\u0437\u0434\u0435\u043B\u0430\u043C\u0438",
    hide_empty: "\u0421\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u0440\u0430\u0437\u0434\u0435\u043B\u044B \u0431\u0435\u0437 \u0438\u0433\u0440",
    sections_title: "\u0420\u0430\u0437\u0434\u0435\u043B\u044B",
    sections_hint: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0439\u0442\u0435 \u0438\u043B\u0438 \u0441\u043A\u0440\u044B\u0432\u0430\u0439\u0442\u0435 \u0440\u0430\u0437\u0434\u0435\u043B\u044B \u0438 \u043C\u0435\u043D\u044F\u0439\u0442\u0435 \u0438\u0445 \u043F\u043E\u0440\u044F\u0434\u043E\u043A. \xAB\u0412\u0441\u0435 \u0438\u0433\u0440\u044B\xBB \u0432\u0441\u0435\u0433\u0434\u0430 \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043F\u0435\u0440\u0432\u044B\u043C\u0438.",
    default_section: "\u0420\u0430\u0437\u0434\u0435\u043B \u043F\u0440\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0438 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438",
    defaults_hint: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u0441\u044F \u043F\u0440\u0438 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0438 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438. \u041F\u0430\u043D\u0435\u043B\u044C \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442 \u0441\u0432\u043E\u0439 \u0432\u044B\u0431\u043E\u0440 \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.",
    move_up: "\u0412\u0432\u0435\u0440\u0445",
    move_down: "\u0412\u043D\u0438\u0437",
    show_section: "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0440\u0430\u0437\u0434\u0435\u043B",
    hide_section: "\u0421\u043A\u0440\u044B\u0442\u044C \u0440\u0430\u0437\u0434\u0435\u043B",
    steam_reviews: "\u041E\u0446\u0435\u043D\u043A\u0430 \u043E\u0431\u0437\u043E\u0440\u043E\u0432 Steam",
    steam_tags: "\u0422\u0435\u0433\u0438 \u0438 \u0436\u0430\u043D\u0440\u044B Steam",
    steam_description: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 Steam",
    meta_genres: "\u0416\u0430\u043D\u0440\u044B",
    meta_distribution: "\u0420\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u043E\u0446\u0435\u043D\u043E\u043A",
    similar_played: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0438\u0433\u0440\u044B, \u0432 \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0432\u044B \u0443\u0436\u0435 \u0438\u0433\u0440\u0430\u043B\u0438",
    series_limit: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u0438 \u0441\u0435\u0440\u0438\u0438 (0 = \u0432\u0441\u0435)",
    stats_tiles: "\u0421\u0432\u043E\u0434\u043D\u044B\u0435 \u043F\u043B\u0438\u0442\u043A\u0438",
    stats_top_count: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0438\u0433\u0440\u044B \u0441 \u043B\u0443\u0447\u0448\u0435\u0439 \u043E\u0446\u0435\u043D\u043A\u043E\u0439",
    stats_genre_count: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0436\u0430\u043D\u0440\u044B",
    stats_year_count: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0433\u043E\u0434\u044B \u0432\u044B\u0445\u043E\u0434\u0430",
    stats_series_count: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0441\u0442\u0440\u043E\u043A\u0438 \u0441\u0435\u0440\u0438\u0439",
    request_delay: "\u0417\u0430\u0434\u0435\u0440\u0436\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043F\u0440\u043E\u0441\u0430\u043C\u0438 (\u043C\u0441)",
    max_pages: "\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \u0441\u0442\u0440\u0430\u043D\u0438\u0446 \u0441\u043F\u0438\u0441\u043A\u0430 \u0437\u0430 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044E"
  },
  a11y: {
    loading: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0438\u0433\u0440",
    filters: "\u0424\u0438\u043B\u044C\u0442\u0440\u044B \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438"
  },
  nav: {
    games: "\u0418\u0433\u0440\u044B"
  },
  palette: {
    open: "\u0418\u0433\u0440\u044B: \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443",
    suggest: "\u0418\u0433\u0440\u044B: \u0432\u043E \u0447\u0442\u043E \u043F\u043E\u0438\u0433\u0440\u0430\u0442\u044C",
    sync: "\u0418\u0433\u0440\u044B: \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0435\u0439\u0447\u0430\u0441",
    settings: "\u0418\u0433\u0440\u044B: \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438"
  },
  composer: {
    games: "\u0418\u0433\u0440\u044B"
  },
  app: {
    title: "Backloggd",
    account: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442",
    search: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0435",
    tab_library: "\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430",
    tab_stats: "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430",
    what_to_play: "\u0412\u043E \u0447\u0442\u043E \u043F\u043E\u0438\u0433\u0440\u0430\u0442\u044C",
    menu_sync: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0435\u0439\u0447\u0430\u0441",
    menu_reload: "\u041F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435",
    menu_settings: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",
    menu_change_account: "\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442",
    games_total: "\u0418\u0433\u0440: {count}",
    loading: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026",
    error_title: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u043B\u0430\u0433\u0438\u043D",
    retry: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
    more: "\u0414\u0440\u0443\u0433\u0438\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F"
  },
  filters: {
    no_rating: "\u0411\u0435\u0437 \u043E\u0446\u0435\u043D\u043A\u0438",
    rating: "\u041E\u0446\u0435\u043D\u043A\u0430",
    favorites: "\u0422\u043E\u043B\u044C\u043A\u043E \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
    title: "\u0424\u0438\u043B\u044C\u0442\u0440\u044B",
    show: "\u0424\u0438\u043B\u044C\u0442\u0440\u044B",
    clear: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0432\u0441\u0451"
  },
  blocks: {
    backloggd: "Backloggd",
    screenshots: "\u0421\u043A\u0440\u0438\u043D\u0448\u043E\u0442\u044B",
    metacritic: "Metacritic",
    hltb: "How Long To Beat",
    steam: "Steam",
    similar: "\u041F\u043E\u0445\u043E\u0436\u0438\u0435 \u0438\u0433\u0440\u044B",
    series: "\u0421\u0435\u0440\u0438\u044F"
  },
  hltb: {
    main: "\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u0441\u044E\u0436\u0435\u0442",
    main_extra: "\u0421\u044E\u0436\u0435\u0442 + \u0434\u043E\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F",
    completionist: "\u041F\u043E\u043B\u043D\u043E\u0435 \u043F\u0440\u043E\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0435",
    hours: "{hours} \u0447",
    empty: "\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043E \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043F\u0440\u043E\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0438\u0433\u0440\u044B."
  },
  steam: {
    appid: "\u041F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 {appid}",
    region: "\u0420\u0435\u0433\u0438\u043E\u043D \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0430: {region}",
    confidence: "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435: {level}",
    confidence_high: "\u0412\u044B\u0441\u043E\u043A\u043E\u0435",
    confidence_medium: "\u0421\u0440\u0435\u0434\u043D\u0435\u0435",
    confidence_low: "\u041D\u0438\u0437\u043A\u043E\u0435",
    price: "\u0426\u0435\u043D\u0430",
    free: "\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E",
    discount: "\u0421\u043A\u0438\u0434\u043A\u0430 \u2212{percent}%",
    converted: "{amount} \u043F\u043E \u043A\u0443\u0440\u0441\u0443 {rate} ({date}, {source})",
    metacritic: "Metacritic: {score}",
    release: "\u0414\u0430\u0442\u0430 \u0432\u044B\u0445\u043E\u0434\u0430: {date}",
    developer: "\u0420\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A: {name}",
    reviews: "{percent}% \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u0438\u0437 {total} \u043E\u0442\u0437\u044B\u0432\u043E\u0432",
    owners: "\u0412\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0435\u0432: {range}",
    playtime: "\u0421\u0440\u0435\u0434\u043D\u0435\u0435 \u0432\u0440\u0435\u043C\u044F \u0438\u0433\u0440\u044B: {hours} \u0447",
    tags: "\u0422\u0435\u0433\u0438",
    empty: "\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0432 Steam.",
    refine: "\u0423\u0442\u043E\u0447\u043D\u0438\u0442\u044C \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435"
  },
  similar: {
    score: "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435 {score}",
    fresh: "\u041D\u043E\u0432\u043E\u0435 \u0434\u043B\u044F \u0432\u0430\u0441",
    played: "\u0412\u044B \u0443\u0436\u0435 \u0438\u0433\u0440\u0430\u043B\u0438",
    empty: "\u041F\u043E\u0445\u043E\u0436\u0438\u0445 \u0438\u0433\u0440 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442.",
    signal_series: "\u0421\u0435\u0440\u0438\u044F",
    signal_title: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
    signal_tags: "\u0422\u0435\u0433\u0438",
    signal_genres: "\u0416\u0430\u043D\u0440\u044B"
  },
  viewer: {
    hint: "\u0421\u0442\u0440\u0435\u043B\u043A\u0438 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044E\u0442 \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442\u044B, 0 \u0441\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u043C\u0430\u0441\u0448\u0442\u0430\u0431, Esc \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442.",
    open_original: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B",
    reset: "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u043C\u0430\u0441\u0448\u0442\u0430\u0431",
    close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440",
    prev: "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442",
    next: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442",
    go_to: "\u0421\u043A\u0440\u0438\u043D\u0448\u043E\u0442 {index}"
  },
  play: {
    title: "\u0412\u043E \u0447\u0442\u043E \u043F\u043E\u0438\u0433\u0440\u0430\u0442\u044C",
    body: "\u041F\u043E\u0434\u0431\u043E\u0440\u043A\u0430 \u0438\u0437 \u0432\u0430\u0448\u0435\u0433\u043E \u0431\u044D\u043A\u043B\u043E\u0433\u0430 \u0438 \u0441\u043F\u0438\u0441\u043A\u0430 \u0436\u0435\u043B\u0430\u0435\u043C\u043E\u0433\u043E.",
    empty: "\u041F\u043E\u043A\u0430 \u043D\u0435\u0447\u0435\u0433\u043E \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0438\u0442\u044C \u2014 \u0434\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0438\u0433\u0440\u044B \u0432 \u0431\u044D\u043A\u043B\u043E\u0433 \u0438\u043B\u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u0436\u0435\u043B\u0430\u0435\u043C\u043E\u0433\u043E.",
    another: "\u0415\u0449\u0451 \u0432\u0430\u0440\u0438\u0430\u043D\u0442",
    close: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
    reason_series_played: "\u0415\u0449\u0451 \u0438\u0437 {title}",
    reason_series_planned: "\u0412\u044B \u043F\u043B\u0430\u043D\u0438\u0440\u0443\u0435\u0442\u0435 {title}",
    reason_series_dropped: "\u0412\u044B \u0437\u0430\u0431\u0440\u043E\u0441\u0438\u043B\u0438 {title}",
    reason_wishlist: "\u0412 \u0441\u043F\u0438\u0441\u043A\u0435 \u0436\u0435\u043B\u0430\u0435\u043C\u043E\u0433\u043E",
    reason_new_series: "\u0427\u0442\u043E-\u0442\u043E \u043D\u043E\u0432\u043E\u0435"
  }
};

// locales/tr.json
var tr_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "Hen\xFCz bir Backloggd hesab\u0131 yap\u0131land\u0131r\u0131lmad\u0131.",
    invalid_username: "\u201C{value}\u201D ge\xE7erli bir Backloggd kullan\u0131c\u0131 ad\u0131 veya profil ba\u011Flant\u0131s\u0131 de\u011Fil.",
    profile_not_found: "Bu Backloggd profili mevcut de\u011Fil.",
    profile_private: "Bu Backloggd profili gizli.",
    anubis_failed: "Backloggd eri\u015Fim kontrol\xFC tamamlanamad\u0131. Bir dakika sonra tekrar deneyin.",
    network_error: "Sunucuya ula\u015F\u0131lamad\u0131. Ba\u011Flant\u0131n\u0131z\u0131 kontrol edip tekrar deneyin.",
    rate_limited: "Hizmet bizden yava\u015Flamam\u0131z\u0131 istedi. K\u0131sa s\xFCre sonra tekrar deneyin.",
    parse_error: "Sayfa d\xFCzeni tan\u0131namad\u0131. Site de\u011Fi\u015Fmi\u015F olabilir.",
    sync_in_progress: "Zaten bir senkronizasyon \xE7al\u0131\u015F\u0131yor.",
    sync_cancelled: "Senkronizasyon iptal edildi.",
    cache_missing: "Hen\xFCz \xF6nbelle\u011Fe al\u0131nm\u0131\u015F bir kitapl\u0131k yok. \xD6nce bir senkronizasyon \xE7al\u0131\u015Ft\u0131r\u0131n.",
    cache_corrupt: "\xD6nbellek okunamad\u0131. Yeniden olu\u015Fturmak i\xE7in bir senkronizasyon \xE7al\u0131\u015Ft\u0131r\u0131n.",
    steam_not_found: "Steam'de bulunamad\u0131.",
    steam_unavailable: "Steam verileri \u015Fu anda kullan\u0131lam\u0131yor.",
    hltb_not_found: "How Long To Beat'te bulunamad\u0131.",
    hltb_unavailable: "How Long To Beat verileri \u015Fu anda kullan\u0131lam\u0131yor.",
    fx_unavailable: "D\xF6viz kurlar\u0131 \u015Fu anda kullan\u0131lam\u0131yor.",
    meta_unavailable: "Backloggd \xFCst verileri \u015Fu anda kullan\u0131lam\u0131yor.",
    game_not_found: "Bu oyun kitapl\u0131kta de\u011Fil.",
    bad_request: "\u0130stek ge\xE7ersizdi.",
    response_too_large: "Yan\u0131t \xE7ok b\xFCy\xFCkt\xFC.",
    unknown: "Bir \u015Feyler ters gitti.",
    validation_error: "{field} alan\u0131n\u0131 kontrol edin.",
    game_ambiguous: "\u201C{query}\u201D ile birden fazla oyun e\u015Fle\u015Fiyor: {names}. Daha belirgin bir ba\u015Fl\u0131k veya slug belirtin.",
    storage_error: "Eklenti verileri okunamad\u0131 veya yaz\u0131lamad\u0131. Disk alan\u0131n\u0131, izinleri ve veri klas\xF6r\xFCn\xFC kontrol edin."
  },
  status: {
    completed: "Tamamland\u0131",
    playing: "Oynan\u0131yor",
    backlog: "Backlog",
    wishlist: "\u0130stek listesi",
    retired: "Emekli",
    shelved: "Rafa kald\u0131r\u0131ld\u0131",
    abandoned: "B\u0131rak\u0131ld\u0131",
    played: "Oynand\u0131"
  },
  sections: {
    all: "T\xFCm oyunlar",
    playing: "Oynan\u0131yor",
    completed: "Tamamlananlar",
    backlog: "Backlog",
    wishlist: "\u0130stek listesi",
    retired: "Emekliler",
    shelved: "Rafa kald\u0131r\u0131lanlar",
    abandoned: "B\u0131rak\u0131lanlar",
    played_only: "Durumsuz oynananlar",
    favorites: "Favoriler"
  },
  sort: {
    played: "Son oynananlar",
    played_asc: "En eski oynananlar",
    rating: "En y\xFCksek puanl\u0131",
    rating_asc: "En d\xFC\u015F\xFCk puanl\u0131",
    unrated: "Puans\u0131zlar \xF6nce",
    title: "Ba\u015Fl\u0131k A\u2013Z",
    title_desc: "Ba\u015Fl\u0131k Z\u2013A",
    status: "Durum",
    favorites: "Favoriler \xF6nce",
    series: "Seri",
    shuffle: "Kar\u0131\u015Ft\u0131r",
    label: "S\u0131rala"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} oyun \xB7 {when} senkronize edildi",
    not_configured: "Backloggd hen\xFCz yap\u0131land\u0131r\u0131lmad\u0131. /games setup <kullan\u0131c\u0131 ad\u0131 veya profil ba\u011Flant\u0131s\u0131> g\xF6nderin.",
    status_ok: "Hesap: {username}\nOyunlar: {total}\nSon senkronizasyon: {when}",
    status_sync: "Senkronizasyon: {phase}{list}",
    setup_started: "Hesap {username} olarak ayarland\u0131. \u015Eimdi senkronize ediliyor \u2014 /games status ilerlemeyi g\xF6sterir.",
    sync_started: "Senkronizasyon ba\u015Flad\u0131.",
    sync_running: "Zaten bir senkronizasyon \xE7al\u0131\u015F\u0131yor.",
    lang_set: "Sohbet dili {locale} olarak ayarland\u0131.",
    lang_unsupported: "{locale} desteklenen bir dil de\u011Fil.",
    top_header: "En y\xFCksek puanl\u0131lar",
    suggest_header: "Ne oynasam",
    section_header: "{section} ({count})",
    empty: "E\u015Fle\u015Fen oyun yok.",
    more: "+{count} tane daha",
    no_library: "Kitapl\u0131k bo\u015F. /games sync \xE7al\u0131\u015Ft\u0131r\u0131n.",
    games_count: {
      one: "{count} oyun",
      few: "{count} oyun",
      many: "{count} oyun",
      other: "{count} oyun"
    },
    help: "/games \u2014 k\xFCt\xFCphane \xF6zeti\n/games help \u2014 bu yard\u0131m\n/games status \u2014 senkron durumu ve hesap\n/games setup <user> \u2014 profil ba\u011Fla ve senkronize et\n/games sync \u2014 senkronizasyonu ba\u015Flat\n/games lang <code> \u2014 sohbet yan\u0131t dili\n/games top [N] \u2014 en y\xFCksek puanl\u0131 oyunlar\n/games suggest [N] \u2014 s\u0131rada ne oynanmal\u0131\n/games playing|backlog|wishlist|completed|dropped \u2014 bir b\xF6l\xFCm\xFC listele\n/games <metin> \u2014 k\xFCt\xFCphanede ara"
  },
  onboarding: {
    title: "Backloggd profilinizi ba\u011Flay\u0131n",
    body: "Backloggd takma ad\u0131n\u0131z\u0131 veya profil ba\u011Flant\u0131n\u0131z\u0131 girin. Hi\xE7bir \u015Fey makinenizden \xE7\u0131kmaz \u2014 eklenti herkese a\xE7\u0131k profilinizi do\u011Frudan okur.",
    placeholder: "Takma ad veya https://backloggd.com/u/\u2026",
    connect: "Devam et",
    hint: "Profiliniz herkese a\xE7\u0131k olmal\u0131.",
    sync_title: "Hesap bulundu",
    sync_body: "Kitapl\u0131\u011F\u0131n\u0131z\u0131 indirmek i\xE7in ilk senkronizasyonu ba\u015Flat\u0131n. Bir iki dakika s\xFCrer.",
    start_sync: "Senkronizasyonu ba\u015Flat",
    back: "Ba\u015Fka hesap kullan",
    sync_games: "\u015Eu ana kadar {count} oyun"
  },
  library: {
    sync_progress: "{phase} senkronize ediliyor\u2026",
    sync_running: "Senkronize ediliyor\u2026",
    refresh: "Yenile",
    stale: "Kitapl\u0131k {when} senkronize edildi",
    stale_unknown: "Kitapl\u0131k g\xFCncel olmayabilir",
    placeholder_title: "Kitapl\u0131k g\xF6r\xFCn\xFCm\xFC yolda",
    placeholder_body: "Raf, filtreler ve arama sonraki ad\u0131mda geliyor.",
    results: "{total} oyunun {from}\u2013{to} aras\u0131",
    empty_title: "Burada hen\xFCz oyun yok",
    empty_body: "Raf\u0131 doldurmak i\xE7in profilinizi senkronize edin.",
    no_match_title: "Hi\xE7bir \u015Fey e\u015Fle\u015Fmiyor",
    no_match_body: "Farkl\u0131 bir arama deneyin veya filtreleri temizleyin.",
    clear_filters: "Filtreleri temizle",
    load_more: "Daha fazla y\xFCkle",
    prev: "\xD6nceki sayfa",
    next: "Sonraki sayfa",
    page_size: "Sayfa ba\u015F\u0131na",
    view_grid: "Izgara",
    view_list: "Liste",
    error_title: "Kitapl\u0131\u011F\u0131n\u0131z y\xFCklenemedi",
    card_rating: "{value}/10",
    community: "Topluluk {value}/10",
    favorite: "Favori",
    cancel_sync: "E\u015Fitlemeyi iptal et"
  },
  game: {
    back: "Kitapl\u0131\u011Fa d\xF6n",
    open: "Backloggd'de a\xE7",
    copy: "Ba\u015Fl\u0131\u011F\u0131 kopyala",
    copied: "Ba\u015Fl\u0131k kopyaland\u0131",
    not_found: "Bu oyun kitapl\u0131kta de\u011Fil.",
    series: "Bu seriden daha fazlas\u0131",
    community: "{count} de\u011Ferlendirmeden topluluk {value}/10",
    year: "{year} y\u0131l\u0131nda \xE7\u0131kt\u0131",
    plays: "{count} oyuncu",
    distribution: "Puan da\u011F\u0131l\u0131m\u0131",
    no_meta: "Hen\xFCz topluluk verisi yok."
  },
  stats: {
    placeholder_title: "\u0130statistikler yolda",
    placeholder_body: "Grafikler ve \xF6ne \xE7\u0131kanlar sonraki bir ad\u0131mda geliyor.",
    total: "Oyunlar",
    rated: "Puanlanan",
    unrated: "Puanlanmayan",
    average: "Ortalama",
    favorites: "Favoriler",
    completed: "Tamamlanan",
    dropped: "B\u0131rak\u0131lan",
    partition: "Durum da\u011F\u0131l\u0131m\u0131",
    partition_total: "oyun",
    bands: "Puan aral\u0131klar\u0131",
    high: "8\u201310",
    mid: "6\u20137",
    low: "1\u20135",
    histogram: "10'dan 1'e puanlar",
    genres: "En iyi t\xFCrler",
    coverage: "{total} oyunun {count} tanesi i\xE7in topluluk verisi",
    series: "Seriler",
    series_count: "Oyunlar",
    series_completed: "Bitti",
    series_avg: "Ort.",
    series_best: "En iyi",
    top: "En y\xFCksek puanl\u0131lar",
    recent: "Son oynananlar",
    lengths: "Bitirme s\xFCresi",
    short: "10 saatten az",
    medium: "10\u201320 saat",
    long: "20 saatten fazla",
    years: "\xC7\u0131k\u0131\u015F y\u0131llar\u0131",
    dropped_title: "B\u0131rak\u0131lan oyunlar",
    empty: "Hen\xFCz istatistik yok",
    empty_body: "Say\u0131lar\u0131 g\xF6rmek i\xE7in kitapl\u0131\u011F\u0131n\u0131z\u0131 senkronize edin.",
    error_title: "\u0130statistikler y\xFCklenemedi",
    avg_rating: "{value}/10",
    all_hidden: "T\xFCm istatistik kartlar\u0131 gizli. Baz\u0131lar\u0131n\u0131 Ayarlar \u2192 \u0130statistikler b\xF6l\xFCm\xFCnden yeniden a\xE7\u0131n."
  },
  settings: {
    title: "Backloggd",
    account: "Hesap",
    appearance: "G\xF6r\xFCn\xFCm",
    game: "Oyun sayfas\u0131",
    prices: "Fiyatlar",
    data: "Veriler ve senkronizasyon",
    about: "Hakk\u0131nda",
    saved: "Kaydedildi",
    saving: "Kaydediliyor\u2026",
    save_failed: "Kaydedilemedi",
    current_account: "Mevcut hesap",
    change_account: "Hesab\u0131 de\u011Fi\u015Ftir",
    change_account_body: "Ba\u015Fka bir Backloggd takma ad\u0131 veya profil ba\u011Flant\u0131s\u0131 girin. \xD6nbelle\u011Fe al\u0131nm\u0131\u015F kitapl\u0131k temizlenir ve yeniden senkronize edilir.",
    resync: "Kitapl\u0131\u011F\u0131 yeniden senkronize et",
    open_profile: "Profili a\xE7",
    preset: "Haz\u0131r ayar",
    preset_default: "Varsay\u0131lan",
    preset_compact: "Kompakt",
    preset_large: "B\xFCy\xFCk",
    preset_quiet: "Sessiz",
    preset_custom: "\xD6zel",
    card_width: "Kart geni\u015Fli\u011Fi",
    gap: "Izgara aral\u0131\u011F\u0131",
    page_size: "Sayfa boyutu",
    default_sort: "Varsay\u0131lan s\u0131ralama",
    default_view: "Varsay\u0131lan g\xF6r\xFCn\xFCm",
    chat_button: "Giri\u015F alan\u0131n\u0131n \xFCst\xFCnde bir Oyunlar d\xFC\u011Fmesi g\xF6ster",
    blocks: "Oyun sayfas\u0131ndaki bloklar",
    similar_limit: "G\xF6sterilen benzer oyunlar",
    similar_min: "Minimum benzerlik puan\u0131",
    suggest_source: "Ne oynasam kayna\u011F\u0131",
    suggest_limit: "Ne oynasam \xF6nerileri",
    source_backlog: "Backlog",
    source_wishlist: "\u0130stek listesi",
    source_both: "\u0130kisi de",
    show_native: "Ma\u011Faza fiyat\u0131n\u0131 g\xF6ster",
    store_region: "Ma\u011Faza b\xF6lgesi",
    store_language: "Ma\u011Faza dili",
    convert: "Fiyatlar\u0131 ba\u015Fka bir para birimine \xE7evir",
    currency: "Hedef para birimi",
    auto_sync: "Otomatik senkronizasyon",
    stale_hours: "Kitapl\u0131\u011F\u0131 \u015Fu kadar saat sonra eskimi\u015F say",
    meta_batch: "\xDCst veri parti boyutu",
    cache: "\xD6nbellek",
    clear_library: "Kitapl\u0131k \xF6nbelle\u011Fini temizle",
    clear_meta: "Backloggd \xFCst verilerini temizle",
    clear_steam: "Steam verilerini temizle",
    clear_hltb: "How Long To Beat verilerini temizle",
    clear_all: "T\xFCm \xF6nbellekleri temizle",
    clear: "Temizle",
    export_json: "JSON d\u0131\u015Fa aktar",
    export_csv: "CSV d\u0131\u015Fa aktar",
    legacy: "Eski backloggd-games eklentisi h\xE2l\xE2 {path} konumunda y\xFCkl\xFC. Kald\u0131rabilirsiniz.",
    version: "S\xFCr\xFCm {version}",
    license: "MIT lisans\u0131",
    repo: "Depoyu a\xE7",
    data_path: "Veri klas\xF6r\xFC: {path}",
    diagnostics: "Tan\u0131lama",
    confirm_clear: "{kind} temizlensin mi?",
    confirm_clear_body: "\xD6nbellek bir sonraki senkronizasyonda veya sayfa ziyaretinde yeniden olu\u015Fturulur.",
    confirm_change: "Hesap de\u011Fi\u015Ftirilsin mi?",
    auto_off: "Kapal\u0131",
    auto_6h: "6 saatte bir",
    auto_daily: "G\xFCnl\xFCk",
    auto_weekly: "Haftal\u0131k",
    language_auto: "Uygulama dilini e\u015Fle\u015Ftir",
    library: "Kitapl\u0131k",
    stats: "\u0130statistikler",
    group_layout: "D\xFCzen",
    group_cards: "Kartlar",
    group_sidebar: "Kenar \xE7ubu\u011Fu",
    group_defaults: "Varsay\u0131lanlar",
    group_block_details: "Bloklar\u0131n i\xE7inde",
    group_limits: "S\u0131n\u0131rlar",
    card_radius: "Kart k\xF6\u015Feleri",
    cover_radius: "Kapak k\xF6\u015Feleri",
    cover_ratio: "Kapak \u015Fekli",
    cover_poster: "Afi\u015F",
    cover_square: "Kare",
    cover_wide: "Geni\u015F",
    show_title: "Ba\u015Fl\u0131klar\u0131 g\xF6ster",
    show_rating: "Puan\u0131n\u0131z\u0131 g\xF6ster",
    show_favorite: "Favori y\u0131ld\u0131z\u0131n\u0131 g\xF6ster",
    show_status: "Durum rozetlerini g\xF6ster",
    show_community: "Topluluk puan\u0131n\u0131 g\xF6ster",
    show_counts: "B\xF6l\xFCmlerin yan\u0131nda say\u0131lar\u0131 g\xF6ster",
    hide_empty: "Oyun olmayan b\xF6l\xFCmleri gizle",
    sections_title: "B\xF6l\xFCmler",
    sections_hint: "Bir b\xF6l\xFCm\xFC g\xF6sterip gizleyin ve s\u0131ras\u0131n\u0131 de\u011Fi\u015Ftirin. \xABT\xFCm oyunlar\xBB her zaman ilk s\u0131rada kal\u0131r.",
    default_section: "Kitapl\u0131k a\xE7\u0131ld\u0131\u011F\u0131nda g\xF6sterilecek b\xF6l\xFCm",
    defaults_hint: "Kitapl\u0131k bir sonraki a\xE7\u0131l\u0131\u015Fta uygulan\u0131r. Ara\xE7 \xE7ubu\u011Fu bu cihazdaki kendi se\xE7imini korur.",
    move_up: "Yukar\u0131 ta\u015F\u0131",
    move_down: "A\u015Fa\u011F\u0131 ta\u015F\u0131",
    show_section: "B\xF6l\xFCm\xFC g\xF6ster",
    hide_section: "B\xF6l\xFCm\xFC gizle",
    steam_reviews: "Steam inceleme puan\u0131",
    steam_tags: "Steam etiketleri ve t\xFCrleri",
    steam_description: "Steam a\xE7\u0131klamas\u0131",
    meta_genres: "T\xFCrler",
    meta_distribution: "Puan da\u011F\u0131l\u0131m\u0131",
    similar_played: "Daha \xF6nce oynad\u0131\u011F\u0131n\u0131z oyunlar\u0131 g\xF6ster",
    series_limit: "G\xF6sterilen seri girdileri (0 = t\xFCm\xFC)",
    stats_tiles: "\xD6zet kutular\u0131",
    stats_top_count: "G\xF6sterilen en y\xFCksek puanl\u0131 oyunlar",
    stats_genre_count: "G\xF6sterilen t\xFCrler",
    stats_year_count: "G\xF6sterilen \xE7\u0131k\u0131\u015F y\u0131llar\u0131",
    stats_series_count: "G\xF6sterilen seri sat\u0131rlar\u0131",
    request_delay: "\u0130stekler aras\u0131ndaki gecikme (ms)",
    max_pages: "Senkronizasyon ba\u015F\u0131na en fazla liste sayfas\u0131"
  },
  a11y: {
    loading: "Oyunlar y\xFCkleniyor",
    filters: "Kitapl\u0131k filtreleri"
  },
  nav: {
    games: "Oyunlar"
  },
  palette: {
    open: "Oyunlar: kitapl\u0131\u011F\u0131 a\xE7",
    suggest: "Oyunlar: ne oynasam",
    sync: "Oyunlar: \u015Fimdi senkronize et",
    settings: "Oyunlar: ayarlar"
  },
  composer: {
    games: "Oyunlar"
  },
  app: {
    title: "Backloggd",
    account: "Hesap",
    search: "Kitapl\u0131\u011F\u0131n\u0131zda aray\u0131n",
    tab_library: "Kitapl\u0131k",
    tab_stats: "\u0130statistikler",
    what_to_play: "Ne oynasam",
    menu_sync: "\u015Eimdi senkronize et",
    menu_reload: "Verileri yeniden y\xFCkle",
    menu_settings: "Ayarlar",
    menu_change_account: "Hesab\u0131 de\u011Fi\u015Ftir",
    games_total: "{count} oyun",
    loading: "Y\xFCkleniyor\u2026",
    error_title: "Eklenti y\xFCklenemedi",
    retry: "Tekrar dene",
    more: "Daha fazla i\u015Flem"
  },
  filters: {
    no_rating: "Puan yok",
    rating: "Puan",
    favorites: "Yaln\u0131zca favoriler",
    title: "Filtreler",
    show: "Filtreler",
    clear: "T\xFCm\xFCn\xFC temizle"
  },
  blocks: {
    backloggd: "Backloggd",
    screenshots: "Ekran g\xF6r\xFCnt\xFCleri",
    metacritic: "Metacritic",
    hltb: "How long to beat",
    steam: "Steam",
    similar: "Benzer oyunlar",
    series: "Seri"
  },
  hltb: {
    main: "Ana hik\xE2ye",
    main_extra: "Ana + ekstralar",
    completionist: "Tamamlay\u0131c\u0131",
    hours: "{hours} sa",
    empty: "Bu oyun i\xE7in oynan\u0131\u015F s\xFCresi verisi yok."
  },
  steam: {
    appid: "Uygulama {appid}",
    region: "Ma\u011Faza b\xF6lgesi {region}",
    confidence: "{level} g\xFCven e\u015Fle\u015Fmesi",
    confidence_high: "Y\xFCksek",
    confidence_medium: "Orta",
    confidence_low: "D\xFC\u015F\xFCk",
    price: "Fiyat",
    free: "\xDCcretsiz",
    discount: "\u2212%{percent}",
    converted: "{rate} ile {amount} ({date}, {source})",
    metacritic: "Metacritic {score}",
    release: "{date} tarihinde \xE7\u0131kt\u0131",
    developer: "Geli\u015Ftirici: {name}",
    reviews: "{total} incelemenin %{percent} kadar\u0131 olumlu",
    owners: "Sahipler: {range}",
    playtime: "Ortalama oynan\u0131\u015F s\xFCresi: {hours} sa",
    tags: "Etiketler",
    empty: "Steam'de bulunamad\u0131.",
    refine: "E\u015Fle\u015Fmeyi iyile\u015Ftir"
  },
  similar: {
    score: "E\u015Fle\u015Fme {score}",
    fresh: "Sizin i\xE7in yeni",
    played: "Oynad\u0131n\u0131z",
    empty: "Hen\xFCz benzer oyun yok.",
    signal_series: "Seri",
    signal_title: "Ba\u015Fl\u0131k",
    signal_tags: "Etiketler",
    signal_genres: "T\xFCrler"
  },
  viewer: {
    hint: "Ok tu\u015Flar\u0131 ekran g\xF6r\xFCnt\xFClerini de\u011Fi\u015Ftirir, 0 yak\u0131nla\u015Ft\u0131rmay\u0131 s\u0131f\u0131rlar, Esc kapat\u0131r.",
    open_original: "Orijinali a\xE7",
    reset: "Yak\u0131nla\u015Ft\u0131rmay\u0131 s\u0131f\u0131rla",
    close: "G\xF6r\xFCnt\xFCleyiciyi kapat",
    prev: "\xD6nceki ekran g\xF6r\xFCnt\xFCs\xFC",
    next: "Sonraki ekran g\xF6r\xFCnt\xFCs\xFC",
    go_to: "Ekran g\xF6r\xFCnt\xFCs\xFC {index}"
  },
  play: {
    title: "Ne oynasam",
    body: "Backlog ve istek listenizden \xF6neriler.",
    empty: "Hen\xFCz \xF6neri yok \u2014 backlog veya istek listenize oyun ekleyin.",
    another: "Ba\u015Fka dene",
    close: "Kapat",
    reason_series_played: "{title} serisinden",
    reason_series_planned: "{title} oynamay\u0131 planl\u0131yorsunuz",
    reason_series_dropped: "{title} oyununu b\u0131rakt\u0131n\u0131z",
    reason_wishlist: "\u0130stek listenizde",
    reason_new_series: "Yeni bir \u015Fey"
  }
};

// locales/uk.json
var uk_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "\u041E\u0431\u043B\u0456\u043A\u043E\u0432\u0438\u0439 \u0437\u0430\u043F\u0438\u0441 Backloggd \u0449\u0435 \u043D\u0435 \u043D\u0430\u043B\u0430\u0448\u0442\u043E\u0432\u0430\u043D\u043E.",
    invalid_username: "\xAB{value}\xBB \u043D\u0435 \u0454 \u043A\u043E\u0440\u0435\u043A\u0442\u043D\u0438\u043C \u0456\u043C\u0435\u043D\u0435\u043C \u043A\u043E\u0440\u0438\u0441\u0442\u0443\u0432\u0430\u0447\u0430 \u0447\u0438 \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F\u043C \u043D\u0430 \u043F\u0440\u043E\u0444\u0456\u043B\u044C Backloggd.",
    profile_not_found: "\u0422\u0430\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u0444\u0456\u043B\u044E Backloggd \u043D\u0435 \u0456\u0441\u043D\u0443\u0454.",
    profile_private: "\u0426\u0435\u0439 \u043F\u0440\u043E\u0444\u0456\u043B\u044C Backloggd \u0437\u0430\u043A\u0440\u0438\u0442\u0438\u0439.",
    anubis_failed: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043F\u0440\u043E\u0439\u0442\u0438 \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u043A\u0443 \u0434\u043E\u0441\u0442\u0443\u043F\u0443 Backloggd. \u0421\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0449\u0435 \u0440\u0430\u0437 \u0437\u0430 \u0445\u0432\u0438\u043B\u0438\u043D\u0443.",
    network_error: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0432'\u044F\u0437\u0430\u0442\u0438\u0441\u044F \u0456\u0437 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0437'\u0454\u0434\u043D\u0430\u043D\u043D\u044F \u0442\u0430 \u0441\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0449\u0435 \u0440\u0430\u0437.",
    rate_limited: "\u0421\u0435\u0440\u0432\u0456\u0441 \u043F\u0440\u043E\u0441\u0438\u0442\u044C \u0441\u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0438\u0442\u0438\u0441\u044F. \u0421\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0442\u0440\u043E\u0445\u0438 \u043F\u0456\u0437\u043D\u0456\u0448\u0435.",
    parse_error: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0440\u043E\u0437\u043F\u0456\u0437\u043D\u0430\u0442\u0438 \u0440\u043E\u0437\u043C\u0456\u0442\u043A\u0443 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0438. \u041C\u043E\u0436\u043B\u0438\u0432\u043E, \u0441\u0430\u0439\u0442 \u0437\u043C\u0456\u043D\u0438\u0432\u0441\u044F.",
    sync_in_progress: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044F \u0432\u0436\u0435 \u0432\u0438\u043A\u043E\u043D\u0443\u0454\u0442\u044C\u0441\u044F.",
    sync_cancelled: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044E \u0441\u043A\u0430\u0441\u043E\u0432\u0430\u043D\u043E.",
    cache_missing: "\u0411\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0443 \u0449\u0435 \u043D\u0435 \u043A\u0435\u0448\u043E\u0432\u0430\u043D\u043E. \u0421\u043F\u043E\u0447\u0430\u0442\u043A\u0443 \u0437\u0430\u043F\u0443\u0441\u0442\u0456\u0442\u044C \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044E.",
    cache_corrupt: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u0438 \u043A\u0435\u0448. \u0417\u0430\u043F\u0443\u0441\u0442\u0456\u0442\u044C \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044E, \u0449\u043E\u0431 \u043F\u0435\u0440\u0435\u0431\u0443\u0434\u0443\u0432\u0430\u0442\u0438 \u0439\u043E\u0433\u043E.",
    steam_not_found: "\u041D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0432 Steam.",
    steam_unavailable: "\u0414\u0430\u043D\u0456 Steam \u0437\u0430\u0440\u0430\u0437 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0456.",
    hltb_not_found: "\u041D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0432 How Long To Beat.",
    hltb_unavailable: "\u0414\u0430\u043D\u0456 How Long To Beat \u0437\u0430\u0440\u0430\u0437 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0456.",
    fx_unavailable: "\u041A\u0443\u0440\u0441\u0438 \u0432\u0430\u043B\u044E\u0442 \u0437\u0430\u0440\u0430\u0437 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0456.",
    meta_unavailable: "\u041C\u0435\u0442\u0430\u0434\u0430\u043D\u0456 Backloggd \u0437\u0430\u0440\u0430\u0437 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0456.",
    game_not_found: "\u0426\u0456\u0454\u0457 \u0433\u0440\u0438 \u043D\u0435\u043C\u0430\u0454 \u0432 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u0446\u0456.",
    bad_request: "\u041D\u0435\u043A\u043E\u0440\u0435\u043A\u0442\u043D\u0438\u0439 \u0437\u0430\u043F\u0438\u0442.",
    response_too_large: "\u0412\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u044C \u0437\u0430\u0432\u0435\u043B\u0438\u043A\u0430.",
    unknown: "\u0429\u043E\u0441\u044C \u043F\u0456\u0448\u043B\u043E \u043D\u0435 \u0442\u0430\u043A.",
    validation_error: "\u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u043F\u043E\u043B\u0435 \xAB{field}\xBB.",
    game_ambiguous: "\u0417\u0430 \u0437\u0430\u043F\u0438\u0442\u043E\u043C \xAB{query}\xBB \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E \u043A\u0456\u043B\u044C\u043A\u0430 \u0456\u0433\u043E\u0440: {names}. \u0423\u0442\u043E\u0447\u043D\u0456\u0442\u044C \u043D\u0430\u0437\u0432\u0443 \u0430\u0431\u043E slug.",
    storage_error: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u0438 \u0430\u0431\u043E \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u0438 \u0434\u0430\u043D\u0456 \u043F\u043B\u0430\u0433\u0456\u043D\u0430. \u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0432\u0456\u043B\u044C\u043D\u0435 \u043C\u0456\u0441\u0446\u0435, \u043F\u0440\u0430\u0432\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u0443 \u0442\u0430 \u043F\u0430\u043F\u043A\u0443 \u0434\u0430\u043D\u0438\u0445."
  },
  status: {
    completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    playing: "\u0413\u0440\u0430\u044E",
    backlog: "\u0423 \u043F\u043B\u0430\u043D\u0430\u0445",
    wishlist: "\u0425\u043E\u0447\u0443",
    retired: "\u0412\u0456\u0434\u043A\u043B\u0430\u0434\u0435\u043D\u043E",
    shelved: "\u041D\u0430 \u043F\u043E\u043B\u0438\u0446\u0456",
    abandoned: "\u041F\u043E\u043A\u0438\u043D\u0443\u0442\u043E",
    played: "\u0413\u0440\u0430\u0432"
  },
  sections: {
    all: "\u0423\u0441\u0456 \u0456\u0433\u0440\u0438",
    playing: "\u0413\u0440\u0430\u044E",
    completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    backlog: "\u0423 \u043F\u043B\u0430\u043D\u0430\u0445",
    wishlist: "\u0425\u043E\u0447\u0443",
    retired: "\u0412\u0456\u0434\u043A\u043B\u0430\u0434\u0435\u043D\u043E",
    shelved: "\u041D\u0430 \u043F\u043E\u043B\u0438\u0446\u0456",
    abandoned: "\u041F\u043E\u043A\u0438\u043D\u0443\u0442\u043E",
    played_only: "\u0413\u0440\u0430\u0432 \u0431\u0435\u0437 \u0441\u0442\u0430\u0442\u0443\u0441\u0443",
    favorites: "\u041E\u0431\u0440\u0430\u043D\u0435"
  },
  sort: {
    played: "\u041D\u0435\u0449\u043E\u0434\u0430\u0432\u043D\u043E \u0433\u0440\u0430\u0432",
    played_asc: "\u0414\u0430\u0432\u043D\u043E \u0433\u0440\u0430\u0432",
    rating: "\u0412\u0438\u0441\u043E\u043A\u0430 \u043E\u0446\u0456\u043D\u043A\u0430",
    rating_asc: "\u041D\u0438\u0437\u044C\u043A\u0430 \u043E\u0446\u0456\u043D\u043A\u0430",
    unrated: "\u0421\u043F\u043E\u0447\u0430\u0442\u043A\u0443 \u0431\u0435\u0437 \u043E\u0446\u0456\u043D\u043A\u0438",
    title: "\u041D\u0430\u0437\u0432\u0430 \u0410\u2013\u042F",
    title_desc: "\u041D\u0430\u0437\u0432\u0430 \u042F\u2013\u0410",
    status: "\u0421\u0442\u0430\u0442\u0443\u0441",
    favorites: "\u0421\u043F\u043E\u0447\u0430\u0442\u043A\u0443 \u043E\u0431\u0440\u0430\u043D\u0435",
    series: "\u0421\u0435\u0440\u0456\u0457",
    shuffle: "\u041F\u0435\u0440\u0435\u043C\u0456\u0448\u0430\u0442\u0438",
    label: "\u0421\u043E\u0440\u0442\u0443\u0432\u0430\u043D\u043D\u044F"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n\u0406\u0433\u043E\u0440: {total} \xB7 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u043E\u0432\u0430\u043D\u043E {when}",
    not_configured: "Backloggd \u0449\u0435 \u043D\u0435 \u043D\u0430\u043B\u0430\u0448\u0442\u043E\u0432\u0430\u043D\u043E. \u041D\u0430\u0434\u0456\u0448\u043B\u0456\u0442\u044C /games setup <\u0456\u043C'\u044F \u043A\u043E\u0440\u0438\u0441\u0442\u0443\u0432\u0430\u0447\u0430 \u0430\u0431\u043E \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F \u043D\u0430 \u043F\u0440\u043E\u0444\u0456\u043B\u044C>.",
    status_ok: "\u041E\u0431\u043B\u0456\u043A\u043E\u0432\u0438\u0439 \u0437\u0430\u043F\u0438\u0441: {username}\n\u0406\u0433\u043E\u0440: {total}\n\u041E\u0441\u0442\u0430\u043D\u043D\u044F \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044F: {when}",
    status_sync: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044F: {phase}{list}",
    setup_started: "\u041E\u0431\u043B\u0456\u043A\u043E\u0432\u0438\u0439 \u0437\u0430\u043F\u0438\u0441: {username}. \u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044F \u0442\u0440\u0438\u0432\u0430\u0454 \u2014 \u043F\u043E\u0441\u0442\u0443\u043F \u0443 /games status.",
    sync_started: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044E \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u043E.",
    sync_running: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044F \u0432\u0436\u0435 \u0432\u0438\u043A\u043E\u043D\u0443\u0454\u0442\u044C\u0441\u044F.",
    lang_set: "\u041C\u043E\u0432\u0443 \u0447\u0430\u0442\u0443 \u0432\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E: {locale}.",
    lang_unsupported: "\u041C\u043E\u0432\u0430 {locale} \u043D\u0435 \u043F\u0456\u0434\u0442\u0440\u0438\u043C\u0443\u0454\u0442\u044C\u0441\u044F.",
    top_header: "\u041D\u0430\u0439\u0432\u0438\u0449\u0456 \u043E\u0446\u0456\u043D\u043A\u0438",
    suggest_header: "\u0423 \u0449\u043E \u043F\u043E\u0433\u0440\u0430\u0442\u0438",
    section_header: "{section} \xB7 {count}",
    empty: "\u0406\u0433\u043E\u0440 \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E.",
    more: "\u0449\u0435 +{count}",
    no_library: "\u0411\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0430 \u043F\u043E\u0440\u043E\u0436\u043D\u044F. \u0417\u0430\u043F\u0443\u0441\u0442\u0456\u0442\u044C /games sync.",
    games_count: {
      one: "{count} \u0433\u0440\u0430",
      few: "{count} \u0433\u0440\u0438",
      many: "{count} \u0456\u0433\u043E\u0440",
      other: "{count} \u0433\u0440\u0438"
    },
    help: "/games \u2014 \u043F\u0456\u0434\u0441\u0443\u043C\u043E\u043A \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0438\n/games help \u2014 \u0446\u044F \u0434\u043E\u0432\u0456\u0434\u043A\u0430\n/games status \u2014 \u0441\u0442\u0430\u043D \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u0457 \u0442\u0430 \u0430\u043A\u0430\u0443\u043D\u0442\n/games setup <user> \u2014 \u043F\u0456\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0438 \u043F\u0440\u043E\u0444\u0456\u043B\u044C \u0456 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0438 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044E\n/games sync \u2014 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0438 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044E\n/games lang <code> \u2014 \u043C\u043E\u0432\u0430 \u0432\u0456\u0434\u043F\u043E\u0432\u0456\u0434\u0435\u0439 \u0443 \u0447\u0430\u0442\u0456\n/games top [N] \u2014 \u0456\u0433\u0440\u0438 \u0437 \u043D\u0430\u0439\u0432\u0438\u0449\u043E\u044E \u043E\u0446\u0456\u043D\u043A\u043E\u044E\n/games suggest [N] \u2014 \u0443 \u0449\u043E \u043F\u043E\u0433\u0440\u0430\u0442\u0438 \u0434\u0430\u043B\u0456\n/games playing|backlog|wishlist|completed|dropped \u2014 \u0441\u043F\u0438\u0441\u043E\u043A \u0440\u043E\u0437\u0434\u0456\u043B\u0443\n/games <\u0442\u0435\u043A\u0441\u0442> \u2014 \u043F\u043E\u0448\u0443\u043A \u0443 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u0446\u0456"
  },
  onboarding: {
    title: "\u041F\u0456\u0434'\u0454\u0434\u043D\u0430\u0439\u0442\u0435 \u0441\u0432\u0456\u0439 \u043F\u0440\u043E\u0444\u0456\u043B\u044C Backloggd",
    body: "\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0441\u0432\u0456\u0439 \u043D\u0456\u043A \u0443 Backloggd \u0430\u0431\u043E \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F \u043D\u0430 \u043F\u0440\u043E\u0444\u0456\u043B\u044C. \u041D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u0437\u0430\u043B\u0438\u0448\u0430\u0454 \u0432\u0430\u0448 \u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440 \u2014 \u043F\u043B\u0430\u0433\u0456\u043D \u0447\u0438\u0442\u0430\u0454 \u0432\u0430\u0448 \u043F\u0443\u0431\u043B\u0456\u0447\u043D\u0438\u0439 \u043F\u0440\u043E\u0444\u0456\u043B\u044C \u043D\u0430\u043F\u0440\u044F\u043C\u0443.",
    placeholder: "\u041D\u0456\u043A \u0430\u0431\u043E https://backloggd.com/u/\u2026",
    connect: "\u041F\u0440\u043E\u0434\u043E\u0432\u0436\u0438\u0442\u0438",
    hint: "\u0412\u0430\u0448 \u043F\u0440\u043E\u0444\u0456\u043B\u044C \u043C\u0430\u0454 \u0431\u0443\u0442\u0438 \u043F\u0443\u0431\u043B\u0456\u0447\u043D\u0438\u043C.",
    sync_title: "\u041E\u0431\u043B\u0456\u043A\u043E\u0432\u0438\u0439 \u0437\u0430\u043F\u0438\u0441 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E",
    sync_body: "\u0417\u0430\u043F\u0443\u0441\u0442\u0456\u0442\u044C \u043F\u0435\u0440\u0448\u0443 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044E, \u0449\u043E\u0431 \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0443. \u0426\u0435 \u0437\u0430\u0439\u043C\u0435 \u0445\u0432\u0438\u043B\u0438\u043D\u0443-\u0434\u0432\u0456.",
    start_sync: "\u041F\u043E\u0447\u0430\u0442\u0438 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044E",
    back: "\u0412\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u0430\u0442\u0438 \u0456\u043D\u0448\u0438\u0439 \u043E\u0431\u043B\u0456\u043A\u043E\u0432\u0438\u0439 \u0437\u0430\u043F\u0438\u0441",
    sync_games: "\u0406\u0433\u043E\u0440 \u043D\u0430\u0440\u0430\u0437\u0456: {count}"
  },
  library: {
    sync_progress: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044F: {phase}\u2026",
    sync_running: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044F\u2026",
    refresh: "\u041E\u043D\u043E\u0432\u0438\u0442\u0438",
    stale: "\u0411\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0443 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u043E\u0432\u0430\u043D\u043E {when}",
    stale_unknown: "\u041C\u043E\u0436\u043B\u0438\u0432\u043E, \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0430 \u0437\u0430\u0441\u0442\u0430\u0440\u0456\u043B\u0430",
    placeholder_title: "\u0420\u043E\u0437\u0434\u0456\u043B \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0438 \u0441\u043A\u043E\u0440\u043E \u0437'\u044F\u0432\u0438\u0442\u044C\u0441\u044F",
    placeholder_body: "\u041F\u043E\u043B\u0438\u0446\u044F, \u0444\u0456\u043B\u044C\u0442\u0440\u0438 \u0439 \u043F\u043E\u0448\u0443\u043A \u0437'\u044F\u0432\u043B\u044F\u0442\u044C\u0441\u044F \u043D\u0430 \u043D\u0430\u0441\u0442\u0443\u043F\u043D\u043E\u043C\u0443 \u043A\u0440\u043E\u0446\u0456.",
    results: "{from}\u2013{to} \u0437 {total}",
    empty_title: "\u0422\u0443\u0442 \u043F\u043E\u043A\u0438 \u043D\u0435\u043C\u0430\u0454 \u0456\u0433\u043E\u0440",
    empty_body: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0443\u0439\u0442\u0435 \u043F\u0440\u043E\u0444\u0456\u043B\u044C, \u0449\u043E\u0431 \u043D\u0430\u043F\u043E\u0432\u043D\u0438\u0442\u0438 \u043F\u043E\u043B\u0438\u0446\u044E.",
    no_match_title: "\u041D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E",
    no_match_body: "\u0421\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0456\u043D\u0448\u0438\u0439 \u0437\u0430\u043F\u0438\u0442 \u0430\u0431\u043E \u0441\u043A\u0438\u043D\u044C\u0442\u0435 \u0444\u0456\u043B\u044C\u0442\u0440\u0438.",
    clear_filters: "\u0421\u043A\u0438\u043D\u0443\u0442\u0438 \u0444\u0456\u043B\u044C\u0442\u0440\u0438",
    load_more: "\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0449\u0435",
    prev: "\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u044F \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0430",
    next: "\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0430 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0430",
    page_size: "\u041D\u0430 \u0441\u0442\u043E\u0440\u0456\u043D\u0446\u0456",
    view_grid: "\u0421\u0456\u0442\u043A\u0430",
    view_list: "\u0421\u043F\u0438\u0441\u043E\u043A",
    error_title: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0443",
    card_rating: "{value} \u0437 10",
    community: "{value}/10 \u0443 \u0441\u043F\u0456\u043B\u044C\u043D\u043E\u0442\u0456",
    favorite: "\u041E\u0431\u0440\u0430\u043D\u0435",
    cancel_sync: "\u0421\u043A\u0430\u0441\u0443\u0432\u0430\u0442\u0438 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044E"
  },
  game: {
    back: "\u041D\u0430\u0437\u0430\u0434 \u0434\u043E \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0438",
    open: "\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0432 Backloggd",
    copy: "\u041A\u043E\u043F\u0456\u044E\u0432\u0430\u0442\u0438 \u043D\u0430\u0437\u0432\u0443",
    copied: "\u041D\u0430\u0437\u0432\u0443 \u0441\u043A\u043E\u043F\u0456\u0439\u043E\u0432\u0430\u043D\u043E",
    not_found: "\u0426\u0456\u0454\u0457 \u0433\u0440\u0438 \u043D\u0435\u043C\u0430\u0454 \u0432 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u0446\u0456.",
    series: "\u0411\u0456\u043B\u044C\u0448\u0435 \u0437 \u0446\u0456\u0454\u0457 \u0441\u0435\u0440\u0456\u0457",
    community: "\u041E\u0446\u0456\u043D\u043A\u0430 \u0441\u043F\u0456\u043B\u044C\u043D\u043E\u0442\u0438 {value}/10, \u043E\u0446\u0456\u043D\u043E\u043A: {count}",
    year: "\u0420\u0456\u043A \u0432\u0438\u0445\u043E\u0434\u0443: {year}",
    plays: "\u0413\u0440\u0430\u0432\u0446\u0456\u0432: {count}",
    distribution: "\u0420\u043E\u0437\u043F\u043E\u0434\u0456\u043B \u043E\u0446\u0456\u043D\u043E\u043A",
    no_meta: "\u0414\u0430\u043D\u0438\u0445 \u0441\u043F\u0456\u043B\u044C\u043D\u043E\u0442\u0438 \u0449\u0435 \u043D\u0435\u043C\u0430\u0454."
  },
  stats: {
    placeholder_title: "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0441\u043A\u043E\u0440\u043E \u0437'\u044F\u0432\u0438\u0442\u044C\u0441\u044F",
    placeholder_body: "\u0413\u0440\u0430\u0444\u0456\u043A\u0438 \u0439 \u0434\u043E\u0431\u0456\u0440\u043A\u0438 \u0437'\u044F\u0432\u043B\u044F\u0442\u044C\u0441\u044F \u043D\u0430 \u043F\u0456\u0437\u043D\u0456\u0448\u043E\u043C\u0443 \u043A\u0440\u043E\u0446\u0456.",
    total: "\u0406\u0433\u0440\u0438",
    rated: "\u0417 \u043E\u0446\u0456\u043D\u043A\u043E\u044E",
    unrated: "\u0411\u0435\u0437 \u043E\u0446\u0456\u043D\u043A\u0438",
    average: "\u0421\u0435\u0440\u0435\u0434\u043D\u044F",
    favorites: "\u041E\u0431\u0440\u0430\u043D\u0435",
    completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    dropped: "\u041F\u043E\u043A\u0438\u043D\u0443\u0442\u043E",
    partition: "\u0421\u043A\u043B\u0430\u0434 \u0437\u0430 \u0441\u0442\u0430\u0442\u0443\u0441\u0430\u043C\u0438",
    partition_total: "\u0456\u0433\u043E\u0440",
    bands: "\u0414\u0456\u0430\u043F\u0430\u0437\u043E\u043D\u0438 \u043E\u0446\u0456\u043D\u043E\u043A",
    high: "8\u201310",
    mid: "6\u20137",
    low: "1\u20135",
    histogram: "\u041E\u0446\u0456\u043D\u043A\u0438 \u0432\u0456\u0434 10 \u0434\u043E 1",
    genres: "\u041F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u0456 \u0436\u0430\u043D\u0440\u0438",
    coverage: "\u0414\u0430\u043D\u0456 \u0441\u043F\u0456\u043B\u044C\u043D\u043E\u0442\u0438 \u0434\u043B\u044F {count} \u0437 {total}",
    series: "\u0421\u0435\u0440\u0456\u0457",
    series_count: "\u0406\u0433\u043E\u0440",
    series_completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    series_avg: "\u0421\u0435\u0440.",
    series_best: "\u041D\u0430\u0439\u043A\u0440\u0430\u0449\u0430",
    top: "\u041D\u0430\u0439\u0432\u0438\u0449\u0456 \u043E\u0446\u0456\u043D\u043A\u0438",
    recent: "\u041D\u0435\u0449\u043E\u0434\u0430\u0432\u043D\u043E \u0433\u0440\u0430\u0432",
    lengths: "\u0421\u043A\u0456\u043B\u044C\u043A\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442\u0438",
    short: "\u0414\u043E 10 \u0433\u043E\u0434",
    medium: "10\u201320 \u0433\u043E\u0434",
    long: "\u041F\u043E\u043D\u0430\u0434 20 \u0433\u043E\u0434",
    years: "\u0420\u043E\u043A\u0438 \u0432\u0438\u0445\u043E\u0434\u0443",
    dropped_title: "\u041F\u043E\u043A\u0438\u043D\u0443\u0442\u0456 \u0456\u0433\u0440\u0438",
    empty: "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438 \u0449\u0435 \u043D\u0435\u043C\u0430\u0454",
    empty_body: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0443\u0439\u0442\u0435 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0443, \u0449\u043E\u0431 \u043F\u043E\u0431\u0430\u0447\u0438\u0442\u0438 \u0446\u0438\u0444\u0440\u0438.",
    error_title: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443",
    avg_rating: "{value} \u0437 10",
    all_hidden: "\u0423\u0441\u0456 \u043A\u0430\u0440\u0442\u043A\u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438 \u043F\u0440\u0438\u0445\u043E\u0432\u0430\u043D\u043E. \u0423\u0432\u0456\u043C\u043A\u043D\u0456\u0442\u044C \u0434\u0435\u044F\u043A\u0456 \u0432 \xAB\u041D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F \u2192 \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430\xBB."
  },
  settings: {
    title: "Backloggd",
    account: "\u041E\u0431\u043B\u0456\u043A\u043E\u0432\u0438\u0439 \u0437\u0430\u043F\u0438\u0441",
    appearance: "\u0412\u0438\u0433\u043B\u044F\u0434",
    game: "\u0421\u0442\u043E\u0440\u0456\u043D\u043A\u0430 \u0433\u0440\u0438",
    prices: "\u0426\u0456\u043D\u0438",
    data: "\u0414\u0430\u043D\u0456 \u0442\u0430 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044F",
    about: "\u041F\u0440\u043E \u043F\u043B\u0430\u0433\u0456\u043D",
    saved: "\u0417\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043E",
    saving: "\u0417\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F\u2026",
    save_failed: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0431\u0435\u0440\u0435\u0433\u0442\u0438",
    current_account: "\u041F\u043E\u0442\u043E\u0447\u043D\u0438\u0439 \u043E\u0431\u043B\u0456\u043A\u043E\u0432\u0438\u0439 \u0437\u0430\u043F\u0438\u0441",
    change_account: "\u0417\u043C\u0456\u043D\u0438\u0442\u0438 \u043E\u0431\u043B\u0456\u043A\u043E\u0432\u0438\u0439 \u0437\u0430\u043F\u0438\u0441",
    change_account_body: "\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0456\u043D\u0448\u0438\u0439 \u043D\u0456\u043A \u0443 Backloggd \u0430\u0431\u043E \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F \u043D\u0430 \u043F\u0440\u043E\u0444\u0456\u043B\u044C. \u041A\u0435\u0448 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0438 \u0431\u0443\u0434\u0435 \u043E\u0447\u0438\u0449\u0435\u043D\u043E \u0439 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u043E\u0432\u0430\u043D\u043E \u0437\u0430\u043D\u043E\u0432\u043E.",
    resync: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0443\u0432\u0430\u0442\u0438 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0443 \u0437\u0430\u043D\u043E\u0432\u043E",
    open_profile: "\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u043F\u0440\u043E\u0444\u0456\u043B\u044C",
    preset: "\u041F\u0440\u0435\u0441\u0435\u0442",
    preset_default: "\u0417\u0430 \u0437\u0430\u043C\u043E\u0432\u0447\u0443\u0432\u0430\u043D\u043D\u044F\u043C",
    preset_compact: "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0438\u0439",
    preset_large: "\u0412\u0435\u043B\u0438\u043A\u0438\u0439",
    preset_quiet: "\u0421\u0442\u0440\u0438\u043C\u0430\u043D\u0438\u0439",
    preset_custom: "\u0412\u043B\u0430\u0441\u043D\u0438\u0439",
    card_width: "\u0428\u0438\u0440\u0438\u043D\u0430 \u043A\u0430\u0440\u0442\u043A\u0438",
    gap: "\u0412\u0456\u0434\u0441\u0442\u0443\u043F \u0443 \u0441\u0456\u0442\u0446\u0456",
    page_size: "\u0420\u043E\u0437\u043C\u0456\u0440 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0438",
    default_sort: "\u0421\u043E\u0440\u0442\u0443\u0432\u0430\u043D\u043D\u044F \u0437\u0430 \u0437\u0430\u043C\u043E\u0432\u0447\u0443\u0432\u0430\u043D\u043D\u044F\u043C",
    default_view: "\u0412\u0438\u0433\u043B\u044F\u0434 \u0437\u0430 \u0437\u0430\u043C\u043E\u0432\u0447\u0443\u0432\u0430\u043D\u043D\u044F\u043C",
    chat_button: "\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \xAB\u0406\u0433\u0440\u0438\xBB \u043D\u0430\u0434 \u043F\u043E\u043B\u0435\u043C \u0432\u0432\u0435\u0434\u0435\u043D\u043D\u044F",
    blocks: "\u0411\u043B\u043E\u043A\u0438 \u043D\u0430 \u0441\u0442\u043E\u0440\u0456\u043D\u0446\u0456 \u0433\u0440\u0438",
    similar_limit: "\u041A\u0456\u043B\u044C\u043A\u0456\u0441\u0442\u044C \u0441\u0445\u043E\u0436\u0438\u0445 \u0456\u0433\u043E\u0440",
    similar_min: "\u041C\u0456\u043D\u0456\u043C\u0430\u043B\u044C\u043D\u0430 \u043E\u0446\u0456\u043D\u043A\u0430 \u0441\u0445\u043E\u0436\u043E\u0441\u0442\u0456",
    suggest_source: "\u0414\u0436\u0435\u0440\u0435\u043B\u043E \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0456\u0439",
    suggest_limit: "\u041A\u0456\u043B\u044C\u043A\u0456\u0441\u0442\u044C \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0456\u0439",
    source_backlog: "\u0423 \u043F\u043B\u0430\u043D\u0430\u0445",
    source_wishlist: "\u0425\u043E\u0447\u0443",
    source_both: "\u041E\u0431\u0438\u0434\u0432\u0430",
    show_native: "\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u0446\u0456\u043D\u0443 \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0456",
    store_region: "\u0420\u0435\u0433\u0456\u043E\u043D \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0443",
    store_language: "\u041C\u043E\u0432\u0430 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0443",
    convert: "\u041F\u0435\u0440\u0435\u0440\u0430\u0445\u043E\u0432\u0443\u0432\u0430\u0442\u0438 \u0446\u0456\u043D\u0438 \u0432 \u0456\u043D\u0448\u0443 \u0432\u0430\u043B\u044E\u0442\u0443",
    currency: "\u0426\u0456\u043B\u044C\u043E\u0432\u0430 \u0432\u0430\u043B\u044E\u0442\u0430",
    auto_sync: "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u0430 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044F",
    stale_hours: "\u0412\u0432\u0430\u0436\u0430\u0442\u0438 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0443 \u0437\u0430\u0441\u0442\u0430\u0440\u0456\u043B\u043E\u044E \u0447\u0435\u0440\u0435\u0437 (\u0433\u043E\u0434\u0438\u043D)",
    meta_batch: "\u0420\u043E\u0437\u043C\u0456\u0440 \u043F\u0430\u043A\u0435\u0442\u0430 \u043C\u0435\u0442\u0430\u0434\u0430\u043D\u0438\u0445",
    cache: "\u041A\u0435\u0448",
    clear_library: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u0438 \u043A\u0435\u0448 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0438",
    clear_meta: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u0438 \u043C\u0435\u0442\u0430\u0434\u0430\u043D\u0456 Backloggd",
    clear_steam: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u0438 \u0434\u0430\u043D\u0456 Steam",
    clear_hltb: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u0438 \u0434\u0430\u043D\u0456 How Long To Beat",
    clear_all: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u0438 \u0432\u0435\u0441\u044C \u043A\u0435\u0448",
    clear: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u0438",
    export_json: "\u0415\u043A\u0441\u043F\u043E\u0440\u0442 JSON",
    export_csv: "\u0415\u043A\u0441\u043F\u043E\u0440\u0442 CSV",
    legacy: "\u0421\u0442\u0430\u0440\u0438\u0439 \u043F\u043B\u0430\u0433\u0456\u043D backloggd-games \u0434\u043E\u0441\u0456 \u0432\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E \u0437\u0430 \u0448\u043B\u044F\u0445\u043E\u043C {path}. \u0419\u043E\u0433\u043E \u043C\u043E\u0436\u043D\u0430 \u0432\u0438\u0434\u0430\u043B\u0438\u0442\u0438.",
    version: "\u0412\u0435\u0440\u0441\u0456\u044F {version}",
    license: "\u041B\u0456\u0446\u0435\u043D\u0437\u0456\u044F MIT",
    repo: "\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0440\u0435\u043F\u043E\u0437\u0438\u0442\u043E\u0440\u0456\u0439",
    data_path: "\u0422\u0435\u043A\u0430 \u0434\u0430\u043D\u0438\u0445: {path}",
    diagnostics: "\u0414\u0456\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u043A\u0430",
    confirm_clear: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u0438 {kind}?",
    confirm_clear_body: "\u041A\u0435\u0448 \u0431\u0443\u0434\u0435 \u043F\u0435\u0440\u0435\u0431\u0443\u0434\u043E\u0432\u0430\u043D\u043E \u043F\u0456\u0434 \u0447\u0430\u0441 \u043D\u0430\u0441\u0442\u0443\u043F\u043D\u043E\u0457 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u0457 \u0430\u0431\u043E \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0442\u044F \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0438.",
    confirm_change: "\u0417\u043C\u0456\u043D\u0438\u0442\u0438 \u043E\u0431\u043B\u0456\u043A\u043E\u0432\u0438\u0439 \u0437\u0430\u043F\u0438\u0441?",
    auto_off: "\u0412\u0438\u043C\u043A.",
    auto_6h: "\u041A\u043E\u0436\u043D\u0456 6 \u0433\u043E\u0434\u0438\u043D",
    auto_daily: "\u0429\u043E\u0434\u043D\u044F",
    auto_weekly: "\u0429\u043E\u0442\u0438\u0436\u043D\u044F",
    language_auto: "\u042F\u043A \u043C\u043E\u0432\u0430 \u0437\u0430\u0441\u0442\u043E\u0441\u0443\u043D\u043A\u0443",
    library: "\u0411\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0430",
    stats: "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430",
    group_layout: "\u041C\u0430\u043A\u0435\u0442",
    group_cards: "\u041A\u0430\u0440\u0442\u043A\u0438",
    group_sidebar: "\u0411\u0456\u0447\u043D\u0430 \u043F\u0430\u043D\u0435\u043B\u044C",
    group_defaults: "\u0417\u0430 \u0437\u0430\u043C\u043E\u0432\u0447\u0443\u0432\u0430\u043D\u043D\u044F\u043C",
    group_block_details: "\u0423\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0456 \u0431\u043B\u043E\u043A\u0456\u0432",
    group_limits: "\u041E\u0431\u043C\u0435\u0436\u0435\u043D\u043D\u044F",
    card_radius: "\u041A\u0443\u0442\u0438 \u043A\u0430\u0440\u0442\u043E\u043A",
    cover_radius: "\u041A\u0443\u0442\u0438 \u043E\u0431\u043A\u043B\u0430\u0434\u0438\u043D\u043E\u043A",
    cover_ratio: "\u0424\u043E\u0440\u043C\u0430 \u043E\u0431\u043A\u043B\u0430\u0434\u0438\u043D\u043A\u0438",
    cover_poster: "\u041F\u043E\u0441\u0442\u0435\u0440",
    cover_square: "\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u0430",
    cover_wide: "\u0428\u0438\u0440\u043E\u043A\u0430",
    show_title: "\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u043D\u0430\u0437\u0432\u0438",
    show_rating: "\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u0432\u0430\u0448\u0443 \u043E\u0446\u0456\u043D\u043A\u0443",
    show_favorite: "\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u0437\u0456\u0440\u043A\u0443 \u043E\u0431\u0440\u0430\u043D\u043E\u0433\u043E",
    show_status: "\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u0437\u043D\u0430\u0447\u043A\u0438 \u0441\u0442\u0430\u0442\u0443\u0441\u0443",
    show_community: "\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u043E\u0446\u0456\u043D\u043A\u0443 \u0441\u043F\u0456\u043B\u044C\u043D\u043E\u0442\u0438",
    show_counts: "\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u043A\u0456\u043B\u044C\u043A\u0456\u0441\u0442\u044C \u0431\u0456\u043B\u044F \u0440\u043E\u0437\u0434\u0456\u043B\u0456\u0432",
    hide_empty: "\u0425\u043E\u0432\u0430\u0442\u0438 \u0440\u043E\u0437\u0434\u0456\u043B\u0438 \u0431\u0435\u0437 \u0456\u0433\u043E\u0440",
    sections_title: "\u0420\u043E\u0437\u0434\u0456\u043B\u0438",
    sections_hint: "\u041F\u043E\u043A\u0430\u0437\u0443\u0439\u0442\u0435 \u0447\u0438 \u0445\u043E\u0432\u0430\u0439\u0442\u0435 \u0440\u043E\u0437\u0434\u0456\u043B\u0438 \u0439 \u0437\u043C\u0456\u043D\u044E\u0439\u0442\u0435 \u0457\u0445\u043D\u0456\u0439 \u043F\u043E\u0440\u044F\u0434\u043E\u043A. \xAB\u0423\u0441\u0456 \u0456\u0433\u0440\u0438\xBB \u0437\u0430\u0432\u0436\u0434\u0438 \u0437\u0430\u043B\u0438\u0448\u0430\u044E\u0442\u044C\u0441\u044F \u043F\u0435\u0440\u0448\u0438\u043C\u0438.",
    default_section: "\u0420\u043E\u0437\u0434\u0456\u043B \u043F\u0456\u0434 \u0447\u0430\u0441 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0442\u044F \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0438",
    defaults_hint: "\u0417\u0430\u0441\u0442\u043E\u0441\u0443\u0454\u0442\u044C\u0441\u044F \u043D\u0430\u0441\u0442\u0443\u043F\u043D\u043E\u0433\u043E \u0440\u0430\u0437\u0443, \u043A\u043E\u043B\u0438 \u0432\u0456\u0434\u043A\u0440\u0438\u0454\u0442\u044C\u0441\u044F \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0430. \u041F\u0430\u043D\u0435\u043B\u044C \u0456\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0456\u0432 \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u0454 \u0432\u043B\u0430\u0441\u043D\u0438\u0439 \u0432\u0438\u0431\u0456\u0440 \u043D\u0430 \u0446\u044C\u043E\u043C\u0443 \u043F\u0440\u0438\u0441\u0442\u0440\u043E\u0457.",
    move_up: "\u0423\u0433\u043E\u0440\u0443",
    move_down: "\u0423\u043D\u0438\u0437",
    show_section: "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u0438 \u0440\u043E\u0437\u0434\u0456\u043B",
    hide_section: "\u0421\u0445\u043E\u0432\u0430\u0442\u0438 \u0440\u043E\u0437\u0434\u0456\u043B",
    steam_reviews: "\u041E\u0446\u0456\u043D\u043A\u0430 \u0432\u0456\u0434\u0433\u0443\u043A\u0456\u0432 Steam",
    steam_tags: "\u0422\u0435\u0433\u0438 \u0439 \u0436\u0430\u043D\u0440\u0438 Steam",
    steam_description: "\u041E\u043F\u0438\u0441 Steam",
    meta_genres: "\u0416\u0430\u043D\u0440\u0438",
    meta_distribution: "\u0420\u043E\u0437\u043F\u043E\u0434\u0456\u043B \u043E\u0446\u0456\u043D\u043E\u043A",
    similar_played: "\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u0456\u0433\u0440\u0438, \u0443 \u044F\u043A\u0456 \u0432\u0438 \u0432\u0436\u0435 \u0433\u0440\u0430\u043B\u0438",
    series_limit: "\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u0437\u0430\u043F\u0438\u0441\u0438 \u0441\u0435\u0440\u0456\u0457 (0 = \u0443\u0441\u0456)",
    stats_tiles: "\u0417\u0432\u0435\u0434\u0435\u043D\u0456 \u043F\u043B\u0438\u0442\u043A\u0438",
    stats_top_count: "\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u0456\u0433\u0440\u0438 \u0437 \u043D\u0430\u0439\u0432\u0438\u0449\u043E\u044E \u043E\u0446\u0456\u043D\u043A\u043E\u044E",
    stats_genre_count: "\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u0436\u0430\u043D\u0440\u0438",
    stats_year_count: "\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u0440\u043E\u043A\u0438 \u0432\u0438\u043F\u0443\u0441\u043A\u0443",
    stats_series_count: "\u041F\u043E\u043A\u0430\u0437\u0443\u0432\u0430\u0442\u0438 \u0440\u044F\u0434\u043A\u0438 \u0441\u0435\u0440\u0456\u0439",
    request_delay: "\u0417\u0430\u0442\u0440\u0438\u043C\u043A\u0430 \u043C\u0456\u0436 \u0437\u0430\u043F\u0438\u0442\u0430\u043C\u0438 (\u043C\u0441)",
    max_pages: "\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \u0441\u0442\u043E\u0440\u0456\u043D\u043E\u043A \u0441\u043F\u0438\u0441\u043A\u0443 \u0437\u0430 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044E"
  },
  a11y: {
    loading: "\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F \u0456\u0433\u043E\u0440",
    filters: "\u0424\u0456\u043B\u044C\u0442\u0440\u0438 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0438"
  },
  nav: {
    games: "\u0406\u0433\u0440\u0438"
  },
  palette: {
    open: "\u0406\u0433\u0440\u0438: \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0443",
    suggest: "\u0406\u0433\u0440\u0438: \u0443 \u0449\u043E \u043F\u043E\u0433\u0440\u0430\u0442\u0438",
    sync: "\u0406\u0433\u0440\u0438: \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0443\u0432\u0430\u0442\u0438 \u0437\u0430\u0440\u0430\u0437",
    settings: "\u0406\u0433\u0440\u0438: \u043D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F"
  },
  composer: {
    games: "\u0406\u0433\u0440\u0438"
  },
  app: {
    title: "Backloggd",
    account: "\u041E\u0431\u043B\u0456\u043A\u043E\u0432\u0438\u0439 \u0437\u0430\u043F\u0438\u0441",
    search: "\u041F\u043E\u0448\u0443\u043A \u0443 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u0446\u0456",
    tab_library: "\u0411\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0430",
    tab_stats: "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430",
    what_to_play: "\u0423 \u0449\u043E \u043F\u043E\u0433\u0440\u0430\u0442\u0438",
    menu_sync: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0443\u0432\u0430\u0442\u0438 \u0437\u0430\u0440\u0430\u0437",
    menu_reload: "\u041F\u0435\u0440\u0435\u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0434\u0430\u043D\u0456",
    menu_settings: "\u041D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F",
    menu_change_account: "\u0417\u043C\u0456\u043D\u0438\u0442\u0438 \u043E\u0431\u043B\u0456\u043A\u043E\u0432\u0438\u0439 \u0437\u0430\u043F\u0438\u0441",
    games_total: "\u0406\u0433\u043E\u0440: {count}",
    loading: "\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F\u2026",
    error_title: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u043F\u043B\u0430\u0433\u0456\u043D",
    retry: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0438",
    more: "\u0406\u043D\u0448\u0456 \u0434\u0456\u0457"
  },
  filters: {
    no_rating: "\u0411\u0435\u0437 \u043E\u0446\u0456\u043D\u043A\u0438",
    rating: "\u041E\u0446\u0456\u043D\u043A\u0430",
    favorites: "\u041B\u0438\u0448\u0435 \u043E\u0431\u0440\u0430\u043D\u0435",
    title: "\u0424\u0456\u043B\u044C\u0442\u0440\u0438",
    show: "\u0424\u0456\u043B\u044C\u0442\u0440\u0438",
    clear: "\u0421\u043A\u0438\u043D\u0443\u0442\u0438 \u0432\u0441\u0435"
  },
  blocks: {
    backloggd: "Backloggd",
    screenshots: "\u0421\u043A\u0440\u0438\u043D\u0448\u043E\u0442\u0438",
    metacritic: "Metacritic",
    hltb: "How Long To Beat",
    steam: "Steam",
    similar: "\u0421\u0445\u043E\u0436\u0456 \u0456\u0433\u0440\u0438",
    series: "\u0421\u0435\u0440\u0456\u044F"
  },
  hltb: {
    main: "\u041E\u0441\u043D\u043E\u0432\u043D\u0438\u0439 \u0441\u044E\u0436\u0435\u0442",
    main_extra: "\u0421\u044E\u0436\u0435\u0442 + \u0434\u043E\u0434\u0430\u0442\u043A\u0438",
    completionist: "\u041F\u043E\u0432\u043D\u0435 \u043F\u0440\u043E\u0445\u043E\u0434\u0436\u0435\u043D\u043D\u044F",
    hours: "{hours} \u0433\u043E\u0434",
    empty: "\u041D\u0435\u043C\u0430\u0454 \u0434\u0430\u043D\u0438\u0445 \u043F\u0440\u043E \u0447\u0430\u0441 \u043F\u0440\u043E\u0445\u043E\u0434\u0436\u0435\u043D\u043D\u044F \u0434\u043B\u044F \u0446\u0456\u0454\u0457 \u0433\u0440\u0438."
  },
  steam: {
    appid: "\u0417\u0430\u0441\u0442\u043E\u0441\u0443\u043D\u043E\u043A {appid}",
    region: "\u0420\u0435\u0433\u0456\u043E\u043D \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0443: {region}",
    confidence: "\u0417\u0431\u0456\u0433: {level}",
    confidence_high: "\u0412\u0438\u0441\u043E\u043A\u0438\u0439",
    confidence_medium: "\u0421\u0435\u0440\u0435\u0434\u043D\u0456\u0439",
    confidence_low: "\u041D\u0438\u0437\u044C\u043A\u0438\u0439",
    price: "\u0426\u0456\u043D\u0430",
    free: "\u0411\u0435\u0437\u043A\u043E\u0448\u0442\u043E\u0432\u043D\u043E",
    discount: "\u0417\u043D\u0438\u0436\u043A\u0430 \u2212{percent}%",
    converted: "{amount} \u0437\u0430 \u043A\u0443\u0440\u0441\u043E\u043C {rate} ({date}, {source})",
    metacritic: "Metacritic {score}",
    release: "\u0414\u0430\u0442\u0430 \u0432\u0438\u0445\u043E\u0434\u0443: {date}",
    developer: "\u0420\u043E\u0437\u0440\u043E\u0431\u043D\u0438\u043A: {name}",
    reviews: "{percent}% \u043F\u043E\u0437\u0438\u0442\u0438\u0432\u043D\u0438\u0445 \u0456\u0437 {total} \u0432\u0456\u0434\u0433\u0443\u043A\u0456\u0432",
    owners: "\u0412\u043B\u0430\u0441\u043D\u0438\u043A\u0456\u0432: {range}",
    playtime: "\u0421\u0435\u0440\u0435\u0434\u043D\u0456\u0439 \u0447\u0430\u0441 \u0433\u0440\u0438: {hours} \u0433\u043E\u0434",
    tags: "\u0422\u0435\u0433\u0438",
    empty: "\u041D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0432 Steam.",
    refine: "\u0423\u0442\u043E\u0447\u043D\u0438\u0442\u0438 \u0437\u0431\u0456\u0433"
  },
  similar: {
    score: "\u0417\u0431\u0456\u0433 {score}",
    fresh: "\u041D\u043E\u0432\u0435 \u0434\u043B\u044F \u0432\u0430\u0441",
    played: "\u0412\u0438 \u0432\u0436\u0435 \u0433\u0440\u0430\u043B\u0438",
    empty: "\u0421\u0445\u043E\u0436\u0438\u0445 \u0456\u0433\u043E\u0440 \u0449\u0435 \u043D\u0435\u043C\u0430\u0454.",
    signal_series: "\u0421\u0435\u0440\u0456\u044F",
    signal_title: "\u041D\u0430\u0437\u0432\u0430",
    signal_tags: "\u0422\u0435\u0433\u0438",
    signal_genres: "\u0416\u0430\u043D\u0440\u0438"
  },
  viewer: {
    hint: "\u0421\u0442\u0440\u0456\u043B\u043A\u0438 \u043F\u0435\u0440\u0435\u043C\u0438\u043A\u0430\u044E\u0442\u044C \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442\u0438, 0 \u0441\u043A\u0438\u0434\u0430\u0454 \u043C\u0430\u0441\u0448\u0442\u0430\u0431, Esc \u0437\u0430\u043A\u0440\u0438\u0432\u0430\u0454.",
    open_original: "\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u043E\u0440\u0438\u0433\u0456\u043D\u0430\u043B",
    reset: "\u0421\u043A\u0438\u043D\u0443\u0442\u0438 \u043C\u0430\u0441\u0448\u0442\u0430\u0431",
    close: "\u0417\u0430\u043A\u0440\u0438\u0442\u0438 \u043F\u0435\u0440\u0435\u0433\u043B\u044F\u0434",
    prev: "\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u0456\u0439 \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442",
    next: "\u041D\u0430\u0441\u0442\u0443\u043F\u043D\u0438\u0439 \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442",
    go_to: "\u0421\u043A\u0440\u0438\u043D\u0448\u043E\u0442 {index}"
  },
  play: {
    title: "\u0423 \u0449\u043E \u043F\u043E\u0433\u0440\u0430\u0442\u0438",
    body: "\u0414\u043E\u0431\u0456\u0440\u043A\u0430 \u0437 \u0432\u0430\u0448\u043E\u0433\u043E \u0431\u0435\u043A\u043B\u043E\u0433\u0443 \u0442\u0430 \u0441\u043F\u0438\u0441\u043A\u0443 \u0431\u0430\u0436\u0430\u043D\u043E\u0433\u043E.",
    empty: "\u041F\u043E\u043A\u0438 \u043D\u0456\u0447\u043E\u0433\u043E \u0437\u0430\u043F\u0440\u043E\u043F\u043E\u043D\u0443\u0432\u0430\u0442\u0438 \u2014 \u0434\u043E\u0434\u0430\u0439\u0442\u0435 \u0456\u0433\u0440\u0438 \u0434\u043E \u0431\u0435\u043A\u043B\u043E\u0433\u0443 \u0430\u0431\u043E \u0441\u043F\u0438\u0441\u043A\u0443 \u0431\u0430\u0436\u0430\u043D\u043E\u0433\u043E.",
    another: "\u0429\u0435 \u0432\u0430\u0440\u0456\u0430\u043D\u0442",
    close: "\u0417\u0430\u043A\u0440\u0438\u0442\u0438",
    reason_series_played: "\u0429\u0435 \u0437 {title}",
    reason_series_planned: "\u0412\u0438 \u043F\u043B\u0430\u043D\u0443\u0454\u0442\u0435 {title}",
    reason_series_dropped: "\u0412\u0438 \u0437\u0430\u043A\u0438\u043D\u0443\u043B\u0438 {title}",
    reason_wishlist: "\u0423 \u0441\u043F\u0438\u0441\u043A\u0443 \u0431\u0430\u0436\u0430\u043D\u043E\u0433\u043E",
    reason_new_series: "\u0429\u043E\u0441\u044C \u043D\u043E\u0432\u0435"
  }
};

// locales/zh.json
var zh_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "\u5C1A\u672A\u914D\u7F6E Backloggd \u8D26\u53F7\u3002",
    invalid_username: "\u201C{value}\u201D \u4E0D\u662F\u6709\u6548\u7684 Backloggd \u7528\u6237\u540D\u6216\u4E2A\u4EBA\u8D44\u6599\u94FE\u63A5\u3002",
    profile_not_found: "\u8BE5 Backloggd \u4E2A\u4EBA\u8D44\u6599\u4E0D\u5B58\u5728\u3002",
    profile_private: "\u8BE5 Backloggd \u4E2A\u4EBA\u8D44\u6599\u4E3A\u79C1\u5BC6\u3002",
    anubis_failed: "\u65E0\u6CD5\u5B8C\u6210 Backloggd \u7684\u8BBF\u95EE\u68C0\u67E5\u3002\u8BF7\u7A0D\u7B49\u4E00\u5206\u949F\u518D\u8BD5\u3002",
    network_error: "\u65E0\u6CD5\u8FDE\u63A5\u5230\u670D\u52A1\u5668\u3002\u8BF7\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\u540E\u91CD\u8BD5\u3002",
    rate_limited: "\u670D\u52A1\u8981\u6C42\u6211\u4EEC\u653E\u6162\u901F\u5EA6\u3002\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002",
    parse_error: "\u65E0\u6CD5\u8BC6\u522B\u9875\u9762\u5E03\u5C40\u3002\u7F51\u7AD9\u53EF\u80FD\u5DF2\u6539\u7248\u3002",
    sync_in_progress: "\u540C\u6B65\u5DF2\u5728\u8FDB\u884C\u4E2D\u3002",
    sync_cancelled: "\u540C\u6B65\u5DF2\u53D6\u6D88\u3002",
    cache_missing: "\u5C1A\u672A\u7F13\u5B58\u6E38\u620F\u5E93\u3002\u8BF7\u5148\u8FD0\u884C\u540C\u6B65\u3002",
    cache_corrupt: "\u65E0\u6CD5\u8BFB\u53D6\u7F13\u5B58\u3002\u8BF7\u8FD0\u884C\u540C\u6B65\u4EE5\u91CD\u5EFA\u3002",
    steam_not_found: "\u5728 Steam \u4E0A\u672A\u627E\u5230\u3002",
    steam_unavailable: "Steam \u6570\u636E\u6682\u65F6\u4E0D\u53EF\u7528\u3002",
    hltb_not_found: "\u5728 How Long To Beat \u4E0A\u672A\u627E\u5230\u3002",
    hltb_unavailable: "How Long To Beat \u6570\u636E\u6682\u65F6\u4E0D\u53EF\u7528\u3002",
    fx_unavailable: "\u6C47\u7387\u6682\u65F6\u4E0D\u53EF\u7528\u3002",
    meta_unavailable: "Backloggd \u5143\u6570\u636E\u6682\u65F6\u4E0D\u53EF\u7528\u3002",
    game_not_found: "\u8BE5\u6E38\u620F\u4E0D\u5728\u6E38\u620F\u5E93\u4E2D\u3002",
    bad_request: "\u8BF7\u6C42\u65E0\u6548\u3002",
    response_too_large: "\u54CD\u5E94\u5185\u5BB9\u8FC7\u5927\u3002",
    unknown: "\u51FA\u9519\u4E86\u3002",
    validation_error: "\u8BF7\u68C0\u67E5\u201C{field}\u201D\u5B57\u6BB5\u3002",
    game_ambiguous: "\u6709\u591A\u4E2A\u6E38\u620F\u4E0E\u201C{query}\u201D\u5339\u914D\uFF1A{names}\u3002\u8BF7\u63D0\u4F9B\u66F4\u5177\u4F53\u7684\u6807\u9898\u6216 slug\u3002",
    storage_error: "\u65E0\u6CD5\u8BFB\u53D6\u6216\u5199\u5165\u63D2\u4EF6\u6570\u636E\u3002\u8BF7\u68C0\u67E5\u78C1\u76D8\u7A7A\u95F4\u3001\u6743\u9650\u548C\u6570\u636E\u6587\u4EF6\u5939\u3002"
  },
  status: {
    completed: "\u5DF2\u5B8C\u6210",
    playing: "\u5728\u73A9",
    backlog: "\u5F85\u73A9",
    wishlist: "\u613F\u671B\u5355",
    retired: "\u5DF2\u9000\u5F79",
    shelved: "\u5DF2\u6401\u7F6E",
    abandoned: "\u5DF2\u5F03\u73A9",
    played: "\u73A9\u8FC7"
  },
  sections: {
    all: "\u6240\u6709\u6E38\u620F",
    playing: "\u5728\u73A9",
    completed: "\u5DF2\u5B8C\u6210",
    backlog: "\u5F85\u73A9",
    wishlist: "\u613F\u671B\u5355",
    retired: "\u5DF2\u9000\u5F79",
    shelved: "\u5DF2\u6401\u7F6E",
    abandoned: "\u5DF2\u5F03\u73A9",
    played_only: "\u65E0\u72B6\u6001\u4F46\u73A9\u8FC7",
    favorites: "\u6536\u85CF"
  },
  sort: {
    played: "\u6700\u8FD1\u73A9\u8FC7",
    played_asc: "\u6700\u65E9\u73A9\u8FC7",
    rating: "\u8BC4\u5206\u6700\u9AD8",
    rating_asc: "\u8BC4\u5206\u6700\u4F4E",
    unrated: "\u672A\u8BC4\u5206\u4F18\u5148",
    title: "\u6807\u9898 A\u2013Z",
    title_desc: "\u6807\u9898 Z\u2013A",
    status: "\u72B6\u6001",
    favorites: "\u6536\u85CF\u4F18\u5148",
    series: "\u7CFB\u5217",
    shuffle: "\u968F\u673A",
    label: "\u6392\u5E8F"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} \u6B3E\u6E38\u620F \xB7 \u540C\u6B65\u4E8E {when}",
    not_configured: "\u5C1A\u672A\u914D\u7F6E Backloggd\u3002\u53D1\u9001 /games setup <\u7528\u6237\u540D\u6216\u4E2A\u4EBA\u8D44\u6599\u94FE\u63A5>\u3002",
    status_ok: "\u8D26\u53F7\uFF1A{username}\n\u6E38\u620F\uFF1A{total}\n\u4E0A\u6B21\u540C\u6B65\uFF1A{when}",
    status_sync: "\u540C\u6B65\uFF1A{phase}{list}",
    setup_started: "\u8D26\u53F7\u5DF2\u8BBE\u4E3A {username}\u3002\u6B63\u5728\u540C\u6B65 \u2014 /games status \u53EF\u67E5\u770B\u8FDB\u5EA6\u3002",
    sync_started: "\u540C\u6B65\u5DF2\u5F00\u59CB\u3002",
    sync_running: "\u540C\u6B65\u5DF2\u5728\u8FDB\u884C\u4E2D\u3002",
    lang_set: "\u804A\u5929\u8BED\u8A00\u5DF2\u8BBE\u4E3A {locale}\u3002",
    lang_unsupported: "{locale} \u4E0D\u662F\u53D7\u652F\u6301\u7684\u8BED\u8A00\u3002",
    top_header: "\u8BC4\u5206\u6700\u9AD8",
    suggest_header: "\u73A9\u4EC0\u4E48",
    section_header: "{section}\uFF08{count}\uFF09",
    empty: "\u6CA1\u6709\u5339\u914D\u7684\u6E38\u620F\u3002",
    more: "\u8FD8\u6709 {count} \u4E2A",
    no_library: "\u6E38\u620F\u5E93\u4E3A\u7A7A\u3002\u8BF7\u8FD0\u884C /games sync\u3002",
    games_count: {
      one: "{count} \u6B3E\u6E38\u620F",
      few: "{count} \u6B3E\u6E38\u620F",
      many: "{count} \u6B3E\u6E38\u620F",
      other: "{count} \u6B3E\u6E38\u620F"
    },
    help: "/games \u2014 \u5E93\u6982\u89C8\n/games help \u2014 \u663E\u793A\u6B64\u5E2E\u52A9\n/games status \u2014 \u540C\u6B65\u72B6\u6001\u548C\u8D26\u53F7\n/games setup <user> \u2014 \u8FDE\u63A5\u6863\u6848\u5E76\u540C\u6B65\n/games sync \u2014 \u5F00\u59CB\u540C\u6B65\n/games lang <code> \u2014 \u8BBE\u7F6E\u804A\u5929\u8BED\u8A00\n/games top [N] \u2014 \u8BC4\u5206\u6700\u9AD8\u7684\u6E38\u620F\n/games suggest [N] \u2014 \u63A5\u4E0B\u6765\u73A9\u4EC0\u4E48\n/games playing|backlog|wishlist|completed|dropped \u2014 \u5217\u51FA\u5206\u533A\n/games <\u6587\u672C> \u2014 \u641C\u7D22\u4F60\u7684\u5E93"
  },
  onboarding: {
    title: "\u8FDE\u63A5\u4F60\u7684 Backloggd \u4E2A\u4EBA\u8D44\u6599",
    body: "\u8F93\u5165\u4F60\u7684 Backloggd \u6635\u79F0\u6216\u4E2A\u4EBA\u8D44\u6599\u94FE\u63A5\u3002\u6570\u636E\u4E0D\u4F1A\u79BB\u5F00\u4F60\u7684\u8BBE\u5907 \u2014 \u63D2\u4EF6\u76F4\u63A5\u8BFB\u53D6\u4F60\u7684\u516C\u5F00\u8D44\u6599\u3002",
    placeholder: "\u6635\u79F0\u6216 https://backloggd.com/u/\u2026",
    connect: "\u7EE7\u7EED",
    hint: "\u4F60\u7684\u4E2A\u4EBA\u8D44\u6599\u5FC5\u987B\u662F\u516C\u5F00\u7684\u3002",
    sync_title: "\u5DF2\u627E\u5230\u8D26\u53F7",
    sync_body: "\u5F00\u59CB\u9996\u6B21\u540C\u6B65\u4EE5\u4E0B\u8F7D\u4F60\u7684\u6E38\u620F\u5E93\u3002\u5927\u7EA6\u9700\u8981\u4E00\u4E24\u5206\u949F\u3002",
    start_sync: "\u5F00\u59CB\u540C\u6B65",
    back: "\u4F7F\u7528\u5176\u4ED6\u8D26\u53F7",
    sync_games: "\u76EE\u524D\u5DF2\u6709 {count} \u6B3E\u6E38\u620F"
  },
  library: {
    sync_progress: "\u6B63\u5728\u540C\u6B65{phase}\u2026",
    sync_running: "\u6B63\u5728\u540C\u6B65\u2026",
    refresh: "\u5237\u65B0",
    stale: "\u6E38\u620F\u5E93\u540C\u6B65\u4E8E {when}",
    stale_unknown: "\u6E38\u620F\u5E93\u53EF\u80FD\u5DF2\u8FC7\u671F",
    placeholder_title: "\u6E38\u620F\u5E93\u89C6\u56FE\u5373\u5C06\u63A8\u51FA",
    placeholder_body: "\u4E66\u67B6\u3001\u7B5B\u9009\u548C\u641C\u7D22\u5C06\u5728\u4E0B\u4E00\u6B65\u63A8\u51FA\u3002",
    results: "{from}\u2013{to}\uFF0C\u5171 {total}",
    empty_title: "\u8FD9\u91CC\u8FD8\u6CA1\u6709\u6E38\u620F",
    empty_body: "\u540C\u6B65\u4F60\u7684\u4E2A\u4EBA\u8D44\u6599\u4EE5\u586B\u5145\u4E66\u67B6\u3002",
    no_match_title: "\u6CA1\u6709\u5339\u914D\u9879",
    no_match_body: "\u8BD5\u8BD5\u5176\u4ED6\u641C\u7D22\u8BCD\u6216\u6E05\u9664\u7B5B\u9009\u6761\u4EF6\u3002",
    clear_filters: "\u6E05\u9664\u7B5B\u9009",
    load_more: "\u52A0\u8F7D\u66F4\u591A",
    prev: "\u4E0A\u4E00\u9875",
    next: "\u4E0B\u4E00\u9875",
    page_size: "\u6BCF\u9875",
    view_grid: "\u7F51\u683C",
    view_list: "\u5217\u8868",
    error_title: "\u65E0\u6CD5\u52A0\u8F7D\u4F60\u7684\u6E38\u620F\u5E93",
    card_rating: "{value}/10",
    community: "{value}/10 \u793E\u533A\u8BC4\u5206",
    favorite: "\u6536\u85CF",
    cancel_sync: "\u53D6\u6D88\u540C\u6B65"
  },
  game: {
    back: "\u8FD4\u56DE\u6E38\u620F\u5E93",
    open: "\u5728 Backloggd \u4E0A\u6253\u5F00",
    copy: "\u590D\u5236\u6807\u9898",
    copied: "\u5DF2\u590D\u5236\u6807\u9898",
    not_found: "\u8BE5\u6E38\u620F\u4E0D\u5728\u6E38\u620F\u5E93\u4E2D\u3002",
    series: "\u8BE5\u7CFB\u5217\u7684\u66F4\u591A\u6E38\u620F",
    community: "\u793E\u533A\u8BC4\u5206 {value}/10\uFF0C\u5171 {count} \u4E2A\u8BC4\u5206",
    year: "{year} \u5E74\u53D1\u884C",
    plays: "{count} \u4F4D\u73A9\u5BB6",
    distribution: "\u8BC4\u5206\u5206\u5E03",
    no_meta: "\u6682\u65E0\u793E\u533A\u6570\u636E\u3002"
  },
  stats: {
    placeholder_title: "\u7EDF\u8BA1\u6570\u636E\u5373\u5C06\u63A8\u51FA",
    placeholder_body: "\u56FE\u8868\u548C\u4EAE\u70B9\u5C06\u5728\u540E\u7EED\u6B65\u9AA4\u63A8\u51FA\u3002",
    total: "\u6E38\u620F",
    rated: "\u5DF2\u8BC4\u5206",
    unrated: "\u672A\u8BC4\u5206",
    average: "\u5E73\u5747\u5206",
    favorites: "\u6536\u85CF",
    completed: "\u5DF2\u5B8C\u6210",
    dropped: "\u5DF2\u5F03\u73A9",
    partition: "\u72B6\u6001\u5206\u5E03",
    partition_total: "\u6B3E\u6E38\u620F",
    bands: "\u8BC4\u5206\u533A\u95F4",
    high: "8\u201310",
    mid: "6\u20137",
    low: "1\u20135",
    histogram: "\u8BC4\u5206 10 \u5230 1",
    genres: "\u70ED\u95E8\u7C7B\u578B",
    coverage: "{total} \u6B3E\u6E38\u620F\u4E2D\u6709 {count} \u6B3E\u6709\u793E\u533A\u6570\u636E",
    series: "\u7CFB\u5217",
    series_count: "\u6E38\u620F",
    series_completed: "\u5B8C\u6210",
    series_avg: "\u5E73\u5747",
    series_best: "\u6700\u4F73",
    top: "\u8BC4\u5206\u6700\u9AD8",
    recent: "\u6700\u8FD1\u73A9\u8FC7",
    lengths: "How Long To Beat",
    short: "10 \u5C0F\u65F6\u4EE5\u4E0B",
    medium: "10\u201320 \u5C0F\u65F6",
    long: "20 \u5C0F\u65F6\u4EE5\u4E0A",
    years: "\u53D1\u884C\u5E74\u4EFD",
    dropped_title: "\u5DF2\u5F03\u73A9\u7684\u6E38\u620F",
    empty: "\u6682\u65E0\u7EDF\u8BA1\u6570\u636E",
    empty_body: "\u540C\u6B65\u6E38\u620F\u5E93\u4EE5\u67E5\u770B\u6570\u636E\u3002",
    error_title: "\u65E0\u6CD5\u52A0\u8F7D\u7EDF\u8BA1\u6570\u636E",
    avg_rating: "{value}/10",
    all_hidden: "\u6240\u6709\u7EDF\u8BA1\u5361\u7247\u90FD\u5DF2\u9690\u85CF\u3002\u8BF7\u5728\u201C\u8BBE\u7F6E \u2192 \u7EDF\u8BA1\u6570\u636E\u201D\u4E2D\u91CD\u65B0\u5F00\u542F\u4E00\u4E9B\u3002"
  },
  settings: {
    title: "Backloggd",
    account: "\u8D26\u53F7",
    appearance: "\u5916\u89C2",
    game: "\u6E38\u620F\u9875\u9762",
    prices: "\u4EF7\u683C",
    data: "\u6570\u636E\u4E0E\u540C\u6B65",
    about: "\u5173\u4E8E",
    saved: "\u5DF2\u4FDD\u5B58",
    saving: "\u6B63\u5728\u4FDD\u5B58\u2026",
    save_failed: "\u65E0\u6CD5\u4FDD\u5B58",
    current_account: "\u5F53\u524D\u8D26\u53F7",
    change_account: "\u5207\u6362\u8D26\u53F7",
    change_account_body: "\u8F93\u5165\u53E6\u4E00\u4E2A Backloggd \u6635\u79F0\u6216\u4E2A\u4EBA\u8D44\u6599\u94FE\u63A5\u3002\u5DF2\u7F13\u5B58\u7684\u6E38\u620F\u5E93\u5C06\u88AB\u6E05\u9664\u5E76\u91CD\u65B0\u540C\u6B65\u3002",
    resync: "\u91CD\u65B0\u540C\u6B65\u6E38\u620F\u5E93",
    open_profile: "\u6253\u5F00\u4E2A\u4EBA\u8D44\u6599",
    preset: "\u9884\u8BBE",
    preset_default: "\u9ED8\u8BA4",
    preset_compact: "\u7D27\u51D1",
    preset_large: "\u5927\u53F7",
    preset_quiet: "\u4F4E\u8C03",
    preset_custom: "\u81EA\u5B9A\u4E49",
    card_width: "\u5361\u7247\u5BBD\u5EA6",
    gap: "\u7F51\u683C\u95F4\u8DDD",
    page_size: "\u6BCF\u9875\u6570\u91CF",
    default_sort: "\u9ED8\u8BA4\u6392\u5E8F",
    default_view: "\u9ED8\u8BA4\u89C6\u56FE",
    chat_button: "\u5728\u8F93\u5165\u6846\u4E0A\u65B9\u663E\u793A\u201C\u6E38\u620F\u201D\u6309\u94AE",
    blocks: "\u6E38\u620F\u9875\u9762\u4E0A\u7684\u533A\u5757",
    similar_limit: "\u663E\u793A\u7684\u76F8\u4F3C\u6E38\u620F\u6570\u91CF",
    similar_min: "\u6700\u4F4E\u76F8\u4F3C\u5EA6\u5206\u6570",
    suggest_source: "\u201C\u73A9\u4EC0\u4E48\u201D\u6765\u6E90",
    suggest_limit: "\u201C\u73A9\u4EC0\u4E48\u201D\u5EFA\u8BAE\u6570\u91CF",
    source_backlog: "\u5F85\u73A9",
    source_wishlist: "\u613F\u671B\u5355",
    source_both: "\u4E24\u8005",
    show_native: "\u663E\u793A\u5546\u5E97\u4EF7\u683C",
    store_region: "\u5546\u5E97\u533A\u57DF",
    store_language: "\u5546\u5E97\u8BED\u8A00",
    convert: "\u5C06\u4EF7\u683C\u8F6C\u6362\u4E3A\u5176\u4ED6\u8D27\u5E01",
    currency: "\u76EE\u6807\u8D27\u5E01",
    auto_sync: "\u81EA\u52A8\u540C\u6B65",
    stale_hours: "\u6E38\u620F\u5E93\u8FC7\u671F\u65F6\u95F4\uFF08\u5C0F\u65F6\uFF09",
    meta_batch: "\u5143\u6570\u636E\u6279\u5904\u7406\u5927\u5C0F",
    cache: "\u7F13\u5B58",
    clear_library: "\u6E05\u9664\u6E38\u620F\u5E93\u7F13\u5B58",
    clear_meta: "\u6E05\u9664 Backloggd \u5143\u6570\u636E",
    clear_steam: "\u6E05\u9664 Steam \u6570\u636E",
    clear_hltb: "\u6E05\u9664 How Long To Beat \u6570\u636E",
    clear_all: "\u6E05\u9664\u6240\u6709\u7F13\u5B58",
    clear: "\u6E05\u9664",
    export_json: "\u5BFC\u51FA JSON",
    export_csv: "\u5BFC\u51FA CSV",
    legacy: "\u65E7\u7684 backloggd-games \u63D2\u4EF6\u4ECD\u5B89\u88C5\u5728 {path}\u3002\u4F60\u53EF\u4EE5\u5C06\u5176\u79FB\u9664\u3002",
    version: "\u7248\u672C {version}",
    license: "MIT \u8BB8\u53EF\u8BC1",
    repo: "\u6253\u5F00\u4ED3\u5E93",
    data_path: "\u6570\u636E\u6587\u4EF6\u5939\uFF1A{path}",
    diagnostics: "\u8BCA\u65AD",
    confirm_clear: "\u6E05\u9664{kind}\uFF1F",
    confirm_clear_body: "\u7F13\u5B58\u5C06\u5728\u4E0B\u6B21\u540C\u6B65\u6216\u8BBF\u95EE\u9875\u9762\u65F6\u91CD\u5EFA\u3002",
    confirm_change: "\u5207\u6362\u8D26\u53F7\uFF1F",
    auto_off: "\u5173\u95ED",
    auto_6h: "\u6BCF 6 \u5C0F\u65F6",
    auto_daily: "\u6BCF\u5929",
    auto_weekly: "\u6BCF\u5468",
    language_auto: "\u8DDF\u968F\u5E94\u7528\u8BED\u8A00",
    library: "\u6E38\u620F\u5E93",
    stats: "\u7EDF\u8BA1\u6570\u636E",
    group_layout: "\u5E03\u5C40",
    group_cards: "\u5361\u7247",
    group_sidebar: "\u4FA7\u8FB9\u680F",
    group_defaults: "\u9ED8\u8BA4\u503C",
    group_block_details: "\u533A\u5757\u5185\u90E8",
    group_limits: "\u9650\u5236",
    card_radius: "\u5361\u7247\u5706\u89D2",
    cover_radius: "\u5C01\u9762\u5706\u89D2",
    cover_ratio: "\u5C01\u9762\u5F62\u72B6",
    cover_poster: "\u6D77\u62A5",
    cover_square: "\u65B9\u5F62",
    cover_wide: "\u5BBD\u5E45",
    show_title: "\u663E\u793A\u6807\u9898",
    show_rating: "\u663E\u793A\u4F60\u7684\u8BC4\u5206",
    show_favorite: "\u663E\u793A\u6536\u85CF\u661F\u6807",
    show_status: "\u663E\u793A\u72B6\u6001\u5FBD\u7AE0",
    show_community: "\u663E\u793A\u793E\u533A\u8BC4\u5206",
    show_counts: "\u5728\u533A\u5757\u65C1\u663E\u793A\u6570\u91CF",
    hide_empty: "\u9690\u85CF\u6CA1\u6709\u6E38\u620F\u7684\u533A\u5757",
    sections_title: "\u533A\u5757",
    sections_hint: "\u663E\u793A\u6216\u9690\u85CF\u533A\u5757\u5E76\u8C03\u6574\u5176\u987A\u5E8F\u3002\u201C\u6240\u6709\u6E38\u620F\u201D\u59CB\u7EC8\u6392\u5728\u7B2C\u4E00\u4F4D\u3002",
    default_section: "\u6253\u5F00\u6E38\u620F\u5E93\u65F6\u663E\u793A\u7684\u533A\u5757",
    defaults_hint: "\u4E0B\u6B21\u6253\u5F00\u6E38\u620F\u5E93\u65F6\u5E94\u7528\u3002\u5DE5\u5177\u680F\u5728\u6B64\u8BBE\u5907\u4E0A\u4FDD\u7559\u81EA\u5DF1\u7684\u9009\u62E9\u3002",
    move_up: "\u4E0A\u79FB",
    move_down: "\u4E0B\u79FB",
    show_section: "\u663E\u793A\u533A\u5757",
    hide_section: "\u9690\u85CF\u533A\u5757",
    steam_reviews: "Steam \u8BC4\u4EF7\u5206\u6570",
    steam_tags: "Steam \u6807\u7B7E\u548C\u7C7B\u578B",
    steam_description: "Steam \u63CF\u8FF0",
    meta_genres: "\u7C7B\u578B",
    meta_distribution: "\u8BC4\u5206\u5206\u5E03",
    similar_played: "\u663E\u793A\u4F60\u5DF2\u73A9\u8FC7\u7684\u6E38\u620F",
    series_limit: "\u663E\u793A\u7684\u7CFB\u5217\u6761\u76EE\uFF080 = \u5168\u90E8\uFF09",
    stats_tiles: "\u6458\u8981\u5361\u7247",
    stats_top_count: "\u663E\u793A\u7684\u9AD8\u5206\u6E38\u620F\u6570\u91CF",
    stats_genre_count: "\u663E\u793A\u7684\u7C7B\u578B\u6570\u91CF",
    stats_year_count: "\u663E\u793A\u7684\u53D1\u884C\u5E74\u4EFD\u6570\u91CF",
    stats_series_count: "\u663E\u793A\u7684\u7CFB\u5217\u884C\u6570",
    request_delay: "\u8BF7\u6C42\u4E4B\u95F4\u7684\u5EF6\u8FDF\uFF08\u6BEB\u79D2\uFF09",
    max_pages: "\u6BCF\u6B21\u540C\u6B65\u7684\u6700\u5927\u5217\u8868\u9875\u6570"
  },
  a11y: {
    loading: "\u6B63\u5728\u52A0\u8F7D\u6E38\u620F",
    filters: "\u6E38\u620F\u5E93\u7B5B\u9009"
  },
  nav: {
    games: "\u6E38\u620F"
  },
  palette: {
    open: "\u6E38\u620F\uFF1A\u6253\u5F00\u6E38\u620F\u5E93",
    suggest: "\u6E38\u620F\uFF1A\u73A9\u4EC0\u4E48",
    sync: "\u6E38\u620F\uFF1A\u7ACB\u5373\u540C\u6B65",
    settings: "\u6E38\u620F\uFF1A\u8BBE\u7F6E"
  },
  composer: {
    games: "\u6E38\u620F"
  },
  app: {
    title: "Backloggd",
    account: "\u8D26\u53F7",
    search: "\u641C\u7D22\u4F60\u7684\u6E38\u620F\u5E93",
    tab_library: "\u6E38\u620F\u5E93",
    tab_stats: "\u7EDF\u8BA1",
    what_to_play: "\u73A9\u4EC0\u4E48",
    menu_sync: "\u7ACB\u5373\u540C\u6B65",
    menu_reload: "\u91CD\u65B0\u52A0\u8F7D\u6570\u636E",
    menu_settings: "\u8BBE\u7F6E",
    menu_change_account: "\u5207\u6362\u8D26\u53F7",
    games_total: "{count} \u6B3E\u6E38\u620F",
    loading: "\u6B63\u5728\u52A0\u8F7D\u2026",
    error_title: "\u65E0\u6CD5\u52A0\u8F7D\u63D2\u4EF6",
    retry: "\u91CD\u8BD5",
    more: "\u66F4\u591A\u64CD\u4F5C"
  },
  filters: {
    no_rating: "\u65E0\u8BC4\u5206",
    rating: "\u8BC4\u5206",
    favorites: "\u4EC5\u6536\u85CF",
    title: "\u7B5B\u9009",
    show: "\u7B5B\u9009",
    clear: "\u5168\u90E8\u6E05\u9664"
  },
  blocks: {
    backloggd: "Backloggd",
    screenshots: "\u622A\u56FE",
    metacritic: "Metacritic",
    hltb: "How Long To Beat",
    steam: "Steam",
    similar: "\u76F8\u4F3C\u6E38\u620F",
    series: "\u7CFB\u5217"
  },
  hltb: {
    main: "\u4E3B\u7EBF\u6545\u4E8B",
    main_extra: "\u4E3B\u7EBF + \u652F\u7EBF",
    completionist: "\u5B8C\u7F8E\u901A\u5173",
    hours: "{hours} \u5C0F\u65F6",
    empty: "\u6B64\u4F5C\u54C1\u6CA1\u6709\u6E38\u73A9\u65F6\u95F4\u6570\u636E\u3002"
  },
  steam: {
    appid: "\u5E94\u7528 {appid}",
    region: "\u5546\u5E97\u533A\u57DF {region}",
    confidence: "{level}\u7F6E\u4FE1\u5EA6\u5339\u914D",
    confidence_high: "\u9AD8",
    confidence_medium: "\u4E2D",
    confidence_low: "\u4F4E",
    price: "\u4EF7\u683C",
    free: "\u514D\u8D39",
    discount: "\u2212{percent}%",
    converted: "{amount}\uFF08{rate}\uFF0C{date}\uFF0C{source}\uFF09",
    metacritic: "Metacritic {score}",
    release: "{date} \u53D1\u884C",
    developer: "\u5F00\u53D1\u5546\uFF1A{name}",
    reviews: "\u597D\u8BC4\u7387 {percent}%\uFF0C\u5171 {total} \u6761\u8BC4\u6D4B",
    owners: "\u62E5\u6709\u8005\uFF1A{range}",
    playtime: "\u5E73\u5747\u6E38\u620F\u65F6\u957F\uFF1A{hours} \u5C0F\u65F6",
    tags: "\u6807\u7B7E",
    empty: "\u5728 Steam \u4E0A\u672A\u627E\u5230\u3002",
    refine: "\u8C03\u6574\u5339\u914D"
  },
  similar: {
    score: "\u5339\u914D\u5EA6 {score}",
    fresh: "\u65B0\u53D1\u73B0",
    played: "\u4F60\u5DF2\u73A9\u8FC7",
    empty: "\u6682\u65E0\u76F8\u4F3C\u6E38\u620F\u3002",
    signal_series: "\u7CFB\u5217",
    signal_title: "\u6807\u9898",
    signal_tags: "\u6807\u7B7E",
    signal_genres: "\u7C7B\u578B"
  },
  viewer: {
    hint: "\u65B9\u5411\u952E\u5207\u6362\u622A\u56FE\uFF0C0 \u91CD\u7F6E\u7F29\u653E\uFF0CEsc \u5173\u95ED\u3002",
    open_original: "\u6253\u5F00\u539F\u56FE",
    reset: "\u91CD\u7F6E\u7F29\u653E",
    close: "\u5173\u95ED\u67E5\u770B\u5668",
    prev: "\u4E0A\u4E00\u5F20\u622A\u56FE",
    next: "\u4E0B\u4E00\u5F20\u622A\u56FE",
    go_to: "\u622A\u56FE {index}"
  },
  play: {
    title: "\u73A9\u4EC0\u4E48",
    body: "\u6765\u81EA\u4F60\u7684\u5F85\u73A9\u6E05\u5355\u548C\u613F\u671B\u5355\u7684\u5EFA\u8BAE\u3002",
    empty: "\u6682\u65E0\u5EFA\u8BAE\u2014\u2014\u628A\u6E38\u620F\u52A0\u5165\u5F85\u73A9\u6E05\u5355\u6216\u613F\u671B\u5355\u3002",
    another: "\u6362\u4E00\u6279",
    close: "\u5173\u95ED",
    reason_series_played: "\u66F4\u591A\u6765\u81EA {title}",
    reason_series_planned: "\u4F60\u8BA1\u5212\u73A9 {title}",
    reason_series_dropped: "\u4F60\u653E\u5F03\u4E86 {title}",
    reason_wishlist: "\u5728\u4F60\u7684\u613F\u671B\u5355\u4E2D",
    reason_new_series: "\u5168\u65B0\u4F53\u9A8C"
  }
};

// locales/zh-hant.json
var zh_hant_default = {
  meta: {
    name: "Backloggd"
  },
  errors: {
    not_configured: "\u5C1A\u672A\u8A2D\u5B9A Backloggd \u5E33\u865F\u3002",
    invalid_username: "\u300C{value}\u300D\u4E0D\u662F\u6709\u6548\u7684 Backloggd \u4F7F\u7528\u8005\u540D\u7A31\u6216\u500B\u4EBA\u6A94\u6848\u9023\u7D50\u3002",
    profile_not_found: "\u8A72 Backloggd \u500B\u4EBA\u6A94\u6848\u4E0D\u5B58\u5728\u3002",
    profile_private: "\u8A72 Backloggd \u500B\u4EBA\u6A94\u6848\u70BA\u79C1\u4EBA\u3002",
    anubis_failed: "\u7121\u6CD5\u5B8C\u6210 Backloggd \u7684\u5B58\u53D6\u6AA2\u67E5\u3002\u8ACB\u7A0D\u7B49\u4E00\u5206\u9418\u518D\u8A66\u3002",
    network_error: "\u7121\u6CD5\u9023\u7DDA\u81F3\u4F3A\u670D\u5668\u3002\u8ACB\u6AA2\u67E5\u7DB2\u8DEF\u9023\u7DDA\u5F8C\u91CD\u8A66\u3002",
    rate_limited: "\u670D\u52D9\u8981\u6C42\u6211\u5011\u653E\u6162\u901F\u5EA6\u3002\u8ACB\u7A0D\u5F8C\u518D\u8A66\u3002",
    parse_error: "\u7121\u6CD5\u8FA8\u8B58\u9801\u9762\u7248\u9762\u3002\u7DB2\u7AD9\u53EF\u80FD\u5DF2\u6539\u7248\u3002",
    sync_in_progress: "\u540C\u6B65\u5DF2\u5728\u9032\u884C\u4E2D\u3002",
    sync_cancelled: "\u540C\u6B65\u5DF2\u53D6\u6D88\u3002",
    cache_missing: "\u5C1A\u672A\u5FEB\u53D6\u904A\u6232\u5EAB\u3002\u8ACB\u5148\u57F7\u884C\u540C\u6B65\u3002",
    cache_corrupt: "\u7121\u6CD5\u8B80\u53D6\u5FEB\u53D6\u3002\u8ACB\u57F7\u884C\u540C\u6B65\u4EE5\u91CD\u5EFA\u3002",
    steam_not_found: "\u5728 Steam \u4E0A\u627E\u4E0D\u5230\u3002",
    steam_unavailable: "Steam \u8CC7\u6599\u76EE\u524D\u7121\u6CD5\u4F7F\u7528\u3002",
    hltb_not_found: "\u5728 How Long To Beat \u4E0A\u627E\u4E0D\u5230\u3002",
    hltb_unavailable: "How Long To Beat \u8CC7\u6599\u76EE\u524D\u7121\u6CD5\u4F7F\u7528\u3002",
    fx_unavailable: "\u532F\u7387\u76EE\u524D\u7121\u6CD5\u4F7F\u7528\u3002",
    meta_unavailable: "Backloggd \u4E2D\u7E7C\u8CC7\u6599\u76EE\u524D\u7121\u6CD5\u4F7F\u7528\u3002",
    game_not_found: "\u8A72\u904A\u6232\u4E0D\u5728\u904A\u6232\u5EAB\u4E2D\u3002",
    bad_request: "\u8ACB\u6C42\u7121\u6548\u3002",
    response_too_large: "\u56DE\u61C9\u5167\u5BB9\u904E\u5927\u3002",
    unknown: "\u767C\u751F\u932F\u8AA4\u3002",
    validation_error: "\u8ACB\u6AA2\u67E5\u300C{field}\u300D\u6B04\u4F4D\u3002",
    game_ambiguous: "\u6709\u591A\u500B\u904A\u6232\u7B26\u5408\u300C{query}\u300D\uFF1A{names}\u3002\u8ACB\u63D0\u4F9B\u66F4\u5177\u9AD4\u7684\u6A19\u984C\u6216 slug\u3002",
    storage_error: "\u7121\u6CD5\u8B80\u53D6\u6216\u5BEB\u5165\u5916\u639B\u8CC7\u6599\u3002\u8ACB\u6AA2\u67E5\u78C1\u789F\u7A7A\u9593\u3001\u6B0A\u9650\u548C\u8CC7\u6599\u8CC7\u6599\u593E\u3002"
  },
  status: {
    completed: "\u5DF2\u5B8C\u6210",
    playing: "\u904A\u73A9\u4E2D",
    backlog: "\u5F85\u73A9",
    wishlist: "\u9858\u671B\u6E05\u55AE",
    retired: "\u5DF2\u9000\u5F79",
    shelved: "\u5DF2\u64F1\u7F6E",
    abandoned: "\u5DF2\u68C4\u73A9",
    played: "\u73A9\u904E"
  },
  sections: {
    all: "\u6240\u6709\u904A\u6232",
    playing: "\u904A\u73A9\u4E2D",
    completed: "\u5DF2\u5B8C\u6210",
    backlog: "\u5F85\u73A9",
    wishlist: "\u9858\u671B\u6E05\u55AE",
    retired: "\u5DF2\u9000\u5F79",
    shelved: "\u5DF2\u64F1\u7F6E",
    abandoned: "\u5DF2\u68C4\u73A9",
    played_only: "\u7121\u72C0\u614B\u4F46\u73A9\u904E",
    favorites: "\u6536\u85CF"
  },
  sort: {
    played: "\u6700\u8FD1\u73A9\u904E",
    played_asc: "\u6700\u65E9\u73A9\u904E",
    rating: "\u8A55\u5206\u6700\u9AD8",
    rating_asc: "\u8A55\u5206\u6700\u4F4E",
    unrated: "\u672A\u8A55\u5206\u512A\u5148",
    title: "\u6A19\u984C A\u2013Z",
    title_desc: "\u6A19\u984C Z\u2013A",
    status: "\u72C0\u614B",
    favorites: "\u6536\u85CF\u512A\u5148",
    series: "\u7CFB\u5217",
    shuffle: "\u96A8\u6A5F",
    label: "\u6392\u5E8F"
  },
  chat: {
    summary: "Backloggd \xB7 {username}\n{total} \u6B3E\u904A\u6232 \xB7 \u540C\u6B65\u65BC {when}",
    not_configured: "\u5C1A\u672A\u8A2D\u5B9A Backloggd\u3002\u50B3\u9001 /games setup <\u4F7F\u7528\u8005\u540D\u7A31\u6216\u500B\u4EBA\u6A94\u6848\u9023\u7D50>\u3002",
    status_ok: "\u5E33\u865F\uFF1A{username}\n\u904A\u6232\uFF1A{total}\n\u4E0A\u6B21\u540C\u6B65\uFF1A{when}",
    status_sync: "\u540C\u6B65\uFF1A{phase}{list}",
    setup_started: "\u5E33\u865F\u5DF2\u8A2D\u70BA {username}\u3002\u6B63\u5728\u540C\u6B65 \u2014 /games status \u53EF\u67E5\u770B\u9032\u5EA6\u3002",
    sync_started: "\u540C\u6B65\u5DF2\u958B\u59CB\u3002",
    sync_running: "\u540C\u6B65\u5DF2\u5728\u9032\u884C\u4E2D\u3002",
    lang_set: "\u804A\u5929\u8A9E\u8A00\u5DF2\u8A2D\u70BA {locale}\u3002",
    lang_unsupported: "{locale} \u4E0D\u662F\u652F\u63F4\u7684\u8A9E\u8A00\u3002",
    top_header: "\u8A55\u5206\u6700\u9AD8",
    suggest_header: "\u73A9\u4EC0\u9EBC",
    section_header: "{section}\uFF08{count}\uFF09",
    empty: "\u6C92\u6709\u7B26\u5408\u7684\u904A\u6232\u3002",
    more: "\u9084\u6709 {count} \u6B3E",
    no_library: "\u904A\u6232\u5EAB\u662F\u7A7A\u7684\u3002\u8ACB\u57F7\u884C /games sync\u3002",
    games_count: {
      one: "{count} \u6B3E\u904A\u6232",
      few: "{count} \u6B3E\u904A\u6232",
      many: "{count} \u6B3E\u904A\u6232",
      other: "{count} \u6B3E\u904A\u6232"
    },
    help: "/games \u2014 \u5A92\u9AD4\u5EAB\u6458\u8981\n/games help \u2014 \u986F\u793A\u6B64\u8AAA\u660E\n/games status \u2014 \u540C\u6B65\u72C0\u614B\u8207\u5E33\u865F\n/games setup <user> \u2014 \u9023\u7D50\u500B\u4EBA\u6A94\u6848\u4E26\u540C\u6B65\n/games sync \u2014 \u958B\u59CB\u540C\u6B65\n/games lang <code> \u2014 \u8A2D\u5B9A\u804A\u5929\u8A9E\u8A00\n/games top [N] \u2014 \u8A55\u5206\u6700\u9AD8\u7684\u904A\u6232\n/games suggest [N] \u2014 \u4E0B\u4E00\u6B3E\u73A9\u4EC0\u9EBC\n/games playing|backlog|wishlist|completed|dropped \u2014 \u5217\u51FA\u5206\u985E\n/games <\u6587\u5B57> \u2014 \u641C\u5C0B\u4F60\u7684\u5A92\u9AD4\u5EAB"
  },
  onboarding: {
    title: "\u9023\u7D50\u4F60\u7684 Backloggd \u500B\u4EBA\u6A94\u6848",
    body: "\u8F38\u5165\u4F60\u7684 Backloggd \u66B1\u7A31\u6216\u500B\u4EBA\u6A94\u6848\u9023\u7D50\u3002\u8CC7\u6599\u4E0D\u6703\u96E2\u958B\u4F60\u7684\u88DD\u7F6E \u2014 \u5916\u639B\u6703\u76F4\u63A5\u8B80\u53D6\u4F60\u7684\u516C\u958B\u500B\u4EBA\u6A94\u6848\u3002",
    placeholder: "\u66B1\u7A31\u6216 https://backloggd.com/u/\u2026",
    connect: "\u7E7C\u7E8C",
    hint: "\u4F60\u7684\u500B\u4EBA\u6A94\u6848\u5FC5\u9808\u662F\u516C\u958B\u7684\u3002",
    sync_title: "\u5DF2\u627E\u5230\u5E33\u865F",
    sync_body: "\u958B\u59CB\u9996\u6B21\u540C\u6B65\u4EE5\u4E0B\u8F09\u4F60\u7684\u904A\u6232\u5EAB\u3002\u5927\u7D04\u9700\u8981\u4E00\u5169\u5206\u9418\u3002",
    start_sync: "\u958B\u59CB\u540C\u6B65",
    back: "\u4F7F\u7528\u5176\u4ED6\u5E33\u865F",
    sync_games: "\u76EE\u524D\u5DF2\u6709 {count} \u6B3E\u904A\u6232"
  },
  library: {
    sync_progress: "\u6B63\u5728\u540C\u6B65{phase}\u2026",
    sync_running: "\u6B63\u5728\u540C\u6B65\u2026",
    refresh: "\u91CD\u65B0\u6574\u7406",
    stale: "\u904A\u6232\u5EAB\u540C\u6B65\u65BC {when}",
    stale_unknown: "\u904A\u6232\u5EAB\u53EF\u80FD\u5DF2\u904E\u671F",
    placeholder_title: "\u904A\u6232\u5EAB\u6AA2\u8996\u5373\u5C07\u63A8\u51FA",
    placeholder_body: "\u66F8\u67B6\u3001\u7BE9\u9078\u548C\u641C\u5C0B\u5C07\u5728\u4E0B\u4E00\u6B65\u63A8\u51FA\u3002",
    results: "{from}\u2013{to}\uFF0C\u5171 {total}",
    empty_title: "\u9019\u88E1\u9084\u6C92\u6709\u904A\u6232",
    empty_body: "\u540C\u6B65\u4F60\u7684\u500B\u4EBA\u6A94\u6848\u4EE5\u586B\u6EFF\u66F8\u67B6\u3002",
    no_match_title: "\u6C92\u6709\u7B26\u5408\u9805\u76EE",
    no_match_body: "\u8A66\u8A66\u5176\u4ED6\u641C\u5C0B\u5B57\u8A5E\u6216\u6E05\u9664\u7BE9\u9078\u689D\u4EF6\u3002",
    clear_filters: "\u6E05\u9664\u7BE9\u9078",
    load_more: "\u8F09\u5165\u66F4\u591A",
    prev: "\u4E0A\u4E00\u9801",
    next: "\u4E0B\u4E00\u9801",
    page_size: "\u6BCF\u9801",
    view_grid: "\u683C\u72C0",
    view_list: "\u6E05\u55AE",
    error_title: "\u7121\u6CD5\u8F09\u5165\u4F60\u7684\u904A\u6232\u5EAB",
    card_rating: "{value}/10",
    community: "{value}/10 \u793E\u7FA4\u8A55\u5206",
    favorite: "\u6536\u85CF",
    cancel_sync: "\u53D6\u6D88\u540C\u6B65"
  },
  game: {
    back: "\u8FD4\u56DE\u904A\u6232\u5EAB",
    open: "\u5728 Backloggd \u4E0A\u958B\u555F",
    copy: "\u8907\u88FD\u6A19\u984C",
    copied: "\u5DF2\u8907\u88FD\u6A19\u984C",
    not_found: "\u8A72\u904A\u6232\u4E0D\u5728\u904A\u6232\u5EAB\u4E2D\u3002",
    series: "\u6B64\u7CFB\u5217\u7684\u66F4\u591A\u904A\u6232",
    community: "\u793E\u7FA4\u8A55\u5206 {value}/10\uFF0C\u5171 {count} \u500B\u8A55\u5206",
    year: "\u767C\u884C\u65BC {year}",
    plays: "{count} \u4F4D\u73A9\u5BB6",
    distribution: "\u8A55\u5206\u5206\u5E03",
    no_meta: "\u5C1A\u7121\u793E\u7FA4\u8CC7\u6599\u3002"
  },
  stats: {
    placeholder_title: "\u7D71\u8A08\u8CC7\u6599\u5373\u5C07\u63A8\u51FA",
    placeholder_body: "\u5716\u8868\u548C\u4EAE\u9EDE\u5C07\u5728\u5F8C\u7E8C\u6B65\u9A5F\u63A8\u51FA\u3002",
    total: "\u904A\u6232",
    rated: "\u5DF2\u8A55\u5206",
    unrated: "\u672A\u8A55\u5206",
    average: "\u5E73\u5747",
    favorites: "\u6536\u85CF",
    completed: "\u5DF2\u5B8C\u6210",
    dropped: "\u5DF2\u68C4\u73A9",
    partition: "\u72C0\u614B\u5206\u5E03",
    partition_total: "\u6B3E\u904A\u6232",
    bands: "\u8A55\u5206\u5340\u9593",
    high: "8\u201310",
    mid: "6\u20137",
    low: "1\u20135",
    histogram: "\u8A55\u5206 10 \u5230 1",
    genres: "\u71B1\u9580\u985E\u578B",
    coverage: "{total} \u6B3E\u904A\u6232\u4E2D\u6709 {count} \u6B3E\u6709\u793E\u7FA4\u8CC7\u6599",
    series: "\u7CFB\u5217",
    series_count: "\u904A\u6232",
    series_completed: "\u5B8C\u6210",
    series_avg: "\u5E73\u5747",
    series_best: "\u6700\u4F73",
    top: "\u8A55\u5206\u6700\u9AD8",
    recent: "\u6700\u8FD1\u73A9\u904E",
    lengths: "How Long To Beat",
    short: "10 \u5C0F\u6642\u4EE5\u4E0B",
    medium: "10\u201320 \u5C0F\u6642",
    long: "20 \u5C0F\u6642\u4EE5\u4E0A",
    years: "\u767C\u884C\u5E74\u4EFD",
    dropped_title: "\u5DF2\u68C4\u73A9\u7684\u904A\u6232",
    empty: "\u5C1A\u7121\u7D71\u8A08\u8CC7\u6599",
    empty_body: "\u540C\u6B65\u904A\u6232\u5EAB\u4EE5\u67E5\u770B\u8CC7\u6599\u3002",
    error_title: "\u7121\u6CD5\u8F09\u5165\u7D71\u8A08\u8CC7\u6599",
    avg_rating: "{value}/10",
    all_hidden: "\u6240\u6709\u7D71\u8A08\u5361\u7247\u90FD\u5DF2\u96B1\u85CF\u3002\u8ACB\u5728\u300C\u8A2D\u5B9A \u2192 \u7D71\u8A08\u8CC7\u6599\u300D\u4E2D\u91CD\u65B0\u958B\u555F\u4E00\u4E9B\u3002"
  },
  settings: {
    title: "Backloggd",
    account: "\u5E33\u865F",
    appearance: "\u5916\u89C0",
    game: "\u904A\u6232\u9801\u9762",
    prices: "\u50F9\u683C",
    data: "\u8CC7\u6599\u8207\u540C\u6B65",
    about: "\u95DC\u65BC",
    saved: "\u5DF2\u5132\u5B58",
    saving: "\u6B63\u5728\u5132\u5B58\u2026",
    save_failed: "\u7121\u6CD5\u5132\u5B58",
    current_account: "\u76EE\u524D\u5E33\u865F",
    change_account: "\u5207\u63DB\u5E33\u865F",
    change_account_body: "\u8F38\u5165\u53E6\u4E00\u500B Backloggd \u66B1\u7A31\u6216\u500B\u4EBA\u6A94\u6848\u9023\u7D50\u3002\u5DF2\u5FEB\u53D6\u7684\u904A\u6232\u5EAB\u5C07\u88AB\u6E05\u9664\u4E26\u91CD\u65B0\u540C\u6B65\u3002",
    resync: "\u91CD\u65B0\u540C\u6B65\u904A\u6232\u5EAB",
    open_profile: "\u958B\u555F\u500B\u4EBA\u6A94\u6848",
    preset: "\u9810\u8A2D\u6A23\u5F0F",
    preset_default: "\u9810\u8A2D",
    preset_compact: "\u7CBE\u7C21",
    preset_large: "\u5927\u5C3A\u5BF8",
    preset_quiet: "\u4F4E\u8ABF",
    preset_custom: "\u81EA\u8A02",
    card_width: "\u5361\u7247\u5BEC\u5EA6",
    gap: "\u683C\u7DDA\u9593\u8DDD",
    page_size: "\u6BCF\u9801\u6578\u91CF",
    default_sort: "\u9810\u8A2D\u6392\u5E8F",
    default_view: "\u9810\u8A2D\u6AA2\u8996",
    chat_button: "\u5728\u8F38\u5165\u6846\u4E0A\u65B9\u986F\u793A\u300C\u904A\u6232\u300D\u6309\u9215",
    blocks: "\u904A\u6232\u9801\u9762\u4E0A\u7684\u5340\u584A",
    similar_limit: "\u986F\u793A\u7684\u76F8\u4F3C\u904A\u6232\u6578\u91CF",
    similar_min: "\u6700\u4F4E\u76F8\u4F3C\u5EA6\u5206\u6578",
    suggest_source: "\u300C\u73A9\u4EC0\u9EBC\u300D\u4F86\u6E90",
    suggest_limit: "\u300C\u73A9\u4EC0\u9EBC\u300D\u5EFA\u8B70\u6578\u91CF",
    source_backlog: "\u5F85\u73A9",
    source_wishlist: "\u9858\u671B\u6E05\u55AE",
    source_both: "\u5169\u8005",
    show_native: "\u986F\u793A\u5546\u5E97\u50F9\u683C",
    store_region: "\u5546\u5E97\u5340\u57DF",
    store_language: "\u5546\u5E97\u8A9E\u8A00",
    convert: "\u5C07\u50F9\u683C\u8F49\u63DB\u70BA\u5176\u4ED6\u8CA8\u5E63",
    currency: "\u76EE\u6A19\u8CA8\u5E63",
    auto_sync: "\u81EA\u52D5\u540C\u6B65",
    stale_hours: "\u904A\u6232\u5EAB\u904E\u671F\u6642\u9593\uFF08\u5C0F\u6642\uFF09",
    meta_batch: "\u4E2D\u7E7C\u8CC7\u6599\u6279\u6B21\u5927\u5C0F",
    cache: "\u5FEB\u53D6",
    clear_library: "\u6E05\u9664\u904A\u6232\u5EAB\u5FEB\u53D6",
    clear_meta: "\u6E05\u9664 Backloggd \u4E2D\u7E7C\u8CC7\u6599",
    clear_steam: "\u6E05\u9664 Steam \u8CC7\u6599",
    clear_hltb: "\u6E05\u9664 How Long To Beat \u8CC7\u6599",
    clear_all: "\u6E05\u9664\u6240\u6709\u5FEB\u53D6",
    clear: "\u6E05\u9664",
    export_json: "\u532F\u51FA JSON",
    export_csv: "\u532F\u51FA CSV",
    legacy: "\u820A\u7684 backloggd-games \u5916\u639B\u4ECD\u5B89\u88DD\u5728 {path}\u3002\u4F60\u53EF\u4EE5\u5C07\u5176\u79FB\u9664\u3002",
    version: "\u7248\u672C {version}",
    license: "MIT \u6388\u6B0A\u689D\u6B3E",
    repo: "\u958B\u555F\u5132\u5B58\u5EAB",
    data_path: "\u8CC7\u6599\u8CC7\u6599\u593E\uFF1A{path}",
    diagnostics: "\u8A3A\u65B7",
    confirm_clear: "\u6E05\u9664{kind}\uFF1F",
    confirm_clear_body: "\u5FEB\u53D6\u5C07\u5728\u4E0B\u6B21\u540C\u6B65\u6216\u9020\u8A2A\u9801\u9762\u6642\u91CD\u5EFA\u3002",
    confirm_change: "\u5207\u63DB\u5E33\u865F\uFF1F",
    auto_off: "\u95DC\u9589",
    auto_6h: "\u6BCF 6 \u5C0F\u6642",
    auto_daily: "\u6BCF\u5929",
    auto_weekly: "\u6BCF\u9031",
    language_auto: "\u8DDF\u96A8\u61C9\u7528\u7A0B\u5F0F\u8A9E\u8A00",
    library: "\u904A\u6232\u5EAB",
    stats: "\u7D71\u8A08\u8CC7\u6599",
    group_layout: "\u7248\u9762\u914D\u7F6E",
    group_cards: "\u5361\u7247",
    group_sidebar: "\u5074\u908A\u6B04",
    group_defaults: "\u9810\u8A2D\u503C",
    group_block_details: "\u5340\u584A\u5167\u90E8",
    group_limits: "\u9650\u5236",
    card_radius: "\u5361\u7247\u5713\u89D2",
    cover_radius: "\u5C01\u9762\u5713\u89D2",
    cover_ratio: "\u5C01\u9762\u5F62\u72C0",
    cover_poster: "\u6D77\u5831",
    cover_square: "\u65B9\u5F62",
    cover_wide: "\u5BEC\u5E45",
    show_title: "\u986F\u793A\u6A19\u984C",
    show_rating: "\u986F\u793A\u4F60\u7684\u8A55\u5206",
    show_favorite: "\u986F\u793A\u6536\u85CF\u661F\u865F",
    show_status: "\u986F\u793A\u72C0\u614B\u5FBD\u7AE0",
    show_community: "\u986F\u793A\u793E\u7FA4\u8A55\u5206",
    show_counts: "\u5728\u5340\u584A\u65C1\u986F\u793A\u6578\u91CF",
    hide_empty: "\u96B1\u85CF\u6C92\u6709\u904A\u6232\u7684\u5340\u584A",
    sections_title: "\u5340\u584A",
    sections_hint: "\u986F\u793A\u6216\u96B1\u85CF\u5340\u584A\u4E26\u8ABF\u6574\u5176\u9806\u5E8F\u3002\u300C\u6240\u6709\u904A\u6232\u300D\u4E00\u5F8B\u6392\u5728\u6700\u524D\u9762\u3002",
    default_section: "\u958B\u555F\u904A\u6232\u5EAB\u6642\u986F\u793A\u7684\u5340\u584A",
    defaults_hint: "\u4E0B\u6B21\u958B\u555F\u904A\u6232\u5EAB\u6642\u5957\u7528\u3002\u5DE5\u5177\u5217\u6703\u5728\u6B64\u88DD\u7F6E\u4E0A\u4FDD\u7559\u81EA\u5DF1\u7684\u9078\u64C7\u3002",
    move_up: "\u4E0A\u79FB",
    move_down: "\u4E0B\u79FB",
    show_section: "\u986F\u793A\u5340\u584A",
    hide_section: "\u96B1\u85CF\u5340\u584A",
    steam_reviews: "Steam \u8A55\u8AD6\u5206\u6578",
    steam_tags: "Steam \u6A19\u7C64\u8207\u985E\u578B",
    steam_description: "Steam \u8AAA\u660E",
    meta_genres: "\u985E\u578B",
    meta_distribution: "\u8A55\u5206\u5206\u5E03",
    similar_played: "\u986F\u793A\u4F60\u5DF2\u73A9\u904E\u7684\u904A\u6232",
    series_limit: "\u986F\u793A\u7684\u7CFB\u5217\u9805\u76EE\uFF080 = \u5168\u90E8\uFF09",
    stats_tiles: "\u6458\u8981\u5361\u7247",
    stats_top_count: "\u986F\u793A\u7684\u9AD8\u8A55\u5206\u904A\u6232\u6578\u91CF",
    stats_genre_count: "\u986F\u793A\u7684\u985E\u578B\u6578\u91CF",
    stats_year_count: "\u986F\u793A\u7684\u767C\u884C\u5E74\u4EFD\u6578\u91CF",
    stats_series_count: "\u986F\u793A\u7684\u7CFB\u5217\u5217\u6578",
    request_delay: "\u8ACB\u6C42\u4E4B\u9593\u7684\u5EF6\u9072\uFF08\u6BEB\u79D2\uFF09",
    max_pages: "\u6BCF\u6B21\u540C\u6B65\u7684\u5217\u8868\u9801\u6578\u4E0A\u9650"
  },
  a11y: {
    loading: "\u6B63\u5728\u8F09\u5165\u904A\u6232",
    filters: "\u904A\u6232\u5EAB\u7BE9\u9078"
  },
  nav: {
    games: "\u904A\u6232"
  },
  palette: {
    open: "\u904A\u6232\uFF1A\u958B\u555F\u904A\u6232\u5EAB",
    suggest: "\u904A\u6232\uFF1A\u73A9\u4EC0\u9EBC",
    sync: "\u904A\u6232\uFF1A\u7ACB\u5373\u540C\u6B65",
    settings: "\u904A\u6232\uFF1A\u8A2D\u5B9A"
  },
  composer: {
    games: "\u904A\u6232"
  },
  app: {
    title: "Backloggd",
    account: "\u5E33\u865F",
    search: "\u641C\u5C0B\u4F60\u7684\u904A\u6232\u5EAB",
    tab_library: "\u904A\u6232\u5EAB",
    tab_stats: "\u7D71\u8A08",
    what_to_play: "\u73A9\u4EC0\u9EBC",
    menu_sync: "\u7ACB\u5373\u540C\u6B65",
    menu_reload: "\u91CD\u65B0\u8F09\u5165\u8CC7\u6599",
    menu_settings: "\u8A2D\u5B9A",
    menu_change_account: "\u5207\u63DB\u5E33\u865F",
    games_total: "{count} \u6B3E\u904A\u6232",
    loading: "\u6B63\u5728\u8F09\u5165\u2026",
    error_title: "\u7121\u6CD5\u8F09\u5165\u5916\u639B",
    retry: "\u91CD\u8A66",
    more: "\u66F4\u591A\u64CD\u4F5C"
  },
  filters: {
    no_rating: "\u7121\u8A55\u5206",
    rating: "\u8A55\u5206",
    favorites: "\u50C5\u6536\u85CF",
    title: "\u7BE9\u9078",
    show: "\u7BE9\u9078",
    clear: "\u5168\u90E8\u6E05\u9664"
  },
  blocks: {
    backloggd: "Backloggd",
    screenshots: "\u622A\u5716",
    metacritic: "Metacritic",
    hltb: "How Long To Beat",
    steam: "Steam",
    similar: "\u76F8\u4F3C\u904A\u6232",
    series: "\u7CFB\u5217"
  },
  hltb: {
    main: "\u4E3B\u7DDA\u6545\u4E8B",
    main_extra: "\u4E3B\u7DDA + \u652F\u7DDA",
    completionist: "\u5B8C\u7F8E\u901A\u95DC",
    hours: "{hours} \u5C0F\u6642",
    empty: "\u6B64\u4F5C\u54C1\u6C92\u6709\u904A\u73A9\u6642\u9593\u8CC7\u6599\u3002"
  },
  steam: {
    appid: "\u61C9\u7528\u7A0B\u5F0F {appid}",
    region: "\u5546\u5E97\u5340\u57DF {region}",
    confidence: "{level} \u4FE1\u5FC3\u5EA6\u5339\u914D",
    confidence_high: "\u9AD8",
    confidence_medium: "\u4E2D",
    confidence_low: "\u4F4E",
    price: "\u50F9\u683C",
    free: "\u514D\u8CBB",
    discount: "\u2212{percent}%",
    converted: "{amount}\uFF08{rate}\uFF0C{date}\uFF0C{source}\uFF09",
    metacritic: "Metacritic {score}",
    release: "\u767C\u884C\u65BC {date}",
    developer: "\u958B\u767C\u5546\uFF1A{name}",
    reviews: "{total} \u5247\u8A55\u8AD6\u4E2D\u6709 {percent}% \u597D\u8A55",
    owners: "\u64C1\u6709\u8005\uFF1A{range}",
    playtime: "\u5E73\u5747\u904A\u73A9\u6642\u9593\uFF1A{hours} \u5C0F\u6642",
    tags: "\u6A19\u7C64",
    empty: "\u5728 Steam \u4E0A\u627E\u4E0D\u5230\u3002",
    refine: "\u8ABF\u6574\u6BD4\u5C0D"
  },
  similar: {
    score: "\u7B26\u5408\u5EA6 {score}",
    fresh: "\u65B0\u767C\u73FE",
    played: "\u4F60\u5DF2\u73A9\u904E",
    empty: "\u5C1A\u7121\u76F8\u4F3C\u904A\u6232\u3002",
    signal_series: "\u7CFB\u5217",
    signal_title: "\u6A19\u984C",
    signal_tags: "\u6A19\u7C64",
    signal_genres: "\u985E\u578B"
  },
  viewer: {
    hint: "\u65B9\u5411\u9375\u5207\u63DB\u622A\u5716\uFF0C0 \u91CD\u8A2D\u7E2E\u653E\uFF0CEsc \u95DC\u9589\u3002",
    open_original: "\u958B\u555F\u539F\u5716",
    reset: "\u91CD\u8A2D\u7E2E\u653E",
    close: "\u95DC\u9589\u6AA2\u8996\u5668",
    prev: "\u4E0A\u4E00\u5F35\u622A\u5716",
    next: "\u4E0B\u4E00\u5F35\u622A\u5716",
    go_to: "\u622A\u5716 {index}"
  },
  play: {
    title: "\u73A9\u4EC0\u9EBC",
    body: "\u4F86\u81EA\u4F60\u7684\u5F85\u73A9\u6E05\u55AE\u548C\u9858\u671B\u6E05\u55AE\u7684\u5EFA\u8B70\u3002",
    empty: "\u66AB\u7121\u5EFA\u8B70\u2014\u2014\u5C07\u904A\u6232\u52A0\u5165\u5F85\u73A9\u6E05\u55AE\u6216\u9858\u671B\u6E05\u55AE\u3002",
    another: "\u63DB\u4E00\u6279",
    close: "\u95DC\u9589",
    reason_series_played: "\u66F4\u591A\u4F86\u81EA {title}",
    reason_series_planned: "\u4F60\u8A08\u756B\u73A9 {title}",
    reason_series_dropped: "\u4F60\u653E\u68C4\u4E86 {title}",
    reason_wishlist: "\u5728\u4F60\u7684\u9858\u671B\u6E05\u55AE\u4E2D",
    reason_new_series: "\u5168\u65B0\u9AD4\u9A57"
  }
};

// desktop/src/i18n.js
var BUNDLES = { ar: ar_default, de: de_default, en: en_default, es: es_default, fr: fr_default, it: it_default, ja: ja_default, ko: ko_default, pt: pt_default, ru: ru_default, tr: tr_default, uk: uk_default, zh: zh_default, "zh-hant": zh_hant_default };
var RTL_LOCALES = /* @__PURE__ */ new Set(["ar", "fa", "he", "ur"]);
function isRtlLocale(locale) {
  if (typeof locale !== "string") return false;
  return RTL_LOCALES.has(locale.trim().toLowerCase().split(/[-_]/)[0]);
}
var PLACEHOLDER = /\{(\w+)\}/g;
function format(template, params = {}) {
  if (typeof template !== "string") return "";
  return template.replace(
    PLACEHOLDER,
    (match, name) => Object.hasOwn(params, name) ? String(params[name]) : match
  );
}

// desktop/src/lib/styles.js
var STYLE_ID = "hermes-backloggd-styles";
function injectStyles(doc, css, id = STYLE_ID) {
  if (!doc || !doc.head || typeof doc.createElement !== "function" || !css) {
    return () => {
    };
  }
  let element = typeof doc.getElementById === "function" ? doc.getElementById(id) : null;
  if (!element) {
    element = doc.createElement("style");
    element.id = id;
    doc.head.append(element);
  }
  element.textContent = css;
  return () => {
    element.remove();
  };
}

// desktop/src/pages/App.js
import {
  Badge as Badge10,
  Button as Button12,
  Codicon as Codicon8,
  DropdownMenu as DropdownMenu2,
  DropdownMenuContent as DropdownMenuContent2,
  DropdownMenuItem as DropdownMenuItem2,
  DropdownMenuSeparator,
  DropdownMenuTrigger as DropdownMenuTrigger2,
  ErrorState as ErrorState3,
  SegmentedControl as SegmentedControl2,
  Skeleton as Skeleton9,
  Tip as Tip2,
  host as host5,
  pluginSettingsHref,
  queryClient,
  useI18n,
  usePluginI18n as usePluginI18n4,
  useQuery as useQuery4
} from "@hermes/plugin-sdk";
import { useCallback as useCallback5, useEffect as useEffect6, useRef as useRef5, useState as useState6 } from "react";
import { jsx as jsx28, jsxs as jsxs24 } from "react/jsx-runtime";

// desktop/src/components/ErrorBoundary.js
import { Button, ErrorState } from "@hermes/plugin-sdk";
import { Component } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var ErrorBoundary = class extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
    this.reset = this.reset.bind(this);
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  reset() {
    this.setState({ error: null });
  }
  render() {
    if (!this.state.error) return this.props.children;
    const { onBack, t } = this.props;
    return jsx(ErrorState, {
      title: t("app.error_title"),
      description: t("errors.unknown"),
      children: jsxs("div", {
        className: "hg-row hg-row--wrap",
        children: [
          jsx(Button, {
            variant: "secondary",
            size: "sm",
            onClick: this.reset,
            children: t("app.retry")
          }),
          onBack ? jsx(Button, {
            variant: "ghost",
            size: "sm",
            onClick: onBack,
            children: t("onboarding.back")
          }) : null
        ]
      })
    });
  }
};

// desktop/src/components/PageHeader.js
import * as sdk from "@hermes/plugin-sdk";
import { jsx as jsx2 } from "react/jsx-runtime";
function PageHeader({ children, id = "hermes-backloggd:page-header" }) {
  const Host = sdk.WorkspacePageHeaderControl;
  if (!Host) {
    return jsx2("div", { className: "hg-page-header hg-page-header--inline", children });
  }
  return jsx2(Host, { id, children: jsx2("div", { className: "hg-page-header", children }) });
}

// desktop/src/components/PlayDialog.js
import {
  Badge,
  Button as Button2,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Skeleton
} from "@hermes/plugin-sdk";
import { jsx as jsx4, jsxs as jsxs2 } from "react/jsx-runtime";

// desktop/src/components/Cover.js
import { useEffect, useRef, useState } from "react";
import { jsx as jsx3 } from "react/jsx-runtime";
function Cover({ alt = "", className, fallback, fallbackClassName, priority = false, src }) {
  const [status, setStatus] = useState(src ? "loading" : "error");
  const imgRef = useRef(null);
  useEffect(() => {
    setStatus(src ? "loading" : "error");
  }, [src]);
  useEffect(() => {
    const settled = imageStatus(imgRef.current);
    if (settled) setStatus(settled);
  });
  if (!src || status === "error") {
    return jsx3("span", {
      className: join(fallbackClassName, "hg-cover-fallback"),
      "aria-hidden": "true",
      children: fallback
    });
  }
  return jsx3("img", {
    ref: imgRef,
    src,
    alt,
    className: join(className, "hg-cover", status === "loaded" && "hg-cover--loaded"),
    decoding: "async",
    loading: priority ? "eager" : "lazy",
    fetchPriority: priority ? "high" : void 0,
    onError: () => setStatus("error"),
    onLoad: () => setStatus("loaded")
  });
}
function imageStatus(node) {
  if (!node?.complete) return null;
  return node.naturalWidth > 0 ? "loaded" : "error";
}
function join(...parts) {
  return parts.filter(Boolean).join(" ");
}

// desktop/src/lib/suggest.js
function reasonLabel(reason, t) {
  const code = typeof reason === "string" ? reason : reason?.code;
  if (!code) return "";
  const key = `play.reason_${code}`;
  const text = t(key);
  if (!text || text === key) return "";
  return format(text, reason?.params ?? {});
}

// desktop/src/components/PlayDialog.js
function PlayDialog({ error, items, loading, onAnother, onClose, onOpen, t }) {
  return jsx4(Dialog, {
    open: true,
    onOpenChange: (open) => {
      if (!open) onClose?.();
    },
    children: jsxs2(DialogContent, {
      className: "hg-dialog",
      children: [
        jsxs2(DialogHeader, {
          children: [
            jsx4(DialogTitle, { children: t("play.title") }),
            jsx4(DialogDescription, { children: t("play.body") })
          ]
        }),
        body(),
        jsxs2(DialogFooter, {
          children: [
            jsx4(Button2, {
              variant: "secondary",
              size: "sm",
              onClick: onAnother,
              disabled: loading,
              children: t("play.another")
            }),
            jsx4(Button2, {
              variant: "ghost",
              size: "sm",
              onClick: onClose,
              children: t("play.close")
            })
          ]
        })
      ]
    })
  });
  function body() {
    if (loading) return jsx4(Skeleton, { style: { height: "180px" } });
    if (error) return jsx4("p", { className: "hg-note", children: t("errors.unknown") });
    if (!items?.length) return jsx4("p", { className: "hg-note", children: t("play.empty") });
    return jsx4("div", {
      className: "hg-dialog__list",
      children: items.map((item) => {
        const reasons = (item.reasons ?? []).map((reason) => reasonLabel(reason, t)).filter(Boolean);
        return jsxs2(
          "button",
          {
            type: "button",
            className: "hg-choice",
            onClick: () => onOpen?.(item),
            children: [
              jsx4(Cover, {
                className: "hg-choice__cover",
                fallbackClassName: "hg-choice__cover",
                src: item.cover
              }),
              jsxs2("span", {
                className: "hg-grow",
                children: [
                  jsxs2("span", {
                    className: "hg-choice__title",
                    children: [
                      item.title,
                      item.rating !== null && item.rating !== void 0 ? jsx4(Badge, {
                        variant: "secondary",
                        children: t("library.card_rating", { value: item.rating })
                      }) : null
                    ]
                  }),
                  reasons.length ? jsx4("span", { className: "hg-choice__meta", children: reasons.join(" \xB7 ") }) : null
                ]
              })
            ]
          },
          item.slug
        );
      })
    });
  }
}

// desktop/src/components/SyncBanner.js
import { Button as Button3, Loader } from "@hermes/plugin-sdk";
import { jsx as jsx5, jsxs as jsxs3 } from "react/jsx-runtime";

// desktop/src/lib/time.js
var MINUTE = 6e4;
var HOUR = 60 * MINUTE;
var DAY = 24 * HOUR;
function ageText(iso, now = Date.now(), locale = "en") {
  if (!iso) return "";
  const then = Date.parse(iso);
  if (Number.isNaN(then)) return "";
  const elapsed = Math.max(0, now - then);
  const [value, unit] = elapsed < HOUR ? [Math.round(elapsed / MINUTE), "minute"] : elapsed < DAY ? [Math.round(elapsed / HOUR), "hour"] : [Math.round(elapsed / DAY), "day"];
  return new Intl.RelativeTimeFormat(locale, { numeric: "auto", style: "short" }).format(
    -value,
    unit
  );
}

// desktop/src/components/SyncBanner.js
function SyncBanner({
  locale = "en",
  phase,
  running,
  stale,
  syncedAt,
  onCancel,
  onRefresh,
  t
}) {
  if (running) {
    const label2 = phase ? format(t("library.sync_progress"), { phase }) : t("library.sync_running");
    return jsxs3("div", {
      role: "status",
      "aria-live": "polite",
      className: "hg-banner",
      children: [
        jsx5(Loader, { className: "hg-banner__loader", label: label2 }),
        jsx5("span", { className: "hg-banner__text", children: label2 }),
        jsx5("span", { className: "hg-progress", "aria-hidden": "true" }),
        jsx5(Button3, {
          variant: "ghost",
          size: "xs",
          onClick: onRefresh,
          children: t("library.refresh")
        }),
        onCancel ? jsx5(Button3, {
          variant: "ghost",
          size: "xs",
          onClick: onCancel,
          children: t("library.cancel_sync")
        }) : null
      ]
    });
  }
  if (!stale) return null;
  const age = ageText(syncedAt, Date.now(), locale);
  const label = age ? format(t("library.stale"), { when: age }) : t("library.stale_unknown");
  return jsxs3("div", {
    role: "status",
    className: "hg-banner hg-banner--stale",
    children: [
      jsx5("span", { className: "hg-banner__dot", "aria-hidden": "true" }),
      jsx5("span", { className: "hg-banner__text", children: label }),
      jsx5(Button3, {
        variant: "ghost",
        size: "xs",
        onClick: onRefresh,
        children: t("library.refresh")
      })
    ]
  });
}

// desktop/src/lib/focus.js
var SAFE_ID = /^[\w-]+$/;
function focusId(node) {
  const id = node?.getAttribute?.("data-focus-id");
  return typeof id === "string" ? id : "";
}
function restoreFocus(doc, id, { timeout = 2e3, schedule = defaultSchedule, now = Date.now } = {}) {
  if (!id || !SAFE_ID.test(id) || typeof doc?.querySelector !== "function") return () => {
  };
  const deadline = now() + timeout;
  let cancelled = false;
  const step = () => {
    if (cancelled) return;
    const target = doc.querySelector(`[data-focus-id="${id}"]`);
    if (target && typeof target.focus === "function") {
      target.focus();
      return;
    }
    if (now() >= deadline) return;
    schedule(step);
  };
  schedule(step);
  return () => {
    cancelled = true;
  };
}
function defaultSchedule(fn) {
  if (typeof globalThis.requestAnimationFrame === "function") {
    globalThis.requestAnimationFrame(() => fn());
  } else {
    setTimeout(fn, 16);
  }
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
  let code = typeof error === "string" ? error : error?.code || error?.body?.error;
  if (code && typeof code === "object") code = code.code;
  if (typeof code !== "string" || !code) code = "unknown";
  const key = `errors.${code}`;
  const text = t(key);
  return !text || text === key ? t("errors.unknown") : text;
}

// desktop/src/lib/prefs.js
var KEY = "hermes-backloggd.prefs";
var TAB_KEY = "hermes-backloggd.tab";
var TABS = /* @__PURE__ */ new Set(["library", "stats"]);
function defaultFilters(config) {
  const appearance = config?.appearance ?? {};
  const size = Number(appearance.pageSize);
  const section = appearance.defaultSection ?? "all";
  return {
    section,
    rating: null,
    favorites: false,
    q: "",
    sort: appearance.defaultSort ?? "played",
    view: appearance.defaultView ?? "grid",
    limit: Number.isFinite(size) && size > 0 ? size : 48,
    offset: 0,
    seed: 0
  };
}
function readRaw(storage, key = KEY) {
  try {
    if (typeof storage?.getItem === "function") return storage.getItem(key);
    if (typeof storage?.get === "function") return storage.get(key);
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
function clearPrefs(storage, keys = []) {
  const current = loadPrefs(storage);
  const next = { ...current };
  try {
    for (const key of keys) delete next[key];
    if (typeof storage?.setItem === "function") storage.setItem(KEY, JSON.stringify(next));
    else if (typeof storage?.set === "function") storage.set(KEY, next);
  } catch {
  }
  return next;
}
function savePrefs(storage, prefs) {
  const payload = { view: prefs.view, limit: prefs.limit, sort: prefs.sort };
  try {
    if (typeof storage?.setItem === "function") storage.setItem(KEY, JSON.stringify(payload));
    else if (typeof storage?.set === "function") storage.set(KEY, payload);
  } catch {
  }
  return payload;
}
function loadTab(storage) {
  const raw = readRaw(storage, TAB_KEY);
  const value = typeof raw === "string" ? raw : raw?.tab;
  return TABS.has(value) ? value : "library";
}
function saveTab(storage, tab) {
  if (!TABS.has(tab)) return tab;
  try {
    if (typeof storage?.setItem === "function") storage.setItem(TAB_KEY, tab);
    else if (typeof storage?.set === "function") storage.set(TAB_KEY, tab);
  } catch {
  }
  return tab;
}

// desktop/src/lib/sync.js
var HOUR2 = 36e5;
var CADENCE = { "6h": 6, daily: 24, weekly: 168 };
function autoSyncDue(config, health, now = Date.now()) {
  const hours = CADENCE[config?.data?.autoSync ?? "daily"];
  if (!hours || !health?.has_library) return false;
  const then = Date.parse(health?.synced_at ?? "");
  if (Number.isNaN(then)) return false;
  return now - then > hours * HOUR2;
}
function syncKey(status) {
  if (!status || status.running) return "";
  return typeof status.finished_at === "string" ? status.finished_at : "";
}

// desktop/src/lib/ui.js
var FALLBACK = {
  "nav.games": "Games",
  "palette.open": "Games: open library",
  "palette.suggest": "Games: what to play",
  "palette.sync": "Games: sync now",
  "palette.settings": "Games: settings",
  "composer.games": "Games",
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
  "library.cancel_sync": "Cancel sync",
  "play.title": "What to play",
  "play.body": "Suggestions from your backlog and wishlist.",
  "play.empty": "Nothing to suggest yet \u2014 add games to your backlog or wishlist.",
  "play.another": "Try another",
  "play.close": "Close",
  "play.reason_series_played": "More from {title}",
  "play.reason_series_planned": "You plan to play {title}",
  "play.reason_series_dropped": "You dropped {title}",
  "play.reason_wishlist": "On your wishlist",
  "play.reason_new_series": "Something new",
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
  "similar.signal_series": "Series",
  "similar.signal_title": "Title",
  "similar.signal_tags": "Tags",
  "similar.signal_genres": "Genres",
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
  "stats.all_hidden": "Every statistics card is hidden. Turn some back on in Settings \u2192 Statistics.",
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
  "settings.language_auto": "Match the app language",
  "settings.library": "Library",
  "settings.stats": "Statistics",
  "settings.group_layout": "Layout",
  "settings.group_cards": "Cards",
  "settings.group_sidebar": "Sidebar",
  "settings.group_defaults": "Defaults",
  "settings.group_block_details": "Inside the blocks",
  "settings.group_limits": "Limits",
  "settings.card_radius": "Card corners",
  "settings.cover_radius": "Cover corners",
  "settings.cover_ratio": "Cover shape",
  "settings.cover_poster": "Poster",
  "settings.cover_square": "Square",
  "settings.cover_wide": "Wide",
  "settings.show_title": "Show titles",
  "settings.show_rating": "Show your rating",
  "settings.show_favorite": "Show the favorite star",
  "settings.show_status": "Show status badges",
  "settings.show_community": "Show community rating",
  "settings.show_counts": "Show counts next to sections",
  "settings.hide_empty": "Hide sections with no games",
  "settings.sections_title": "Sections",
  "settings.sections_hint": "Show or hide a section and change its order. \u201CAll games\u201D always stays first.",
  "settings.default_section": "Section when the library opens",
  "settings.defaults_hint": "Applies the next time the library opens. The toolbar keeps its own choice on this device.",
  "settings.move_up": "Move up",
  "settings.move_down": "Move down",
  "settings.show_section": "Show section",
  "settings.hide_section": "Hide section",
  "settings.steam_reviews": "Steam review score",
  "settings.steam_tags": "Steam tags and genres",
  "settings.steam_description": "Steam description",
  "settings.meta_genres": "Genres",
  "settings.meta_distribution": "Rating distribution",
  "settings.similar_played": "Show games you have already played",
  "settings.series_limit": "Series entries shown (0 = all)",
  "settings.stats_tiles": "Summary tiles",
  "settings.stats_top_count": "Top-rated games shown",
  "settings.stats_genre_count": "Genres shown",
  "settings.stats_year_count": "Release years shown",
  "settings.stats_series_count": "Series rows shown",
  "settings.request_delay": "Delay between requests (ms)",
  "settings.max_pages": "Maximum list pages per sync",
  "errors.validation_error": "Check the \u201C{field}\u201D field.",
  "errors.game_ambiguous": "Several games match \u201C{query}\u201D: {names}. Use a more specific title or slug.",
  "errors.storage_error": "Could not read or write plugin data. Check disk space, permissions and the data folder.",
  "chat.help": "/games \u2014 library summary\n/games help \u2014 this help\n/games status \u2014 sync state and account\n/games setup <user> \u2014 connect a profile and sync\n/games sync \u2014 start a sync\n/games lang <code> \u2014 set the chat language\n/games top [N] \u2014 highest-rated games\n/games suggest [N] \u2014 what to play next\n/games playing|backlog|wishlist|completed|dropped \u2014 list a section\n/games <text> \u2014 search your library"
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
import { Badge as Badge6, Button as Button7, Codicon as Codicon2, Tip, host as host2, usePluginI18n, useQuery } from "@hermes/plugin-sdk";
import { useCallback as useCallback2, useState as useState3 } from "react";
import { jsx as jsx14, jsxs as jsxs10 } from "react/jsx-runtime";

// desktop/src/components/ErrorView.js
import { Button as Button4, ErrorState as ErrorState2 } from "@hermes/plugin-sdk";
import { jsx as jsx6 } from "react/jsx-runtime";
function ErrorView({ error, onRetry, t, titleKey = "library.error_title" }) {
  return jsx6("div", {
    className: "hg-empty",
    children: jsx6(ErrorState2, {
      title: t(titleKey),
      description: errorText(t, error),
      children: onRetry ? jsx6(Button4, { onClick: onRetry, children: t("app.retry") }) : null
    })
  });
}

// desktop/src/components/ScreenshotViewer.js
import {
  Button as Button5,
  Codicon,
  Dialog as Dialog2,
  DialogContent as DialogContent2,
  DialogDescription as DialogDescription2,
  DialogTitle as DialogTitle2
} from "@hermes/plugin-sdk";
import { useCallback, useEffect as useEffect2, useRef as useRef2, useState as useState2 } from "react";
import { jsx as jsx7, jsxs as jsxs4 } from "react/jsx-runtime";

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
  const [zoom, setZoom] = useState2(1);
  const [offset, setOffset] = useState2({ x: 0, y: 0 });
  const drag = useRef2(null);
  const frame = useRef2(null);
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
  useEffect2(() => {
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
  return jsx7(Dialog2, {
    open: true,
    onOpenChange: (open) => {
      if (!open) onClose();
    },
    children: jsxs4(DialogContent2, {
      className: "hg-viewer",
      children: [
        jsx7(DialogTitle2, {
          className: "hg-visually-hidden",
          children: shot.alt ?? t("blocks.screenshots")
        }),
        jsx7(DialogDescription2, {
          className: "hg-visually-hidden",
          children: t("viewer.hint")
        }),
        jsxs4("div", {
          ref: frame,
          className: "hg-viewer__frame",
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
          style: { cursor: zoom > 1 ? "grab" : "zoom-in" },
          children: [
            jsx7("div", {
              className: "hg-viewer__image",
              children: jsx7("img", {
                src: shot.full,
                alt: shot.alt ?? "",
                draggable: false,
                style: {
                  transform: transformed,
                  transition: drag.current ? "none" : "transform 90ms ease-out"
                }
              })
            }),
            jsxs4("div", {
              className: "hg-viewer__tools",
              children: [
                jsx7(Button5, {
                  variant: "secondary",
                  size: "icon-xs",
                  "aria-label": t("viewer.open_original"),
                  onClick: () => {
                    const opened = ctx?.os?.openExternal?.(shot.full);
                    if (opened === void 0)
                      window.open(shot.full, "_blank", "noopener,noreferrer");
                  },
                  children: jsx7(Codicon, { name: "link-external" })
                }),
                jsx7(Button5, {
                  variant: "secondary",
                  size: "icon-xs",
                  "aria-label": t("viewer.reset"),
                  onClick: reset,
                  children: jsx7(Codicon, { name: "screen-normal" })
                }),
                jsx7(Button5, {
                  variant: "secondary",
                  size: "icon-xs",
                  "aria-label": t("viewer.close"),
                  onClick: onClose,
                  children: jsx7(Codicon, { name: "close" })
                })
              ]
            }),
            jsx7(Button5, {
              variant: "secondary",
              size: "icon-sm",
              "aria-label": t("viewer.prev"),
              onClick: () => go(-1),
              className: "hg-viewer__nav hg-viewer__nav--prev",
              children: jsx7(Codicon, { name: "chevron-left" })
            }),
            jsx7(Button5, {
              variant: "secondary",
              size: "icon-sm",
              "aria-label": t("viewer.next"),
              onClick: () => go(1),
              className: "hg-viewer__nav hg-viewer__nav--next",
              children: jsx7(Codicon, { name: "chevron-right" })
            })
          ]
        }),
        jsx7("div", {
          role: "list",
          "aria-label": t("blocks.screenshots"),
          className: "hg-viewer__thumbs",
          children: shots.map(
            (item, i) => jsx7(
              "button",
              {
                type: "button",
                role: "listitem",
                "aria-current": i === index,
                "aria-label": t("viewer.go_to", { index: i + 1 }),
                className: "hg-viewer__thumb",
                onClick: () => {
                  onIndex(i);
                  reset();
                },
                children: jsx7("img", {
                  src: item.thumbnail,
                  alt: "",
                  loading: "lazy",
                  className: "hg-viewer__thumb-img"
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
import { Skeleton as Skeleton3 } from "@hermes/plugin-sdk";
import { jsx as jsx9, jsxs as jsxs6 } from "react/jsx-runtime";

// desktop/src/lib/hltb.js
var HLTB_ROWS = [
  ["main", "hltb.main"],
  ["main_extra", "hltb.main_extra"],
  ["completionist", "hltb.completionist"]
];
function hltbCells(data) {
  if (!data) return [];
  return HLTB_ROWS.filter(([key]) => Number(data[key]) > 0).map(([key, labelKey]) => ({
    key,
    labelKey,
    hours: Number(data[key])
  }));
}

// desktop/src/components/blocks/MetaBlock.js
import { Badge as Badge2, Skeleton as Skeleton2 } from "@hermes/plugin-sdk";
import { jsx as jsx8, jsxs as jsxs5 } from "react/jsx-runtime";

// desktop/src/lib/options.js
var PAGE_SIZES = [12, 24, 36, 48, 72, 96, 120];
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
var SETTINGS_SECTIONS = ["account", "library", "game", "stats", "prices", "data", "about"];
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
var CARD_KEYS = ["title", "rating", "favorite", "status", "community"];
var BLOCK_DETAIL_KEYS = [
  "steamReviews",
  "steamTags",
  "steamDescription",
  "metaGenres",
  "metaDistribution",
  "similarPlayed"
];
var STATS_CARD_IDS = [
  "tiles",
  "partition",
  "bands",
  "histogram",
  "genres",
  "lengths",
  "years",
  "series",
  "top",
  "recent",
  "dropped"
];
var COVER_RATIOS = ["poster", "square", "wide"];
var PRESET_IDS = ["default", "compact", "large", "quiet", "custom"];
var AUTO_SYNC = ["off", "6h", "daily", "weekly"];
var SUGGEST_SOURCES = ["backlog", "wishlist", "both"];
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
function blockDetails(config) {
  const stored = config?.blocks?.details ?? {};
  return Object.fromEntries(BLOCK_DETAIL_KEYS.map((key) => [key, stored[key] !== false]));
}
function queryBlocks(blocks) {
  return {
    meta: blocks.includes("backloggd"),
    hltb: blocks.includes("hltb"),
    steam: blocks.includes("steam"),
    similar: blocks.includes("similar")
  };
}
function distributionBars(meta) {
  const rows = Array.isArray(meta?.distribution) ? meta.distribution : [];
  const declared = Number(meta?.rating_count);
  const total = Number.isFinite(declared) && declared > 0 ? declared : rows.reduce((sum, row) => sum + (Number(row?.count ?? row?.value) || 0), 0);
  return rows.map((row) => {
    const count = Number(row?.count ?? row?.value ?? 0) || 0;
    const given = Number(row?.share ?? row?.percent);
    const share = Number.isFinite(given) ? given : total > 0 ? Math.round(count / total * 100) : 0;
    return { label: Number(row?.stars ?? row?.rating ?? row?.score ?? 0), count, share };
  });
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
var SIGNALS = ["series", "title", "tags", "genres"];
function signalChips(signals, t) {
  if (!signals || typeof signals !== "object" || Array.isArray(signals)) return [];
  const chips = [];
  for (const key of SIGNALS) {
    const value = signals[key];
    if (value === false || value === null || value === void 0) continue;
    const label = t(`similar.signal_${key}`);
    if (typeof value === "number") {
      if (!Number.isFinite(value) || value <= 0) continue;
      chips.push(`${label} ${Math.round(value * 100)}%`);
    } else {
      chips.push(label);
    }
  }
  return chips;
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

// desktop/src/components/blocks/MetaBlock.js
function MetaBlock({ error, loading, meta, showDistribution = true, showGenres = true, t }) {
  if (loading) return jsx8(Skeleton2, { style: { height: "64px" } });
  if (error) return jsx8(Note, { text: t("errors.meta_unavailable") });
  if (!meta) return jsx8(Note, { text: t("game.no_meta") });
  const distribution = distributionBars(meta);
  const head = meta.community_rating || meta.year || meta.plays ? jsxs5("div", {
    className: "hg-meta__head",
    children: [
      meta.community_rating ? jsx8("span", {
        className: "hg-meta__rating",
        children: t("game.community", {
          value: meta.community_rating,
          count: meta.rating_count ?? 0
        })
      }) : null,
      meta.year ? jsx8("span", { className: "hg-note", children: t("game.year", { year: meta.year }) }) : null,
      meta.plays ? jsx8("span", {
        className: "hg-note",
        children: t("game.plays", { count: meta.plays })
      }) : null
    ]
  }) : null;
  return jsxs5("div", {
    className: "hg-stack hg-stack--sm",
    children: [
      head,
      showGenres && meta.genres?.length ? jsx8("div", {
        className: "hg-chips",
        children: meta.genres.map(
          (genre) => jsx8(Badge2, { variant: "outline", children: genre }, genre)
        )
      }) : null,
      showDistribution && distribution.length ? jsx8("div", {
        className: "hg-meta__distribution",
        children: distribution.map(bar)
      }) : null
    ]
  });
}
function bar(item, index) {
  const width = `${Math.max(0, Math.min(100, item.share))}%`;
  return jsxs5(
    "div",
    {
      className: "hg-bar",
      children: [
        jsx8("span", { className: "hg-bar__label", children: item.label }),
        jsx8("div", {
          className: "hg-bar__track",
          children: jsx8("div", { className: "hg-bar__fill", style: { width } })
        }),
        jsx8("span", { className: "hg-bar__value", children: item.count })
      ]
    },
    index
  );
}
function Note({ text }) {
  return jsx8("p", { className: "hg-note", children: text });
}

// desktop/src/components/blocks/HltbBlock.js
function HltbBlock({ data, error, loading, t }) {
  if (loading) return jsx9(Skeleton3, { style: { height: "64px" } });
  if (error) return jsx9(Note, { text: t("errors.hltb_unavailable") });
  const cells = hltbCells(data);
  if (!cells.length) return jsx9(Note, { text: t("hltb.empty") });
  return jsxs6("div", {
    className: "hg-stack hg-stack--sm",
    children: [
      jsx9("div", {
        className: "hg-hltb__grid",
        children: cells.map(
          (cell) => jsxs6(
            "div",
            {
              className: "hg-metric",
              children: [
                jsx9("span", {
                  className: "hg-metric__value",
                  children: t("hltb.hours", { hours: cell.hours })
                }),
                jsx9("span", { className: "hg-metric__label", children: t(cell.labelKey) })
              ]
            },
            cell.key
          )
        )
      }),
      data.matched ? jsx9("div", {
        className: "hg-note",
        children: `${data.matched} \xB7 ${Math.round((data.match ?? 0) * 100)}%`
      }) : null
    ]
  });
}

// desktop/src/components/blocks/ScreenshotsBlock.js
import { Skeleton as Skeleton4, host } from "@hermes/plugin-sdk";
import { jsx as jsx10 } from "react/jsx-runtime";
function ScreenshotsBlock({ error, loading, onOpenShot, screenshots, t }) {
  if (loading) return jsx10(Skeleton4, { style: { height: "160px" } });
  if (error) return jsx10(Note, { text: t("errors.steam_unavailable") });
  if (!screenshots?.length) return null;
  return jsx10("div", {
    className: "hg-shots",
    children: screenshots.slice(0, 6).map(
      (shot, index) => jsx10(
        "button",
        {
          type: "button",
          className: "hg-shot-button",
          "aria-label": `${t("blocks.screenshots")} ${index + 1}`,
          onClick: () => onOpenShot ? onOpenShot(index) : host.openExternal(shot.full),
          children: jsx10("img", {
            src: shot.thumbnail,
            alt: "",
            loading: "lazy",
            className: "hg-shot"
          })
        },
        index
      )
    )
  });
}

// desktop/src/components/blocks/SeriesBlock.js
import { Badge as Badge3 } from "@hermes/plugin-sdk";
import { jsx as jsx11, jsxs as jsxs7 } from "react/jsx-runtime";
function SeriesBlock({ items, limit = 0, onOpen, t }) {
  if (!items?.length) return jsx11(Note, { text: t("similar.empty") });
  const shown = limit > 0 ? items.slice(0, limit) : items;
  return jsx11("div", {
    className: "hg-stack hg-stack--xs",
    children: shown.map(
      (game, index) => jsxs7(
        "button",
        {
          type: "button",
          className: "hg-series-row",
          onClick: () => onOpen?.(game),
          children: [
            jsx11("span", { className: "hg-series-row__index", children: index + 1 }),
            jsx11(Cover, {
              className: "hg-series-row__cover",
              fallbackClassName: "hg-series-row__cover",
              src: game.cover
            }),
            jsx11("span", { className: "hg-grow", children: game.title }),
            game.rating !== null && game.rating !== void 0 ? jsx11(Badge3, { variant: "secondary", children: `${game.rating}/10` }) : null
          ]
        },
        game.slug
      )
    )
  });
}

// desktop/src/components/blocks/SimilarBlock.js
import { Badge as Badge4, Skeleton as Skeleton5 } from "@hermes/plugin-sdk";
import { jsx as jsx12, jsxs as jsxs8 } from "react/jsx-runtime";
function SimilarBlock({ error, items, loading, onOpen, showPlayed = true, t }) {
  if (loading) return jsx12(Skeleton5, { style: { height: "96px" } });
  if (error) return jsx12(Note, { text: t("errors.unknown") });
  if (!items?.length) return jsx12(Note, { text: t("similar.empty") });
  const groups = similarGroups(items);
  const played = showPlayed ? groups.played : [];
  if (!groups.fresh.length && !played.length) return jsx12(Note, { text: t("similar.empty") });
  return jsxs8("div", {
    className: "hg-stack hg-stack--sm",
    children: [group(t("similar.fresh"), groups.fresh), group(t("similar.played"), played)]
  });
  function group(label, list) {
    if (!list.length) return null;
    return jsxs8("div", {
      className: "hg-stack hg-stack--xs hg-similar__group",
      children: [
        jsx12("div", { className: "hg-label", children: label }),
        jsx12("div", {
          className: "hg-similar__grid",
          children: list.map(
            (item) => jsxs8(
              "button",
              {
                type: "button",
                className: "hg-similar__card",
                onClick: () => onOpen?.(item),
                children: [
                  jsx12(Cover, {
                    className: "hg-similar__cover",
                    fallbackClassName: "hg-similar__cover",
                    src: item.cover
                  }),
                  jsxs8("span", {
                    className: "hg-grow hg-stack hg-stack--xs",
                    children: [
                      jsx12("span", { className: "hg-choice__title", children: item.title }),
                      jsxs8("span", {
                        className: "hg-chips",
                        children: signalChips(item.signals, t).map(
                          (chip) => jsx12(Badge4, { variant: "outline", children: chip }, chip)
                        )
                      })
                    ]
                  }),
                  jsx12("span", {
                    className: "hg-similar__score",
                    children: jsx12(Badge4, {
                      variant: "secondary",
                      children: t("similar.score", { score: item.score })
                    })
                  })
                ]
              },
              item.slug
            )
          )
        })
      ]
    });
  }
}

// desktop/src/components/blocks/SteamBlock.js
import { Badge as Badge5, Button as Button6, Skeleton as Skeleton6 } from "@hermes/plugin-sdk";
import { jsx as jsx13, jsxs as jsxs9 } from "react/jsx-runtime";
function SteamBlock({
  data,
  error,
  loading,
  locale,
  onRefine,
  showDescription = true,
  showMetacritic = true,
  showPrice = true,
  showReviews = true,
  showTags = true,
  t
}) {
  if (loading) return jsx13(Skeleton6, { style: { height: "120px" } });
  if (error) return jsx13(Note, { text: t("errors.steam_unavailable") });
  if (!data || !data.available) return jsx13(Note, { text: t("steam.empty") });
  const { native, converted } = priceParts(data, locale);
  const level = confidenceLabel(data.match);
  const reviews = data.reviews ?? {};
  const total = Number(reviews.total_reviews ?? 0);
  const positive = Number(reviews.total_positive ?? 0);
  const positiveShare = total ? Math.round(positive / total * 100) : 0;
  const priceContent = [
    showPrice ? data.price === 0 ? jsx13("span", { className: "hg-price__native", children: t("steam.free") }) : native ? jsx13("span", { className: "hg-price__native", children: native }) : null : null,
    showPrice && data.discount ? jsx13(Badge5, {
      variant: "secondary",
      children: t("steam.discount", { percent: data.discount })
    }) : null,
    converted ? jsx13("span", {
      className: "hg-note",
      children: t("steam.converted", {
        amount: converted,
        rate: data.fx.rate,
        date: data.fx.date,
        source: data.fx.source
      })
    }) : null
  ].filter(Boolean);
  return jsxs9("div", {
    className: "hg-stack hg-stack--sm",
    children: [
      jsxs9("div", {
        className: "hg-row hg-row--wrap",
        children: [
          jsx13("strong", { children: data.name }),
          jsx13(Badge5, { variant: "outline", children: t("steam.appid", { appid: data.appid }) }),
          jsx13(Badge5, {
            variant: "secondary",
            children: t("steam.region", { region: data.region })
          }),
          jsx13(Badge5, {
            variant: level === "high" ? "secondary" : "outline",
            title: t("steam.confidence", { level: t(`steam.confidence_${level}`) }),
            children: t(`steam.confidence_${level}`)
          })
        ]
      }),
      priceContent.length || showReviews && total ? jsxs9("div", {
        className: "hg-steam__top",
        children: [
          priceContent.length ? jsx13("div", {
            className: "hg-steam__price",
            children: jsx13("div", { className: "hg-price", children: priceContent })
          }) : null,
          showReviews && total ? jsx13("div", {
            className: "hg-steam__reviews",
            children: jsxs9("div", {
              className: "hg-meter",
              children: [
                jsx13("span", {
                  className: "hg-note",
                  children: t("steam.reviews", { percent: positiveShare, total })
                }),
                jsx13("div", {
                  className: "hg-meter__track",
                  role: "img",
                  "aria-label": t("steam.reviews", { percent: positiveShare, total }),
                  children: jsx13("div", {
                    className: "hg-meter__fill",
                    style: { width: `${positiveShare}%` }
                  })
                })
              ]
            })
          }) : null
        ]
      }) : null,
      jsx13("div", {
        className: "hg-steam__facts",
        children: [
          showMetacritic && data.metacritic ? jsx13("span", { children: t("steam.metacritic", { score: data.metacritic }) }) : null,
          data.release ? jsx13("span", { children: t("steam.release", { date: data.release }) }) : null,
          data.developer ? jsx13("span", { children: t("steam.developer", { name: data.developer }) }) : null,
          data.owners ? jsx13("span", { children: t("steam.owners", { range: data.owners }) }) : null,
          data.average_playtime ? jsx13("span", {
            children: t("steam.playtime", { hours: Math.round(data.average_playtime / 60) })
          }) : null
        ]
      }),
      showDescription && data.description ? jsx13("p", { className: "hg-note", children: data.description }) : null,
      showTags && (data.genres?.length || data.categories?.length || data.tags?.length) ? jsx13("div", {
        className: "hg-chips",
        children: [
          ...(data.genres ?? []).map(
            (item) => jsx13(Badge5, { variant: "outline", children: item }, `g:${item}`)
          ),
          ...(data.categories ?? []).map(
            (item) => jsx13(Badge5, { variant: "outline", children: item }, `c:${item}`)
          ),
          ...(data.tags ?? []).slice(0, 12).map((item) => jsx13(Badge5, { variant: "outline", children: item }, `t:${item}`))
        ]
      }) : null,
      onRefine ? jsx13(Button6, {
        variant: "ghost",
        size: "xs",
        onClick: onRefine,
        children: t("steam.refine")
      }) : null
    ]
  });
}

// desktop/src/lib/gameLayout.js
var SECTION_LAYOUT = [
  ["screenshots", "wide"],
  ["hltb", "narrow"],
  ["steam", "wide"],
  ["backloggd", "narrow"],
  ["similar", "wide"],
  ["series", "narrow"]
];
function gameSections(blocks, { hasScreenshots = true } = {}) {
  const enabled = new Set(blocks ?? []);
  const sections = [];
  for (const [id, span] of SECTION_LAYOUT) {
    if (id === "screenshots") {
      if (enabled.has("steam") && enabled.has("screenshots") && hasScreenshots) {
        sections.push({ id, span });
      }
      continue;
    }
    if (enabled.has(id)) sections.push({ id, span });
  }
  return sections;
}
function heroSummary({ meta, hltb, t }) {
  const facts = [];
  if (meta?.community_rating) {
    facts.push({
      id: "community",
      text: t("game.community", {
        value: meta.community_rating,
        count: meta.rating_count ?? 0
      })
    });
  }
  if (meta?.year) {
    facts.push({ id: "year", text: t("game.year", { year: meta.year }) });
  }
  if (Number(hltb?.main) > 0) {
    facts.push({
      id: "playtime",
      text: `${t("hltb.main")} \xB7 ${t("hltb.hours", { hours: Number(hltb.main) })}`
    });
  }
  return facts;
}

// desktop/src/pages/GamePage.js
function GamePage({ config, ctx, game, locale, onBack, onOpenGame }) {
  const t = makeT(usePluginI18n(ID));
  const api = getApi();
  const blocks = visibleBlocks(config);
  const details = blockDetails(config);
  const queries = queryBlocks(blocks);
  const seriesLimit = Number(config?.series?.limit ?? 0);
  const [shotIndex, setShotIndex] = useState3(null);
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
    enabled: queries.meta,
    staleTime: 10 * 6e4
  });
  const hltb = useQuery({
    queryKey: [ID, "game-hltb", row.title],
    queryFn: () => api.hltb([row.title]),
    enabled: queries.hltb,
    staleTime: 10 * 6e4
  });
  const steam = useQuery({
    queryKey: [ID, "game-steam", row.title],
    queryFn: () => api.steamGame(row.title),
    enabled: queries.steam,
    staleTime: 10 * 6e4
  });
  const similar = useQuery({
    queryKey: [ID, "game-similar", row.id],
    queryFn: () => api.similar(row.id),
    enabled: queries.similar,
    staleTime: 6e4
  });
  const hasScreenshots = steam.isPending ? true : Boolean(steam.data?.screenshots?.length);
  const sections = gameSections(blocks, { hasScreenshots });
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
  return jsxs10("div", {
    className: "hg-game-page",
    children: [
      header(),
      detail.error ? jsx14("div", {
        className: "hg-scroll hg-content",
        children: jsx14(ErrorView, {
          error: detail.error,
          onRetry: () => detail.refetch?.(),
          t,
          titleKey: "game.not_found"
        })
      }) : body(),
      shotIndex !== null && steam.data?.screenshots?.length ? jsx14(ScreenshotViewer, {
        ctx,
        index: shotIndex,
        onClose: () => setShotIndex(null),
        onIndex: setShotIndex,
        shots: steam.data.screenshots.map((shot) => ({ ...shot, alt: row.title })),
        t
      }) : null
    ]
  });
  function header() {
    return jsx14(PageHeader, {
      id: "hermes-backloggd:game-header",
      children: [
        jsx14(Button7, {
          variant: "ghost",
          size: "icon-xs",
          "aria-label": t("game.back"),
          onClick: onBack,
          children: jsx14(Codicon2, { name: "arrow-left" })
        }),
        jsx14("span", { className: "hg-page-header__title", children: row.title }),
        jsx14("div", { className: "hg-grow" }),
        row.url ? jsx14(Tip, {
          label: t("game.open"),
          children: jsx14(Button7, {
            variant: "ghost",
            size: "icon-xs",
            "aria-label": t("game.open"),
            onClick: () => host2.openExternal(row.url),
            children: jsx14(Codicon2, { name: "link-external" })
          })
        }) : null,
        jsx14(Tip, {
          label: t("game.copy"),
          children: jsx14(Button7, {
            variant: "ghost",
            size: "icon-xs",
            "aria-label": t("game.copy"),
            onClick: copyTitle,
            children: jsx14(Codicon2, { name: "copy" })
          })
        })
      ]
    });
  }
  function body() {
    return jsx14("div", {
      className: "hg-scroll",
      children: jsx14("div", {
        className: "hg-content",
        children: jsxs10("div", {
          className: "hg-game",
          children: [
            hero(),
            jsx14("div", {
              className: "hg-bento",
              children: sections.map(
                (item) => jsxs10(
                  "section",
                  {
                    className: `hg-section hg-section--${item.span}`,
                    children: [
                      jsx14("div", {
                        className: "hg-section__head",
                        children: jsx14("h3", {
                          className: "hg-label",
                          children: t(`blocks.${item.id}`)
                        })
                      }),
                      jsx14("div", {
                        className: "hg-panel",
                        children: jsx14(ErrorBoundary, { t, children: blockFor(item.id) })
                      })
                    ]
                  },
                  item.id
                )
              )
            })
          ]
        })
      })
    });
  }
  function hero() {
    const summary = heroSummary({
      meta: meta.data?.[row.slug],
      hltb: hltb.data?.[row.title],
      t
    });
    return jsxs10("section", {
      className: "hg-hero",
      children: [
        row.cover ? jsx14(Cover, {
          alt: row.title,
          priority: true,
          className: "hg-hero__cover",
          fallbackClassName: "hg-hero__cover",
          src: row.cover
        }) : jsx14("div", { className: "hg-hero__cover" }),
        jsxs10("div", {
          className: "hg-hero__main",
          children: [
            jsx14("h1", { className: "hg-hero__title", children: row.title }),
            jsxs10("div", {
              className: "hg-hero__facts",
              children: [
                ...(row.statuses ?? []).map(
                  (status) => jsx14(Badge6, { variant: "outline", children: t(`status.${status}`) }, status)
                ),
                row.rating !== null && row.rating !== void 0 ? jsxs10("span", {
                  className: "hg-hero__rating",
                  children: [
                    jsx14(Codicon2, { name: "star-full" }),
                    t("library.card_rating", { value: row.rating })
                  ]
                }) : null,
                row.favorite ? jsx14(Badge6, { variant: "secondary", children: t("library.favorite") }) : null
              ]
            }),
            row.franchise ? jsx14("div", { className: "hg-note", children: row.franchise }) : null,
            summary.length ? jsx14("div", {
              className: "hg-hero__summary",
              children: summary.map((item) => jsx14("span", { children: item.text }, item.id))
            }) : null
          ]
        })
      ]
    });
  }
  function blockFor(id) {
    if (id === "screenshots") {
      return jsx14(ScreenshotsBlock, {
        error: steam.error,
        loading: queries.steam && steam.isPending,
        onOpenShot: setShotIndex,
        screenshots: steam.data?.screenshots,
        t
      });
    }
    if (id === "steam") {
      return jsx14(SteamBlock, {
        data: steam.data,
        error: steam.error,
        loading: queries.steam && steam.isPending,
        locale,
        onRefine: refine,
        showDescription: details.steamDescription,
        showMetacritic: blocks.includes("metacritic"),
        showPrice: config?.prices?.showNative !== false,
        showReviews: details.steamReviews,
        showTags: details.steamTags,
        t
      });
    }
    if (id === "backloggd") {
      return jsx14(MetaBlock, {
        error: meta.error,
        loading: queries.meta && meta.isPending,
        meta: meta.data?.[row.slug],
        showDistribution: details.metaDistribution,
        showGenres: details.metaGenres,
        t
      });
    }
    if (id === "hltb") {
      return jsx14(HltbBlock, {
        data: hltb.data?.[row.title],
        error: hltb.error,
        loading: queries.hltb && hltb.isPending,
        t
      });
    }
    if (id === "similar") {
      return jsx14(SimilarBlock, {
        error: similar.error,
        items: similar.data?.items,
        loading: queries.similar && similar.isPending,
        onOpen: onOpenGame,
        showPlayed: details.similarPlayed,
        t
      });
    }
    if (id === "series") {
      return jsx14(SeriesBlock, {
        items: series,
        limit: seriesLimit,
        onOpen: onOpenGame,
        t
      });
    }
    return null;
  }
}

// desktop/src/pages/LibraryPage.js
import { usePluginI18n as usePluginI18n2, useQuery as useQuery2 } from "@hermes/plugin-sdk";
import { useCallback as useCallback3, useEffect as useEffect4, useLayoutEffect, useMemo, useRef as useRef4, useState as useState4 } from "react";
import { jsx as jsx21, jsxs as jsxs17 } from "react/jsx-runtime";

// desktop/src/components/EmptyLibrary.js
import { Button as Button8, EmptyState } from "@hermes/plugin-sdk";
import { jsx as jsx15, jsxs as jsxs11 } from "react/jsx-runtime";
function EmptyLibrary({ onClear, t, variant }) {
  const noMatch = variant === "no-match";
  return jsxs11("div", {
    className: "hg-empty",
    children: [
      jsx15(EmptyState, {
        title: noMatch ? t("library.no_match_title") : t("library.empty_title"),
        description: noMatch ? t("library.no_match_body") : t("library.empty_body")
      }),
      noMatch ? jsx15(Button8, {
        variant: "secondary",
        onClick: onClear,
        children: t("library.clear_filters")
      }) : null
    ]
  });
}

// desktop/src/components/FilterSidebar.js
import { Codicon as Codicon3 } from "@hermes/plugin-sdk";
import { jsx as jsx16, jsxs as jsxs12 } from "react/jsx-runtime";

// desktop/src/lib/filters.js
var SORTS = SORT_IDS;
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
  const size = Number.isFinite(limit) && limit > 0 ? limit : 48;
  const start = Number.isFinite(offset) && offset > 0 ? offset : 0;
  const from = Math.min(start + 1, total);
  return { from, to: Math.min(start + size, total), total };
}
function sectionOrder(config) {
  const order = config?.appearance?.sections?.order ?? [];
  const rest = SECTIONS.filter((id) => id !== "all");
  const ranked = [
    ...order.filter((id) => rest.includes(id)),
    ...rest.filter((id) => !order.includes(id))
  ];
  return [...new Set(ranked)];
}
function orderedSections(config, counts) {
  const hidden = new Set(config?.appearance?.sections?.hidden ?? []);
  let ids = ["all", ...sectionOrder(config).filter((id) => !hidden.has(id))];
  if (config?.appearance?.hideEmptySections && counts && counts.size) {
    ids = ids.filter((id) => id === "all" || counts.get(id) !== 0);
  }
  return ids;
}

// desktop/src/components/FilterSidebar.js
function FilterSidebar({ config, filters, onChange, sections, t }) {
  const counts = new Map((sections ?? []).map((item) => [item.id, item.count]));
  const showCounts = config?.appearance?.showSectionCounts !== false;
  return jsxs12("div", {
    className: "hg-sidebar",
    children: [
      jsx16("div", {
        className: "hg-rail__group",
        children: orderedSections(config, counts).map((id) => {
          const active = filters.section === id;
          const count = counts.get(id) ?? 0;
          return jsxs12(
            "button",
            {
              type: "button",
              "aria-pressed": active,
              className: "hg-rail-row",
              onClick: () => onChange({ section: id }),
              children: [
                jsx16("span", { children: t(`sections.${id}`) }),
                showCounts ? jsx16("span", { className: "hg-rail-row__count", children: count }) : null
              ]
            },
            id
          );
        })
      }),
      jsxs12("div", {
        className: "hg-rail__group",
        children: [
          jsx16("div", { className: "hg-label hg-rail__title", children: t("filters.rating") }),
          jsxs12("div", {
            className: "hg-pills",
            children: [
              ...Array.from({ length: 10 }, (_, index) => 10 - index).map(
                (value) => jsx16(
                  "button",
                  {
                    type: "button",
                    "aria-pressed": filters.rating === value,
                    className: "hg-pill",
                    onClick: () => onChange({ rating: filters.rating === value ? null : value }),
                    children: value
                  },
                  value
                )
              ),
              jsx16("button", {
                type: "button",
                "aria-pressed": filters.rating === NO_RATING,
                className: "hg-pill",
                onClick: () => onChange({ rating: filters.rating === NO_RATING ? null : NO_RATING }),
                children: t("filters.no_rating")
              })
            ]
          })
        ]
      }),
      jsxs12("button", {
        type: "button",
        "aria-pressed": filters.favorites,
        className: "hg-rail-row",
        onClick: () => onChange({ favorites: !filters.favorites }),
        children: [
          jsx16(Codicon3, { name: "star-full" }),
          jsx16("span", { children: t("filters.favorites") })
        ]
      })
    ]
  });
}

// desktop/src/components/GameCard.js
import { Badge as Badge7, Codicon as Codicon4, Skeleton as Skeleton7, host as host3 } from "@hermes/plugin-sdk";
import { jsx as jsx17, jsxs as jsxs13 } from "react/jsx-runtime";

// desktop/src/lib/rating.js
function ratingTone(rating) {
  if (rating === null || rating === void 0 || rating === "") return "hg-rating--none";
  const value = Number(rating);
  if (!Number.isFinite(value)) return "hg-rating--none";
  if (value >= 8) return "hg-rating--high";
  if (value >= 6) return "hg-rating--mid";
  return "hg-rating--low";
}

// desktop/src/components/GameCard.js
function statusLabel(game, t) {
  const first = game.statuses?.[0];
  return first ? t(`status.${first}`) : null;
}
function GameCard({ flags, game, meta, onOpen, priority = false, ratio = "poster", t }) {
  const community = meta?.[game.slug]?.community_rating;
  const open = () => onOpen ? onOpen(game) : host3.openExternal(game.url);
  const show = {
    title: flags?.title !== false,
    rating: flags?.rating !== false,
    favorite: flags?.favorite !== false,
    status: flags?.status !== false,
    community: flags?.community !== false
  };
  const status = show.status ? statusLabel(game, t) : null;
  const showCommunity = show.community && Boolean(community);
  return jsxs13("button", {
    type: "button",
    className: "hg-card",
    "data-focus-id": game.slug,
    onClick: open,
    title: game.title,
    children: [
      jsxs13("span", {
        className: `hg-card__poster hg-card__poster--${ratio}`,
        children: [
          jsx17(Cover, {
            className: "hg-card__img",
            fallback: game.title,
            fallbackClassName: "hg-card__fallback",
            priority,
            src: game.cover
          }),
          show.favorite && game.favorite ? jsx17("span", {
            className: "hg-card__fav",
            title: t("library.favorite"),
            children: jsx17(Codicon4, { name: "star-full" })
          }) : null,
          show.rating && game.rating !== null && game.rating !== void 0 ? jsx17("span", {
            className: `hg-card__rating ${ratingTone(game.rating)}`,
            children: t("library.card_rating", { value: game.rating })
          }) : null
        ]
      }),
      show.title ? jsx17("span", { className: "hg-card__title", children: game.title }) : null,
      status || showCommunity ? jsxs13("span", {
        className: "hg-card__badges",
        children: [
          status ? jsx17(Badge7, { variant: "secondary", children: status }) : null,
          showCommunity ? jsx17(Badge7, {
            variant: "outline",
            children: t("library.community", { value: community })
          }) : null
        ]
      }) : null
    ]
  });
}
function GameCardSkeleton() {
  return jsxs13("div", {
    className: "hg-card",
    children: [
      jsx17(Skeleton7, { className: "hg-skeleton hg-skeleton--poster" }),
      jsx17(Skeleton7, { className: "hg-skeleton hg-skeleton--line" })
    ]
  });
}

// desktop/src/components/GameRow.js
import { Badge as Badge8, Codicon as Codicon5, host as host4 } from "@hermes/plugin-sdk";
import { jsx as jsx18, jsxs as jsxs14 } from "react/jsx-runtime";
function GameRow({ flags, game, meta, onOpen, t }) {
  const community = meta?.[game.slug]?.community_rating;
  const open = () => onOpen ? onOpen(game) : host4.openExternal(game.url);
  const status = game.statuses?.[0];
  const show = {
    title: flags?.title !== false,
    rating: flags?.rating !== false,
    favorite: flags?.favorite !== false,
    status: flags?.status !== false,
    community: flags?.community !== false
  };
  const showStatus = show.status && Boolean(status);
  const showCommunity = show.community && Boolean(community);
  const showFavorite = show.favorite && Boolean(game.favorite);
  return jsxs14("button", {
    type: "button",
    className: "hg-list-row",
    "data-focus-id": game.slug,
    onClick: open,
    title: game.title,
    "aria-label": show.title ? void 0 : game.title,
    children: [
      jsx18(Cover, {
        className: "hg-list-row__cover",
        fallbackClassName: "hg-list-row__cover",
        src: game.cover
      }),
      jsxs14("span", {
        className: "hg-list-row__main",
        children: [
          show.title || showFavorite ? jsxs14("span", {
            className: "hg-list-row__title",
            children: [
              show.title ? jsx18("span", { children: game.title }) : null,
              showFavorite ? jsx18(Codicon5, { name: "star-full", title: t("library.favorite") }) : null
            ]
          }) : null,
          jsxs14("span", {
            className: "hg-card__badges",
            children: [
              showStatus ? jsx18(Badge8, { variant: "secondary", children: t(`status.${status}`) }) : null,
              showCommunity ? jsx18(Badge8, {
                variant: "outline",
                children: t("library.community", { value: community })
              }) : null
            ]
          })
        ]
      }),
      show.rating && game.rating !== null && game.rating !== void 0 ? jsx18("span", {
        className: `hg-list-row__rating ${ratingTone(game.rating)}`,
        children: t("library.card_rating", { value: game.rating })
      }) : null
    ]
  });
}

// desktop/src/components/Pagination.js
import {
  Button as Button9,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@hermes/plugin-sdk";
import { jsx as jsx19, jsxs as jsxs15 } from "react/jsx-runtime";
function Pagination({ limit, offset, onChange, t, total }) {
  const { from, to } = pageLabel(offset, limit, total);
  const prev = Math.max(0, offset - limit);
  const next = offset + limit;
  return jsxs15("div", {
    className: "hg-pagination",
    children: [
      jsx19("span", { children: t("library.page_size") }),
      jsxs15(Select, {
        value: String(limit),
        onValueChange: (value) => onChange({ limit: Number(value), offset: 0 }),
        children: [
          jsx19(SelectTrigger, {
            "aria-label": t("library.page_size"),
            children: jsx19(SelectValue, {})
          }),
          jsx19(SelectContent, {
            children: PAGE_SIZES.map(
              (size) => jsx19(SelectItem, { value: String(size), children: size }, size)
            )
          })
        ]
      }),
      jsx19("span", { className: "hg-pagination__spacer" }),
      jsx19("span", { className: "hg-num", children: t("library.results", { from, to, total }) }),
      jsx19(Button9, {
        variant: "secondary",
        size: "xs",
        disabled: offset <= 0,
        onClick: () => onChange({ offset: prev }),
        children: t("library.prev")
      }),
      jsx19(Button9, {
        variant: "secondary",
        size: "xs",
        disabled: next >= total,
        onClick: () => onChange({ offset: next }),
        children: t("library.next")
      }),
      next < total ? jsx19(Button9, {
        variant: "ghost",
        size: "xs",
        onClick: () => onChange({ limit: limit + PAGE_SIZES[1], offset: 0 }),
        children: t("library.load_more")
      }) : null
    ]
  });
}

// desktop/src/components/Toolbar.js
import {
  Button as Button10,
  Codicon as Codicon6,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  SearchField,
  SegmentedControl
} from "@hermes/plugin-sdk";
import { useEffect as useEffect3, useRef as useRef3 } from "react";
import { jsx as jsx20, jsxs as jsxs16 } from "react/jsx-runtime";

// desktop/src/lib/keys.js
var EDITABLE = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function shouldFocusSearch(event) {
  if (!event || event.key !== "/") return false;
  if (event.metaKey || event.ctrlKey || event.altKey) return false;
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return false;
  const target = event.target;
  if (target?.isContentEditable) return false;
  return !EDITABLE.has(target?.tagName);
}

// desktop/src/components/Toolbar.js
function Toolbar({
  filters,
  filtersPanel,
  libraryTotal,
  onChange,
  onSearch,
  search,
  t,
  total,
  view
}) {
  const searchRef = useRef3(null);
  const chips = filterChips(filters, t);
  useEffect3(() => {
    const onKey = (event) => {
      if (!shouldFocusSearch(event)) return;
      event.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const options = sortOptions();
  const clear = (key) => {
    if (key === "section") onChange({ section: "all" });
    if (key === "rating") onChange({ rating: null });
    if (key === "favorites") onChange({ favorites: false });
    if (key === "q") onChange({ q: "" });
  };
  return jsxs16("div", {
    className: "hg-toolbar",
    children: [
      jsx20(SearchField, {
        containerClassName: "hg-toolbar__search",
        inputRef: searchRef,
        placeholder: t("app.search"),
        value: search ?? "",
        onChange: onSearch,
        onClear: () => onSearch(""),
        "aria-label": t("app.search")
      }),
      libraryTotal ? jsx20("span", {
        className: "hg-note hg-num",
        children: t("app.games_total", { count: libraryTotal })
      }) : null,
      ...chips.map(
        (chip) => jsxs16(
          "button",
          {
            type: "button",
            className: "hg-chip",
            onClick: () => clear(chip.key),
            children: [jsx20("span", { children: chip.label }), jsx20(Codicon6, { name: "close" })]
          },
          chip.key
        )
      ),
      chips.length ? jsx20(Button10, {
        variant: "text",
        size: "xs",
        onClick: () => onChange({ section: "all", rating: null, favorites: false, q: "", offset: 0 }),
        children: t("filters.clear")
      }) : null,
      jsx20("div", { className: "hg-grow" }),
      jsx20("span", { className: "hg-note hg-num", children: String(total ?? 0) }),
      jsx20(DropdownMenu, {
        children: [
          jsx20(DropdownMenuTrigger, {
            asChild: true,
            children: jsx20(Button10, {
              variant: "secondary",
              size: "xs",
              children: [
                jsx20(Codicon6, { name: "sort-precedence" }),
                jsx20("span", { children: t(`sort.${filters.sort}`) })
              ]
            })
          }),
          jsx20(DropdownMenuContent, {
            align: "end",
            children: options.map(
              (option) => jsx20(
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
      jsx20(SegmentedControl, {
        value: view,
        onChange: (next) => onChange({ view: next }),
        options: [
          { id: "grid", label: t("library.view_grid") },
          { id: "list", label: t("library.view_list") }
        ]
      }),
      jsxs16(Popover, {
        children: [
          jsx20(PopoverTrigger, {
            asChild: true,
            children: jsx20(Button10, {
              className: "hg-library__filters",
              variant: "secondary",
              size: "xs",
              children: [jsx20(Codicon6, { name: "filter" }), t("filters.show")]
            })
          }),
          jsx20(PopoverContent, {
            align: "end",
            className: "hg-filters-popover",
            children: filtersPanel
          })
        ]
      })
    ]
  });
}

// desktop/src/lib/cards.js
function cardFlags(config) {
  const stored = config?.cards ?? {};
  return Object.fromEntries(CARD_KEYS.map((key) => [key, stored[key] !== false]));
}

// desktop/src/pages/LibraryPage.js
var scrollMemory = 0;
function LibraryPage({ config, ctx, onOpen, onSearch, query, search }) {
  const t = makeT(usePluginI18n2(ID));
  const api = getApi();
  const storage = ctx?.storage;
  const scrollRef = useRef4(null);
  const [filters, setFilters] = useState4(() => ({
    ...defaultFilters(config),
    ...loadPrefs(storage)
  }));
  useEffect4(() => {
    setFilters((current) => {
      if (current.q === query) return current;
      scrollMemory = 0;
      return { ...current, q: query ?? "", offset: 0 };
    });
  }, [query]);
  const update = useCallback3((patch) => {
    scrollMemory = 0;
    setFilters((current) => {
      const next = { ...current, ...patch };
      if (!("offset" in patch)) next.offset = 0;
      return next;
    });
  }, []);
  useEffect4(() => {
    savePrefs(storage, filters);
  }, [filters, storage]);
  const overview = useQuery2({
    queryKey: [ID, "overview"],
    queryFn: () => api.overview(),
    staleTime: 3e4
  });
  useEffect4(() => {
    const sections = overview.data?.sections;
    if (!sections) return;
    const counts = new Map(sections.map((item) => [item.id, item.count]));
    if (!orderedSections(config, counts).includes(filters.section)) {
      update({ section: "all" });
    }
  }, [config, filters.section, overview.data, update]);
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
  useLayoutEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = scrollMemory;
  }, [items.length]);
  const slugs = useMemo(() => items.map((game) => game.slug), [items]);
  const flags = cardFlags(config);
  const meta = useQuery2({
    queryKey: [ID, "meta", slugs.join(",")],
    queryFn: () => api.meta(slugs),
    enabled: flags.community && slugs.length > 0,
    staleTime: 10 * 6e4
  });
  const clear = () => update({ section: "all", rating: null, favorites: false, q: "", offset: 0 });
  if (games.error) {
    return jsx21("div", {
      className: "hg-scroll hg-content",
      children: jsx21(ErrorView, { error: games.error, onRetry: () => games.refetch?.(), t })
    });
  }
  const total = games.data?.total ?? 0;
  const libraryTotal = overview.data?.total ?? 0;
  const loading = games.isPending;
  const appearance = config?.appearance ?? {};
  const cardWidth = Number(appearance.cardWidth ?? 160);
  const gap = Number(appearance.gap ?? 12);
  const cardRadius = Number(appearance.cardRadius ?? 8);
  const coverRadius = Number(appearance.coverRadius ?? 4);
  const coverRatio = appearance.coverRatio ?? "poster";
  const gridStyle = {
    "--hg-card-width": `${cardWidth}px`,
    "--hg-gap": `${gap}px`,
    "--hg-card-radius": `${cardRadius}px`,
    "--hg-cover-radius": `${coverRadius}px`
  };
  const sidebar = jsx21(FilterSidebar, {
    config,
    filters,
    onChange: update,
    sections: overview.data?.sections,
    t
  });
  return jsxs17("div", {
    className: "hg-library",
    children: [
      jsx21("nav", { className: "hg-rail", "aria-label": t("a11y.filters"), children: sidebar }),
      jsxs17("div", {
        className: "hg-library__main",
        children: [
          jsx21(Toolbar, {
            filters,
            filtersPanel: sidebar,
            libraryTotal,
            onChange: update,
            onSearch,
            search,
            t,
            total,
            view: filters.view
          }),
          jsx21("div", {
            ref: scrollRef,
            className: "hg-library__scroll",
            onScroll: (event) => {
              scrollMemory = event.currentTarget.scrollTop;
            },
            children: body()
          }),
          total ? jsx21(Pagination, {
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
    if (loading) return skeletons();
    if (!items.length) {
      return jsx21(EmptyLibrary, {
        variant: libraryTotal > 0 || filters.q ? "no-match" : "empty",
        onClear: clear,
        t
      });
    }
    if (filters.view === "list") {
      return jsx21("div", {
        className: "hg-list",
        children: items.map(
          (game) => jsx21(GameRow, { flags, game, meta: meta.data, onOpen, t }, game.slug)
        )
      });
    }
    return jsx21("div", {
      className: "hg-grid",
      style: gridStyle,
      children: items.map(
        (game, index) => jsx21(
          GameCard,
          { flags, game, meta: meta.data, onOpen, priority: index < 8, ratio: coverRatio, t },
          game.slug
        )
      )
    });
  }
  function skeletons() {
    return jsx21("div", {
      "aria-label": t("a11y.loading"),
      className: "hg-grid",
      style: gridStyle,
      children: Array.from({ length: 12 }, (_, index) => jsx21(GameCardSkeleton, {}, index))
    });
  }
}

// desktop/src/pages/StatsPage.js
import { EmptyState as EmptyState2, Skeleton as Skeleton8, usePluginI18n as usePluginI18n3, useQuery as useQuery3 } from "@hermes/plugin-sdk";
import { jsx as jsx26, jsxs as jsxs22 } from "react/jsx-runtime";

// desktop/src/components/charts/BarChart.js
import { jsx as jsx22, jsxs as jsxs18 } from "react/jsx-runtime";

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
  return jsx22("div", {
    className: "hg-chart",
    children: items.map(
      (item, index) => jsxs18(
        "div",
        {
          className: "hg-chart__row",
          children: [
            jsx22("span", {
              className: "hg-chart__label",
              title: item.label,
              children: item.label
            }),
            jsx22("div", {
              className: "hg-chart__track",
              children: jsx22("div", {
                className: "hg-chart__fill",
                style: { width: `${Math.round(bars[index] * 100)}%`, background: item.color }
              })
            }),
            jsx22("span", { className: "hg-chart__value", children: item.value })
          ]
        },
        item.key ?? item.label
      )
    )
  });
}

// desktop/src/components/charts/Donut.js
import { jsx as jsx23, jsxs as jsxs19 } from "react/jsx-runtime";
var PALETTE = [
  "var(--ui-accent)",
  "var(--ui-blue)",
  "var(--ui-green)",
  "var(--ui-purple)",
  "var(--ui-orange)",
  "var(--ui-cyan)",
  "var(--ui-yellow)",
  "var(--ui-red)"
];
function Donut({ labels, segments, size = 148 }) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((sum, item) => sum + item.count, 0);
  return jsxs19("figure", {
    className: "hg-donut",
    children: [
      jsxs19("svg", {
        width: size,
        height: size,
        viewBox: "0 0 120 120",
        role: "img",
        "aria-label": labels.aria,
        children: [
          jsx23("circle", {
            cx: 60,
            cy: 60,
            r: radius,
            fill: "none",
            stroke: "var(--ui-bg-tertiary)",
            strokeWidth: 14
          }),
          ...segments.map(
            (segment, index) => jsx23(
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
          jsx23("text", {
            x: 60,
            y: 58,
            textAnchor: "middle",
            fontSize: "16",
            fontWeight: "600",
            fill: "var(--ui-text-primary)",
            children: total
          }),
          jsx23("text", {
            x: 60,
            y: 72,
            textAnchor: "middle",
            fontSize: "8",
            fill: "var(--ui-text-tertiary)",
            children: labels.total
          })
        ]
      }),
      jsx23("figcaption", {
        className: "hg-donut__legend",
        children: segments.map(
          (segment, index) => jsxs19(
            "div",
            {
              className: "hg-donut__item",
              children: [
                jsx23("span", {
                  className: "hg-donut__swatch",
                  style: { background: PALETTE[index % PALETTE.length] }
                }),
                jsx23("span", {
                  className: "hg-donut__name",
                  children: labels.byId[segment.id] ?? segment.id
                }),
                jsx23("span", {
                  className: "hg-donut__count",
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
import { jsx as jsx24, jsxs as jsxs20 } from "react/jsx-runtime";
var HEIGHT = 72;
function Histogram({ items, label }) {
  const { max } = barScale(items.map((item) => item.count));
  return jsx24("figure", {
    className: "hg-hist",
    role: "img",
    "aria-label": label,
    children: items.map(
      (item) => jsxs20(
        "div",
        {
          className: "hg-hist__col",
          title: `${item.rating}: ${item.count}`,
          children: [
            jsx24("div", {
              className: "hg-hist__bar",
              style: {
                height: `${Math.round(item.count / max * HEIGHT)}px`,
                minHeight: item.count ? "2px" : "0"
              }
            }),
            jsx24("span", {
              className: "hg-hist__tick",
              children: item.rating === "unrated" ? "\u2014" : item.rating
            })
          ]
        },
        item.rating
      )
    )
  });
}

// desktop/src/components/charts/StatTile.js
import { jsx as jsx25, jsxs as jsxs21 } from "react/jsx-runtime";
function StatTile({ hint, label, value }) {
  return jsxs21("div", {
    className: "hg-tile",
    children: [
      jsx25("span", { className: "hg-tile__label", children: label }),
      jsx25("span", { className: "hg-tile__value", children: value }),
      hint ? jsx25("span", { className: "hg-tile__hint", children: hint }) : null
    ]
  });
}

// desktop/src/lib/stats.js
function visibleStatCards(config) {
  const hidden = new Set(config?.stats?.hidden ?? []);
  return STATS_CARD_IDS.filter((id) => !hidden.has(id));
}
function clamp(value, lo, hi, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.max(lo, Math.min(hi, Math.round(number)));
}
function statLimits(config) {
  const stats = config?.stats ?? {};
  return {
    top: clamp(stats.topCount, 1, 10, 6),
    genres: clamp(stats.genreCount, 1, 24, 12),
    years: clamp(stats.yearCount, 1, 24, 12),
    series: clamp(stats.seriesCount, 1, 24, 12)
  };
}

// desktop/src/pages/StatsPage.js
var BANDS = [
  { key: "high", labelKey: "stats.high", color: "var(--ui-green)" },
  { key: "mid", labelKey: "stats.mid", color: "var(--ui-yellow)" },
  { key: "low", labelKey: "stats.low", color: "var(--ui-red)" }
];
function StatsPage({ config, onOpenGame }) {
  const t = makeT(usePluginI18n3(ID));
  const api = getApi();
  const stats = useQuery3({
    queryKey: [ID, "stats"],
    queryFn: () => api.stats(),
    staleTime: 3e4
  });
  const visible = new Set(visibleStatCards(config));
  const limits = statLimits(config);
  if (stats.error) {
    return jsx26("div", {
      className: "hg-scroll",
      children: jsx26("div", {
        className: "hg-content",
        children: jsx26(ErrorView, {
          error: stats.error,
          onRetry: () => stats.refetch?.(),
          t,
          titleKey: "stats.error_title"
        })
      })
    });
  }
  if (stats.isPending) return skeleton();
  if (visible.size === 0) {
    return jsx26("div", {
      className: "hg-scroll",
      children: jsx26("div", {
        className: "hg-content",
        children: jsx26("div", {
          className: "hg-empty",
          children: jsx26(EmptyState2, {
            title: t("stats.all_hidden")
          })
        })
      })
    });
  }
  const data = stats.data ?? {};
  const totals = data.totals ?? {};
  if (!totals.total) {
    return jsx26("div", {
      className: "hg-scroll",
      children: jsx26("div", {
        className: "hg-content",
        children: jsx26("div", {
          className: "hg-empty",
          children: jsx26(EmptyState2, {
            title: t("stats.empty"),
            description: t("stats.empty_body")
          })
        })
      })
    });
  }
  const dropped = (data.status_partition ?? []).find((item) => item.id === "dropped")?.count ?? 0;
  const segments = donutSegments(data.status_partition);
  const charts = [];
  if (visible.has("partition")) {
    charts.push(
      card(
        "stats.partition",
        jsx26(Donut, {
          segments,
          labels: {
            aria: t("stats.partition"),
            total: t("stats.partition_total"),
            byId: Object.fromEntries(
              (data.status_partition ?? []).map((item) => [item.id, t(`sections.${item.id}`)])
            )
          }
        })
      )
    );
  }
  if (visible.has("bands")) {
    charts.push(
      card(
        "stats.bands",
        jsx26(BarChart, {
          items: BANDS.map((band) => ({
            key: band.key,
            label: t(band.labelKey),
            value: data.rating_bands?.[band.key] ?? 0,
            color: band.color
          }))
        })
      )
    );
  }
  if (visible.has("histogram")) {
    charts.push(
      card(
        "stats.histogram",
        jsx26(Histogram, { items: data.rating_histogram ?? [], label: t("stats.histogram") })
      )
    );
  }
  if (visible.has("genres")) {
    charts.push(
      card(
        "stats.genres",
        jsxs22("div", {
          className: "hg-stack hg-stack--sm",
          children: [
            jsx26(BarChart, {
              items: (data.genres ?? []).slice(0, limits.genres).map((item) => ({
                key: item.name,
                label: item.name,
                value: item.count
              }))
            }),
            jsx26("p", {
              className: "hg-note",
              children: t("stats.coverage", {
                count: data.coverage?.meta ?? 0,
                total: data.coverage?.total ?? totals.total
              })
            })
          ]
        })
      )
    );
  }
  if (visible.has("lengths")) {
    charts.push(
      card(
        "stats.lengths",
        jsx26(BarChart, {
          items: (data.lengths ?? []).map((item) => ({
            key: item.id,
            label: t(`stats.${item.id}`),
            value: item.count
          }))
        })
      )
    );
  }
  if (visible.has("years")) {
    charts.push(
      card(
        "stats.years",
        jsx26(BarChart, {
          items: (data.years ?? []).slice(0, limits.years).map((item) => ({
            key: String(item.year),
            label: String(item.year),
            value: item.count
          }))
        })
      )
    );
  }
  return jsx26("div", {
    className: "hg-scroll",
    children: jsxs22("div", {
      className: "hg-content hg-stack",
      children: [
        visible.has("tiles") ? jsxs22("div", {
          className: "hg-tiles",
          children: [
            tile("stats.total", totals.total),
            tile("stats.rated", totals.rated, t("stats.unrated", { count: totals.unrated })),
            tile("stats.average", t("stats.avg_rating", { value: totals.average_rating ?? 0 })),
            tile("stats.favorites", totals.favorites),
            tile("stats.completed", totals.completed),
            tile("stats.dropped", dropped)
          ]
        }) : null,
        charts.length ? jsx26("div", { className: "hg-charts", children: charts }) : null,
        visible.has("series") ? section("stats.series", seriesTable(data.series ?? [], limits.series)) : null,
        visible.has("top") ? section("stats.top", topPodium(data.top_games ?? [], limits.top)) : null,
        visible.has("recent") ? section(
          "stats.recent",
          jsx26("div", {
            className: "hg-chips",
            children: (data.recent ?? []).map(
              (game) => jsx26(
                "button",
                {
                  type: "button",
                  className: "hg-pill",
                  onClick: () => onOpenGame?.({ slug: game.slug, title: game.title, id: game.slug }),
                  children: game.title
                },
                game.slug
              )
            )
          })
        ) : null,
        visible.has("dropped") && data.dropped?.length ? section(
          "stats.dropped_title",
          jsx26("div", {
            className: "hg-chips",
            children: data.dropped.map(
              (game) => jsx26(
                "button",
                {
                  type: "button",
                  className: "hg-pill",
                  onClick: () => onOpenGame?.({ slug: game.slug, title: game.title, id: game.slug }),
                  children: game.title
                },
                game.slug
              )
            )
          })
        ) : null
      ]
    })
  });
  function tile(labelKey, value, hint) {
    return jsx26(StatTile, { label: t(labelKey), value, hint }, labelKey);
  }
  function card(labelKey, children) {
    return jsxs22(
      "section",
      {
        className: "hg-section hg-chart-card",
        children: [jsx26("h3", { className: "hg-label", children: t(labelKey) }), children]
      },
      labelKey
    );
  }
  function section(labelKey, children) {
    return jsxs22(
      "section",
      {
        className: "hg-section",
        children: [
          jsx26("h3", { className: "hg-label", children: t(labelKey) }),
          jsx26("div", { className: "hg-panel", children })
        ]
      },
      labelKey
    );
  }
  function seriesTable(rows, limit) {
    if (!rows.length) return jsx26("p", { className: "hg-note", children: "\u2014" });
    return jsxs22("div", {
      className: "hg-table hg-table--series",
      children: [
        jsxs22("div", {
          className: "hg-table__row hg-table__head",
          children: [
            jsx26("span", {}),
            jsx26("span", { className: "hg-table__num", children: t("stats.series_count") }),
            jsx26("span", { className: "hg-table__num", children: t("stats.series_completed") }),
            jsx26("span", { className: "hg-table__num", children: t("stats.series_avg") }),
            jsx26("span", { children: t("stats.series_best") })
          ]
        }),
        ...rows.slice(0, limit).map(
          (row) => jsxs22(
            "div",
            {
              className: "hg-table__row",
              children: [
                jsx26("span", { className: "hg-table__name", title: row.name, children: row.name }),
                jsx26("span", { className: "hg-table__num", children: row.count }),
                jsx26("span", { className: "hg-table__num", children: row.completed }),
                jsx26("span", {
                  className: "hg-table__num",
                  children: row.avg ? `${row.avg}/10` : "\u2014"
                }),
                jsx26("span", {
                  className: "hg-table__name",
                  title: row.best || "",
                  children: row.best || "\u2014"
                })
              ]
            },
            row.name
          )
        )
      ]
    });
  }
  function topPodium(games, limit) {
    return jsx26("div", {
      className: "hg-top",
      children: games.slice(0, limit).map(
        (game) => jsxs22(
          "button",
          {
            type: "button",
            className: "hg-top__item",
            "data-focus-id": game.slug,
            onClick: () => onOpenGame?.(game),
            children: [
              jsx26(Cover, {
                className: "hg-top__cover",
                fallbackClassName: "hg-top__cover",
                src: game.cover
              }),
              jsx26("span", { className: "hg-top__title", title: game.title, children: game.title }),
              jsx26("span", {
                className: "hg-top__meta",
                children: t("library.card_rating", { value: game.rating })
              })
            ]
          },
          game.slug
        )
      )
    });
  }
  function skeleton() {
    return jsx26("div", {
      className: "hg-scroll",
      children: jsxs22("div", {
        className: "hg-content hg-stack",
        children: [
          jsx26("div", {
            className: "hg-tiles",
            children: Array.from(
              { length: 6 },
              (_, index) => jsx26(Skeleton8, { className: "hg-tile", style: { height: "64px" } }, index)
            )
          }),
          jsx26("div", {
            className: "hg-charts",
            children: Array.from(
              { length: 4 },
              (_, index) => jsx26(Skeleton8, { style: { height: "160px" } }, index)
            )
          })
        ]
      })
    });
  }
}

// desktop/src/pages/Onboarding.js
import { Badge as Badge9, Button as Button11, Codicon as Codicon7, Input, Loader as Loader2 } from "@hermes/plugin-sdk";
import { useCallback as useCallback4, useEffect as useEffect5, useState as useState5 } from "react";
import { jsx as jsx27, jsxs as jsxs23 } from "react/jsx-runtime";
function Onboarding({ ctx, dir, onDone, step: initialStep, t, username }) {
  const api = getApi();
  const [step, setStep] = useState5(initialStep ?? "connect");
  const [value, setValue] = useState5("");
  const [profile, setProfile] = useState5(null);
  const [busy, setBusy] = useState5(false);
  const [error, setError] = useState5(null);
  const [syncing, setSyncing] = useState5(false);
  const [progress, setProgress] = useState5(null);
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
  useEffect5(() => {
    if (!syncing || !ctx?.setInterval) return void 0;
    let alive = true;
    const tick = async () => {
      try {
        const status = await api.syncStatus();
        if (!alive) return;
        setProgress(status);
        if (!status.running) {
          if (status.error) {
            setError(errorText(t, status.error));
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
    return jsx27("div", {
      className: "hg-onboard",
      dir,
      children: jsxs23("div", {
        className: "hg-onboard__card",
        children: [
          icon(),
          jsx27("h2", { className: "hg-onboard__title", children: t("onboarding.sync_title") }),
          jsx27("p", { className: "hg-onboard__body", children: t("onboarding.sync_body") }),
          jsxs23("div", {
            className: "hg-onboard__account",
            children: [
              profile?.avatar ? jsx27("img", { src: profile.avatar, alt: "", className: "hg-onboard__avatar" }) : null,
              jsxs23("div", {
                className: "hg-grow",
                children: [
                  jsx27("div", { children: profile?.display_name || name }),
                  jsx27("div", { className: "hg-note", children: `@${name}` })
                ]
              }),
              total ? jsx27(Badge9, { variant: "secondary", children: String(total) }) : null
            ]
          }),
          error ? jsx27("p", { role: "alert", className: "hg-error", children: error }) : null,
          syncing ? jsxs23("div", {
            role: "status",
            "aria-live": "polite",
            className: "hg-onboard__progress",
            children: [
              jsx27(Loader2, { className: "hg-onboard__spinner", "aria-hidden": "true" }),
              jsxs23("div", {
                children: [
                  jsx27("div", {
                    children: progress?.phase ? format(t("library.sync_progress"), { phase: progress.phase }) : t("library.sync_running")
                  }),
                  progress?.games ? jsx27("div", {
                    children: format(t("onboarding.sync_games"), {
                      count: progress.games
                    })
                  }) : null
                ]
              })
            ]
          }) : null,
          jsxs23("div", {
            className: "hg-row hg-row--wrap",
            children: [
              jsx27(Button11, {
                onClick: startSync,
                disabled: busy || syncing,
                children: syncing ? t("library.sync_running") : t("onboarding.start_sync")
              }),
              syncing ? jsx27(Button11, {
                variant: "ghost",
                onClick: () => api.cancelSync().catch(() => {
                }),
                disabled: busy,
                children: t("library.cancel_sync")
              }) : null,
              step === "sync" && profile ? jsx27(Button11, {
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
      })
    });
  }
  return jsx27("div", {
    className: "hg-onboard",
    dir,
    children: jsxs23("div", {
      className: "hg-onboard__card",
      children: [
        icon(),
        jsx27("h2", { className: "hg-onboard__title", children: t("onboarding.title") }),
        jsx27("p", { className: "hg-onboard__body", children: t("onboarding.body") }),
        jsxs23("form", {
          className: "hg-onboard__form",
          onSubmit: (event) => {
            event.preventDefault();
            connect();
          },
          children: [
            jsx27(Input, {
              value,
              placeholder: t("onboarding.placeholder"),
              "aria-label": t("onboarding.placeholder"),
              onChange: (event) => setValue(event.target.value),
              autoFocus: true
            }),
            jsx27(Button11, {
              type: "submit",
              disabled: !valid || busy,
              children: t("onboarding.connect")
            })
          ]
        }),
        error ? jsx27("p", { role: "alert", className: "hg-error", children: error }) : null,
        jsx27("p", { className: "hg-onboard__body", children: t("onboarding.hint") })
      ]
    })
  });
  function icon() {
    return jsx27("div", {
      className: "hg-onboard__icon",
      children: jsx27(Codicon7, { name: "game" })
    });
  }
}

// desktop/src/pages/App.js
var TABS2 = [
  { id: "library", labelKey: "app.tab_library" },
  { id: "stats", labelKey: "app.tab_stats" }
];
function App({ ctx }) {
  const t = makeT(usePluginI18n4(ID));
  const { locale } = useI18n();
  const dir = isRtlLocale(locale) ? "rtl" : "ltr";
  const api = getApi();
  const [tab, setTab] = useState6(() => loadTab(ctx?.storage));
  const [search, setSearch] = useState6("");
  const [debounced, setDebounced] = useState6("");
  const [forceConnect, setForceConnect] = useState6(false);
  const [openGame, setOpenGame] = useState6(null);
  const [playing, setPlaying] = useState6(false);
  const [sync, setSync] = useState6(null);
  const pendingFocus = useRef5("");
  const cancelFocus = useRef5(null);
  const finishedSync = useRef5("");
  const autoTried = useRef5(false);
  const health = useQuery4({
    queryKey: [ID, "health"],
    queryFn: () => api.health(),
    staleTime: 15e3
  });
  const config = useQuery4({ queryKey: [ID, "config"], queryFn: () => api.config() });
  useEffect6(() => {
    if (health.data) $health.set(health.data);
  }, [health.data]);
  useEffect6(() => {
    if (config.data) $config.set(config.data);
  }, [config.data]);
  useEffect6(() => {
    api.setClientLocale(locale).catch(() => {
    });
  }, [api, locale]);
  useEffect6(() => {
    saveTab(ctx?.storage, tab);
  }, [ctx, tab]);
  useEffect6(() => {
    const id = setTimeout(() => setDebounced(search.trim()), 250);
    return () => clearTimeout(id);
  }, [search]);
  const openGameFrom = useCallback5((game) => {
    cancelFocus.current?.();
    pendingFocus.current = focusId(document.activeElement);
    setOpenGame(game);
  }, []);
  const closeGame = useCallback5(() => {
    setOpenGame(null);
    cancelFocus.current?.();
    cancelFocus.current = restoreFocus(document, pendingFocus.current);
  }, []);
  useEffect6(() => () => cancelFocus.current?.(), []);
  const refresh = useCallback5(async () => {
    await Promise.all([health.refetch?.(), config.refetch?.()]);
    await queryClient.invalidateQueries?.({ queryKey: [ID] });
  }, [health, config]);
  const suggestions = useQuery4({
    queryKey: [ID, "play"],
    queryFn: () => api.suggest({ limit: 8 }),
    enabled: playing,
    staleTime: 0
  });
  const hasLibrary = Boolean(health.data?.has_library);
  useEffect6(() => {
    if (!hasLibrary || !ctx?.setInterval) return void 0;
    let alive = true;
    const tick = async () => {
      try {
        const status = await api.syncStatus();
        if (alive) setSync(status);
      } catch {
      }
    };
    tick();
    const stop = ctx.setInterval(tick, 3e3);
    return () => {
      alive = false;
      stop?.();
    };
  }, [api, ctx, hasLibrary]);
  useEffect6(() => {
    const key = syncKey(sync);
    if (!key || key === finishedSync.current) return;
    finishedSync.current = key;
    refresh();
  }, [sync, refresh]);
  useEffect6(() => {
    if (autoTried.current || !health.data || !config.data) return;
    if (!autoSyncDue(config.data, health.data)) return;
    autoTried.current = true;
    api.sync().catch(() => {
    });
  }, [api, config.data, health.data]);
  if (health.isPending || config.isPending) {
    return jsx28("div", {
      className: "hg-page",
      dir,
      children: jsxs24("div", {
        className: "hg-scroll hg-content hg-stack",
        children: [
          jsx28(Skeleton9, { style: { height: "28px", width: "220px" } }),
          jsx28(Skeleton9, { style: { height: "120px" } }),
          jsx28(Skeleton9, { style: { height: "120px" } })
        ]
      })
    });
  }
  if (health.error || config.error) {
    return jsx28("div", {
      className: "hg-page",
      dir,
      children: jsx28("div", {
        className: "hg-scroll hg-content",
        children: jsx28(ErrorState3, {
          title: t("app.error_title"),
          description: String((health.error || config.error)?.message ?? ""),
          children: jsx28(Button12, { onClick: refresh, children: t("app.retry") })
        })
      })
    });
  }
  const configured = Boolean(config.data?.account?.username);
  const step = nextOnboardingStep({ configured, hasLibrary });
  if (forceConnect || step !== "ready") {
    return jsx28(Onboarding, {
      ctx,
      dir,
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
  return jsxs24("div", {
    className: "hg-page",
    dir,
    children: [
      openGame ? null : pageHeader(),
      jsx28(SyncBanner, {
        locale,
        t,
        stale,
        syncedAt,
        running: Boolean(sync?.running),
        phase: sync?.phase ?? null,
        onRefresh: syncNow,
        onCancel: () => api.cancelSync().catch(() => {
        })
      }),
      jsx28("div", {
        className: "hg-body",
        children: jsx28(ErrorBoundary, {
          t,
          key: openGame ? `game:${openGame.id ?? openGame.slug}` : tab,
          onBack: openGame ? closeGame : void 0,
          children: content()
        })
      }),
      playing ? jsx28(PlayDialog, {
        error: suggestions.error,
        items: suggestions.data?.items,
        loading: suggestions.isPending,
        onAnother: () => suggestions.refetch?.(),
        onClose: () => setPlaying(false),
        onOpen: (item) => {
          setPlaying(false);
          openGameFrom(item);
        },
        t
      }) : null
    ]
  });
  function pageHeader() {
    return jsx28(PageHeader, {
      children: [
        jsx28("span", {
          className: "hg-page-header__icon",
          children: jsx28(Codicon8, { name: "game" })
        }),
        jsx28("span", { className: "hg-page-header__title", children: t("app.title") }),
        config.data?.account?.username ? jsx28(Badge10, {
          className: "hg-page-header__account",
          variant: "secondary",
          children: config.data.account.username
        }) : null,
        jsx28(SegmentedControl2, {
          value: tab,
          onChange: setTab,
          options: TABS2.map((item) => ({ id: item.id, label: t(item.labelKey) }))
        }),
        jsx28("div", { className: "hg-grow" }),
        jsx28(Tip2, {
          label: t("app.what_to_play"),
          children: jsx28(Button12, {
            variant: "secondary",
            size: "icon-xs",
            "aria-label": t("app.what_to_play"),
            onClick: () => setPlaying(true),
            children: jsx28(Codicon8, { name: "play" })
          })
        }),
        jsxs24(DropdownMenu2, {
          children: [
            jsx28(DropdownMenuTrigger2, {
              asChild: true,
              children: jsx28(Button12, {
                variant: "ghost",
                size: "icon-xs",
                "aria-label": t("app.more"),
                children: jsx28(Codicon8, { name: "ellipsis" })
              })
            }),
            jsxs24(DropdownMenuContent2, {
              align: "end",
              children: [
                jsx28(DropdownMenuItem2, { onSelect: syncNow, children: t("app.menu_sync") }),
                jsx28(DropdownMenuItem2, { onSelect: refresh, children: t("app.menu_reload") }),
                jsx28(DropdownMenuSeparator, {}),
                jsx28(DropdownMenuItem2, {
                  onSelect: () => host5.navigate(pluginSettingsHref(ID)),
                  children: t("app.menu_settings")
                }),
                jsx28(DropdownMenuItem2, {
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
  function content() {
    if (openGame) {
      return jsx28(GamePage, {
        config: config.data,
        ctx,
        game: openGame,
        locale,
        onBack: closeGame,
        onOpenGame: openGameFrom
      });
    }
    if (tab === "stats") {
      return jsx28(StatsPage, { config: config.data, onOpenGame: openGameFrom });
    }
    return jsx28(LibraryPage, {
      config: config.data,
      ctx,
      onOpen: openGameFrom,
      onSearch: setSearch,
      query: debounced,
      search
    });
  }
}

// desktop/src/pages/SettingsPage.js
import { usePluginI18n as usePluginI18n5, useI18n as useI18n2, useQuery as useQuery7, queryClient as queryClient2 } from "@hermes/plugin-sdk";
import { useCallback as useCallback6, useEffect as useEffect7, useRef as useRef6, useState as useState9 } from "react";
import { jsx as jsx38, jsxs as jsxs34 } from "react/jsx-runtime";

// desktop/src/lib/settings.js
var PRESETS = {
  default: { cardWidth: 160, gap: 12, cardRadius: 8, coverRadius: 4, pageSize: 48 },
  compact: { cardWidth: 120, gap: 8, cardRadius: 6, coverRadius: 3, pageSize: 72 },
  large: { cardWidth: 220, gap: 16, cardRadius: 10, coverRadius: 6, pageSize: 36 },
  quiet: { cardWidth: 150, gap: 10, cardRadius: 6, coverRadius: 4, pageSize: 48 }
};
function presetValues(preset) {
  const values = PRESETS[preset];
  return values ? { ...values } : null;
}
function mergeDeep(base, patch) {
  if (Array.isArray(patch)) return [...patch];
  const result = base && typeof base === "object" && !Array.isArray(base) ? { ...base } : {};
  for (const [key, value] of Object.entries(patch ?? {})) {
    result[key] = value && typeof value === "object" && !Array.isArray(value) ? mergeDeep(result[key], value) : value;
  }
  return result;
}

// desktop/src/pages/settings/AccountSection.js
import { Button as Button13, ConfirmDialog, Input as Input2, ListRow, host as host6 } from "@hermes/plugin-sdk";
import { useState as useState7 } from "react";
import { jsx as jsx29, jsxs as jsxs25 } from "react/jsx-runtime";
function AccountSection({ api, config, t }) {
  const [open, setOpen] = useState7(false);
  const [value, setValue] = useState7("");
  const [error, setError] = useState7(null);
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
  return jsxs25("div", {
    style: { display: "grid", gap: "4px" },
    children: [
      jsx29(ListRow, {
        title: account.username || "\u2014",
        description: account.display_name || t("onboarding.title"),
        action: jsxs25("div", {
          className: "hg-row hg-row--wrap",
          children: [
            account.profile_url ? jsx29(Button13, {
              variant: "secondary",
              size: "xs",
              onClick: () => host6.openExternal(account.profile_url),
              children: t("settings.open_profile")
            }) : null,
            jsx29(Button13, {
              variant: "secondary",
              size: "xs",
              onClick: () => api.sync().catch(() => {
              }),
              children: t("settings.resync")
            }),
            jsx29(Button13, {
              variant: "ghost",
              size: "xs",
              onClick: () => setOpen(true),
              children: t("settings.change_account")
            })
          ]
        })
      }),
      jsx29(ConfirmDialog, {
        open,
        onClose: () => setOpen(false),
        onConfirm: confirm,
        title: t("settings.change_account"),
        description: t("settings.change_account_body"),
        confirmLabel: t("settings.change_account"),
        busyLabel: t("settings.saving"),
        destructive: true,
        children: jsxs25("div", {
          className: "hg-stack hg-stack--xs",
          children: [
            jsx29(Input2, {
              value,
              autoFocus: true,
              placeholder: t("onboarding.placeholder"),
              onChange: (event) => setValue(event.target.value)
            }),
            error ? jsx29("p", {
              className: "hg-error",
              children: error
            }) : null
          ]
        })
      })
    ]
  });
}

// desktop/src/pages/settings/AboutSection.js
import { Button as Button14, ListRow as ListRow2, host as host7, useQuery as useQuery5 } from "@hermes/plugin-sdk";
import { jsx as jsx30, jsxs as jsxs26 } from "react/jsx-runtime";
var REPO = "https://github.com/NemoKing1210/hermes-backloggd";
function AboutSection({ api, t }) {
  const diagnostics = useQuery5({
    queryKey: [ID, "diagnostics"],
    queryFn: () => api.diagnostics(),
    staleTime: 3e4
  });
  const data = diagnostics.data;
  return jsxs26("div", {
    className: "hg-settings-section",
    children: [
      jsx30(ListRow2, {
        title: t("settings.version", { version: data?.version ?? "\u2014" }),
        description: t("settings.license"),
        action: jsx30(Button14, {
          variant: "secondary",
          size: "xs",
          onClick: () => host7.openExternal(REPO),
          children: t("settings.repo")
        })
      }),
      jsx30(ListRow2, {
        title: t("settings.data_path", { path: data?.data_dir ?? "\u2014" })
      }),
      jsx30(ListRow2, {
        title: t("settings.diagnostics"),
        below: jsx30("pre", {
          className: "hg-pre",
          children: JSON.stringify(data ?? {}, null, 2)
        })
      })
    ]
  });
}

// desktop/src/pages/settings/DataSection.js
import { Button as Button15, ConfirmDialog as ConfirmDialog2, Input as Input4, ListRow as ListRow3, useQuery as useQuery6 } from "@hermes/plugin-sdk";
import { useState as useState8 } from "react";
import { jsx as jsx32, jsxs as jsxs28 } from "react/jsx-runtime";

// desktop/src/pages/settings/controls.js
import {
  Input as Input3,
  Select as Select2,
  SelectContent as SelectContent2,
  SelectItem as SelectItem2,
  SelectTrigger as SelectTrigger2,
  SelectValue as SelectValue2
} from "@hermes/plugin-sdk";
import { jsx as jsx31, jsxs as jsxs27 } from "react/jsx-runtime";
function select(value, options, onChange) {
  return jsxs27(Select2, {
    value,
    onValueChange: onChange,
    children: [
      jsx31(SelectTrigger2, { className: "hg-select-trigger", children: jsx31(SelectValue2, {}) }),
      jsx31(SelectContent2, {
        children: options.map(([id, label]) => jsx31(SelectItem2, { value: id, children: label }, id))
      })
    ]
  });
}
function numberInput({ value, min, max, onChange }) {
  return jsx31(Input3, {
    type: "number",
    min,
    max,
    value,
    className: "hg-input--num",
    onChange: (event) => {
      const raw = event.target.value;
      if (raw.trim() === "") return;
      const next = Number(raw);
      if (!Number.isFinite(next)) return;
      onChange(Math.max(min, Math.min(max, Math.round(next))));
    }
  });
}
function Group({ title, children }) {
  return jsxs27("section", {
    className: "hg-settings-group",
    children: [
      jsx31("h3", { className: "hg-label hg-settings-group__title", children: title }),
      jsx31("div", { className: "hg-settings-section", children })
    ]
  });
}

// desktop/src/pages/settings/DataSection.js
var CACHE_KINDS = [
  ["library", "settings.clear_library"],
  ["meta", "settings.clear_meta"],
  ["steam", "settings.clear_steam"],
  ["hltb", "settings.clear_hltb"],
  ["all", "settings.clear_all"]
];
function DataSection({ api, config, save, t }) {
  const data = config?.data ?? {};
  const [confirm, setConfirm] = useState8(null);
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
  return jsxs28("div", {
    className: "hg-settings-section",
    children: [
      jsx32(ListRow3, {
        title: t("settings.auto_sync"),
        action: select(
          data.autoSync ?? "daily",
          AUTO_SYNC.map((id) => [id, t(`settings.auto_${id}`)]),
          (value) => patch({ autoSync: value })
        )
      }),
      jsx32(ListRow3, {
        title: t("settings.stale_hours"),
        action: jsx32(Input4, {
          type: "number",
          min: 1,
          max: 8760,
          value: data.staleAfterHours ?? 168,
          onChange: number("staleAfterHours", 1, 8760),
          className: "hg-input--num"
        })
      }),
      jsx32(ListRow3, {
        title: t("settings.meta_batch"),
        action: jsx32(Input4, {
          type: "number",
          min: 1,
          max: 48,
          value: data.metaBatch ?? 24,
          onChange: number("metaBatch", 1, 48),
          className: "hg-input--num"
        })
      }),
      jsx32(ListRow3, {
        title: t("settings.request_delay"),
        action: numberInput({
          value: data.requestDelayMs ?? 500,
          min: 0,
          max: 5e3,
          onChange: (value) => patch({ requestDelayMs: value })
        })
      }),
      jsx32(ListRow3, {
        title: t("settings.max_pages"),
        action: numberInput({
          value: data.maxPages ?? 20,
          min: 1,
          max: 100,
          onChange: (value) => patch({ maxPages: value })
        })
      }),
      jsxs28(ListRow3, {
        title: t("settings.cache"),
        action: jsxs28("div", {
          className: "hg-row hg-row--wrap",
          children: CACHE_KINDS.map(
            ([kind, labelKey]) => jsx32(
              Button15,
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
      jsx32(ListRow3, {
        title: t("settings.export_json"),
        action: jsxs28("div", {
          className: "hg-row",
          children: [
            jsx32(Button15, {
              variant: "secondary",
              size: "xs",
              onClick: () => window.open(api.exportUrl("json"), "_blank", "noopener,noreferrer"),
              children: "JSON"
            }),
            jsx32(Button15, {
              variant: "secondary",
              size: "xs",
              onClick: () => window.open(api.exportUrl("csv"), "_blank", "noopener,noreferrer"),
              children: "CSV"
            })
          ]
        })
      }),
      legacy?.present ? jsx32("p", {
        role: "status",
        className: "hg-note",
        children: t("settings.legacy", { path: legacy.path })
      }) : null,
      jsx32(ConfirmDialog2, {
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
import { Input as Input5, ListRow as ListRow4, ToggleRow } from "@hermes/plugin-sdk";
import { jsx as jsx33, jsxs as jsxs29 } from "react/jsx-runtime";
var BLOCK_LABELS = {
  backloggd: "blocks.backloggd",
  hltb: "blocks.hltb",
  steam: "blocks.steam",
  screenshots: "blocks.screenshots",
  metacritic: "blocks.metacritic",
  similar: "blocks.similar",
  series: "blocks.series",
  chatButton: "settings.chat_button"
};
var DETAIL_LABELS = {
  steamReviews: "settings.steam_reviews",
  steamTags: "settings.steam_tags",
  steamDescription: "settings.steam_description",
  metaGenres: "settings.meta_genres",
  metaDistribution: "settings.meta_distribution",
  similarPlayed: "settings.similar_played"
};
function GamePageSection({ config, save, t }) {
  const blocks = config?.blocks ?? {};
  const details = blocks.details ?? {};
  const similar = config?.similar ?? {};
  const series = config?.series ?? { limit: 0 };
  const suggest = config?.suggest ?? {};
  const setBlock = (key, checked) => save({ blocks: { ...blocks, [key]: checked } });
  const setDetail = (key, checked) => save({ blocks: { ...blocks, details: { ...details, [key]: checked } } });
  const setSimilar = (key, value) => save({
    similar: { ...similar, [key]: Math.max(1, Math.min(key === "limit" ? 24 : 100, value)) }
  });
  const setSeriesLimit = (limit) => save({ series: { ...series, limit } });
  const setSuggest = (values) => save({ suggest: { ...suggest, ...values } });
  return jsxs29("div", {
    className: "hg-settings-section",
    children: [
      jsxs29(Group, {
        title: t("settings.blocks"),
        children: BLOCK_KEYS.filter((key) => BLOCK_LABELS[key]).map(
          (key) => jsx33(
            ToggleRow,
            {
              label: t(BLOCK_LABELS[key]),
              checked: blocks[key] !== false,
              onChange: (checked) => setBlock(key, checked)
            },
            key
          )
        )
      }),
      jsxs29(Group, {
        title: t("settings.group_block_details"),
        children: BLOCK_DETAIL_KEYS.map(
          (key) => jsx33(
            ToggleRow,
            {
              label: t(DETAIL_LABELS[key]),
              checked: details[key] !== false,
              onChange: (checked) => setDetail(key, checked)
            },
            key
          )
        )
      }),
      jsxs29(Group, {
        title: t("blocks.similar"),
        children: [
          jsx33(ListRow4, {
            title: t("settings.similar_limit"),
            action: jsx33(Input5, {
              type: "number",
              min: 1,
              max: 24,
              value: similar.limit ?? 8,
              onChange: (event) => setSimilar("limit", Number(event.target.value)),
              className: "hg-input--num"
            })
          }),
          jsx33(ListRow4, {
            title: t("settings.similar_min"),
            action: jsx33(Input5, {
              type: "number",
              min: 1,
              max: 100,
              value: similar.minScore ?? 10,
              onChange: (event) => setSimilar("minScore", Number(event.target.value)),
              className: "hg-input--num"
            })
          })
        ]
      }),
      jsxs29(Group, {
        title: t("blocks.series"),
        children: jsx33(ListRow4, {
          title: t("settings.series_limit"),
          action: numberInput({
            value: series.limit ?? 0,
            min: 0,
            max: 50,
            onChange: setSeriesLimit
          })
        })
      }),
      jsxs29(Group, {
        title: t("app.what_to_play"),
        children: [
          jsx33(ListRow4, {
            title: t("settings.suggest_source"),
            action: select(
              suggest.source ?? "both",
              SUGGEST_SOURCES.map((id) => [id, t(`settings.source_${id}`)]),
              (value) => setSuggest({ source: value })
            )
          }),
          jsx33(ListRow4, {
            title: t("settings.suggest_limit"),
            action: jsx33(Input5, {
              type: "number",
              min: 1,
              max: 10,
              value: suggest.limit ?? 5,
              onChange: (event) => setSuggest({ limit: Number(event.target.value) }),
              className: "hg-input--num"
            })
          })
        ]
      })
    ]
  });
}

// desktop/src/pages/settings/LibrarySection.js
import { ListRow as ListRow6, SegmentedControl as SegmentedControl3, ToggleRow as ToggleRow2 } from "@hermes/plugin-sdk";
import { jsx as jsx35, jsxs as jsxs31 } from "react/jsx-runtime";

// desktop/src/pages/settings/OrderList.js
import { Button as Button16, Codicon as Codicon9, ListRow as ListRow5 } from "@hermes/plugin-sdk";
import { jsx as jsx34, jsxs as jsxs30 } from "react/jsx-runtime";
function OrderList({ items, onMove, onToggle, t }) {
  const last = items.length - 1;
  return jsxs30("div", {
    className: "hg-stack hg-stack--xs",
    children: items.map((item, index) => {
      const pinned = index === 0;
      const action = pinned ? null : jsxs30("div", {
        className: "hg-row",
        children: [
          jsx34(Button16, {
            type: "button",
            variant: "ghost",
            size: "icon-xs",
            "aria-label": t(item.visible ? "settings.hide_section" : "settings.show_section"),
            title: t(item.visible ? "settings.hide_section" : "settings.show_section"),
            onClick: () => onToggle(item.id),
            children: jsx34(Codicon9, { name: item.visible ? "eye" : "eye-closed" })
          }),
          jsx34(Button16, {
            type: "button",
            variant: "ghost",
            size: "icon-xs",
            "aria-label": t("settings.move_up"),
            title: t("settings.move_up"),
            disabled: index === 1,
            onClick: () => onMove(item.id, -1),
            children: jsx34(Codicon9, { name: "arrow-up" })
          }),
          jsx34(Button16, {
            type: "button",
            variant: "ghost",
            size: "icon-xs",
            "aria-label": t("settings.move_down"),
            title: t("settings.move_down"),
            disabled: index === last,
            onClick: () => onMove(item.id, 1),
            children: jsx34(Codicon9, { name: "arrow-down" })
          })
        ]
      });
      return jsx34(ListRow5, { title: item.label, action }, item.id);
    })
  });
}

// desktop/src/pages/settings/LibrarySection.js
var CARD_LABELS = {
  title: "settings.show_title",
  rating: "settings.show_rating",
  favorite: "settings.show_favorite",
  status: "settings.show_status",
  community: "settings.show_community"
};
function LibrarySection({ config, save, t, ctx }) {
  const appearance = config?.appearance ?? {};
  const cards = config?.cards ?? {};
  const sections = appearance.sections ?? {};
  const hiddenList = sections.hidden ?? [];
  const hidden = new Set(hiddenList);
  const flags = cardFlags(config);
  const patchAppearance = (values) => save({ appearance: { ...appearance, ...values } });
  const layout = (values) => save({ appearance: { ...appearance, preset: "custom", ...values } });
  const patchCards = (values) => save({ cards: { ...cards, ...values } });
  const choosePreset = (preset) => {
    const values = presetValues(preset);
    layout(values ? { preset, ...values } : { preset });
    if (values) clearPrefs(ctx?.storage, ["limit"]);
  };
  const order = sectionOrder(config);
  const orderItems = [
    { id: "all", label: t("sections.all"), visible: true },
    ...order.map((id) => ({ id, label: t(`sections.${id}`), visible: !hidden.has(id) }))
  ];
  const toggleSection = (id) => {
    const next = hidden.has(id) ? hiddenList.filter((entry) => entry !== id) : [...hiddenList, id];
    patchAppearance({ sections: { ...sections, hidden: next } });
  };
  const moveSection = (id, direction) => {
    const next = sectionOrder(config);
    const index = next.indexOf(id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    patchAppearance({ sections: { ...sections, order: next } });
  };
  const storedDefault = appearance.defaultSection ?? "all";
  const defaultSection = hidden.has(storedDefault) || !SECTIONS.includes(storedDefault) ? "all" : storedDefault;
  const defaultSectionOptions = SECTIONS.filter((id) => id === "all" || !hidden.has(id)).map(
    (id) => [id, t(`sections.${id}`)]
  );
  return jsxs31("div", {
    className: "hg-settings-section",
    children: [
      jsxs31(Group, {
        title: t("settings.group_layout"),
        children: [
          jsx35(ListRow6, {
            title: t("settings.preset"),
            action: jsx35(SegmentedControl3, {
              value: appearance.preset ?? "default",
              onChange: choosePreset,
              options: PRESET_IDS.map((id) => ({ id, label: t(`settings.preset_${id}`) }))
            })
          }),
          jsx35(ListRow6, {
            title: t("settings.card_width"),
            action: numberInput({
              value: appearance.cardWidth ?? 160,
              min: 120,
              max: 240,
              onChange: (value) => layout({ cardWidth: value })
            })
          }),
          jsx35(ListRow6, {
            title: t("settings.gap"),
            action: numberInput({
              value: appearance.gap ?? 12,
              min: 0,
              max: 32,
              onChange: (value) => layout({ gap: value })
            })
          }),
          jsx35(ListRow6, {
            title: t("settings.card_radius"),
            action: numberInput({
              value: appearance.cardRadius ?? 8,
              min: 0,
              max: 20,
              onChange: (value) => layout({ cardRadius: value })
            })
          }),
          jsx35(ListRow6, {
            title: t("settings.cover_radius"),
            action: numberInput({
              value: appearance.coverRadius ?? 4,
              min: 0,
              max: 20,
              onChange: (value) => layout({ coverRadius: value })
            })
          }),
          jsx35(ListRow6, {
            title: t("settings.cover_ratio"),
            action: jsx35(SegmentedControl3, {
              value: appearance.coverRatio ?? "poster",
              onChange: (value) => layout({ coverRatio: value }),
              options: COVER_RATIOS.map((id) => ({ id, label: t(`settings.cover_${id}`) }))
            })
          })
        ]
      }),
      jsxs31(Group, {
        title: t("settings.group_cards"),
        children: CARD_KEYS.map(
          (key) => jsx35(
            ToggleRow2,
            {
              label: t(CARD_LABELS[key]),
              checked: flags[key],
              onChange: (checked) => patchCards({ [key]: checked })
            },
            key
          )
        )
      }),
      jsxs31(Group, {
        title: t("settings.group_sidebar"),
        children: [
          jsx35(ToggleRow2, {
            label: t("settings.show_counts"),
            checked: appearance.showSectionCounts !== false,
            onChange: (checked) => patchAppearance({ showSectionCounts: checked })
          }),
          jsx35(ToggleRow2, {
            label: t("settings.hide_empty"),
            checked: Boolean(appearance.hideEmptySections),
            onChange: (checked) => patchAppearance({ hideEmptySections: checked })
          }),
          jsx35("p", { className: "hg-note", children: t("settings.sections_hint") }),
          jsx35(OrderList, { items: orderItems, onMove: moveSection, onToggle: toggleSection, t })
        ]
      }),
      jsxs31(Group, {
        title: t("settings.group_defaults"),
        children: [
          jsx35(ListRow6, {
            title: t("settings.page_size"),
            action: select(
              String(appearance.pageSize ?? 48),
              PAGE_SIZES.map((size) => [String(size), String(size)]),
              (value) => {
                layout({ pageSize: Number(value) });
                clearPrefs(ctx?.storage, ["limit"]);
              }
            )
          }),
          jsx35(ListRow6, {
            title: t("settings.default_section"),
            action: select(
              defaultSection,
              defaultSectionOptions,
              (value) => patchAppearance({ defaultSection: value })
            )
          }),
          jsx35(ListRow6, {
            title: t("settings.default_sort"),
            action: select(
              appearance.defaultSort ?? "played",
              SORT_IDS.map((id) => [id, t(`sort.${id}`)]),
              (value) => {
                patchAppearance({ defaultSort: value });
                clearPrefs(ctx?.storage, ["sort"]);
              }
            )
          }),
          jsx35(ListRow6, {
            title: t("settings.default_view"),
            action: jsx35(SegmentedControl3, {
              value: appearance.defaultView ?? "grid",
              onChange: (value) => {
                patchAppearance({ defaultView: value });
                clearPrefs(ctx?.storage, ["view"]);
              },
              options: [
                { id: "grid", label: t("library.view_grid") },
                { id: "list", label: t("library.view_list") }
              ]
            })
          }),
          jsx35("p", { className: "hg-note", children: t("settings.defaults_hint") })
        ]
      })
    ]
  });
}

// desktop/src/pages/settings/PricesSection.js
import { ListRow as ListRow7, ToggleRow as ToggleRow3 } from "@hermes/plugin-sdk";
import { jsx as jsx36, jsxs as jsxs32 } from "react/jsx-runtime";
var LANGUAGES = ["en", "ru", "es", "pt", "de", "fr", "it", "uk", "tr", "zh", "ja", "ko", "ar"];
function PricesSection({ config, save, t }) {
  const prices = config?.prices ?? {};
  const patch = (values) => save({ prices: { ...prices, ...values } });
  return jsxs32("div", {
    className: "hg-settings-section",
    children: [
      jsx36(ToggleRow3, {
        label: t("settings.show_native"),
        checked: prices.showNative !== false,
        onChange: (checked) => patch({ showNative: checked })
      }),
      jsx36(ListRow7, {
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
      jsx36(ListRow7, {
        title: t("settings.store_language"),
        action: select(
          prices.storeLanguage ?? "auto",
          [["auto", t("settings.language_auto")], ...LANGUAGES.map((id) => [id, id])],
          (value) => patch({ storeLanguage: value })
        )
      }),
      jsx36(ToggleRow3, {
        label: t("settings.convert"),
        checked: Boolean(prices.convert),
        onChange: (checked) => patch({ convert: checked })
      }),
      jsx36(ListRow7, {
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

// desktop/src/pages/settings/StatsSection.js
import { ListRow as ListRow8, ToggleRow as ToggleRow4 } from "@hermes/plugin-sdk";
import { jsx as jsx37, jsxs as jsxs33 } from "react/jsx-runtime";
var LIMITS = [
  { key: "topCount", label: "settings.stats_top_count", min: 1, max: 10, fallback: 6 },
  { key: "genreCount", label: "settings.stats_genre_count", min: 1, max: 24, fallback: 12 },
  { key: "yearCount", label: "settings.stats_year_count", min: 1, max: 24, fallback: 12 },
  { key: "seriesCount", label: "settings.stats_series_count", min: 1, max: 24, fallback: 12 }
];
function StatsSection({ config, save, t }) {
  const stats = config?.stats ?? {};
  const hiddenList = stats.hidden ?? [];
  const hidden = new Set(hiddenList);
  const toggle = (id, checked) => {
    const next = checked ? hiddenList.filter((entry) => entry !== id) : [...hiddenList, id];
    save({ stats: { ...stats, hidden: next } });
  };
  const setLimit = (key, value) => save({ stats: { ...stats, [key]: value } });
  return jsxs33("div", {
    className: "hg-settings-section",
    children: [
      jsxs33(Group, {
        title: t("settings.group_cards"),
        children: STATS_CARD_IDS.map(
          (id) => jsx37(
            ToggleRow4,
            {
              label: t(id === "tiles" ? "settings.stats_tiles" : `stats.${id}`),
              checked: !hidden.has(id),
              onChange: (checked) => toggle(id, checked)
            },
            id
          )
        )
      }),
      jsxs33(Group, {
        title: t("settings.group_limits"),
        children: LIMITS.map(
          (limit) => jsx37(
            ListRow8,
            {
              title: t(limit.label),
              action: numberInput({
                value: stats[limit.key] ?? limit.fallback,
                min: limit.min,
                max: limit.max,
                onChange: (value) => setLimit(limit.key, value)
              })
            },
            limit.key
          )
        )
      })
    ]
  });
}

// desktop/src/pages/SettingsPage.js
var TITLES = {
  account: "settings.account",
  library: "settings.library",
  game: "settings.game",
  stats: "settings.stats",
  prices: "settings.prices",
  data: "settings.data",
  about: "settings.about"
};
function SettingsPage({ section = "account", ctx }) {
  const t = makeT(usePluginI18n5(ID));
  const { locale } = useI18n2();
  const api = getApi();
  const config = useQuery7({ queryKey: [ID, "config"], queryFn: () => api.config() });
  const pending = useRef6({});
  const timer = useRef6(null);
  const [status, setStatus] = useState9("idle");
  const flush = useCallback6(async () => {
    const patch = pending.current;
    pending.current = {};
    if (!Object.keys(patch).length) return;
    try {
      const updated = await api.saveConfig(patch);
      if (!Object.keys(pending.current).length) {
        queryClient2.setQueryData?.([ID, "config"], updated);
      }
      setStatus("saved");
    } catch {
      queryClient2.invalidateQueries?.({ queryKey: [ID, "config"] });
      setStatus("error");
    }
  }, [api]);
  const save = useCallback6(
    (patch) => {
      pending.current = mergeDeep(pending.current, patch);
      queryClient2.setQueryData?.([ID, "config"], (current) => mergeDeep(current ?? {}, patch));
      setStatus("saving");
      clearTimeout(timer.current);
      timer.current = setTimeout(flush, 400);
    },
    [flush]
  );
  useEffect7(() => {
    return () => {
      clearTimeout(timer.current);
      if (Object.keys(pending.current).length) flush();
    };
  }, [flush]);
  if (config.error) {
    return jsx38(ErrorView, { error: config.error, onRetry: () => config.refetch?.(), t });
  }
  return jsxs34("div", {
    className: "hg-settings",
    dir: isRtlLocale(locale) ? "rtl" : "ltr",
    children: [
      status !== "idle" ? jsx38("div", {
        role: "status",
        "aria-live": "polite",
        className: `hg-settings__status${status === "error" ? " hg-settings__error" : ""}`,
        children: status === "error" ? t("settings.save_failed") : status === "saving" ? t("settings.saving") : t("settings.saved")
      }) : null,
      body()
    ]
  });
  function body() {
    if (config.isPending) {
      return jsx38("p", { className: "hg-note", children: t("app.loading") });
    }
    const shared = { api, config: config.data, save, t, ctx };
    if (section === "library") return jsx38(LibrarySection, shared);
    if (section === "game") return jsx38(GamePageSection, shared);
    if (section === "stats") return jsx38(StatsSection, shared);
    if (section === "prices") return jsx38(PricesSection, shared);
    if (section === "data") return jsx38(DataSection, shared);
    if (section === "about") return jsx38(AboutSection, { api, t });
    return jsx38(AccountSection, shared);
  }
}
function settingsPage(ctx, pick) {
  return {
    id: "settings",
    title: pick("settings.title", "Backloggd"),
    icon: "game",
    order: 41,
    render: () => jsx38(SettingsPage, { section: "account", ctx }),
    children: SETTINGS_SECTIONS.map((id) => ({
      id,
      title: pick(TITLES[id], id),
      render: () => jsx38(SettingsPage, { section: id, ctx })
    }))
  };
}

// desktop/src/index.js
function ComposerButton({ label }) {
  const config = useValue($config);
  if (config?.blocks?.chatButton === false) return null;
  return jsx39(Button17, {
    variant: "ghost",
    size: "icon-sm",
    "aria-label": label,
    title: label,
    onClick: () => host8.navigate(PAGE_PATH),
    children: jsx39(Codicon10, { name: "game" })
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
      render: () => jsx39(App, { ctx })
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
      render: () => jsx39(ComposerButton, { label: pick("composer.games", "Games") })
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
    const disposeStyles = injectStyles(typeof document === "undefined" ? null : document, styles_default);
    ctx.onDispose?.(disposeStyles);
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
