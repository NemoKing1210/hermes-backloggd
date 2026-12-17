// desktop/src/index.js
import {
  Button as Button24,
  Codicon as Codicon11,
  COMPOSER_AREAS,
  PALETTE_AREA,
  ROUTES_AREA,
  SIDEBAR_NAV_AREA,
  host as host10,
  pluginSettingsHref as pluginSettingsHref2,
  useValue
} from "@hermes/plugin-sdk";
import { jsx as jsx46 } from "react/jsx-runtime";

// desktop/src/styles.css
var styles_default = "/* Hermes Backloggd \u2014 desktop surfaces.\n   Every colour, stroke and surface comes from the app's theme tokens, so the\n   plugin follows light/dark and custom themes. Disk plugins are not scanned by\n   Tailwind; this file is bundled into plugin.js and injected at register time. */\n\n.hg-page {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n  overflow: hidden;\n  background: var(--ui-surface-background);\n  color: var(--ui-text-primary);\n  container-type: inline-size;\n}\n\n.hg-body {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-height: 0;\n}\n\n.hg-scroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n\n.hg-content {\n  padding: 12px 16px 24px;\n}\n\n.hg-stack {\n  display: grid;\n  gap: 16px;\n}\n\n.hg-stack--sm {\n  gap: 8px;\n}\n\n.hg-stack--xs {\n  gap: 4px;\n}\n\n.hg-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.hg-row--wrap {\n  flex-wrap: wrap;\n}\n\n.hg-grow {\n  flex: 1;\n  min-width: 0;\n}\n\n.hg-label {\n  margin: 0;\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--ui-text-quaternary);\n}\n\n.hg-note {\n  margin: 0;\n  font-size: 12px;\n  color: var(--ui-text-tertiary);\n}\n\n.hg-error {\n  margin: 0;\n  font-size: 13px;\n  color: var(--dt-destructive);\n}\n\n.hg-num {\n  font-variant-numeric: tabular-nums;\n}\n\n/* ---- page header cluster ------------------------------------------------ */\n\n/* The host paints page-owned controls inside a tab slot capped at 12rem,\n   which clips a real header. While a page route shows the band belongs to\n   the page, so let that one slot span it. */\n[data-panel-page-header] > [data-slot='pane-tab'] {\n  flex: 1 1 auto;\n  max-width: none;\n}\n\n.hg-page-header {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  padding: 0 8px;\n  color: var(--ui-text-secondary);\n  container-type: inline-size;\n}\n\n.hg-page-header--inline {\n  height: auto;\n  flex-shrink: 0;\n  padding: 6px 16px;\n  border-bottom: 1px solid var(--ui-stroke-secondary);\n}\n\n.hg-page-header__icon {\n  display: block;\n  flex-shrink: 0;\n  width: 20px;\n  height: 20px;\n  object-fit: contain;\n}\n\n.hg-page-header__title {\n  min-width: 0;\n  overflow: hidden;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--ui-text-primary);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* ---- library header and banner ----------------------------------------- */\n\n.hg-library-head {\n  display: grid;\n  flex-shrink: 0;\n  gap: 8px;\n  padding: 14px 12px 2px;\n  background: var(--ui-surface-background);\n}\n\n.hg-library-head__row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  gap: 8px 10px;\n}\n\n.hg-library-head__titles {\n  display: grid;\n  gap: 2px;\n  min-width: 0;\n  padding-bottom: 2px;\n}\n\n.hg-library-head__title {\n  margin: 0;\n  color: var(--ui-text-primary);\n  font-size: 19px;\n  font-weight: 650;\n  line-height: 1.15;\n  letter-spacing: -0.015em;\n}\n\n.hg-library-head__subtitle {\n  margin: 0;\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n  line-height: 1.35;\n}\n\n.hg-library-head__tools {\n  display: flex;\n  flex: 0 0 auto;\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 6px;\n  margin-inline-start: auto;\n}\n\n.hg-library-head__search {\n  flex: 0 1 190px;\n  min-width: 140px;\n  max-width: 230px;\n}\n\n.hg-viewtoggle {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  height: 28px;\n  padding: 2px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-secondary);\n}\n\n.hg-viewtoggle__btn {\n  display: grid;\n  place-items: center;\n  width: 24px;\n  height: 22px;\n  padding: 0;\n  border: 0;\n  border-radius: 4px;\n  background: transparent;\n  color: var(--ui-text-tertiary);\n  cursor: pointer;\n}\n\n.hg-viewtoggle__btn:hover {\n  color: var(--ui-text-primary);\n}\n\n.hg-viewtoggle__btn.is-active {\n  background: var(--ui-bg-primary);\n  color: var(--ui-text-primary);\n}\n\n.hg-viewtoggle__btn:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: 1px;\n}\n\n.hg-library-head__chips {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n  padding-bottom: 4px;\n}\n\n.hg-banner {\n  display: flex;\n  flex-shrink: 0;\n  align-items: center;\n  gap: 8px;\n  padding: 5px 16px;\n  border-bottom: 1px solid var(--ui-stroke-secondary);\n  background: var(--ui-bg-secondary);\n  color: var(--ui-text-secondary);\n  font-size: 12px;\n}\n\n.hg-banner--stale {\n  background: color-mix(in srgb, var(--ui-yellow) 10%, transparent);\n  color: var(--ui-text-primary);\n}\n\n.hg-banner__text {\n  min-width: 0;\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-banner__loader {\n  flex: none;\n  width: 14px;\n  height: 14px;\n}\n\n.hg-banner__dot {\n  flex: none;\n  width: 7px;\n  height: 7px;\n  border-radius: 999px;\n  background: var(--ui-yellow);\n}\n\n.hg-progress {\n  position: relative;\n  flex: 0 1 160px;\n  height: 3px;\n  border-radius: 999px;\n  background: var(--ui-bg-quaternary);\n  overflow: hidden;\n}\n\n.hg-progress::after {\n  position: absolute;\n  inset-block: 0;\n  width: 35%;\n  border-radius: 999px;\n  background: var(--ui-accent);\n  content: '';\n  animation: hg-indeterminate 1.2s ease-in-out infinite;\n}\n\n@keyframes hg-indeterminate {\n  from {\n    inset-inline-start: -35%;\n  }\n  to {\n    inset-inline-start: 100%;\n  }\n}\n\n/* ---- library ------------------------------------------------------------ */\n\n.hg-library {\n  display: grid;\n  flex: 1;\n  grid-template-columns: 210px minmax(0, 1fr);\n  min-height: 0;\n  --hg-dot-done: oklch(from var(--ui-green) l calc(c * 1.35) h);\n  --hg-dot-playing: var(--ui-accent);\n  --hg-dot-backlog: var(--ui-yellow);\n  --hg-dot-wishlist: oklch(from var(--ui-cyan) l calc(c * 2.2) h);\n  --hg-dot-dropped: var(--ui-red);\n  --hg-dot-none: var(--ui-text-quaternary);\n}\n\n.hg-rail {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 12px 8px;\n  overflow-y: auto;\n  border-inline-end: 1px solid var(--ui-stroke-secondary);\n  background: var(--ui-sidebar-surface-background);\n  scrollbar-width: thin;\n}\n\n.hg-rail__group {\n  display: grid;\n  gap: 2px;\n}\n\n.hg-rail__heading {\n  padding: 0 6px 4px;\n  color: var(--ui-text-quaternary);\n  font-size: 10px;\n  line-height: 1.3;\n}\n\n.hg-sidebar {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.hg-rail-card {\n  display: grid;\n  gap: 7px;\n  padding: 10px 11px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-elevated);\n  box-shadow: var(--shadow-xs);\n}\n\n.hg-rail-card__kicker {\n  color: var(--ui-text-quaternary);\n  font-size: 10px;\n  line-height: 1.2;\n}\n\n.hg-rail-card__big {\n  color: var(--ui-text-primary);\n  font-size: 26px;\n  font-weight: 650;\n  line-height: 1;\n  letter-spacing: -0.02em;\n}\n\n.hg-rail-card__big small {\n  margin-inline-start: 4px;\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n  font-weight: 400;\n  letter-spacing: 0;\n}\n\n.hg-rail-progress {\n  display: flex;\n  height: 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--ui-bg-tertiary);\n}\n\n.hg-rail-progress__done {\n  height: 100%;\n  background: var(--hg-dot-done);\n}\n\n.hg-rail-progress__playing {\n  height: 100%;\n  background: var(--hg-dot-playing);\n  opacity: 0.8;\n}\n\n.hg-rail-card__stats {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 2px 8px;\n  color: var(--ui-text-tertiary);\n  font-size: 9px;\n  line-height: 1.3;\n}\n\n.hg-rail-card__stats span {\n  display: grid;\n  gap: 1px;\n  min-width: 0;\n}\n\n.hg-rail-card__stats b {\n  color: var(--ui-text-primary);\n  font-size: 11px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 6px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: 999px;\n  background: var(--ui-bg-tertiary);\n  color: var(--ui-text-secondary);\n  font: inherit;\n  font-size: 11px;\n  cursor: pointer;\n}\n\n.hg-chip:hover {\n  border-color: var(--ui-stroke-tertiary);\n  color: var(--ui-text-primary);\n}\n\n.hg-chip:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: 1px;\n}\n\n.hg-filters-popover {\n  width: min(280px, 80vw);\n}\n\n.hg-filters-popover .hg-rail-card {\n  display: none;\n}\n\n.hg-rail-row {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  min-height: 30px;\n  padding: 3px 8px;\n  border: 0;\n  border-radius: 7px;\n  background: transparent;\n  color: var(--ui-text-secondary);\n  font: inherit;\n  font-size: 12px;\n  text-align: start;\n  cursor: pointer;\n  transition:\n    background-color 0.12s,\n    color 0.12s;\n}\n\n.hg-rail-row:hover {\n  background: var(--ui-row-hover-background);\n  color: var(--ui-text-primary);\n}\n\n.hg-rail-row[aria-pressed='true'] {\n  background: color-mix(in srgb, var(--ui-accent) 12%, transparent);\n  color: var(--ui-text-primary);\n}\n\n.hg-rail-row[aria-pressed='true']::before {\n  position: absolute;\n  inset-block: 5px;\n  inset-inline-start: 0;\n  width: 2px;\n  border-radius: 999px;\n  background: var(--ui-accent);\n  content: '';\n}\n\n.hg-rail-row[aria-pressed='true'] .hg-rail-row__count {\n  color: var(--ui-accent);\n}\n\n.hg-rail-row:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: -1px;\n}\n\n.hg-rail-row__label {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-rail-row__count {\n  margin-inline-start: auto;\n  color: var(--ui-text-quaternary);\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-rail-row__star {\n  flex: none;\n  color: var(--ui-yellow);\n  font-size: 13px;\n}\n\n.hg-rail-dot {\n  flex: none;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--hg-dot-none);\n}\n\n.hg-rail-dot--all {\n  background: conic-gradient(\n    var(--hg-dot-done) 0 33%,\n    var(--hg-dot-playing) 0 66%,\n    var(--hg-dot-backlog) 0\n  );\n}\n\n.hg-rail-dot--playing {\n  background: var(--hg-dot-playing);\n}\n\n.hg-rail-dot--completed {\n  background: var(--hg-dot-done);\n}\n\n.hg-rail-dot--backlog {\n  background: var(--hg-dot-backlog);\n}\n\n.hg-rail-dot--wishlist {\n  background: var(--hg-dot-wishlist);\n}\n\n.hg-rail-dot--retired,\n.hg-rail-dot--shelved,\n.hg-rail-dot--abandoned {\n  background: var(--hg-dot-dropped);\n}\n\n.hg-rail-dot--played_only {\n  background: var(--hg-dot-none);\n}\n\n.hg-rating-grid {\n  display: grid;\n  grid-template-columns: repeat(6, minmax(0, 1fr));\n  gap: 4px;\n  padding: 0 6px;\n}\n\n.hg-rating-grid .hg-pill {\n  display: grid;\n  place-items: center;\n  width: 100%;\n  min-width: 0;\n  height: 26px;\n  padding: 0;\n  border-radius: 6px;\n  font-size: 11px;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-rating-grid .hg-pill--wide {\n  grid-column: 1 / -1;\n  font-size: 10px;\n}\n\n.hg-pills {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n  padding: 0 8px;\n}\n\n.hg-pill {\n  min-width: 26px;\n  padding: 2px 6px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--ui-text-secondary);\n  font: inherit;\n  font-size: 11px;\n  cursor: pointer;\n  transition:\n    background-color 0.12s,\n    color 0.12s;\n}\n\n.hg-pill:hover {\n  background: var(--ui-row-hover-background);\n  color: var(--ui-text-primary);\n}\n\n.hg-pill[aria-pressed='true'] {\n  border-color: transparent;\n  background: var(--ui-accent);\n  color: var(--dt-primary-foreground);\n}\n\n.hg-pill:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: 1px;\n}\n\n.hg-library__main {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n}\n\n.hg-library__scroll {\n  flex: 1;\n  min-height: 0;\n  padding: 10px 10px 24px;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n\n.hg-library__body {\n  display: grid;\n  gap: 14px;\n}\n\n.hg-library__filters {\n  display: none;\n}\n\n.hg-spotlight {\n  display: grid;\n  grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);\n  align-items: stretch;\n  gap: 12px;\n  min-width: 0;\n}\n\n.hg-spotlight--single {\n  grid-template-columns: minmax(0, 1fr);\n}\n\n.hg-now,\n.hg-favs {\n  min-width: 0;\n  padding: 12px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-lg);\n  background: var(--ui-bg-elevated);\n  box-shadow: var(--shadow-xs);\n}\n\n.hg-now {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  align-items: center;\n  gap: 12px;\n  background:\n    radial-gradient(\n      120% 160% at 0% 0%,\n      color-mix(in srgb, var(--ui-accent) 16%, transparent),\n      transparent 60%\n    ),\n    var(--ui-bg-elevated);\n}\n\n.hg-now__cover {\n  display: block;\n  width: 64px;\n  aspect-ratio: 3 / 4;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-tertiary);\n  object-fit: cover;\n}\n\n.hg-now__cover.hg-cover-fallback,\n.hg-favs__cover.hg-cover-fallback {\n  display: grid;\n  place-items: center;\n  overflow: hidden;\n  padding: 4px;\n  color: var(--ui-text-tertiary);\n  font-size: 9px;\n  line-height: 1.2;\n  text-align: center;\n}\n\n.hg-now__body {\n  display: grid;\n  justify-items: start;\n  gap: 4px;\n  min-width: 0;\n}\n\n.hg-now__kicker {\n  color: var(--ui-accent);\n  font-size: 10px;\n  font-weight: 500;\n  line-height: 1.2;\n}\n\n.hg-now__title {\n  max-width: 100%;\n  margin: 0;\n  overflow: hidden;\n  color: var(--ui-text-primary);\n  font-size: 15px;\n  font-weight: 650;\n  line-height: 1.2;\n  letter-spacing: -0.01em;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-now__meta {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 3px 8px;\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n  line-height: 1.35;\n}\n\n.hg-now__status,\n.hg-now__rating {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  color: var(--ui-text-secondary);\n}\n\n.hg-favs {\n  display: grid;\n  align-content: start;\n  gap: 10px;\n}\n\n.hg-favs__head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.hg-favs__title {\n  margin: 0;\n  color: var(--ui-text-primary);\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 1.3;\n}\n\n.hg-favs__count {\n  color: var(--ui-text-quaternary);\n  font-size: 10px;\n}\n\n.hg-favs__row {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 8px;\n}\n\n.hg-favs__item {\n  aspect-ratio: 3 / 4;\n  padding: 0;\n  overflow: hidden;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-tertiary);\n  cursor: pointer;\n}\n\n.hg-favs__item:focus-visible {\n  outline: 2px solid var(--ui-accent);\n  outline-offset: 2px;\n}\n\n.hg-favs__cover {\n  display: block;\n  width: 100%;\n  height: 100%;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-tertiary);\n  object-fit: cover;\n  transition: transform 0.14s ease;\n}\n\n.hg-favs__item:hover .hg-favs__cover {\n  transform: scale(1.03);\n}\n\n.hg-grid {\n  display: grid;\n  gap: calc(var(--hg-gap, 12px) + 2px) var(--hg-gap, 12px);\n  grid-template-columns: repeat(auto-fill, minmax(var(--hg-card-width, 150px), 1fr));\n}\n\n.hg-card {\n  display: grid;\n  gap: 6px;\n  min-width: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--ui-text-primary);\n  font: inherit;\n  text-align: start;\n  cursor: pointer;\n}\n\n.hg-card__poster {\n  position: relative;\n  aspect-ratio: 3 / 4;\n  overflow: hidden;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--hg-card-radius, var(--radius-md));\n  background: var(--ui-bg-tertiary);\n  transition:\n    border-color 0.12s,\n    transform 0.12s,\n    box-shadow 0.12s;\n}\n\n.hg-card__poster--poster {\n  aspect-ratio: 3 / 4;\n}\n\n.hg-card__poster--square {\n  aspect-ratio: 1 / 1;\n}\n\n.hg-card__poster--wide {\n  aspect-ratio: 16 / 9;\n}\n\n.hg-card:hover .hg-card__poster {\n  border-color: var(--ui-stroke-tertiary);\n  box-shadow: var(--shadow-sm);\n  transform: translateY(-1px);\n}\n\n.hg-card:focus-visible {\n  outline: 2px solid var(--ui-accent);\n  outline-offset: 2px;\n  border-radius: var(--radius-md);\n}\n\n.hg-card__img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  border-radius: var(--hg-cover-radius, 0);\n  object-fit: cover;\n}\n\n.hg-card__fallback {\n  display: grid;\n  place-items: center;\n  height: 100%;\n  padding: 8px;\n  color: var(--ui-text-quaternary);\n  font-size: 11px;\n  text-align: center;\n}\n\n/* Covers fade in once decoded; the fallback keeps the same box. */\n.hg-cover {\n  opacity: 0;\n  transition: opacity 0.18s ease-out;\n}\n\n.hg-cover--loaded {\n  opacity: 1;\n}\n\n.hg-list-row__cover.hg-cover-fallback,\n.hg-hero__cover.hg-cover-fallback,\n.hg-choice__cover.hg-cover-fallback,\n.hg-similar__cover.hg-cover-fallback,\n.hg-series-row__cover.hg-cover-fallback,\n.hg-top__cover.hg-cover-fallback {\n  display: block;\n}\n\n.hg-card__fav {\n  position: absolute;\n  top: 4px;\n  inset-inline-end: 4px;\n  display: grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  color: var(--ui-yellow);\n  filter: drop-shadow(\n    0 1px 2px\n      light-dark(\n        color-mix(in srgb, var(--ui-base) 85%, transparent),\n        color-mix(in srgb, var(--ui-bg-primary) 95%, transparent)\n      )\n  );\n}\n\n.hg-card__fav .codicon {\n  font-size: 20px;\n}\n\n.hg-card__rating {\n  position: absolute;\n  bottom: 6px;\n  inset-inline-start: 6px;\n  padding: 2px 7px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: 999px;\n  background: var(--ui-bg-elevated);\n  box-shadow: var(--shadow-xs);\n  color: var(--ui-text-primary);\n  font-size: 11px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-card__title {\n  overflow: hidden;\n  color: var(--ui-text-primary);\n  font-size: 12px;\n  font-weight: 600;\n  line-height: 1.3;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-card__badges {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n  line-height: 1.35;\n}\n\n.hg-card__status {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n}\n\n.hg-card__status-text {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-card__community {\n  margin-inline-start: auto;\n  color: var(--ui-text-quaternary);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n.hg-status-dot {\n  flex: none;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--hg-dot-none, var(--ui-text-quaternary));\n}\n\n.hg-status-dot--playing {\n  background: var(--hg-dot-playing, var(--ui-accent));\n}\n\n.hg-status-dot--completed {\n  background: var(--hg-dot-done, var(--ui-green));\n}\n\n.hg-status-dot--backlog {\n  background: var(--hg-dot-backlog, var(--ui-yellow));\n}\n\n.hg-status-dot--wishlist {\n  background: var(--hg-dot-wishlist, var(--ui-cyan));\n}\n\n.hg-status-dot--retired,\n.hg-status-dot--shelved,\n.hg-status-dot--abandoned {\n  background: var(--hg-dot-dropped, var(--ui-red));\n}\n\n.hg-list {\n  display: grid;\n  gap: 2px;\n}\n\n.hg-list-row {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 4px 8px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--ui-text-primary);\n  font: inherit;\n  font-size: 12px;\n  text-align: start;\n  cursor: pointer;\n}\n\n.hg-list-row:hover {\n  background: var(--ui-row-hover-background);\n}\n\n.hg-list-row:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: -1px;\n}\n\n.hg-list-row__cover {\n  width: 32px;\n  height: 43px;\n  border-radius: 3px;\n  background: var(--ui-bg-tertiary);\n  object-fit: cover;\n}\n\n.hg-list-row__main {\n  display: grid;\n  gap: 2px;\n  min-width: 0;\n}\n\n.hg-list-row__title {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n  font-size: 13px;\n  font-weight: 500;\n}\n\n.hg-list-row__title > span:first-child {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-list-row__rating {\n  color: var(--ui-text-tertiary);\n  font-size: 12px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-list-row .hg-card__community {\n  margin-inline-start: 0;\n}\n\n.hg-list-row .hg-card__badges {\n  gap: 8px;\n}\n\n/* A dot carries the band; the number keeps full text contrast. */\n.hg-card__rating::before,\n.hg-list-row__rating::before {\n  display: inline-block;\n  width: 6px;\n  height: 6px;\n  margin-inline-end: 4px;\n  border-radius: 999px;\n  background: var(--ui-text-quaternary);\n  content: '';\n  vertical-align: 1px;\n}\n\n.hg-rating--high::before {\n  background: var(--ui-green);\n}\n\n.hg-rating--mid::before {\n  background: var(--ui-yellow);\n}\n\n.hg-rating--low::before {\n  background: var(--ui-red);\n}\n\n.hg-pagination {\n  display: flex;\n  flex-shrink: 0;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 16px;\n  border-top: 1px solid var(--ui-stroke-secondary);\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n}\n\n.hg-pagination__spacer {\n  flex: 1;\n}\n\n.hg-empty {\n  display: grid;\n  place-items: center;\n  gap: 12px;\n  min-height: 240px;\n  padding: 24px;\n  text-align: center;\n}\n\n.hg-skeleton {\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-tertiary);\n}\n\n.hg-skeleton--poster {\n  aspect-ratio: 3 / 4;\n  width: 100%;\n}\n\n.hg-skeleton--line {\n  height: 12px;\n  width: 80%;\n  border-radius: 3px;\n}\n\n/* ---- shared card sections ---------------------------------------------- */\n\n.hg-section {\n  display: grid;\n  gap: 8px;\n  min-width: 0;\n}\n\n.hg-section__head {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 20px;\n}\n\n.hg-section__head .hg-label {\n  flex: 1;\n}\n\n.hg-panel {\n  min-width: 0;\n  padding: 12px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-elevated);\n}\n\n.hg-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n\n/* ---- game detail -------------------------------------------------------- */\n\n.hg-game {\n  display: grid;\n  gap: 16px;\n  width: 100%;\n  min-width: 0;\n}\n\n.hg-game-page {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-height: 0;\n  container-type: inline-size;\n}\n\n.hg-game-page .hg-content {\n  padding: 16px clamp(16px, 2.5cqi, 36px) 32px;\n}\n\n.hg-hero {\n  position: relative;\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr);\n  align-items: center;\n  gap: 16px;\n  min-width: 0;\n  padding: 16px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-lg);\n  background: linear-gradient(\n    135deg,\n    color-mix(in srgb, var(--ui-accent) 10%, var(--ui-bg-elevated)),\n    var(--ui-bg-elevated)\n  );\n  box-shadow: var(--shadow-sm);\n}\n\n.hg-hero__cover {\n  width: clamp(88px, 12cqi, 152px);\n  height: auto;\n  aspect-ratio: 3 / 4;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-tertiary);\n  object-fit: cover;\n}\n\n.hg-hero__main {\n  display: grid;\n  gap: 10px;\n  min-width: 0;\n  padding-inline-end: 36px;\n}\n\n.hg-hero__note {\n  position: absolute;\n  top: 12px;\n  inset-inline-end: 12px;\n  z-index: 1;\n}\n\n.hg-hero__note--active {\n  border: 1px solid var(--ui-accent);\n  background: color-mix(in srgb, var(--ui-accent) 14%, transparent);\n  color: var(--ui-accent);\n}\n\n.hg-personal-dialog {\n  width: min(560px, 92vw);\n  max-width: 560px;\n}\n\n.hg-personal__form {\n  display: grid;\n  gap: 12px;\n}\n\n.hg-personal__row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 12px;\n}\n\n.hg-personal__spacer {\n  flex: 1 1 auto;\n}\n\n.hg-hero__title {\n  margin: 0;\n  font-size: clamp(20px, 2.4cqi, 30px);\n  font-weight: 600;\n  line-height: 1.2;\n  overflow-wrap: anywhere;\n}\n\n.hg-hero__facts {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n}\n\n.hg-hero__rating {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 8px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--ui-accent) 14%, transparent);\n  color: var(--ui-text-primary);\n  font-size: 13px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-hero__summary {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px 12px;\n  color: var(--ui-text-tertiary);\n  font-size: 12px;\n}\n\n.hg-bento {\n  display: grid;\n  gap: 16px;\n  grid-template-columns: minmax(0, 1fr);\n  grid-auto-flow: dense;\n}\n\n.hg-section--wide,\n.hg-section--narrow {\n  grid-column: span 1;\n  min-width: 0;\n}\n\n.hg-bento .hg-section {\n  grid-template-rows: auto 1fr;\n}\n\n.hg-bar {\n  display: grid;\n  grid-template-columns: 22px minmax(0, 1fr) 48px;\n  align-items: center;\n  gap: 8px;\n  font-size: 11px;\n}\n\n.hg-bar__label,\n.hg-bar__value {\n  color: var(--ui-text-quaternary);\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-bar__track {\n  height: 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--ui-bg-tertiary);\n}\n\n.hg-bar__fill {\n  height: 100%;\n  border-radius: 999px;\n  background: var(--ui-accent);\n}\n\n.hg-stats {\n  display: grid;\n  gap: 8px;\n  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));\n}\n\n.hg-hltb__grid {\n  display: grid;\n  gap: 8px;\n  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));\n}\n\n.hg-hltb__grid .hg-metric {\n  padding: 10px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-secondary);\n}\n\n.hg-metric {\n  display: grid;\n  gap: 2px;\n}\n\n.hg-metric__value {\n  font-size: 18px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-metric__label {\n  color: var(--ui-text-quaternary);\n  font-size: 11px;\n}\n\n.hg-price {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  gap: 10px;\n}\n\n.hg-price__native {\n  font-size: 18px;\n  font-weight: 600;\n}\n\n.hg-steam__top {\n  display: grid;\n  gap: 12px;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  align-items: start;\n}\n\n.hg-steam__price {\n  display: grid;\n  gap: 4px;\n  justify-items: start;\n}\n\n.hg-steam__reviews .hg-meter {\n  max-width: none;\n}\n\n.hg-steam__facts {\n  display: grid;\n  gap: 4px 12px;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  color: var(--ui-text-tertiary);\n  font-size: 12px;\n}\n\n.hg-meta__head {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  gap: 4px 12px;\n}\n\n.hg-meta__rating {\n  color: var(--ui-text-primary);\n  font-size: 16px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-meta__distribution {\n  display: grid;\n  gap: 4px;\n}\n\n.hg-meter {\n  display: grid;\n  gap: 4px;\n  max-width: 280px;\n}\n\n.hg-meter__track {\n  height: 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--ui-bg-tertiary);\n}\n\n.hg-meter__fill {\n  height: 100%;\n  border-radius: 999px;\n  background: var(--ui-green);\n}\n\n.hg-shots {\n  display: grid;\n  gap: 8px;\n  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));\n}\n\n.hg-shot {\n  display: block;\n  width: 100%;\n  aspect-ratio: 16 / 9;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  object-fit: cover;\n  transition: border-color 0.12s;\n}\n\n.hg-shot-button {\n  display: block;\n  width: 100%;\n  padding: 0;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  cursor: zoom-in;\n}\n\n.hg-shot-button:hover .hg-shot,\n.hg-shot-button:focus-visible .hg-shot {\n  border-color: var(--ui-stroke-tertiary);\n}\n\n.hg-shot-button:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: 2px;\n}\n\n.hg-choice {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 6px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--ui-text-primary);\n  font: inherit;\n  text-align: start;\n  cursor: pointer;\n}\n\n.hg-choice:hover {\n  background: var(--ui-row-hover-background);\n}\n\n.hg-choice:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: -1px;\n}\n\n.hg-choice__cover {\n  width: 40px;\n  height: 53px;\n  border-radius: 3px;\n  background: var(--ui-bg-tertiary);\n  object-fit: cover;\n}\n\n.hg-choice__title {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 500;\n}\n\n.hg-choice__meta {\n  display: block;\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n}\n\n.hg-similar__grid {\n  display: grid;\n  gap: 12px;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n}\n\n.hg-similar__group {\n  gap: 8px;\n}\n\n.hg-similar__group-head {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  padding-inline: 2px;\n}\n\n.hg-similar__count {\n  font-size: 11px;\n  color: var(--ui-text-quaternary);\n}\n\n.hg-similar__card {\n  display: grid;\n  grid-template-columns: 76px minmax(0, 1fr);\n  align-items: start;\n  gap: 14px;\n  width: 100%;\n  min-width: 0;\n  padding: 12px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-secondary);\n  color: var(--ui-text-primary);\n  font: inherit;\n  text-align: start;\n  cursor: pointer;\n  transition:\n    border-color 0.12s,\n    background-color 0.12s,\n    box-shadow 0.12s,\n    transform 0.12s;\n}\n\n.hg-similar__card:hover {\n  border-color: var(--ui-stroke-tertiary);\n  background: var(--ui-bg-elevated);\n  box-shadow: var(--shadow-sm);\n  transform: translateY(-1px);\n}\n\n.hg-similar__card:focus-visible {\n  outline: 2px solid var(--ui-accent);\n  outline-offset: 1px;\n}\n\n.hg-similar__cover {\n  width: 76px;\n  height: 101px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-tertiary);\n  object-fit: cover;\n}\n\n.hg-similar__body {\n  display: grid;\n  align-content: start;\n  gap: 7px;\n  min-width: 0;\n}\n\n.hg-similar__head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n  min-width: 0;\n}\n\n.hg-similar__title {\n  min-width: 0;\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 1.3;\n  overflow-wrap: anywhere;\n}\n\n.hg-similar__score {\n  flex: none;\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n\n.hg-similar__meta {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 5px;\n}\n\n.hg-similar__genres {\n  overflow: hidden;\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-similar__chips {\n  gap: 5px;\n}\n\n@media (max-width: 480px) {\n  .hg-similar__grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .hg-similar__card {\n    grid-template-columns: 64px minmax(0, 1fr);\n    gap: 10px;\n    padding: 10px;\n  }\n\n  .hg-similar__cover {\n    width: 64px;\n    height: 85px;\n  }\n}\n\n.hg-series-row {\n  display: grid;\n  grid-template-columns: 18px 28px minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  padding: 4px 6px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: transparent;\n  color: var(--ui-text-primary);\n  font: inherit;\n  font-size: 12px;\n  text-align: start;\n  cursor: pointer;\n}\n\n.hg-series-row__cover {\n  width: 28px;\n  height: 37px;\n  border-radius: 3px;\n  background: var(--ui-bg-tertiary);\n  object-fit: cover;\n}\n\n.hg-series-row:hover {\n  background: var(--ui-row-hover-background);\n}\n\n.hg-series-row:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: -1px;\n}\n\n.hg-series-row__index {\n  color: var(--ui-text-quaternary);\n  font-variant-numeric: tabular-nums;\n}\n\n/* ---- stats -------------------------------------------------------------- */\n\n.hg-stats-page {\n  display: grid;\n  gap: 14px;\n  max-width: 1240px;\n  margin-inline: auto;\n  --hg-good: oklch(from var(--ui-green) l calc(c * 1.35) h);\n  --hg-warn: var(--ui-yellow);\n  --hg-status-completed: var(--hg-good);\n  --hg-status-playing: var(--ui-accent);\n  --hg-status-dropped: var(--ui-red);\n  --hg-status-played-only: oklch(from var(--ui-purple) l calc(c * 1.5) h);\n  --hg-status-backlog: var(--hg-warn);\n  --hg-status-wishlist: oklch(from var(--ui-cyan) l calc(c * 2.2) h);\n}\n\n.hg-stats__overview {\n  display: grid;\n  gap: 16px;\n  padding: 16px 18px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-lg);\n  background: linear-gradient(\n    135deg,\n    color-mix(in srgb, var(--ui-accent) 9%, var(--ui-bg-elevated)),\n    var(--ui-bg-elevated) 58%\n  );\n  box-shadow: var(--shadow-sm);\n}\n\n.hg-stats__strip {\n  display: grid;\n  grid-template-columns: repeat(6, minmax(0, 1fr));\n}\n\n.hg-stats__rule {\n  height: 1px;\n  background: var(--ui-stroke-secondary);\n}\n\n.hg-tile {\n  display: grid;\n  align-content: center;\n  gap: 2px;\n  min-width: 0;\n  padding: 2px 14px;\n  border-inline-start: 1px solid var(--ui-stroke-tertiary);\n}\n\n.hg-tile:first-child {\n  padding-inline-start: 0;\n  border-inline-start: 0;\n}\n\n.hg-tile__label {\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n  line-height: 1.3;\n}\n\n.hg-tile__value {\n  color: var(--ui-text-primary);\n  font-size: 22px;\n  font-weight: 600;\n  line-height: 1.15;\n  letter-spacing: -0.01em;\n  overflow-wrap: anywhere;\n}\n\n.hg-tile__hint {\n  color: var(--ui-text-quaternary);\n  font-size: 11px;\n  line-height: 1.3;\n}\n\n.hg-tile--lead .hg-tile__value {\n  font-size: 40px;\n  line-height: 1;\n  letter-spacing: -0.03em;\n}\n\n.hg-mix {\n  display: grid;\n  gap: 10px;\n  min-width: 0;\n}\n\n.hg-mix__head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.hg-mix__total {\n  color: var(--ui-text-quaternary);\n  font-size: 11px;\n}\n\n.hg-mix__bar {\n  display: flex;\n  gap: 2px;\n  height: 8px;\n  min-width: 0;\n}\n\n.hg-mix__seg {\n  min-width: 3px;\n  border-radius: 999px;\n}\n\n.hg-mix__legend {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 7px 18px;\n}\n\n.hg-mix__item {\n  display: grid;\n  grid-template-columns: 8px minmax(0, 1fr) auto 38px;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n  font-size: 12px;\n}\n\n.hg-mix__item--zero {\n  opacity: 0.5;\n}\n\n.hg-mix__swatch {\n  flex: none;\n  width: 8px;\n  height: 8px;\n  border-radius: 2px;\n}\n\n.hg-mix__name {\n  overflow: hidden;\n  color: var(--ui-text-secondary);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-mix__count {\n  color: var(--ui-text-primary);\n  font-weight: 500;\n}\n\n.hg-mix__pct {\n  color: var(--ui-text-quaternary);\n  text-align: end;\n}\n\n.hg-stats__grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr));\n  gap: 12px;\n  align-items: start;\n}\n\n.hg-stats__split {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));\n  gap: 12px;\n  align-items: start;\n}\n\n.hg-stat-card {\n  display: grid;\n  align-content: start;\n  gap: 12px;\n  min-width: 0;\n  padding: 14px 16px 16px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-lg);\n  background: var(--ui-bg-elevated);\n  box-shadow: var(--shadow-xs);\n}\n\n.hg-stat-card--wide {\n  grid-column: 1 / -1;\n}\n\n.hg-stat-card__head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n  min-width: 0;\n}\n\n.hg-stat-card__title {\n  margin: 0;\n  color: var(--ui-text-primary);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.3;\n}\n\n.hg-stat-card__foot {\n  margin: 0;\n  color: var(--ui-text-quaternary);\n  font-size: 11px;\n  line-height: 1.4;\n}\n\n.hg-chart {\n  display: grid;\n  gap: 7px;\n  align-content: start;\n  min-width: 0;\n}\n\n.hg-chart__row {\n  display: grid;\n  grid-template-columns: minmax(64px, 36%) minmax(0, 1fr) auto;\n  align-items: center;\n  gap: 10px;\n  font-size: 12px;\n}\n\n.hg-chart--share .hg-chart__row {\n  grid-template-columns: minmax(64px, 36%) minmax(0, 1fr) auto 36px;\n}\n\n.hg-chart--grid {\n  grid-auto-flow: column;\n  grid-template-columns: repeat(var(--hg-cols, 1), minmax(0, 1fr));\n  grid-template-rows: repeat(var(--hg-rows, 1), auto);\n  column-gap: 24px;\n}\n\n.hg-chart__label {\n  overflow: hidden;\n  color: var(--ui-text-secondary);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-chart__track {\n  height: 8px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--ui-bg-tertiary);\n}\n\n.hg-chart__fill {\n  height: 100%;\n  border-radius: 999px;\n  background: var(--ui-accent);\n  transition: width 0.2s ease;\n}\n\n.hg-chart__value {\n  min-width: 18px;\n  color: var(--ui-text-primary);\n  font-weight: 500;\n  font-variant-numeric: tabular-nums;\n  text-align: end;\n}\n\n.hg-chart__share {\n  color: var(--ui-text-quaternary);\n  font-variant-numeric: tabular-nums;\n  text-align: end;\n}\n\n.hg-columns {\n  margin: 0;\n  min-width: 0;\n}\n\n.hg-columns__plot {\n  display: grid;\n  grid-template-columns: repeat(var(--hg-cols, 1), minmax(20px, 1fr));\n  align-items: end;\n  gap: 4px;\n  padding-top: 18px;\n  overflow-x: auto;\n  scrollbar-width: thin;\n}\n\n.hg-columns__col {\n  position: relative;\n  display: grid;\n  justify-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n\n.hg-columns--values .hg-columns__plot {\n  padding-top: 0;\n}\n\n.hg-columns__value {\n  position: absolute;\n  top: -18px;\n  color: var(--ui-text-secondary);\n  font-size: 10px;\n  line-height: 1;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.12s;\n}\n\n.hg-columns__value--static {\n  position: static;\n  opacity: 1;\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n}\n\n.hg-columns__col:hover .hg-columns__value {\n  opacity: 1;\n}\n\n.hg-columns__bar-area {\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  width: 100%;\n  height: 112px;\n  border-bottom: 1px solid var(--ui-stroke-secondary);\n}\n\n.hg-columns__bar {\n  width: min(24px, 100%);\n  border-radius: 4px 4px 0 0;\n  background: var(--ui-accent);\n  transition: opacity 0.12s;\n}\n\n.hg-columns__col:hover .hg-columns__bar {\n  opacity: 0.82;\n}\n\n.hg-columns__tick {\n  color: var(--ui-text-quaternary);\n  font-size: 10px;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n.hg-table {\n  display: grid;\n  gap: 2px;\n  font-size: 12px;\n}\n\n.hg-table__row {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 48px 48px 60px;\n  align-items: center;\n  gap: 8px;\n  padding: 4px 8px;\n  border-radius: var(--radius-sm);\n}\n\n.hg-table__row:hover {\n  background: var(--ui-row-hover-background);\n}\n\n.hg-table--series .hg-table__row {\n  grid-template-columns: minmax(0, 1.1fr) 44px minmax(84px, 0.9fr) 54px minmax(0, 1.3fr);\n}\n\n.hg-table--series .hg-table__head {\n  padding-bottom: 6px;\n  border-bottom: 1px solid var(--ui-stroke-secondary);\n  border-radius: 0;\n}\n\n.hg-table--series .hg-table__head:hover {\n  background: transparent;\n}\n\n.hg-table__head {\n  color: var(--ui-text-quaternary);\n  font-size: 11px;\n}\n\n.hg-table__name {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-table__num {\n  color: var(--ui-text-tertiary);\n  font-variant-numeric: tabular-nums;\n  text-align: end;\n}\n\n.hg-table__done {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  min-width: 0;\n}\n\n.hg-meter {\n  flex: 1;\n  height: 5px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--ui-bg-tertiary);\n}\n\n.hg-meter__fill {\n  display: block;\n  height: 100%;\n  border-radius: 999px;\n  background: var(--hg-good, var(--ui-green));\n}\n\n.hg-table__best {\n  overflow: hidden;\n  color: var(--ui-text-secondary);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-budget {\n  display: grid;\n  gap: 12px;\n  min-width: 0;\n}\n\n.hg-budget__cells {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 12px;\n}\n\n.hg-budget__cell {\n  display: grid;\n  gap: 2px;\n  min-width: 0;\n}\n\n.hg-budget__label {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n  line-height: 1.3;\n}\n\n.hg-budget__value {\n  color: var(--ui-text-primary);\n  font-size: 18px;\n  font-weight: 600;\n  line-height: 1.2;\n}\n\n.hg-budget__hint {\n  color: var(--ui-text-quaternary);\n  font-size: 11px;\n}\n\n.hg-history {\n  display: grid;\n  gap: 12px;\n  min-width: 0;\n}\n\n.hg-history__insights {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n\n.hg-insight {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 9px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--ui-accent) 10%, transparent);\n  color: var(--ui-text-secondary);\n  font-size: 11px;\n  line-height: 1.3;\n}\n\n.hg-insight__icon {\n  display: inline-flex;\n  color: var(--ui-accent);\n  font-size: 12px;\n}\n\n.hg-history__diff {\n  display: grid;\n  gap: 6px;\n}\n\n.hg-diff {\n  display: grid;\n  grid-template-columns: auto minmax(0, 1fr) auto;\n  align-items: baseline;\n  gap: 8px;\n  font-size: 12px;\n}\n\n.hg-diff__label {\n  color: var(--ui-text-tertiary);\n  white-space: nowrap;\n}\n\n.hg-diff__names {\n  overflow: hidden;\n  color: var(--ui-text-secondary);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-diff__count {\n  min-width: 18px;\n  padding: 0 5px;\n  border-radius: 999px;\n  background: var(--ui-bg-secondary);\n  color: var(--ui-text-secondary);\n  font-size: 10px;\n  line-height: 16px;\n  text-align: center;\n}\n\n.hg-diff--added .hg-diff__count {\n  background: color-mix(in srgb, var(--ui-accent) 14%, transparent);\n}\n\n.hg-diff--done .hg-diff__count {\n  background: color-mix(in srgb, var(--hg-good) 16%, transparent);\n}\n\n.hg-diff--dropped .hg-diff__count {\n  background: color-mix(in srgb, var(--ui-red) 14%, transparent);\n}\n\n.hg-diff--rating .hg-diff__count {\n  background: color-mix(in srgb, var(--hg-warn) 16%, transparent);\n}\n\n.hg-history__snaps {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding-top: 10px;\n  border-top: 1px solid var(--ui-stroke-secondary);\n}\n\n.hg-spark {\n  flex: none;\n  width: 108px;\n}\n\n.hg-spark svg {\n  display: block;\n  width: 100%;\n  height: auto;\n  overflow: visible;\n}\n\n.hg-spark__area {\n  fill: color-mix(in srgb, var(--ui-accent) 12%, transparent);\n}\n\n.hg-spark__line {\n  fill: none;\n  stroke: var(--ui-accent);\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  stroke-width: 2;\n}\n\n.hg-spark__dot {\n  fill: var(--ui-accent);\n  stroke: var(--ui-bg-elevated);\n  stroke-width: 2;\n}\n\n.hg-history__snap-list {\n  display: grid;\n  flex: 1;\n  gap: 3px;\n  min-width: 0;\n}\n\n.hg-history__snap {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n  font-size: 11px;\n}\n\n.hg-history__snap-date {\n  color: var(--ui-text-tertiary);\n  white-space: nowrap;\n}\n\n.hg-history__snap-total {\n  color: var(--ui-text-primary);\n  font-weight: 500;\n}\n\n.hg-top {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));\n  gap: 12px;\n}\n\n.hg-top__item {\n  display: grid;\n  gap: 8px;\n  min-width: 0;\n  padding: 0;\n  border: 0;\n  border-radius: var(--radius-md);\n  background: transparent;\n  color: var(--ui-text-primary);\n  font: inherit;\n  text-align: start;\n  cursor: pointer;\n}\n\n.hg-top__item:focus-visible {\n  outline: 2px solid var(--ui-accent);\n  outline-offset: 2px;\n}\n\n.hg-top__cover-wrap {\n  position: relative;\n  display: block;\n  overflow: hidden;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-tertiary);\n  box-shadow: var(--shadow-xs);\n  transition:\n    transform 0.14s,\n    box-shadow 0.14s,\n    border-color 0.14s;\n}\n\n.hg-top__item:hover .hg-top__cover-wrap {\n  border-color: var(--ui-stroke-tertiary);\n  box-shadow: var(--shadow-md);\n  transform: translateY(-2px);\n}\n\n.hg-top__cover {\n  display: block;\n  width: 100%;\n  aspect-ratio: 3 / 4;\n  border-radius: 0;\n  background: var(--ui-bg-tertiary);\n  object-fit: cover;\n}\n\n.hg-top__rank {\n  position: absolute;\n  top: 6px;\n  inset-inline-start: 6px;\n  display: grid;\n  place-items: center;\n  min-width: 20px;\n  height: 20px;\n  padding: 0 5px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: 999px;\n  background: var(--ui-bg-elevated);\n  color: var(--ui-text-secondary);\n  font-size: 10px;\n  font-weight: 600;\n  line-height: 1;\n  box-shadow: var(--shadow-xs);\n}\n\n.hg-top__item:nth-child(-n + 3) .hg-top__rank {\n  border-color: var(--ui-accent);\n  background: color-mix(in srgb, var(--ui-accent) 16%, var(--ui-bg-elevated));\n  color: var(--ui-accent);\n}\n\n.hg-top__body {\n  display: grid;\n  gap: 3px;\n  min-width: 0;\n  padding-inline: 2px;\n}\n\n.hg-top__title {\n  overflow: hidden;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 1.3;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-top__meta {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n}\n\n.hg-top__star {\n  color: var(--ui-yellow);\n  font-size: 11px;\n}\n\n.hg-stats__pills {\n  gap: 6px;\n  padding: 0;\n}\n\n.hg-stats__pills .hg-pill {\n  padding: 4px 10px;\n  border-radius: 999px;\n  font-size: 12px;\n}\n\n@container (max-width: 640px) {\n  .hg-stats__strip {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: 14px 0;\n  }\n\n  .hg-tile:nth-child(3n + 1) {\n    padding-inline-start: 0;\n    border-inline-start: 0;\n  }\n\n  .hg-mix__legend {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n\n  .hg-chart--grid {\n    grid-auto-flow: row;\n    grid-template-columns: minmax(0, 1fr);\n    grid-template-rows: none;\n    row-gap: 7px;\n  }\n}\n\n@container (max-width: 420px) {\n  .hg-stats__strip {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n\n  .hg-tile:nth-child(3n + 1) {\n    padding-inline-start: 14px;\n    border-inline-start: 1px solid var(--ui-stroke-tertiary);\n  }\n\n  .hg-tile:nth-child(2n + 1) {\n    padding-inline-start: 0;\n    border-inline-start: 0;\n  }\n\n  .hg-tile--lead .hg-tile__value {\n    font-size: 32px;\n  }\n\n  .hg-mix__legend {\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .hg-budget__cells {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n\n@container (max-width: 560px) {\n  .hg-table--series .hg-table__row {\n    grid-template-columns: minmax(0, 1.2fr) 40px minmax(76px, 1fr) 48px;\n  }\n\n  .hg-table--series .hg-table__best {\n    display: none;\n  }\n}\n\n/* ---- onboarding --------------------------------------------------------- */\n\n.hg-onboard {\n  display: grid;\n  flex: 1;\n  place-items: center;\n  padding: 32px 16px;\n  overflow-y: auto;\n}\n\n.hg-onboard__card {\n  display: grid;\n  gap: 12px;\n  width: 100%;\n  max-width: 560px;\n  padding: 20px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-lg);\n  background: var(--ui-bg-elevated);\n  box-shadow: var(--shadow-sm);\n}\n\n.hg-onboard__icon {\n  display: grid;\n  place-items: center;\n  width: 40px;\n  height: 40px;\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-tertiary);\n  color: var(--ui-text-secondary);\n}\n\n.hg-onboard__title {\n  margin: 0;\n  font-size: 18px;\n  font-weight: 600;\n}\n\n.hg-onboard__body {\n  margin: 0;\n  color: var(--ui-text-tertiary);\n  font-size: 13px;\n}\n\n.hg-onboard__form {\n  display: flex;\n  gap: 8px;\n  width: 100%;\n}\n\n.hg-onboard__account {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 12px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-secondary);\n}\n\n.hg-onboard__avatar {\n  width: 48px;\n  height: 48px;\n  border-radius: var(--radius-sm);\n  object-fit: cover;\n}\n\n.hg-onboard__progress {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--ui-text-tertiary);\n  font-size: 12px;\n}\n\n.hg-onboard__spinner {\n  flex: none;\n  width: 24px;\n  height: 24px;\n}\n\n/* ---- dialogs ------------------------------------------------------------ */\n\n.hg-dialog {\n  display: grid;\n  gap: 12px;\n}\n\n.hg-dialog__list {\n  display: grid;\n  gap: 2px;\n  max-height: min(60vh, 420px);\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n\n/* ---- screenshot gallery ------------------------------------------------- */\n\n.hg-viewer {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  width: min(94vw, 1680px);\n  max-width: 94vw;\n  height: min(92vh, 980px);\n  padding: 12px;\n  overflow: hidden;\n  box-sizing: border-box;\n}\n\n.hg-visually-hidden {\n  position: absolute;\n  inset-inline-start: -9999px;\n}\n\n.hg-viewer__bar {\n  display: flex;\n  flex: 0 0 auto;\n  align-items: center;\n  gap: 10px;\n  min-height: 32px;\n}\n\n.hg-viewer__meta {\n  display: flex;\n  flex: 1 1 auto;\n  align-items: baseline;\n  gap: 8px;\n  min-width: 0;\n}\n\n.hg-viewer__counter {\n  flex: none;\n  font-size: 12px;\n  color: var(--ui-text-tertiary);\n}\n\n.hg-viewer__caption {\n  overflow: hidden;\n  font-size: 13px;\n  color: var(--ui-text-secondary);\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.hg-viewer__tools {\n  display: flex;\n  flex: none;\n  align-items: center;\n  gap: 4px;\n}\n\n.hg-viewer__zoom {\n  min-width: 40px;\n  font-size: 11px;\n  color: var(--ui-text-tertiary);\n  text-align: center;\n}\n\n.hg-viewer__frame {\n  position: relative;\n  flex: 1 1 auto;\n  min-height: 0;\n  overflow: hidden;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-md);\n  background: var(--ui-bg-tertiary);\n  touch-action: none;\n}\n\n.hg-viewer__image {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  padding: 8px;\n  box-sizing: border-box;\n}\n\n.hg-viewer__image img {\n  display: block;\n  max-width: 100%;\n  max-height: 100%;\n  border-radius: 2px;\n  object-fit: contain;\n  user-select: none;\n  -webkit-user-drag: none;\n  box-shadow: var(--shadow-sm);\n}\n\n.hg-viewer__error {\n  padding: 12px 16px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-secondary);\n  color: var(--ui-text-tertiary);\n  font-size: 13px;\n}\n\n.hg-viewer__nav {\n  position: absolute;\n  top: 50%;\n  z-index: 2;\n  transform: translateY(-50%);\n  box-shadow: var(--shadow-sm);\n}\n\n.hg-viewer__nav--prev {\n  inset-inline-start: 10px;\n}\n\n.hg-viewer__nav--next {\n  inset-inline-end: 10px;\n}\n\n.hg-viewer__thumbs {\n  display: flex;\n  flex: 0 0 auto;\n  align-items: center;\n  height: 74px;\n  padding: 4px 2px;\n  overflow-x: auto;\n  overflow-y: hidden;\n  scrollbar-width: thin;\n}\n\n.hg-viewer__thumbs-track {\n  display: flex;\n  flex: 0 0 auto;\n  align-items: center;\n  gap: 8px;\n  margin-inline: auto;\n}\n\n.hg-viewer__thumbs::-webkit-scrollbar {\n  height: 8px;\n}\n\n.hg-viewer__thumbs::-webkit-scrollbar-thumb {\n  border-radius: 4px;\n  background: var(--ui-stroke-secondary);\n}\n\n.hg-viewer__thumb {\n  flex: 0 0 auto;\n  width: 112px;\n  height: 63px;\n  padding: 0;\n  overflow: hidden;\n  border: 2px solid transparent;\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-tertiary);\n  cursor: pointer;\n  opacity: 0.55;\n  box-sizing: border-box;\n  transition:\n    opacity 120ms ease,\n    border-color 120ms ease;\n}\n\n.hg-viewer__thumb:hover {\n  opacity: 0.9;\n}\n\n.hg-viewer__thumb[aria-current='true'] {\n  border-color: var(--ui-accent);\n  opacity: 1;\n}\n\n.hg-viewer__thumb:focus-visible {\n  outline: 2px solid var(--ui-accent);\n  outline-offset: 2px;\n  opacity: 1;\n}\n\n.hg-viewer__thumb-img {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n@media (max-width: 720px) {\n  .hg-viewer {\n    width: 100vw;\n    max-width: 100vw;\n    height: 100vh;\n    padding: 8px;\n  }\n\n  .hg-viewer__thumb {\n    width: 88px;\n    height: 50px;\n  }\n\n  .hg-viewer__thumbs {\n    height: 60px;\n  }\n\n  .hg-viewer__caption {\n    display: none;\n  }\n}\n\n/* ---- settings ----------------------------------------------------------- */\n\n.hg-settings {\n  display: grid;\n  gap: 4px;\n  max-width: 720px;\n  padding: 4px 0 24px;\n}\n\n.hg-settings__status {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-height: 18px;\n  color: var(--ui-text-tertiary);\n  font-size: 11px;\n}\n\n.hg-settings__error {\n  color: var(--dt-destructive);\n}\n\n.hg-settings-section {\n  display: grid;\n  gap: 2px;\n}\n\n.hg-settings-group {\n  display: grid;\n  gap: 2px;\n  margin-top: 12px;\n}\n\n.hg-settings-group__title {\n  margin: 0;\n  padding: 2px 0;\n}\n\n.hg-input--num {\n  width: 90px;\n}\n\n.hg-select-trigger {\n  min-width: 150px;\n}\n\n.hg-pre {\n  max-height: 220px;\n  margin: 0;\n  padding: 8px;\n  overflow: auto;\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-tertiary);\n  font-family: var(--font-mono);\n  font-size: 10px;\n}\n\n/* ---- responsive --------------------------------------------------------- */\n\n@container (max-width: 720px) {\n  .hg-library {\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .hg-rail {\n    display: none;\n  }\n\n  .hg-library__filters {\n    display: inline-flex;\n  }\n}\n\n@container (max-width: 620px) {\n  .hg-spotlight {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n\n@container (max-width: 420px) {\n  .hg-library-head__tools {\n    flex-wrap: wrap;\n  }\n\n  .hg-library-head__search {\n    flex: 1 1 120px;\n    min-width: 110px;\n  }\n}\n\n@container (min-width: 560px) {\n  .hg-bento {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n\n  .hg-section--wide {\n    grid-column: span 2;\n  }\n}\n\n@container (min-width: 900px) {\n  .hg-bento {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n\n  .hg-section--wide {\n    grid-column: span 2;\n  }\n}\n\n@container (max-width: 520px) {\n  .hg-page-header__account {\n    display: none;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .hg-page *,\n  .hg-dialog *,\n  .hg-viewer * {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n\n/* ---- personal overlay, digests and import ------------------------------ */\n\n.hg-field {\n  display: grid;\n  gap: 4px;\n}\n\n.hg-textarea {\n  width: 100%;\n  min-height: 72px;\n  padding: 6px 8px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-secondary);\n  color: var(--ui-text-primary);\n  font: inherit;\n  font-size: 12px;\n  resize: vertical;\n}\n\n.hg-textarea::placeholder {\n  color: var(--ui-text-quaternary);\n  opacity: 1;\n}\n\n.hg-textarea:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: 1px;\n}\n\n.hg-check-row {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--ui-text-secondary);\n}\n\n.hg-digest {\n  padding: 8px 10px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-secondary);\n  white-space: pre-line;\n}\n\n/* ---- loading skeletons -------------------------------------------------- */\n\n.hg-skel {\n  flex-shrink: 0;\n}\n\n.hg-skeleton-page {\n  gap: 0;\n}\n\n.hg-skeleton-header {\n  flex: 0 0 auto;\n  height: auto;\n  min-height: 46px;\n  padding: 8px 16px;\n  border-bottom: 1px solid var(--ui-stroke-secondary);\n}\n\n.hg-skel-icon {\n  width: 20px;\n  height: 20px;\n  border-radius: 6px;\n}\n\n.hg-skel-title {\n  width: 132px;\n  height: 15px;\n}\n\n.hg-skel-badge {\n  width: 28px;\n  height: 18px;\n  border-radius: 999px;\n}\n\n.hg-skeleton-tabs {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.hg-skel-tab {\n  width: 58px;\n  height: 24px;\n  border-radius: 6px;\n}\n\n.hg-skel-action {\n  width: 76px;\n  height: 26px;\n  border-radius: 7px;\n}\n\n.hg-skel-action--icon {\n  width: 26px;\n}\n\n.hg-skeleton-banner {\n  display: flex;\n  flex-shrink: 0;\n  align-items: center;\n  gap: 8px;\n  padding: 7px 16px;\n  border-bottom: 1px solid var(--ui-stroke-secondary);\n}\n\n.hg-skel-note {\n  height: 9px;\n}\n\n.hg-skeleton-library {\n  display: grid;\n  flex: 1;\n  grid-template-columns: 210px minmax(0, 1fr);\n  min-height: 0;\n}\n\n.hg-skeleton-rail {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 12px 8px;\n  border-inline-end: 1px solid var(--ui-stroke-secondary);\n  background: var(--ui-sidebar-surface-background);\n}\n\n.hg-skel-rail-group {\n  display: grid;\n  gap: 8px;\n}\n\n.hg-skel-rail-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  height: 18px;\n}\n\n.hg-skel-count {\n  width: 22px;\n  height: 10px;\n  border-radius: 4px;\n}\n\n.hg-skel-pills {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n\n.hg-skel-pill {\n  width: 26px;\n  height: 18px;\n  border-radius: 999px;\n}\n\n.hg-skeleton-main {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n}\n\n.hg-skeleton-toolbar {\n  display: flex;\n  flex-shrink: 0;\n  align-items: center;\n  gap: 8px;\n  padding: 16px 10px 8px;\n}\n\n.hg-skel-search {\n  flex: 1 1 220px;\n  max-width: 320px;\n  height: 28px;\n  border-radius: 6px;\n}\n\n.hg-skel-chip {\n  width: 64px;\n  height: 20px;\n  border-radius: 999px;\n}\n\n.hg-skeleton-scroll {\n  flex: 1;\n  min-height: 0;\n  padding: 10px 10px 24px;\n  overflow: hidden;\n}\n\n.hg-skel-card {\n  display: grid;\n  gap: 6px;\n  min-width: 0;\n}\n\n.hg-skel-poster {\n  width: 100%;\n  aspect-ratio: 3 / 4;\n  border-radius: var(--radius-md);\n}\n\n.hg-skel-poster--square {\n  aspect-ratio: 1 / 1;\n}\n\n.hg-skel-poster--wide {\n  aspect-ratio: 16 / 9;\n}\n\n.hg-skel-line {\n  height: 11px;\n  border-radius: 3px;\n}\n\n.hg-skel-line--title {\n  max-width: 88%;\n}\n\n.hg-skel-line--meta {\n  width: 46px;\n  height: 9px;\n}\n\n.hg-skel-line--value {\n  height: 16px;\n}\n\n.hg-skel-badge-row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.hg-skel-list-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px 10px;\n}\n\n.hg-skel-row-cover {\n  width: 44px;\n  height: 58px;\n  border-radius: var(--radius-sm);\n}\n\n.hg-skel-list-main {\n  display: flex;\n  flex: 1;\n  min-width: 0;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.hg-skeleton-stats-body {\n  gap: 16px;\n}\n\n.hg-skel-tile {\n  display: grid;\n  gap: 6px;\n  align-content: center;\n  min-height: 64px;\n}\n\n.hg-skel-chart-card {\n  display: grid;\n  gap: 12px;\n  align-content: start;\n  min-height: 160px;\n}\n\n.hg-skel-bar {\n  width: 100%;\n  height: 8px;\n  border-radius: 999px;\n}\n\n.hg-skel-heading {\n  height: 11px;\n}\n\n.hg-skel-chart {\n  width: 100%;\n  height: 112px;\n  border-radius: var(--radius-sm);\n}\n\n.hg-skel-history {\n  display: grid;\n  gap: 8px;\n}\n\n.hg-skel-history-line {\n  width: 86%;\n  height: 10px;\n  border-radius: 3px;\n}\n\n.hg-skel-history-line--short {\n  width: 54%;\n}\n\n.hg-skeleton-settings {\n  display: grid;\n  gap: 8px;\n}\n\n.hg-skel-section-head {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 4px 0;\n}\n\n.hg-skel-setting-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 10px 12px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n}\n\n.hg-skel-setting-text {\n  display: flex;\n  flex: 1;\n  min-width: 0;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.hg-skel-setting-label {\n  height: 11px;\n}\n\n.hg-skel-setting-hint {\n  max-width: 100%;\n  height: 8px;\n}\n\n.hg-skel-setting-control {\n  flex-shrink: 0;\n  width: 128px;\n  height: 28px;\n  border-radius: 7px;\n}\n\n.hg-skel-setting-control--toggle {\n  width: 32px;\n  height: 18px;\n  border-radius: 999px;\n}\n\n.hg-skel-setting-note {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 4px 2px;\n}\n\n.hg-skeleton-play {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.hg-skel-choice {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px;\n}\n\n.hg-skel-choice-cover {\n  width: 44px;\n  height: 58px;\n  border-radius: var(--radius-sm);\n}\n\n.hg-skel-choice-body {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.hg-skel-choice-title {\n  height: 11px;\n}\n\n.hg-skel-choice-meta {\n  height: 8px;\n}\n\n.hg-skeleton-import {\n  padding: 4px 0;\n}\n\n.hg-skel-import-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 0;\n  border-top: 1px solid var(--ui-stroke-secondary);\n}\n\n.hg-skel-import-row:first-child {\n  padding-top: 0;\n  border-top: none;\n}\n\n.hg-skel-import-check {\n  width: 16px;\n  height: 16px;\n  border-radius: 4px;\n}\n\n.hg-skel-import-body {\n  display: flex;\n  flex: 1;\n  min-width: 0;\n  flex-direction: column;\n  gap: 5px;\n}\n\n.hg-skel-import-name {\n  height: 11px;\n}\n\n.hg-skel-import-meta {\n  height: 8px;\n}\n\n.hg-skel-import-action {\n  width: 72px;\n  height: 26px;\n  border-radius: 6px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .hg-skel {\n    animation: none;\n  }\n}\n\n/* ---- authenticated writes ---------------------------------------------- */\n\n.hg-connection {\n  padding: 8px 0;\n  border-bottom: 1px solid var(--ui-stroke-secondary);\n}\n\n.hg-connection__actions {\n  min-width: 0;\n}\n\n.hg-pending {\n  padding: 8px 10px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-secondary);\n}\n\n.hg-pending--compact {\n  margin: 0 16px 8px;\n}\n\n.hg-pending__item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  min-width: 0;\n}\n\n.hg-pending__text {\n  font-size: 12px;\n  color: var(--ui-text-secondary);\n}\n\n.hg-pending__actions {\n  flex-shrink: 0;\n}\n\n.hg-game-actions {\n  margin-bottom: 12px;\n}\n\n.hg-game-actions__row {\n  align-items: flex-end;\n}\n\n.hg-game-actions__form {\n  min-width: 0;\n}\n\n.hg-select {\n  min-width: 140px;\n  padding: 4px 8px;\n  border: 1px solid var(--ui-stroke-secondary);\n  border-radius: var(--radius-sm);\n  background: var(--ui-bg-secondary);\n  color: var(--ui-text-primary);\n  font: inherit;\n  font-size: 12px;\n}\n\n.hg-select:focus-visible {\n  outline: 1px solid var(--ui-accent);\n  outline-offset: 1px;\n}\n";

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
    wishlistIcsUrl: () => `${BASE}/wishlist.ics`,
    diagnostics: () => get("/diagnostics"),
    history: () => get("/history"),
    saveOverlay: (slug, body) => call(`/overlay/${encodeURIComponent(slug)}`, { method: "PUT", body }),
    deleteOverlay: (slug) => call(`/overlay/${encodeURIComponent(slug)}`, { method: "DELETE" }),
    trash: () => get("/trash"),
    restoreTrash: (id) => post("/trash/restore", { id }),
    deleteTrash: (id) => post("/trash/delete", { id }),
    importLibrary: (body) => post("/import", body),
    backups: () => get("/backups"),
    restoreBackup: (name) => post("/backups/restore", { name }),
    deleteBackup: (name) => post("/backups/delete", { name }),
    notificationsStatus: () => get("/notifications/status"),
    saveNotifications: (settings) => call("/notifications", { method: "PUT", body: settings }),
    testNotifications: (target) => post("/notifications/test", target ? { target } : {}),
    profiles: () => get("/profiles"),
    createProfile: () => post("/profiles/create"),
    linkProfile: (name, apply = false) => call("/profiles/link", { method: "PUT", body: { name, apply } }),
    applyProfile: (name) => post("/profiles/apply", { name }),
    unlinkProfile: () => call("/profiles/link", { method: "DELETE" }),
    auth: () => get("/auth"),
    connectManual: (cookie) => post("/auth/manual", { cookie }),
    connectBrowser: () => post("/auth/browser", {}),
    disconnectAuth: () => call("/auth", { method: "DELETE" }),
    gameLog: (id) => get(`/games/${encodeURIComponent(id)}/log`),
    write: (body) => post("/writes", body),
    pending: () => get("/pending"),
    approvePending: (id) => post(`/pending/${encodeURIComponent(id)}/approve`, {}),
    rejectPending: (id) => post(`/pending/${encodeURIComponent(id)}/reject`, {})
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
    storage_error: "\u062A\u0639\u0630\u0651\u0631\u062A \u0642\u0631\u0627\u0621\u0629 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0623\u0648 \u0643\u062A\u0627\u0628\u062A\u0647\u0627. \u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0642\u0631\u0635 \u0648\u0627\u0644\u0623\u0630\u0648\u0646\u0627\u062A \u0648\u0645\u062C\u0644\u062F \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A.",
    import_invalid: "\u0645\u0644\u0641 \u0627\u0644\u0627\u0633\u062A\u064A\u0631\u0627\u062F \u0644\u064A\u0633 JSON \u0623\u0648 CSV \u0635\u0627\u0644\u062D\u064B\u0627.",
    import_too_large: "\u0645\u0644\u0641 \u0627\u0644\u0627\u0633\u062A\u064A\u0631\u0627\u062F \u0643\u0628\u064A\u0631 \u062C\u062F\u064B\u0627.",
    import_too_many: "\u064A\u062D\u062A\u0648\u064A \u0627\u0644\u0627\u0633\u062A\u064A\u0631\u0627\u062F \u0639\u0644\u0649 \u0639\u062F\u062F \u0643\u0628\u064A\u0631 \u062C\u062F\u064B\u0627 \u0645\u0646 \u0627\u0644\u0639\u0646\u0627\u0635\u0631.",
    backup_not_found: "\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0647\u0630\u0647 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629.",
    trash_not_found: "\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u0639\u0646\u0635\u0631 \u0627\u0644\u0645\u062D\u0630\u0648\u0641.",
    notifications_unavailable: "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0641\u064A \u062A\u062B\u0628\u064A\u062A Hermes \u0647\u0630\u0627.",
    notifications_failed: "\u062A\u0639\u0630\u0651\u0631 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0623\u0648 \u062C\u062F\u0648\u0644\u062A\u0647\u0627.",
    profiles_unavailable: "\u0645\u0644\u0641\u0627\u062A \u062A\u0639\u0631\u064A\u0641 Hermes \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u062A\u062B\u0628\u064A\u062A.",
    hermes_profile_not_found: "\u0645\u0644\u0641 \u062A\u0639\u0631\u064A\u0641 Hermes \u0647\u0630\u0627 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F.",
    hermes_profile_exists: "\u064A\u0648\u062C\u062F \u0645\u0644\u0641 \u062A\u0639\u0631\u064A\u0641 Hermes \u0628\u0647\u0630\u0627 \u0627\u0644\u0627\u0633\u0645 \u0628\u0627\u0644\u0641\u0639\u0644.",
    profile_create_failed: "\u062A\u0639\u0630\u0631 \u0625\u0646\u0634\u0627\u0621 \u0645\u0644\u0641 \u062A\u0639\u0631\u064A\u0641 Hermes.",
    auth_required: "\u0627\u062A\u0635\u0644 \u0628\u062C\u0644\u0633\u0629 Backloggd \u0623\u0648\u0644\u0627\u064B.",
    auth_expired: "\u0627\u0646\u062A\u0647\u062A \u0635\u0644\u0627\u062D\u064A\u0629 \u062C\u0644\u0633\u0629 Backloggd. \u0623\u0639\u062F \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0647\u0627.",
    auth_invalid: "\u062A\u0639\u0630\u0631 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u062C\u0644\u0633\u0629 Backloggd.",
    auth_mismatch: "\u0647\u0630\u0627 \u0627\u0644\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u0639\u0644\u0651\u0642 \u064A\u062E\u0635 \u062D\u0633\u0627\u0628 Backloggd \u0622\u062E\u0631.",
    browser_unavailable: "\u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0645\u062A\u0635\u0641\u062D Hermes \u063A\u064A\u0631 \u0645\u062A\u0627\u062D. \u0627\u0644\u0635\u0642 \u0645\u0644\u0641 \u062A\u0639\u0631\u064A\u0641 \u0627\u0644\u0627\u0631\u062A\u0628\u0627\u0637 \u064A\u062F\u0648\u064A\u064B\u0627.",
    browser_no_session: "\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u062C\u0644\u0633\u0629 Backloggd \u0641\u064A \u0645\u062A\u0635\u0641\u062D Hermes.",
    log_missing: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0633\u062C\u0644 Backloggd \u0644\u0647\u0630\u0647 \u0627\u0644\u0644\u0639\u0628\u0629.",
    write_failed: "\u062A\u0639\u0630\u0631 \u062D\u0641\u0638 \u0627\u0644\u062A\u063A\u064A\u064A\u0631 \u0641\u064A Backloggd.",
    write_unconfirmed: "\u0642\u062F \u0644\u0627 \u064A\u0643\u0648\u0646 \u0627\u0644\u062A\u063A\u064A\u064A\u0631 \u0642\u062F \u0648\u0635\u0644 \u0625\u0644\u0649 Backloggd. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0645\u0648\u0642\u0639 \u0642\u0628\u0644 \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.",
    write_unsupported: "\u0647\u0630\u0627 \u0627\u0644\u062A\u063A\u064A\u064A\u0631 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645.",
    pending_not_found: "\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0627\u0644\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u0639\u0644\u0651\u0642.",
    pending_conflict: "\u062A\u0645 \u0627\u0644\u0628\u062A \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u0639\u0644\u0651\u0642 \u0628\u0627\u0644\u0641\u0639\u0644.",
    pending_expired: "\u0627\u0646\u062A\u0647\u062A \u0635\u0644\u0627\u062D\u064A\u0629 \u0647\u0630\u0627 \u0627\u0644\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u0639\u0644\u0651\u0642."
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
    favorites: "\u0627\u0644\u0645\u0641\u0636\u0644\u0629",
    dropped: "\u0645\u062A\u0631\u0648\u0643"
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
    body: "\u0623\u062F\u062E\u0644 \u0644\u0642\u0628\u0643 \u0623\u0648 \u0631\u0627\u0628\u0637 \u0645\u0644\u0641\u0643 \u0627\u0644\u0634\u062E\u0635\u064A \u0639\u0644\u0649 Backloggd. \u0644\u0627 \u064A\u063A\u0627\u062F\u0631 \u0623\u064A \u0634\u064A\u0621 \u062C\u0647\u0627\u0632\u0643 \u2014 \u064A\u0642\u0631\u0623 \u0627\u0644\u0645\u0644\u062D\u0642 \u0645\u0644\u0641\u0643 \u0627\u0644\u0639\u0627\u0645 \u0645\u0628\u0627\u0634\u0631\u0629. \u0635\u0650\u0644 \u062C\u0644\u0633\u0629 Backloggd \u0645\u0646 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0644\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639.",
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
    view_grid: "\u0634\u0628\u0643\u0629",
    view_list: "\u0642\u0627\u0626\u0645\u0629",
    error_title: "\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0645\u0643\u062A\u0628\u062A\u0643",
    card_rating: "{value}/10",
    community: "{value}/10 \u0645\u0646 \u0627\u0644\u0645\u062C\u062A\u0645\u0639",
    favorite: "\u0645\u0641\u0636\u0644\u0629",
    cancel_sync: "\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629",
    collection: "\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",
    in_collection: "\u0641\u064A \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",
    sections: "\u0627\u0644\u0623\u0642\u0633\u0627\u0645",
    now_playing: "\u0623\u0644\u0639\u0628 \u0627\u0644\u0622\u0646",
    open_game: "\u0641\u062A\u062D",
    favorites_count: "{count} \u0641\u064A \u0627\u0644\u0645\u0641\u0636\u0644\u0629",
    synced_short: "\u062A\u0645\u062A \u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0629 {when}"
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
    no_meta: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0628\u064A\u0627\u0646\u0627\u062A \u0645\u062C\u062A\u0645\u0639 \u0628\u0639\u062F.",
    actions_title: "\u0625\u062C\u0631\u0627\u0621\u0627\u062A Backloggd",
    actions_remove: "\u0625\u0632\u0627\u0644\u0629 \u0627\u0644\u0633\u062C\u0644",
    actions_remove_body: "\u0633\u064A\u0624\u062F\u064A \u0647\u0630\u0627 \u0625\u0644\u0649 \u062D\u0630\u0641 \u062C\u0645\u064A\u0639 \u0633\u062C\u0644\u0627\u062A Backloggd \u0648\u062C\u0644\u0633\u0627\u062A \u0627\u0644\u064A\u0648\u0645\u064A\u0627\u062A \u0644\u0647\u0630\u0647 \u0627\u0644\u0644\u0639\u0628\u0629."
  },
  stats: {
    placeholder_title: "\u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0642\u0627\u062F\u0645\u0629 \u0642\u0631\u064A\u0628\u064B\u0627",
    placeholder_body: "\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u0628\u064A\u0627\u0646\u064A\u0629 \u0648\u0627\u0644\u0623\u0628\u0631\u0632 \u0633\u062A\u0638\u0647\u0631 \u0641\u064A \u062E\u0637\u0648\u0629 \u0644\u0627\u062D\u0642\u0629.",
    total: "\u0627\u0644\u0623\u0644\u0639\u0627\u0628",
    rated: "\u0645\u0642\u064A\u0651\u0645\u0629",
    unrated: "\u063A\u064A\u0631 \u0645\u0642\u064A\u0651\u0645\u0629",
    unrated_count: "{count} \u063A\u064A\u0631 \u0645\u0642\u064A\u0651\u0645\u0629",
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
    all_hidden: "\u0643\u0644 \u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0645\u062E\u0641\u064A\u0629. \u0623\u0639\u062F \u062A\u0634\u063A\u064A\u0644 \u0628\u0639\u0636\u0647\u0627 \u0645\u0646 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u2190 \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A.",
    history: "\u0627\u0644\u0633\u062C\u0644",
    budget: "\u0645\u064A\u0632\u0627\u0646\u064A\u0629 \u0627\u0644\u0648\u0642\u062A",
    budget_backlog: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631",
    budget_wishlist: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u063A\u0628\u0627\u062A",
    budget_completed: "\u0645\u0643\u062A\u0645\u0644\u0629",
    budget_hours: "{hours} \u0633",
    budget_games: "{count} \u0644\u0639\u0628\u0629",
    budget_coverage: "\u0628\u064A\u0627\u0646\u0627\u062A How Long To Beat \u0644\u0640 {covered} \u0645\u0646 {total} \u0644\u0639\u0628\u0629",
    history_empty: "\u064A\u0638\u0647\u0631 \u0627\u0644\u0633\u062C\u0644 \u0628\u0639\u062F \u0639\u062F\u0629 \u0645\u0632\u0627\u0645\u0646\u0627\u062A.",
    history_added: "\u0623\u064F\u0636\u064A\u0641\u062A",
    history_completed: "\u0645\u0643\u062A\u0645\u0644\u0629",
    history_dropped: "\u0645\u062A\u0631\u0648\u0643\u0629",
    history_rating: "\u062A\u063A\u064A\u0651\u0631 \u0627\u0644\u062A\u0642\u064A\u064A\u0645",
    history_snapshots: "\u0627\u0644\u0645\u0632\u0627\u0645\u0646\u0627\u062A",
    insight_backlog_grew: "\u0632\u0627\u062F\u062A \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0645\u0642\u062F\u0627\u0631 {count}",
    insight_backlog_shrank: "\u0627\u0646\u062E\u0641\u0636\u062A \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0645\u0642\u062F\u0627\u0631 {count}",
    insight_completed_more: "\u0623\u064F\u0643\u0645\u0644\u062A {count} \u0625\u0636\u0627\u0641\u064A\u0629",
    insight_rating_up: "\u0627\u0631\u062A\u0641\u0639 \u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0628\u0645\u0642\u062F\u0627\u0631 {value}",
    insight_rating_down: "\u0627\u0646\u062E\u0641\u0636 \u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0628\u0645\u0642\u062F\u0627\u0631 {value}"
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
    max_pages: "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0644\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0644\u0643\u0644 \u0645\u0632\u0627\u0645\u0646\u0629",
    notifications: "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A",
    notify_enabled: "\u0625\u0631\u0633\u0627\u0644 \u0645\u0644\u062E\u0635 \u0639\u0628\u0631 Hermes",
    notify_time: "\u0648\u0642\u062A \u0627\u0644\u0625\u0631\u0633\u0627\u0644",
    notify_schedule: "\u0627\u0644\u062C\u062F\u0648\u0644",
    notify_daily: "\u064A\u0648\u0645\u064A\u064B\u0627",
    notify_weekly: "\u0623\u0633\u0628\u0648\u0639\u064A\u064B\u0627",
    notify_weekday: "\u064A\u0648\u0645 \u0627\u0644\u0623\u0633\u0628\u0648\u0639",
    notify_target: "\u0648\u062C\u0647\u0629 \u0627\u0644\u062A\u0633\u0644\u064A\u0645",
    notify_home: "\u0627\u0644\u0642\u0646\u0627\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0627\u0644\u0645\u0647\u064A\u0623\u0629",
    notify_suggestions: "\u062A\u0636\u0645\u064A\u0646 \u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u0645\u0627\u0630\u0627 \u062A\u0644\u0639\u0628",
    notify_stale: "\u0627\u0644\u062A\u0646\u0628\u064A\u0647 \u0639\u0646\u062F \u0642\u062F\u0645 \u0627\u0644\u0645\u0643\u062A\u0628\u0629",
    notify_preview: "\u0645\u0639\u0627\u064A\u0646\u0629 \u0645\u0644\u062E\u0635 \u0627\u0644\u064A\u0648\u0645",
    notify_preview_empty: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u0627 \u064A\u064F\u0631\u0633\u0644 \u0627\u0644\u064A\u0648\u0645.",
    notify_test: "\u0625\u0631\u0633\u0627\u0644 \u0631\u0633\u0627\u0644\u0629 \u0627\u062E\u062A\u0628\u0627\u0631",
    notify_test_sent: "\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631.",
    notify_active: "\u0646\u0634\u0637",
    notify_off: "\u0645\u062A\u0648\u0642\u0641",
    export_ics: "\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0631\u063A\u0628\u0627\u062A .ics",
    import_title: "\u0627\u0633\u062A\u064A\u0631\u0627\u062F \u0627\u0644\u0645\u0643\u062A\u0628\u0629",
    import_hint: "\u0627\u0644\u0635\u0642 JSON \u0623\u0648 CSV \u0627\u0644\u0645\u064F\u0635\u062F\u064E\u0651\u0631. \u0639\u0627\u064A\u0646 \u0623\u0648\u0644\u064B\u0627 \u062B\u0645 \u0637\u0628\u0651\u0642.",
    import_placeholder: "\u0627\u0644\u0635\u0642 JSON \u0623\u0648 CSV \u0627\u0644\u0645\u0643\u062A\u0628\u0629\u2026",
    import_merge: "\u062F\u0645\u062C",
    import_replace: "\u0627\u0633\u062A\u0628\u062F\u0627\u0644",
    import_preview: "\u0645\u0639\u0627\u064A\u0646\u0629",
    import_apply: "\u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u0627\u0633\u062A\u064A\u0631\u0627\u062F",
    import_cancel: "\u0625\u0644\u063A\u0627\u0621",
    import_done: "\u062A\u0645 \u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u0627\u0633\u062A\u064A\u0631\u0627\u062F.",
    import_summary: "\u0625\u0646\u0634\u0627\u0621 {created}\u060C \u062A\u062D\u062F\u064A\u062B {updated}\u060C \u062A\u062E\u0637\u064A {skipped}",
    import_errors: "\u0639\u0646\u0627\u0635\u0631 \u0628\u0647\u0627 \u0645\u0634\u0627\u0643\u0644",
    backups: "\u0627\u0644\u0646\u0633\u062E \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629",
    backups_empty: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u0633\u062E \u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629 \u0628\u0639\u062F.",
    backup_restore: "\u0627\u0633\u062A\u0639\u0627\u062F\u0629",
    backup_delete: "\u062D\u0630\u0641",
    trash: "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0629 \u0627\u0644\u0645\u062D\u0630\u0648\u0641\u0629 \u0645\u0624\u062E\u0631\u064B\u0627",
    trash_empty: "\u0644\u0645 \u064A\u064F\u062D\u0630\u0641 \u0634\u064A\u0621 \u0628\u0639\u062F.",
    trash_restore: "\u0627\u0633\u062A\u0639\u0627\u062F\u0629",
    trash_delete: "\u062D\u0630\u0641 \u0646\u0647\u0627\u0626\u064A",
    corrupt_files: "\u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0645\u0639\u0632\u0648\u0644\u0629",
    profile: "\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A",
    profile_librarian: "\u0645\u0644\u0641 \u062A\u0639\u0631\u064A\u0641 \u0623\u0645\u064A\u0646 \u0627\u0644\u0645\u0643\u062A\u0628\u0629",
    profile_linked: "\u0645\u0631\u062A\u0628\u0637",
    profile_not_linked: "\u063A\u064A\u0631 \u0645\u0631\u062A\u0628\u0637",
    profile_none: "\u0644\u0645 \u064A\u062A\u0645 \u0631\u0628\u0637 \u0645\u0644\u0641 \u062A\u0639\u0631\u064A\u0641 \u0623\u0645\u064A\u0646 \u0645\u0643\u062A\u0628\u0629 \u0628\u0639\u062F.",
    profile_create: "\u0625\u0646\u0634\u0627\u0621 Backloggd",
    profile_create_hint: "\u064A\u0646\u0634\u0626 \u0645\u0644\u0641 \u062A\u0639\u0631\u064A\u0641 Hermes \xABbackloggd\xBB \u0628\u062F\u0648\u0631 Backloggd \u0648\u0630\u0627\u0643\u0631\u062A\u0647 \u0648\u0623\u064A\u0642\u0648\u0646\u062A\u0647\u060C \u0648\u064A\u0646\u0633\u062E \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629.",
    profile_create_exists: "\u0645\u0644\u0641 \u0627\u0644\u062A\u0639\u0631\u064A\u0641 \xABbackloggd\xBB \u0645\u0648\u062C\u0648\u062F \u0628\u0627\u0644\u0641\u0639\u0644. \u0627\u0631\u0628\u0637\u0647 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0623\u062F\u0646\u0627\u0647.",
    profile_link_existing: "\u0627\u062E\u062A\u0631 \u0645\u0644\u0641 \u062A\u0639\u0631\u064A\u0641 Hermes \u0645\u0648\u062C\u0648\u062F\u064B\u0627 \u0644\u0631\u0628\u0637\u0647.",
    profile_link: "\u0631\u0628\u0637",
    profile_select: "\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A",
    profile_apply_on_link: "\u062A\u0637\u0628\u064A\u0642 \u062F\u0648\u0631 Backloggd \u0648\u0630\u0627\u0643\u0631\u062A\u0647 \u0648\u0623\u064A\u0642\u0648\u0646\u062A\u0647 \u0623\u064A\u0636\u064B\u0627",
    profile_apply_hint: "\u064A\u062A\u0645 \u0646\u0633\u062E SOUL.md \u0648\u0627\u0644\u0630\u0627\u0643\u0631\u0629 \u0648\u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0635\u0641 \u0627\u0644\u0645\u0644\u0641 \u0648\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0631\u0645\u0632\u064A\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u0627\u062D\u062A\u064A\u0627\u0637\u064A\u064B\u0627 \u0623\u0648\u0644\u064B\u0627.",
    profile_apply: "\u062A\u0637\u0628\u064A\u0642 \u062F\u0648\u0631 Backloggd",
    profile_unlink: "\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0631\u0628\u0637",
    profile_persona_applied: "\u062A\u0645 \u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u062F\u0648\u0631",
    profile_persona_missing: "\u0644\u0645 \u064A\u062A\u0645 \u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u062F\u0648\u0631",
    profile_plugin_missing: "\u0625\u0636\u0627\u0641\u0629 Backloggd \u063A\u064A\u0631 \u0645\u062B\u0628\u062A\u0629 \u0641\u064A \u0645\u0644\u0641 \u0627\u0644\u062A\u0639\u0631\u064A\u0641 \u0647\u0630\u0627.",
    profile_current: "\u0627\u0644\u062D\u0627\u0644\u064A",
    profile_default: "\u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A",
    profile_created: "\u062A\u0645 \u0625\u0646\u0634\u0627\u0621 \u0645\u0644\u0641 \u0627\u0644\u062A\u0639\u0631\u064A\u0641 \xAB{profile}\xBB.",
    profile_linked_notice: "\u062A\u0645 \u0631\u0628\u0637 \u0645\u0644\u0641 \u0627\u0644\u062A\u0639\u0631\u064A\u0641 \xAB{profile}\xBB.",
    profile_unlinked: "\u062A\u0645 \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0631\u0628\u0637.",
    profile_applied_notice: "\u062A\u0645 \u062A\u0637\u0628\u064A\u0642 \u062F\u0648\u0631 Backloggd.",
    profile_confirm_apply: "\u062A\u0637\u0628\u064A\u0642 \u062F\u0648\u0631 Backloggd \u0639\u0644\u0649 \u0645\u0644\u0641 \u0627\u0644\u062A\u0639\u0631\u064A\u0641 \xAB{profile}\xBB\u061F",
    profile_confirm_apply_body: "\u0633\u064A\u062A\u0645 \u0627\u0633\u062A\u0628\u062F\u0627\u0644 SOUL.md \u0648\u062F\u0645\u062C \u0625\u062F\u062E\u0627\u0644\u0627\u062A \u0627\u0644\u0630\u0627\u0643\u0631\u0629. \u064A\u062A\u0645 \u0646\u0633\u062E \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u0627\u062D\u062A\u064A\u0627\u0637\u064A\u064B\u0627 \u0623\u0648\u0644\u064B\u0627.",
    profile_confirm_unlink: "\u0625\u0644\u063A\u0627\u0621 \u0631\u0628\u0637 \xAB{profile}\xBB\u061F",
    profile_confirm_unlink_body: "\u062A\u0628\u0642\u0649 \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u062A\u0639\u0631\u064A\u0641 \u062F\u0648\u0646 \u062A\u063A\u064A\u064A\u0631.",
    profile_warnings: "\u062A\u0645 \u062A\u062E\u0637\u064A {count} \u0645\u0646 \u0625\u062F\u062E\u0627\u0644\u0627\u062A \u0627\u0644\u0630\u0627\u0643\u0631\u0629 \u0644\u0623\u0646 \u0627\u0644\u0630\u0627\u0643\u0631\u0629 \u0645\u0645\u062A\u0644\u0626\u0629.",
    connection_title: "\u0627\u062A\u0635\u0627\u0644 Backloggd",
    connection_connected: "\u0645\u062A\u0635\u0644 \u0628\u0627\u0633\u0645",
    connection_disconnected: "\u063A\u064A\u0631 \u0645\u062A\u0635\u0644",
    connection_source_browser: "\u0645\u062A\u0635\u0641\u062D Hermes",
    connection_source_manual: "\u0645\u0644\u0641 \u062A\u0639\u0631\u064A\u0641 \u0627\u0644\u0627\u0631\u062A\u0628\u0627\u0637",
    connection_browser_button: "\u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0645\u0646 \u0645\u062A\u0635\u0641\u062D Hermes",
    connection_manual_label: "\u0645\u0644\u0641 \u062A\u0639\u0631\u064A\u0641 \u0627\u0631\u062A\u0628\u0627\u0637 \u0627\u0644\u062C\u0644\u0633\u0629",
    connection_manual_placeholder: "\u0627\u0644\u0635\u0642 \u062A\u0631\u0648\u064A\u0633\u0629 Cookie \u0645\u0646 backloggd.com",
    connection_manual_button: "\u0627\u062A\u0635\u0627\u0644",
    connection_disconnect: "\u0642\u0637\u0639 \u0627\u0644\u0627\u062A\u0635\u0627\u0644",
    connection_disconnect_body: "\u0633\u064A\u062A\u062C\u0627\u0647\u0644 \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062C \u0627\u0644\u0625\u0636\u0627\u0641\u064A \u062C\u0644\u0633\u0629 Backloggd \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629. \u062A\u0628\u0642\u0649 \u0645\u0643\u062A\u0628\u062A\u0643 \u0639\u0644\u0649 \u0627\u0644\u0642\u0631\u0635.",
    connection_confirm_bots: "\u062A\u0623\u0643\u064A\u062F \u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0627\u0644\u0631\u0648\u0628\u0648\u062A\u0627\u062A",
    connection_confirm_bots_body: "\u0627\u0637\u0644\u0628 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629 \u0642\u0628\u0644 \u0623\u0646 \u064A\u0636\u064A\u0641 \u0631\u0648\u0628\u0648\u062A \u0633\u062C\u0644 Backloggd \u0623\u0648 \u064A\u0639\u062F\u0644\u0647 \u0623\u0648 \u064A\u062D\u0630\u0641\u0647.",
    pending_title: "\u0627\u0644\u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0627\u0644\u0645\u0639\u0644\u0651\u0642\u0629",
    pending_empty: "\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u063A\u064A\u064A\u0631\u0627\u062A \u0645\u0639\u0644\u0651\u0642\u0629.",
    pending_approve: "\u0645\u0648\u0627\u0641\u0642\u0629",
    pending_reject: "\u0631\u0641\u0636",
    pending_expires: "\u062A\u0646\u062A\u0647\u064A {when}",
    pending_status_pending: "\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629",
    pending_status_done: "\u062A\u0645 \u0627\u0644\u062A\u0637\u0628\u064A\u0642",
    pending_status_rejected: "\u0645\u0631\u0641\u0648\u0636",
    pending_status_failed: "\u0641\u0634\u0644",
    pending_status_expired: "\u0645\u0646\u062A\u0647\u064A \u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0629",
    connection_last_validated: "\u0622\u062E\u0631 \u062A\u062D\u0642\u0642",
    backup_restore_body: "\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0647\u0630\u0627 \u0627\u0644\u0646\u0633\u062E \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u064A\u061F \u0633\u064A\u062A\u0645 \u0627\u0633\u062A\u0628\u062F\u0627\u0644 \u0627\u0644\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629.",
    backup_delete_body: "\u062D\u0630\u0641 \u0647\u0630\u0627 \u0627\u0644\u0646\u0633\u062E \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u064A \u0646\u0647\u0627\u0626\u064A\u064B\u0627\u061F",
    trash_restore_body: "\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0647\u0630\u0627 \u0627\u0644\u0639\u0646\u0635\u0631\u061F \u0633\u064A\u0633\u062A\u0628\u062F\u0644 \u0623\u064A \u0628\u064A\u0627\u0646\u0627\u062A \u0634\u062E\u0635\u064A\u0629 \u0623\u062D\u062F\u062B.",
    trash_delete_body: "\u062D\u0630\u0641 \u0647\u0630\u0627 \u0627\u0644\u0639\u0646\u0635\u0631 \u0646\u0647\u0627\u0626\u064A\u064B\u0627\u061F"
  },
  a11y: {
    loading: "\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0623\u0644\u0639\u0627\u0628",
    filters: "\u0641\u0644\u0627\u062A\u0631 \u0627\u0644\u0645\u0643\u062A\u0628\u0629"
  },
  nav: {
    games: "Backloggd"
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
    series: "\u0627\u0644\u0633\u0644\u0633\u0644\u0629",
    personal: "\u0634\u062E\u0635\u064A"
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
    go_to: "\u0644\u0642\u0637\u0629 \u0627\u0644\u0634\u0627\u0634\u0629 {index}",
    zoom_in: "\u062A\u0643\u0628\u064A\u0631",
    zoom_out: "\u062A\u0635\u063A\u064A\u0631"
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
  },
  notify: {
    test: "\u0631\u0633\u0627\u0644\u0629 \u0627\u062E\u062A\u0628\u0627\u0631 \u0645\u0646 Backloggd. \u0633\u064A\u0635\u0644 \u0627\u0644\u0645\u0644\u062E\u0635 \u0641\u064A \u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u062C\u062F\u0648\u0644.",
    stale: "\u062A\u0645\u062A \u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u0645\u0643\u062A\u0628\u0629 \u0622\u062E\u0631 \u0645\u0631\u0629 \u0641\u064A {when}. \u0634\u063A\u0651\u0644 /games sync \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u062A\u0648\u0635\u064A\u0627\u062A \u062D\u062F\u064A\u062B\u0629."
  },
  personal: {
    note: "\u0645\u0644\u0627\u062D\u0638\u0629 \u062E\u0627\u0635\u0629",
    note_placeholder: "\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u062D\u0648\u0644 \u0647\u0630\u0647 \u0627\u0644\u0644\u0639\u0628\u0629\u2026",
    tags: "\u0627\u0644\u0648\u0633\u0648\u0645",
    tags_placeholder: "\u0647\u0627\u062F\u0626\u060C \u0631\u0648\u063A\u0644\u0627\u064A\u0643\u060C \u0625\u0639\u0627\u062F\u0629",
    queue: "\u0641\u064A \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631 \u0644\u0644\u0639\u0628",
    completed: "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0625\u0646\u0647\u0627\u0621",
    save: "\u062D\u0641\u0638",
    delete: "\u0645\u0633\u062D",
    open: "\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0634\u062E\u0635\u064A\u0629",
    description: "\u062A\u0628\u0642\u0649 \u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u062E\u0627\u0635\u0629 \u0648\u0627\u0644\u0648\u0633\u0648\u0645 \u0648\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631 \u0648\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0625\u0643\u0645\u0627\u0644 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632."
  },
  writes: {
    op_add: "\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0643\u062A\u0628\u0629",
    op_status: "\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u062D\u0627\u0644\u0629",
    op_rate: "\u062A\u0639\u064A\u064A\u0646 \u0627\u0644\u062A\u0642\u064A\u064A\u0645",
    op_favorite: "\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u0641\u0636\u0644\u0629",
    op_fields: "\u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0633\u062C\u0644",
    op_remove: "\u0625\u0632\u0627\u0644\u0629 \u0645\u0646 Backloggd",
    label_status: "\u0627\u0644\u062D\u0627\u0644\u0629",
    label_rating: "\u0627\u0644\u062A\u0642\u064A\u064A\u0645",
    label_favorite: "\u0627\u0644\u0645\u0641\u0636\u0644\u0629",
    label_review: "\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629",
    label_spoilers: "\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u062D\u0631\u0642",
    label_start_date: "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0628\u062F\u0621",
    label_finish_date: "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0627\u0646\u062A\u0647\u0627\u0621",
    label_platform: "\u0627\u0644\u0645\u0646\u0635\u0629",
    label_hours: "\u0627\u0644\u0633\u0627\u0639\u0627\u062A",
    label_minutes: "\u0627\u0644\u062F\u0642\u0627\u0626\u0642",
    save: "\u062D\u0641\u0638",
    saved: "\u062A\u0645 \u0627\u0644\u062D\u0641\u0638 \u0641\u064A Backloggd",
    failed: "\u062A\u0639\u0630\u0631 \u0627\u0644\u062D\u0641\u0638 \u0641\u064A Backloggd",
    remove: "\u0625\u0632\u0627\u0644\u0629",
    remove_body: "\u0633\u064A\u0624\u062F\u064A \u0647\u0630\u0627 \u0625\u0644\u0649 \u0625\u0632\u0627\u0644\u0629 \u0633\u062C\u0644 Backloggd \u0644\u0647\u0630\u0647 \u0627\u0644\u0644\u0639\u0628\u0629.",
    pending_banner: "{count} \u062A\u063A\u064A\u064A\u0631 \u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629",
    unrated: "\u0628\u0644\u0627 \u062A\u0642\u064A\u064A\u0645",
    value_on: "\u0645\u0641\u0639\u0651\u0644",
    value_off: "\u0645\u0639\u0637\u0651\u0644",
    fields_count: "{count} \u062D\u0642\u0644",
    add_game_placeholder: "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0644\u0639\u0628\u0629 \u0623\u0648 slug \u0623\u0648 id"
  },
  tools: {
    pending_created: "\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629: {operation} \u0644\u0640 {game}",
    write_done: "\u062A\u0645 \u062A\u062D\u062F\u064A\u062B {game} \u0641\u064A Backloggd"
  },
  series: {
    empty: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u0644\u0639\u0627\u0628 \u0623\u062E\u0631\u0649 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0633\u0644\u0633\u0644\u0629."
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
    storage_error: "Plugin-Daten konnten nicht gelesen oder geschrieben werden. Pr\xFCfe Speicherplatz, Berechtigungen und den Datenordner.",
    import_invalid: "Die Importdatei ist kein g\xFCltiges JSON oder CSV.",
    import_too_large: "Die Importdatei ist zu gro\xDF.",
    import_too_many: "Der Import enth\xE4lt zu viele Eintr\xE4ge.",
    backup_not_found: "Diese Sicherung wurde nicht gefunden.",
    trash_not_found: "Dieser gel\xF6schte Eintrag wurde nicht gefunden.",
    notifications_unavailable: "Benachrichtigungen sind in dieser Hermes-Installation nicht verf\xFCgbar.",
    notifications_failed: "Benachrichtigungen konnten nicht gesendet oder geplant werden.",
    profiles_unavailable: "Hermes-Profile sind in dieser Installation nicht verf\xFCgbar.",
    hermes_profile_not_found: "Dieses Hermes-Profil existiert nicht.",
    hermes_profile_exists: "Ein Hermes-Profil mit diesem Namen existiert bereits.",
    profile_create_failed: "Das Hermes-Profil konnte nicht erstellt werden.",
    auth_required: "Verbinde zuerst eine Backloggd-Sitzung.",
    auth_expired: "Deine Backloggd-Sitzung ist abgelaufen. Verbinde sie erneut.",
    auth_invalid: "Die Backloggd-Sitzung konnte nicht \xFCberpr\xFCft werden.",
    auth_mismatch: "Diese ausstehende \xC4nderung geh\xF6rt zu einem anderen Backloggd-Konto.",
    browser_unavailable: "Der Zugriff auf den Hermes-Browser ist nicht verf\xFCgbar. F\xFCge dein Cookie manuell ein.",
    browser_no_session: "Im Hermes-Browser wurde keine Backloggd-Sitzung gefunden.",
    log_missing: "F\xFCr dieses Spiel existiert kein Backloggd-Log.",
    write_failed: "Die \xC4nderung konnte nicht auf Backloggd gespeichert werden.",
    write_unconfirmed: "Die \xC4nderung hat Backloggd m\xF6glicherweise nicht erreicht. Pr\xFCfe die Seite vor einem erneuten Versuch.",
    write_unsupported: "Diese \xC4nderung wird nicht unterst\xFCtzt.",
    pending_not_found: "Diese ausstehende \xC4nderung wurde nicht gefunden.",
    pending_conflict: "\xDCber diese ausstehende \xC4nderung wurde bereits entschieden.",
    pending_expired: "Diese ausstehende \xC4nderung ist abgelaufen."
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
    favorites: "Favoriten",
    dropped: "Abgebrochen"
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
    body: "Gib deinen Backloggd-Nicknamen oder deinen Profillink ein. Nichts verl\xE4sst deinen Rechner \u2014 das Plugin liest dein \xF6ffentliches Profil direkt. Verbinde in den Einstellungen eine Backloggd-Sitzung, um Daten auf der Website zu \xE4ndern.",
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
    view_grid: "Raster",
    view_list: "Liste",
    error_title: "Deine Bibliothek konnte nicht geladen werden",
    card_rating: "{value}/10",
    community: "{value}/10 Community",
    favorite: "Favorit",
    cancel_sync: "Sync abbrechen",
    collection: "Sammlung",
    in_collection: "in der Sammlung",
    sections: "Bereiche",
    now_playing: "Spielt gerade",
    open_game: "\xD6ffnen",
    favorites_count: "{count} in Favoriten",
    synced_short: "synchronisiert {when}"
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
    no_meta: "Noch keine Community-Daten.",
    actions_title: "Backloggd-Aktionen",
    actions_remove: "Log entfernen",
    actions_remove_body: "Dadurch werden alle Backloggd-Logs und Tagebucheintr\xE4ge dieses Spiels gel\xF6scht."
  },
  stats: {
    placeholder_title: "Statistiken kommen bald",
    placeholder_body: "Diagramme und Highlights folgen in einem sp\xE4teren Schritt.",
    total: "Spiele",
    rated: "Bewertet",
    unrated: "Unbewertet",
    unrated_count: "{count} unbewertet",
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
    all_hidden: "Alle Statistik-Karten sind ausgeblendet. Aktiviere einige unter Einstellungen \u2192 Statistiken wieder.",
    history: "Verlauf",
    budget: "Zeitbudget",
    budget_backlog: "Backlog",
    budget_wishlist: "Wunschliste",
    budget_completed: "Abgeschlossen",
    budget_hours: "{hours} Std.",
    budget_games: "{count} Spiele",
    budget_coverage: "How-Long-To-Beat-Daten f\xFCr {covered} von {total} Spielen",
    history_empty: "Der Verlauf erscheint nach einigen Synchronisierungen.",
    history_added: "Hinzugef\xFCgt",
    history_completed: "Abgeschlossen",
    history_dropped: "Abgebrochen",
    history_rating: "Bewertung ge\xE4ndert",
    history_snapshots: "Synchronisierungen",
    insight_backlog_grew: "Backlog wuchs um {count}",
    insight_backlog_shrank: "Backlog schrumpfte um {count}",
    insight_completed_more: "{count} mehr abgeschlossen",
    insight_rating_up: "Durchschnittsbewertung stieg um {value}",
    insight_rating_down: "Durchschnittsbewertung fiel um {value}"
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
    max_pages: "Maximale Listenseiten pro Synchronisierung",
    notifications: "Benachrichtigungen",
    notify_enabled: "Zusammenfassung \xFCber Hermes senden",
    notify_time: "Sendezeit",
    notify_schedule: "Zeitplan",
    notify_daily: "T\xE4glich",
    notify_weekly: "W\xF6chentlich",
    notify_weekday: "Wochentag",
    notify_target: "Zustellziel",
    notify_home: "Eingerichteter Hauptkanal",
    notify_suggestions: "Spielvorschl\xE4ge einschlie\xDFen",
    notify_stale: "Warnen, wenn die Bibliothek veraltet ist",
    notify_preview: "Vorschau der heutigen Zusammenfassung",
    notify_preview_empty: "Heute nichts zu senden.",
    notify_test: "Testnachricht senden",
    notify_test_sent: "Testnachricht gesendet.",
    notify_active: "Aktiv",
    notify_off: "Aus",
    export_ics: "Wunschliste .ics",
    import_title: "Bibliothek importieren",
    import_hint: "F\xFCge exportiertes JSON oder CSV ein. Erst pr\xFCfen, dann anwenden.",
    import_placeholder: "Bibliotheks-JSON oder -CSV einf\xFCgen\u2026",
    import_merge: "Zusammenf\xFChren",
    import_replace: "Ersetzen",
    import_preview: "Vorschau",
    import_apply: "Import anwenden",
    import_cancel: "Abbrechen",
    import_done: "Import angewendet.",
    import_summary: "Erstellen {created}, aktualisieren {updated}, \xFCbersprungen {skipped}",
    import_errors: "Eintr\xE4ge mit Problemen",
    backups: "Sicherungen",
    backups_empty: "Noch keine Sicherungen.",
    backup_restore: "Wiederherstellen",
    backup_delete: "L\xF6schen",
    trash: "K\xFCrzlich gel\xF6schte pers\xF6nliche Daten",
    trash_empty: "Noch nichts gel\xF6scht.",
    trash_restore: "Wiederherstellen",
    trash_delete: "Endg\xFCltig l\xF6schen",
    corrupt_files: "Isolierte Dateien",
    profile: "Profil",
    profile_librarian: "Bibliothekar-Profil",
    profile_linked: "Verkn\xFCpft",
    profile_not_linked: "Nicht verkn\xFCpft",
    profile_none: "Noch kein Bibliothekar-Profil verkn\xFCpft.",
    profile_create: "Backloggd erstellen",
    profile_create_hint: "Erstellt das Hermes-Profil \u201Ebackloggd\u201C mit Rolle, Ged\xE4chtnis und Symbol von Backloggd und kopiert die aktuellen Bibliotheksdaten.",
    profile_create_exists: "Das Profil \u201Ebackloggd\u201C existiert bereits. Verkn\xFCpfe es in der Liste unten.",
    profile_link_existing: "W\xE4hle ein vorhandenes Hermes-Profil zum Verkn\xFCpfen.",
    profile_link: "Verkn\xFCpfen",
    profile_select: "Profil",
    profile_apply_on_link: "Auch Rolle, Ged\xE4chtnis und Symbol von Backloggd anwenden",
    profile_apply_hint: "Vorhandene SOUL.md, Ged\xE4chtnis, Profilmetadaten und Avatar werden zuerst gesichert.",
    profile_apply: "Backloggd-Rolle anwenden",
    profile_unlink: "Trennen",
    profile_persona_applied: "Rolle angewendet",
    profile_persona_missing: "Rolle nicht angewendet",
    profile_plugin_missing: "Das Backloggd-Plugin ist in diesem Profil nicht installiert.",
    profile_current: "aktuell",
    profile_default: "Standard",
    profile_created: "Profil \u201E{profile}\u201C erstellt.",
    profile_linked_notice: "Profil \u201E{profile}\u201C verkn\xFCpft.",
    profile_unlinked: "Verkn\xFCpfung getrennt.",
    profile_applied_notice: "Backloggd-Rolle angewendet.",
    profile_confirm_apply: "Backloggd-Rolle auf \u201E{profile}\u201C anwenden?",
    profile_confirm_apply_body: "SOUL.md wird ersetzt und Ged\xE4chtniseintr\xE4ge werden zusammengef\xFChrt. Vorhandene Dateien werden zuerst gesichert.",
    profile_confirm_unlink: "\u201E{profile}\u201C trennen?",
    profile_confirm_unlink_body: "Die Profildateien bleiben unver\xE4ndert.",
    profile_warnings: "{count} Ged\xE4chtniseintr\xE4ge wurden \xFCbersprungen, weil das Ged\xE4chtnis voll ist.",
    connection_title: "Backloggd-Verbindung",
    connection_connected: "Verbunden als",
    connection_disconnected: "Nicht verbunden",
    connection_source_browser: "Hermes-Browser",
    connection_source_manual: "Cookie",
    connection_browser_button: "Aus dem Hermes-Browser verbinden",
    connection_manual_label: "Sitzungs-Cookie",
    connection_manual_placeholder: "Cookie-Header von backloggd.com einf\xFCgen",
    connection_manual_button: "Verbinden",
    connection_disconnect: "Trennen",
    connection_disconnect_body: "Das Plugin vergisst die gespeicherte Backloggd-Sitzung. Deine Bibliothek bleibt auf der Festplatte.",
    connection_confirm_bots: "Bot-\xC4nderungen best\xE4tigen",
    connection_confirm_bots_body: "Vor dem Hinzuf\xFCgen, Bearbeiten oder Entfernen eines Backloggd-Logs durch einen Bot um Best\xE4tigung bitten.",
    pending_title: "Ausstehende \xC4nderungen",
    pending_empty: "Keine ausstehenden \xC4nderungen.",
    pending_approve: "Best\xE4tigen",
    pending_reject: "Ablehnen",
    pending_expires: "L\xE4uft ab {when}",
    pending_status_pending: "Wartet auf Best\xE4tigung",
    pending_status_done: "Angewendet",
    pending_status_rejected: "Abgelehnt",
    pending_status_failed: "Fehlgeschlagen",
    pending_status_expired: "Abgelaufen",
    connection_last_validated: "Zuletzt gepr\xFCft",
    backup_restore_body: "Dieses Backup wiederherstellen? Die aktuelle Bibliothek wird ersetzt.",
    backup_delete_body: "Dieses Backup dauerhaft l\xF6schen?",
    trash_restore_body: "Diesen Eintrag wiederherstellen? Er ersetzt neuere pers\xF6nliche Daten.",
    trash_delete_body: "Diesen Eintrag dauerhaft l\xF6schen?"
  },
  a11y: {
    loading: "Spiele werden geladen",
    filters: "Bibliotheksfilter"
  },
  nav: {
    games: "Backloggd"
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
    series: "Reihe",
    personal: "Pers\xF6nlich"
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
    go_to: "Screenshot {index}",
    zoom_in: "Vergr\xF6\xDFern",
    zoom_out: "Verkleinern"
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
  },
  notify: {
    test: "Testnachricht von Backloggd. Deine Zusammenfassung kommt zur geplanten Zeit.",
    stale: "Bibliothek zuletzt am {when} synchronisiert. F\xFChre /games sync f\xFCr frische Empfehlungen aus."
  },
  personal: {
    note: "Private Notiz",
    note_placeholder: "Notizen zu diesem Spiel\u2026",
    tags: "Tags",
    tags_placeholder: "gem\xFCtlich, Roguelike, nochmal",
    queue: "In meiner Spielqueue",
    completed: "Abgeschlossen am",
    save: "Speichern",
    delete: "Leeren",
    open: "Pers\xF6nliche Notizen",
    description: "Private Notizen, Tags, Warteschlange und Abschlussdatum bleiben auf diesem Ger\xE4t."
  },
  writes: {
    op_add: "Zur Bibliothek hinzuf\xFCgen",
    op_status: "Status \xE4ndern",
    op_rate: "Bewertung setzen",
    op_favorite: "Favorit \xE4ndern",
    op_fields: "Log bearbeiten",
    op_remove: "Von Backloggd entfernen",
    label_status: "Status",
    label_rating: "Bewertung",
    label_favorite: "Favorit",
    label_review: "Rezension",
    label_spoilers: "Rezension enth\xE4lt Spoiler",
    label_start_date: "Startdatum",
    label_finish_date: "Enddatum",
    label_platform: "Plattform",
    label_hours: "Stunden",
    label_minutes: "Minuten",
    save: "Speichern",
    saved: "Auf Backloggd gespeichert",
    failed: "Speichern auf Backloggd fehlgeschlagen",
    remove: "Entfernen",
    remove_body: "Dadurch wird das Backloggd-Log dieses Spiels entfernt.",
    pending_banner: "{count} \xC4nderung(en) warten auf Best\xE4tigung",
    unrated: "Keine Bewertung",
    value_on: "An",
    value_off: "Aus",
    fields_count: "{count} Feld(er)",
    add_game_placeholder: "Spieltitel, Slug oder ID"
  },
  tools: {
    pending_created: "Wartet auf Best\xE4tigung: {operation} f\xFCr {game}",
    write_done: "{game} auf Backloggd aktualisiert"
  },
  series: {
    empty: "Keine weiteren Spiele in dieser Serie."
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
    storage_error: "Could not read or write plugin data. Check disk space, permissions and the data folder.",
    import_invalid: "The import file is not valid JSON or CSV.",
    import_too_large: "The import file is too large.",
    import_too_many: "The import has too many entries.",
    backup_not_found: "That backup was not found.",
    trash_not_found: "That deleted item was not found.",
    notifications_unavailable: "Notifications are unavailable in this Hermes install.",
    notifications_failed: "Could not send or schedule notifications.",
    profiles_unavailable: "Hermes profiles are unavailable in this install.",
    hermes_profile_not_found: "That Hermes profile does not exist.",
    hermes_profile_exists: "A Hermes profile with that name already exists.",
    profile_create_failed: "Could not create the Hermes profile.",
    auth_required: "Connect a Backloggd session first.",
    auth_expired: "Your Backloggd session has expired. Reconnect it.",
    auth_invalid: "The Backloggd session could not be verified.",
    auth_mismatch: "This pending change belongs to a different Backloggd account.",
    browser_unavailable: "Hermes browser access is unavailable. Paste your cookie manually instead.",
    browser_no_session: "No Backloggd session was found in the Hermes browser.",
    log_missing: "No Backloggd log exists for this game.",
    write_failed: "The change could not be saved to Backloggd.",
    write_unconfirmed: "The change may not have reached Backloggd. Check the site before retrying.",
    write_unsupported: "This change is not supported.",
    pending_not_found: "That pending change was not found.",
    pending_conflict: "That pending change was already decided.",
    pending_expired: "That pending change has expired."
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
    favorites: "Favorites",
    dropped: "Dropped"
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
    body: "Enter your Backloggd nickname or profile link. Nothing leaves your machine \u2014 the plugin reads your public profile directly. Connect a Backloggd session in Settings to make changes on the site.",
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
    view_grid: "Grid",
    view_list: "List",
    error_title: "Could not load your library",
    card_rating: "{value}/10",
    community: "{value}/10 community",
    favorite: "Favorite",
    cancel_sync: "Cancel sync",
    collection: "Collection",
    in_collection: "in collection",
    sections: "Sections",
    now_playing: "Now playing",
    open_game: "Open",
    favorites_count: "{count} favorites",
    synced_short: "synced {when}"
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
    no_meta: "No community data yet.",
    actions_title: "Backloggd actions",
    actions_remove: "Remove log",
    actions_remove_body: "This deletes all Backloggd logs and journal sessions for this game."
  },
  stats: {
    placeholder_title: "Stats are on their way",
    placeholder_body: "Charts and highlights land in a later step.",
    total: "Games",
    rated: "Rated",
    unrated: "Unrated",
    unrated_count: "{count} unrated",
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
    all_hidden: "Every statistics card is hidden. Turn some back on in Settings \u2192 Statistics.",
    history: "History",
    budget: "Time budget",
    budget_backlog: "Backlog",
    budget_wishlist: "Wishlist",
    budget_completed: "Completed",
    budget_hours: "{hours} h",
    budget_games: "{count} games",
    budget_coverage: "How Long To Beat data for {covered} of {total} games",
    history_empty: "History appears after a couple of syncs.",
    history_added: "Added",
    history_completed: "Completed",
    history_dropped: "Dropped",
    history_rating: "Rating changed",
    history_snapshots: "Syncs",
    insight_backlog_grew: "Backlog grew by {count}",
    insight_backlog_shrank: "Backlog shrank by {count}",
    insight_completed_more: "{count} more completed",
    insight_rating_up: "Average rating up by {value}",
    insight_rating_down: "Average rating down by {value}"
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
    max_pages: "Maximum list pages per sync",
    notifications: "Notifications",
    notify_enabled: "Send a digest via Hermes",
    notify_time: "Send time",
    notify_schedule: "Schedule",
    notify_daily: "Daily",
    notify_weekly: "Weekly",
    notify_weekday: "Weekday",
    notify_target: "Delivery target",
    notify_home: "Configured home channel",
    notify_suggestions: "Include what-to-play picks",
    notify_stale: "Warn when the library is stale",
    notify_preview: "Today's digest preview",
    notify_preview_empty: "Nothing to send today.",
    notify_test: "Send test message",
    notify_test_sent: "Test message sent.",
    notify_active: "Active",
    notify_off: "Off",
    export_ics: "Wishlist .ics",
    import_title: "Import library",
    import_hint: "Paste exported JSON or CSV. Preview first, then apply.",
    import_placeholder: "Paste library JSON or CSV\u2026",
    import_merge: "Merge",
    import_replace: "Replace",
    import_preview: "Preview",
    import_apply: "Apply import",
    import_cancel: "Cancel",
    import_done: "Import applied.",
    import_summary: "Create {created}, update {updated}, skipped {skipped}",
    import_errors: "Entries with problems",
    backups: "Backups",
    backups_empty: "No backups yet.",
    backup_restore: "Restore",
    backup_delete: "Delete",
    trash: "Recently deleted personal data",
    trash_empty: "Nothing deleted yet.",
    trash_restore: "Restore",
    trash_delete: "Delete forever",
    corrupt_files: "Quarantined files",
    profile: "Profile",
    profile_librarian: "Librarian profile",
    profile_linked: "Linked",
    profile_not_linked: "Not linked",
    profile_none: "No librarian profile is linked yet.",
    profile_create: "Create Backloggd",
    profile_create_hint: "Creates the Hermes profile \u201Cbackloggd\u201D with the Backloggd role, memory and icon, and copies the current library data.",
    profile_create_exists: "The \u201Cbackloggd\u201D profile already exists. Link it from the list below.",
    profile_link_existing: "Pick an existing Hermes profile to link.",
    profile_link: "Link",
    profile_select: "Profile",
    profile_apply_on_link: "Also apply the Backloggd role, memory and icon",
    profile_apply_hint: "Existing SOUL.md, memory, profile metadata and avatar are backed up first.",
    profile_apply: "Apply Backloggd role",
    profile_unlink: "Unlink",
    profile_persona_applied: "Role applied",
    profile_persona_missing: "Role not applied",
    profile_plugin_missing: "The Backloggd plugin is not installed in this profile.",
    profile_current: "current",
    profile_default: "default",
    profile_created: "Created profile \u201C{profile}\u201D.",
    profile_linked_notice: "Linked profile \u201C{profile}\u201D.",
    profile_unlinked: "Unlinked.",
    profile_applied_notice: "Backloggd role applied.",
    profile_confirm_apply: "Apply the Backloggd role to \u201C{profile}\u201D?",
    profile_confirm_apply_body: "SOUL.md will be replaced and memory entries merged. Existing files are backed up first.",
    profile_confirm_unlink: "Unlink \u201C{profile}\u201D?",
    profile_confirm_unlink_body: "The profile files stay untouched.",
    profile_warnings: "{count} memory entries were skipped because memory is full.",
    connection_title: "Backloggd connection",
    connection_connected: "Connected as",
    connection_disconnected: "Not connected",
    connection_source_browser: "Hermes browser",
    connection_source_manual: "Cookie",
    connection_browser_button: "Connect from Hermes browser",
    connection_manual_label: "Session cookie",
    connection_manual_placeholder: "Paste the Cookie header from backloggd.com",
    connection_manual_button: "Connect",
    connection_disconnect: "Disconnect",
    connection_disconnect_body: "The plugin will forget the saved Backloggd session. Your library stays on disk.",
    connection_confirm_bots: "Confirm bot changes",
    connection_confirm_bots_body: "Ask for approval before a bot adds, edits or removes a Backloggd log.",
    pending_title: "Pending changes",
    pending_empty: "No pending changes.",
    pending_approve: "Approve",
    pending_reject: "Reject",
    pending_expires: "Expires {when}",
    pending_status_pending: "Waiting for approval",
    pending_status_done: "Applied",
    pending_status_rejected: "Rejected",
    pending_status_failed: "Failed",
    pending_status_expired: "Expired",
    connection_last_validated: "Last checked",
    backup_restore_body: "Restore this backup? The current library will be replaced.",
    backup_delete_body: "Delete this backup permanently?",
    trash_restore_body: "Restore this entry? It will replace any newer personal data for that game.",
    trash_delete_body: "Delete this entry permanently?"
  },
  a11y: {
    loading: "Loading games",
    filters: "Library filters"
  },
  nav: {
    games: "Backloggd"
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
    series: "Series",
    personal: "Personal"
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
    go_to: "Screenshot {index}",
    zoom_in: "Zoom in",
    zoom_out: "Zoom out"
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
  },
  notify: {
    test: "Test message from Backloggd. Your digest will arrive at the scheduled time.",
    stale: "Library last synced {when}. Run /games sync for fresh recommendations."
  },
  personal: {
    note: "Private note",
    note_placeholder: "Notes about this game\u2026",
    tags: "Tags",
    tags_placeholder: "cozy, roguelike, replay",
    queue: "In my play queue",
    completed: "Completed on",
    save: "Save",
    delete: "Clear",
    open: "Personal notes",
    description: "Private notes, tags, queue and completion date stay on this device."
  },
  writes: {
    op_add: "Add to library",
    op_status: "Change status",
    op_rate: "Set rating",
    op_favorite: "Change favorite",
    op_fields: "Edit log",
    op_remove: "Remove from Backloggd",
    label_status: "Status",
    label_rating: "Rating",
    label_favorite: "Favorite",
    label_review: "Review",
    label_spoilers: "Review contains spoilers",
    label_start_date: "Start date",
    label_finish_date: "Finish date",
    label_platform: "Platform",
    label_hours: "Hours",
    label_minutes: "Minutes",
    save: "Save",
    saved: "Saved to Backloggd",
    failed: "Could not save to Backloggd",
    remove: "Remove",
    remove_body: "This removes the Backloggd log for this game.",
    pending_banner: "{count} change(s) awaiting approval",
    unrated: "No rating",
    value_on: "On",
    value_off: "Off",
    fields_count: "{count} field(s)",
    add_game_placeholder: "Game title, slug or id"
  },
  tools: {
    pending_created: "Pending approval: {operation} for {game}",
    write_done: "Updated {game} on Backloggd"
  },
  series: {
    empty: "No other games in this series."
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
    storage_error: "No se pudieron leer ni guardar los datos del plugin. Comprueba el espacio en disco, los permisos y la carpeta de datos.",
    import_invalid: "El archivo de importaci\xF3n no es un JSON o CSV v\xE1lido.",
    import_too_large: "El archivo de importaci\xF3n es demasiado grande.",
    import_too_many: "La importaci\xF3n tiene demasiadas entradas.",
    backup_not_found: "No se encontr\xF3 esa copia de seguridad.",
    trash_not_found: "No se encontr\xF3 ese elemento eliminado.",
    notifications_unavailable: "Las notificaciones no est\xE1n disponibles en esta instalaci\xF3n de Hermes.",
    notifications_failed: "No se pudieron enviar ni programar las notificaciones.",
    profiles_unavailable: "Los perfiles de Hermes no est\xE1n disponibles en esta instalaci\xF3n.",
    hermes_profile_not_found: "Ese perfil de Hermes no existe.",
    hermes_profile_exists: "Ya existe un perfil de Hermes con ese nombre.",
    profile_create_failed: "No se pudo crear el perfil de Hermes.",
    auth_required: "Conecta primero una sesi\xF3n de Backloggd.",
    auth_expired: "Tu sesi\xF3n de Backloggd ha caducado. Vuelve a conectarla.",
    auth_invalid: "No se pudo verificar la sesi\xF3n de Backloggd.",
    auth_mismatch: "Este cambio pendiente pertenece a otra cuenta de Backloggd.",
    browser_unavailable: "El acceso al navegador de Hermes no est\xE1 disponible. Pega tu cookie manualmente.",
    browser_no_session: "No se encontr\xF3 ninguna sesi\xF3n de Backloggd en el navegador de Hermes.",
    log_missing: "No existe ning\xFAn registro de Backloggd para este juego.",
    write_failed: "No se pudo guardar el cambio en Backloggd.",
    write_unconfirmed: "Puede que el cambio no haya llegado a Backloggd. Revisa el sitio antes de reintentar.",
    write_unsupported: "Este cambio no es compatible.",
    pending_not_found: "No se encontr\xF3 ese cambio pendiente.",
    pending_conflict: "Ese cambio pendiente ya se decidi\xF3.",
    pending_expired: "Ese cambio pendiente ha caducado."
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
    favorites: "Favoritos",
    dropped: "Abandonados"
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
    body: "Introduce tu apodo o enlace de perfil de Backloggd. Nada sale de tu equipo: el plugin lee tu perfil p\xFAblico directamente. Conecta una sesi\xF3n de Backloggd en Ajustes para cambiar datos en el sitio.",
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
    view_grid: "Cuadr\xEDcula",
    view_list: "Lista",
    error_title: "No se pudo cargar tu biblioteca",
    card_rating: "{value}/10",
    community: "{value}/10 de la comunidad",
    favorite: "Favorito",
    cancel_sync: "Cancelar sincronizaci\xF3n",
    collection: "Colecci\xF3n",
    in_collection: "en la colecci\xF3n",
    sections: "Secciones",
    now_playing: "Jugando ahora",
    open_game: "Abrir",
    favorites_count: "{count} en favoritos",
    synced_short: "sincronizado {when}"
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
    no_meta: "A\xFAn no hay datos de la comunidad.",
    actions_title: "Acciones de Backloggd",
    actions_remove: "Eliminar registro",
    actions_remove_body: "Esto borra todos los registros y sesiones de diario de este juego en Backloggd."
  },
  stats: {
    placeholder_title: "Las estad\xEDsticas est\xE1n en camino",
    placeholder_body: "Los gr\xE1ficos y los destacados llegan en un paso posterior.",
    total: "Juegos",
    rated: "Valorados",
    unrated: "Sin valorar",
    unrated_count: "{count} sin valorar",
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
    all_hidden: "Todas las tarjetas de estad\xEDsticas est\xE1n ocultas. Vuelve a activar algunas en Ajustes \u2192 Estad\xEDsticas.",
    history: "Historial",
    budget: "Presupuesto de tiempo",
    budget_backlog: "Pendientes",
    budget_wishlist: "Lista de deseos",
    budget_completed: "Completados",
    budget_hours: "{hours} h",
    budget_games: "{count} juegos",
    budget_coverage: "Datos de How Long To Beat para {covered} de {total} juegos",
    history_empty: "El historial aparece tras varias sincronizaciones.",
    history_added: "A\xF1adidos",
    history_completed: "Completados",
    history_dropped: "Abandonados",
    history_rating: "Valoraci\xF3n cambiada",
    history_snapshots: "Sincronizaciones",
    insight_backlog_grew: "Pendientes aumentaron en {count}",
    insight_backlog_shrank: "Pendientes disminuyeron en {count}",
    insight_completed_more: "{count} m\xE1s completados",
    insight_rating_up: "Valoraci\xF3n media subi\xF3 {value}",
    insight_rating_down: "Valoraci\xF3n media baj\xF3 {value}"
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
    max_pages: "M\xE1ximo de p\xE1ginas de lista por sincronizaci\xF3n",
    notifications: "Notificaciones",
    notify_enabled: "Enviar un resumen mediante Hermes",
    notify_time: "Hora de env\xEDo",
    notify_schedule: "Frecuencia",
    notify_daily: "Diario",
    notify_weekly: "Semanal",
    notify_weekday: "D\xEDa de la semana",
    notify_target: "Destino de entrega",
    notify_home: "Canal principal configurado",
    notify_suggestions: "Incluir sugerencias de qu\xE9 jugar",
    notify_stale: "Avisar si la biblioteca est\xE1 desactualizada",
    notify_preview: "Vista previa del resumen de hoy",
    notify_preview_empty: "Nada que enviar hoy.",
    notify_test: "Enviar mensaje de prueba",
    notify_test_sent: "Mensaje de prueba enviado.",
    notify_active: "Activo",
    notify_off: "Desactivado",
    export_ics: "Lista .ics",
    import_title: "Importar biblioteca",
    import_hint: "Pega el JSON o CSV exportado. Previsualiza primero y luego aplica.",
    import_placeholder: "Pega el JSON o CSV de la biblioteca\u2026",
    import_merge: "Combinar",
    import_replace: "Reemplazar",
    import_preview: "Vista previa",
    import_apply: "Aplicar importaci\xF3n",
    import_cancel: "Cancelar",
    import_done: "Importaci\xF3n aplicada.",
    import_summary: "Crear {created}, actualizar {updated}, omitidos {skipped}",
    import_errors: "Entradas con problemas",
    backups: "Copias de seguridad",
    backups_empty: "A\xFAn no hay copias de seguridad.",
    backup_restore: "Restaurar",
    backup_delete: "Eliminar",
    trash: "Datos personales eliminados recientemente",
    trash_empty: "A\xFAn no se ha eliminado nada.",
    trash_restore: "Restaurar",
    trash_delete: "Eliminar para siempre",
    corrupt_files: "Archivos en cuarentena",
    profile: "Perfil",
    profile_librarian: "Perfil bibliotecario",
    profile_linked: "Vinculado",
    profile_not_linked: "No vinculado",
    profile_none: "A\xFAn no hay ning\xFAn perfil bibliotecario vinculado.",
    profile_create: "Crear Backloggd",
    profile_create_hint: "Crea el perfil de Hermes \xABbackloggd\xBB con la funci\xF3n, memoria e icono de Backloggd y copia los datos actuales de la biblioteca.",
    profile_create_exists: "El perfil \xABbackloggd\xBB ya existe. Vinc\xFAlalo desde la lista de abajo.",
    profile_link_existing: "Elige un perfil de Hermes existente para vincular.",
    profile_link: "Vincular",
    profile_select: "Perfil",
    profile_apply_on_link: "Aplicar tambi\xE9n la funci\xF3n, memoria e icono de Backloggd",
    profile_apply_hint: "Primero se hacen copias de seguridad de SOUL.md, la memoria, los metadatos del perfil y el avatar existentes.",
    profile_apply: "Aplicar funci\xF3n de Backloggd",
    profile_unlink: "Desvincular",
    profile_persona_applied: "Funci\xF3n aplicada",
    profile_persona_missing: "Funci\xF3n no aplicada",
    profile_plugin_missing: "El plugin Backloggd no est\xE1 instalado en este perfil.",
    profile_current: "actual",
    profile_default: "predeterminado",
    profile_created: "Perfil \xAB{profile}\xBB creado.",
    profile_linked_notice: "Perfil \xAB{profile}\xBB vinculado.",
    profile_unlinked: "Desvinculado.",
    profile_applied_notice: "Funci\xF3n de Backloggd aplicada.",
    profile_confirm_apply: "\xBFAplicar la funci\xF3n de Backloggd al perfil \xAB{profile}\xBB?",
    profile_confirm_apply_body: "Se reemplazar\xE1 SOUL.md y se combinar\xE1n las entradas de memoria. Primero se hacen copias de seguridad de los archivos existentes.",
    profile_confirm_unlink: "\xBFDesvincular \xAB{profile}\xBB?",
    profile_confirm_unlink_body: "Los archivos del perfil no se modificar\xE1n.",
    profile_warnings: "Se omitieron {count} entradas de memoria porque la memoria est\xE1 llena.",
    connection_title: "Conexi\xF3n con Backloggd",
    connection_connected: "Conectado como",
    connection_disconnected: "Sin conexi\xF3n",
    connection_source_browser: "Navegador de Hermes",
    connection_source_manual: "Cookie",
    connection_browser_button: "Conectar desde el navegador de Hermes",
    connection_manual_label: "Cookie de sesi\xF3n",
    connection_manual_placeholder: "Pega el encabezado Cookie de backloggd.com",
    connection_manual_button: "Conectar",
    connection_disconnect: "Desconectar",
    connection_disconnect_body: "El plugin olvidar\xE1 la sesi\xF3n guardada de Backloggd. Tu biblioteca permanece en el disco.",
    connection_confirm_bots: "Confirmar cambios de bots",
    connection_confirm_bots_body: "Pedir aprobaci\xF3n antes de que un bot a\xF1ada, edite o elimine un registro de Backloggd.",
    pending_title: "Cambios pendientes",
    pending_empty: "No hay cambios pendientes.",
    pending_approve: "Aprobar",
    pending_reject: "Rechazar",
    pending_expires: "Caduca el {when}",
    pending_status_pending: "Esperando aprobaci\xF3n",
    pending_status_done: "Aplicado",
    pending_status_rejected: "Rechazado",
    pending_status_failed: "Error",
    pending_status_expired: "Caducado",
    connection_last_validated: "\xDAltima comprobaci\xF3n",
    backup_restore_body: "\xBFRestaurar esta copia? La biblioteca actual se reemplazar\xE1.",
    backup_delete_body: "\xBFEliminar esta copia permanentemente?",
    trash_restore_body: "\xBFRestaurar esta entrada? Reemplazar\xE1 los datos personales m\xE1s recientes.",
    trash_delete_body: "\xBFEliminar esta entrada permanentemente?"
  },
  a11y: {
    loading: "Cargando juegos",
    filters: "Filtros de la biblioteca"
  },
  nav: {
    games: "Backloggd"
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
    series: "Saga",
    personal: "Personal"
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
    go_to: "Captura {index}",
    zoom_in: "Acercar",
    zoom_out: "Alejar"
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
  },
  notify: {
    test: "Mensaje de prueba de Backloggd. El resumen llegar\xE1 a la hora programada.",
    stale: "Biblioteca sincronizada por \xFAltima vez el {when}. Ejecuta /games sync para recomendaciones frescas."
  },
  personal: {
    note: "Nota privada",
    note_placeholder: "Notas sobre este juego\u2026",
    tags: "Etiquetas",
    tags_placeholder: "acogedor, roguelike, repetir",
    queue: "En mi cola de juegos",
    completed: "Completado el",
    save: "Guardar",
    delete: "Borrar",
    open: "Notas personales",
    description: "Las notas privadas, etiquetas, cola y fecha de finalizaci\xF3n se guardan en este dispositivo."
  },
  writes: {
    op_add: "A\xF1adir a la biblioteca",
    op_status: "Cambiar estado",
    op_rate: "Poner puntuaci\xF3n",
    op_favorite: "Cambiar favorito",
    op_fields: "Editar registro",
    op_remove: "Quitar de Backloggd",
    label_status: "Estado",
    label_rating: "Puntuaci\xF3n",
    label_favorite: "Favorito",
    label_review: "Rese\xF1a",
    label_spoilers: "La rese\xF1a contiene spoilers",
    label_start_date: "Fecha de inicio",
    label_finish_date: "Fecha de fin",
    label_platform: "Plataforma",
    label_hours: "Horas",
    label_minutes: "Minutos",
    save: "Guardar",
    saved: "Guardado en Backloggd",
    failed: "No se pudo guardar en Backloggd",
    remove: "Quitar",
    remove_body: "Esto elimina el registro de Backloggd de este juego.",
    pending_banner: "{count} cambio(s) esperando aprobaci\xF3n",
    unrated: "Sin puntuaci\xF3n",
    value_on: "S\xED",
    value_off: "No",
    fields_count: "{count} campo(s)",
    add_game_placeholder: "T\xEDtulo, slug o id del juego"
  },
  tools: {
    pending_created: "Pendiente de aprobaci\xF3n: {operation} para {game}",
    write_done: "Actualizado {game} en Backloggd"
  },
  series: {
    empty: "No hay m\xE1s juegos en esta serie."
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
    storage_error: "Impossible de lire ou d\u2019\xE9crire les donn\xE9es du plugin. V\xE9rifiez l\u2019espace disque, les autorisations et le dossier de donn\xE9es.",
    import_invalid: "Le fichier d\u2019import n\u2019est pas un JSON ou CSV valide.",
    import_too_large: "Le fichier d\u2019import est trop volumineux.",
    import_too_many: "L\u2019import contient trop d\u2019entr\xE9es.",
    backup_not_found: "Cette sauvegarde est introuvable.",
    trash_not_found: "Cet \xE9l\xE9ment supprim\xE9 est introuvable.",
    notifications_unavailable: "Les notifications ne sont pas disponibles dans cette installation de Hermes.",
    notifications_failed: "Impossible d\u2019envoyer ou de planifier les notifications.",
    profiles_unavailable: "Les profils Hermes ne sont pas disponibles dans cette installation.",
    hermes_profile_not_found: "Ce profil Hermes n'existe pas.",
    hermes_profile_exists: "Un profil Hermes portant ce nom existe d\xE9j\xE0.",
    profile_create_failed: "Impossible de cr\xE9er le profil Hermes.",
    auth_required: "Connectez d'abord une session Backloggd.",
    auth_expired: "Votre session Backloggd a expir\xE9. Reconnectez-la.",
    auth_invalid: "Impossible de v\xE9rifier la session Backloggd.",
    auth_mismatch: "Cette modification en attente appartient \xE0 un autre compte Backloggd.",
    browser_unavailable: "L'acc\xE8s au navigateur Hermes est indisponible. Collez votre cookie manuellement.",
    browser_no_session: "Aucune session Backloggd n'a \xE9t\xE9 trouv\xE9e dans le navigateur Hermes.",
    log_missing: "Aucun journal Backloggd n'existe pour ce jeu.",
    write_failed: "La modification n'a pas pu \xEAtre enregistr\xE9e sur Backloggd.",
    write_unconfirmed: "La modification n'a peut-\xEAtre pas atteint Backloggd. V\xE9rifiez le site avant de r\xE9essayer.",
    write_unsupported: "Cette modification n'est pas prise en charge.",
    pending_not_found: "Cette modification en attente est introuvable.",
    pending_conflict: "Cette modification en attente a d\xE9j\xE0 \xE9t\xE9 trait\xE9e.",
    pending_expired: "Cette modification en attente a expir\xE9."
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
    favorites: "Favoris",
    dropped: "Abandonn\xE9s"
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
    body: "Saisissez votre pseudo Backloggd ou le lien de votre profil. Rien ne quitte votre machine \u2014 le plugin lit directement votre profil public. Connectez une session Backloggd dans les param\xE8tres pour modifier les donn\xE9es sur le site.",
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
    view_grid: "Grille",
    view_list: "Liste",
    error_title: "Impossible de charger votre biblioth\xE8que",
    card_rating: "{value}/10",
    community: "{value}/10 communaut\xE9",
    favorite: "Favori",
    cancel_sync: "Annuler la synchronisation",
    collection: "Collection",
    in_collection: "dans la collection",
    sections: "Sections",
    now_playing: "En cours",
    open_game: "Ouvrir",
    favorites_count: "{count} en favoris",
    synced_short: "synchronis\xE9 {when}"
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
    no_meta: "Pas encore de donn\xE9es communautaires.",
    actions_title: "Actions Backloggd",
    actions_remove: "Supprimer le journal",
    actions_remove_body: "Cela supprime tous les journaux et sessions de ce jeu sur Backloggd."
  },
  stats: {
    placeholder_title: "Les statistiques arrivent bient\xF4t",
    placeholder_body: "Graphiques et faits marquants arrivent \xE0 une \xE9tape ult\xE9rieure.",
    total: "Jeux",
    rated: "Not\xE9s",
    unrated: "Non not\xE9s",
    unrated_count: "{count} non not\xE9s",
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
    all_hidden: "Toutes les cartes de statistiques sont masqu\xE9es. R\xE9activez-en certaines dans Param\xE8tres \u2192 Statistiques.",
    history: "Historique",
    budget: "Budget temps",
    budget_backlog: "\xC0 jouer",
    budget_wishlist: "Liste de souhaits",
    budget_completed: "Termin\xE9s",
    budget_hours: "{hours} h",
    budget_games: "{count} jeux",
    budget_coverage: "Donn\xE9es How Long To Beat pour {covered} jeux sur {total}",
    history_empty: "L\u2019historique appara\xEEt apr\xE8s quelques synchronisations.",
    history_added: "Ajout\xE9s",
    history_completed: "Termin\xE9s",
    history_dropped: "Abandonn\xE9s",
    history_rating: "Note modifi\xE9e",
    history_snapshots: "Synchronisations",
    insight_backlog_grew: "\xC0 jouer a augment\xE9 de {count}",
    insight_backlog_shrank: "\xC0 jouer a diminu\xE9 de {count}",
    insight_completed_more: "{count} de plus termin\xE9s",
    insight_rating_up: "Note moyenne en hausse de {value}",
    insight_rating_down: "Note moyenne en baisse de {value}"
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
    max_pages: "Nombre maximal de pages de liste par synchronisation",
    notifications: "Notifications",
    notify_enabled: "Envoyer un r\xE9sum\xE9 via Hermes",
    notify_time: "Heure d\u2019envoi",
    notify_schedule: "Fr\xE9quence",
    notify_daily: "Quotidien",
    notify_weekly: "Hebdomadaire",
    notify_weekday: "Jour de la semaine",
    notify_target: "Destination",
    notify_home: "Canal principal configur\xE9",
    notify_suggestions: "Inclure les suggestions de jeux",
    notify_stale: "Avertir si la biblioth\xE8que est ancienne",
    notify_preview: "Aper\xE7u du r\xE9sum\xE9 du jour",
    notify_preview_empty: "Rien \xE0 envoyer aujourd\u2019hui.",
    notify_test: "Envoyer un message test",
    notify_test_sent: "Message test envoy\xE9.",
    notify_active: "Actif",
    notify_off: "D\xE9sactiv\xE9",
    export_ics: "Liste .ics",
    import_title: "Importer la biblioth\xE8que",
    import_hint: "Collez le JSON ou CSV export\xE9. Aper\xE7u d\u2019abord, puis appliquez.",
    import_placeholder: "Collez le JSON ou CSV de la biblioth\xE8que\u2026",
    import_merge: "Fusionner",
    import_replace: "Remplacer",
    import_preview: "Aper\xE7u",
    import_apply: "Appliquer l\u2019import",
    import_cancel: "Annuler",
    import_done: "Import appliqu\xE9.",
    import_summary: "Cr\xE9er {created}, mettre \xE0 jour {updated}, ignor\xE9s {skipped}",
    import_errors: "Entr\xE9es probl\xE9matiques",
    backups: "Sauvegardes",
    backups_empty: "Aucune sauvegarde pour l\u2019instant.",
    backup_restore: "Restaurer",
    backup_delete: "Supprimer",
    trash: "Donn\xE9es personnelles r\xE9cemment supprim\xE9es",
    trash_empty: "Rien de supprim\xE9 pour l\u2019instant.",
    trash_restore: "Restaurer",
    trash_delete: "Supprimer d\xE9finitivement",
    corrupt_files: "Fichiers mis en quarantaine",
    profile: "Profil",
    profile_librarian: "Profil biblioth\xE9caire",
    profile_linked: "Li\xE9",
    profile_not_linked: "Non li\xE9",
    profile_none: "Aucun profil biblioth\xE9caire n'est encore li\xE9.",
    profile_create: "Cr\xE9er Backloggd",
    profile_create_hint: "Cr\xE9e le profil Hermes \xAB backloggd \xBB avec le r\xF4le, la m\xE9moire et l'ic\xF4ne de Backloggd, et copie les donn\xE9es actuelles de la biblioth\xE8que.",
    profile_create_exists: "Le profil \xAB backloggd \xBB existe d\xE9j\xE0. Liez-le depuis la liste ci-dessous.",
    profile_link_existing: "Choisissez un profil Hermes existant \xE0 lier.",
    profile_link: "Lier",
    profile_select: "Profil",
    profile_apply_on_link: "Appliquer aussi le r\xF4le, la m\xE9moire et l'ic\xF4ne de Backloggd",
    profile_apply_hint: "Les SOUL.md, m\xE9moire, m\xE9tadonn\xE9es de profil et avatar existants sont d'abord sauvegard\xE9s.",
    profile_apply: "Appliquer le r\xF4le Backloggd",
    profile_unlink: "D\xE9lier",
    profile_persona_applied: "R\xF4le appliqu\xE9",
    profile_persona_missing: "R\xF4le non appliqu\xE9",
    profile_plugin_missing: "Le plugin Backloggd n'est pas install\xE9 dans ce profil.",
    profile_current: "actuel",
    profile_default: "par d\xE9faut",
    profile_created: "Profil \xAB {profile} \xBB cr\xE9\xE9.",
    profile_linked_notice: "Profil \xAB {profile} \xBB li\xE9.",
    profile_unlinked: "D\xE9tach\xE9.",
    profile_applied_notice: "R\xF4le Backloggd appliqu\xE9.",
    profile_confirm_apply: "Appliquer le r\xF4le Backloggd au profil \xAB {profile} \xBB ?",
    profile_confirm_apply_body: "SOUL.md sera remplac\xE9 et les entr\xE9es de m\xE9moire fusionn\xE9es. Les fichiers existants sont d'abord sauvegard\xE9s.",
    profile_confirm_unlink: "D\xE9lier \xAB {profile} \xBB ?",
    profile_confirm_unlink_body: "Les fichiers du profil restent intacts.",
    profile_warnings: "{count} entr\xE9es de m\xE9moire ont \xE9t\xE9 ignor\xE9es car la m\xE9moire est pleine.",
    connection_title: "Connexion Backloggd",
    connection_connected: "Connect\xE9 en tant que",
    connection_disconnected: "Non connect\xE9",
    connection_source_browser: "Navigateur Hermes",
    connection_source_manual: "Cookie",
    connection_browser_button: "Connecter depuis le navigateur Hermes",
    connection_manual_label: "Cookie de session",
    connection_manual_placeholder: "Collez l'en-t\xEAte Cookie de backloggd.com",
    connection_manual_button: "Connecter",
    connection_disconnect: "D\xE9connecter",
    connection_disconnect_body: "Le plugin oubliera la session Backloggd enregistr\xE9e. Votre biblioth\xE8que reste sur le disque.",
    connection_confirm_bots: "Confirmer les actions des bots",
    connection_confirm_bots_body: "Demander confirmation avant qu'un bot n'ajoute, modifie ou supprime un journal Backloggd.",
    pending_title: "Modifications en attente",
    pending_empty: "Aucune modification en attente.",
    pending_approve: "Approuver",
    pending_reject: "Rejeter",
    pending_expires: "Expire {when}",
    pending_status_pending: "En attente d'approbation",
    pending_status_done: "Appliqu\xE9",
    pending_status_rejected: "Rejet\xE9",
    pending_status_failed: "\xC9chec",
    pending_status_expired: "Expir\xE9",
    connection_last_validated: "Derni\xE8re v\xE9rification",
    backup_restore_body: "Restaurer cette sauvegarde ? La biblioth\xE8que actuelle sera remplac\xE9e.",
    backup_delete_body: "Supprimer d\xE9finitivement cette sauvegarde ?",
    trash_restore_body: "Restaurer cette entr\xE9e ? Elle remplacera les donn\xE9es personnelles plus r\xE9centes.",
    trash_delete_body: "Supprimer d\xE9finitivement cette entr\xE9e ?"
  },
  a11y: {
    loading: "Chargement des jeux",
    filters: "Filtres de la biblioth\xE8que"
  },
  nav: {
    games: "Backloggd"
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
    series: "S\xE9rie",
    personal: "Personnel"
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
    go_to: "Capture {index}",
    zoom_in: "Zoom avant",
    zoom_out: "Zoom arri\xE8re"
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
  },
  notify: {
    test: "Message test de Backloggd. Votre r\xE9sum\xE9 arrivera \xE0 l\u2019heure planifi\xE9e.",
    stale: "Biblioth\xE8que synchronis\xE9e le {when}. Lancez /games sync pour des recommandations \xE0 jour."
  },
  personal: {
    note: "Note priv\xE9e",
    note_placeholder: "Notes sur ce jeu\u2026",
    tags: "\xC9tiquettes",
    tags_placeholder: "cosy, roguelike, \xE0 refaire",
    queue: "Dans ma file de jeux",
    completed: "Termin\xE9 le",
    save: "Enregistrer",
    delete: "Effacer",
    open: "Notes personnelles",
    description: "Les notes priv\xE9es, tags, file d'attente et date de fin restent sur cet appareil."
  },
  writes: {
    op_add: "Ajouter \xE0 la biblioth\xE8que",
    op_status: "Changer le statut",
    op_rate: "D\xE9finir la note",
    op_favorite: "Changer le favori",
    op_fields: "Modifier le journal",
    op_remove: "Retirer de Backloggd",
    label_status: "Statut",
    label_rating: "Note",
    label_favorite: "Favori",
    label_review: "Avis",
    label_spoilers: "L'avis contient des spoilers",
    label_start_date: "Date de d\xE9but",
    label_finish_date: "Date de fin",
    label_platform: "Plateforme",
    label_hours: "Heures",
    label_minutes: "Minutes",
    save: "Enregistrer",
    saved: "Enregistr\xE9 sur Backloggd",
    failed: "\xC9chec de l'enregistrement sur Backloggd",
    remove: "Retirer",
    remove_body: "Cela supprime le journal Backloggd de ce jeu.",
    pending_banner: "{count} modification(s) en attente d'approbation",
    unrated: "Sans note",
    value_on: "Activ\xE9",
    value_off: "D\xE9sactiv\xE9",
    fields_count: "{count} champ(s)",
    add_game_placeholder: "Titre, slug ou id du jeu"
  },
  tools: {
    pending_created: "En attente d'approbation : {operation} pour {game}",
    write_done: "{game} mis \xE0 jour sur Backloggd"
  },
  series: {
    empty: "Aucun autre jeu dans cette s\xE9rie."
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
    storage_error: "Impossibile leggere o scrivere i dati del plugin. Controlla spazio su disco, autorizzazioni e cartella dati.",
    import_invalid: "Il file di importazione non \xE8 un JSON o CSV valido.",
    import_too_large: "Il file di importazione \xE8 troppo grande.",
    import_too_many: "L\u2019importazione contiene troppe voci.",
    backup_not_found: "Backup non trovato.",
    trash_not_found: "Elemento eliminato non trovato.",
    notifications_unavailable: "Le notifiche non sono disponibili in questa installazione di Hermes.",
    notifications_failed: "Impossibile inviare o pianificare le notifiche.",
    profiles_unavailable: "I profili Hermes non sono disponibili in questa installazione.",
    hermes_profile_not_found: "Quel profilo Hermes non esiste.",
    hermes_profile_exists: "Esiste gi\xE0 un profilo Hermes con quel nome.",
    profile_create_failed: "Impossibile creare il profilo Hermes.",
    auth_required: "Collega prima una sessione Backloggd.",
    auth_expired: "La sessione Backloggd \xE8 scaduta. Ricollegala.",
    auth_invalid: "Impossibile verificare la sessione Backloggd.",
    auth_mismatch: "Questa modifica in sospeso appartiene a un altro account Backloggd.",
    browser_unavailable: "L'accesso al browser Hermes non \xE8 disponibile. Incolla il cookie manualmente.",
    browser_no_session: "Nessuna sessione Backloggd trovata nel browser Hermes.",
    log_missing: "Non esiste un log Backloggd per questo gioco.",
    write_failed: "Impossibile salvare la modifica su Backloggd.",
    write_unconfirmed: "La modifica potrebbe non essere arrivata a Backloggd. Controlla il sito prima di riprovare.",
    write_unsupported: "Questa modifica non \xE8 supportata.",
    pending_not_found: "Modifica in sospeso non trovata.",
    pending_conflict: "Questa modifica in sospeso \xE8 gi\xE0 stata gestita.",
    pending_expired: "Questa modifica in sospeso \xE8 scaduta."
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
    favorites: "Preferiti",
    dropped: "Abbandonati"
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
    body: "Inserisci il tuo nickname o il link al profilo Backloggd. Niente esce dal tuo computer: il plugin legge direttamente il tuo profilo pubblico. Collega una sessione Backloggd nelle impostazioni per modificare i dati sul sito.",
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
    view_grid: "Griglia",
    view_list: "Elenco",
    error_title: "Impossibile caricare la libreria",
    card_rating: "{value}/10",
    community: "{value}/10 dalla community",
    favorite: "Preferito",
    cancel_sync: "Annulla sincronizzazione",
    collection: "Collezione",
    in_collection: "nella collezione",
    sections: "Sezioni",
    now_playing: "In corso",
    open_game: "Apri",
    favorites_count: "{count} nei preferiti",
    synced_short: "sincronizzato {when}"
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
    no_meta: "Ancora nessun dato della community.",
    actions_title: "Azioni Backloggd",
    actions_remove: "Rimuovi log",
    actions_remove_body: "Questo elimina tutti i log e le sessioni di questo gioco su Backloggd."
  },
  stats: {
    placeholder_title: "Le statistiche stanno arrivando",
    placeholder_body: "Grafici e momenti salienti arrivano in un passaggio successivo.",
    total: "Giochi",
    rated: "Votati",
    unrated: "Non votati",
    unrated_count: "{count} non votati",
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
    all_hidden: "Tutte le schede delle statistiche sono nascoste. Riattivane alcune in Impostazioni \u2192 Statistiche.",
    history: "Cronologia",
    budget: "Budget di tempo",
    budget_backlog: "Da giocare",
    budget_wishlist: "Lista desideri",
    budget_completed: "Completati",
    budget_hours: "{hours} h",
    budget_games: "{count} giochi",
    budget_coverage: "Dati How Long To Beat per {covered} giochi su {total}",
    history_empty: "La cronologia appare dopo alcune sincronizzazioni.",
    history_added: "Aggiunti",
    history_completed: "Completati",
    history_dropped: "Abbandonati",
    history_rating: "Voto cambiato",
    history_snapshots: "Sincronizzazioni",
    insight_backlog_grew: "Da giocare aumentato di {count}",
    insight_backlog_shrank: "Da giocare diminuito di {count}",
    insight_completed_more: "{count} in pi\xF9 completati",
    insight_rating_up: "Voto medio salito di {value}",
    insight_rating_down: "Voto medio sceso di {value}"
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
    max_pages: "Numero massimo di pagine elenco per sincronizzazione",
    notifications: "Notifiche",
    notify_enabled: "Invia un riepilogo tramite Hermes",
    notify_time: "Ora di invio",
    notify_schedule: "Frequenza",
    notify_daily: "Giornaliero",
    notify_weekly: "Settimanale",
    notify_weekday: "Giorno della settimana",
    notify_target: "Destinazione",
    notify_home: "Canale principale configurato",
    notify_suggestions: "Includi suggerimenti su cosa giocare",
    notify_stale: "Avvisa se la libreria \xE8 vecchia",
    notify_preview: "Anteprima del riepilogo di oggi",
    notify_preview_empty: "Niente da inviare oggi.",
    notify_test: "Invia messaggio di prova",
    notify_test_sent: "Messaggio di prova inviato.",
    notify_active: "Attivo",
    notify_off: "Disattivato",
    export_ics: "Lista .ics",
    import_title: "Importa libreria",
    import_hint: "Incolla il JSON o CSV esportato. Prima l\u2019anteprima, poi applica.",
    import_placeholder: "Incolla JSON o CSV della libreria\u2026",
    import_merge: "Unisci",
    import_replace: "Sostituisci",
    import_preview: "Anteprima",
    import_apply: "Applica importazione",
    import_cancel: "Annulla",
    import_done: "Importazione applicata.",
    import_summary: "Crea {created}, aggiorna {updated}, saltati {skipped}",
    import_errors: "Voci con problemi",
    backups: "Backup",
    backups_empty: "Nessun backup ancora.",
    backup_restore: "Ripristina",
    backup_delete: "Elimina",
    trash: "Dati personali eliminati di recente",
    trash_empty: "Niente di eliminato ancora.",
    trash_restore: "Ripristina",
    trash_delete: "Elimina definitivamente",
    corrupt_files: "File in quarantena",
    profile: "Profilo",
    profile_librarian: "Profilo bibliotecario",
    profile_linked: "Collegato",
    profile_not_linked: "Non collegato",
    profile_none: "Nessun profilo bibliotecario collegato.",
    profile_create: "Crea Backloggd",
    profile_create_hint: "Crea il profilo Hermes \xABbackloggd\xBB con ruolo, memoria e icona di Backloggd e copia i dati attuali della libreria.",
    profile_create_exists: "Il profilo \xABbackloggd\xBB esiste gi\xE0. Collegalo dall'elenco qui sotto.",
    profile_link_existing: "Scegli un profilo Hermes esistente da collegare.",
    profile_link: "Collega",
    profile_select: "Profilo",
    profile_apply_on_link: "Applica anche ruolo, memoria e icona di Backloggd",
    profile_apply_hint: "SOUL.md, memoria, metadati del profilo e avatar esistenti vengono prima salvati in un backup.",
    profile_apply: "Applica ruolo Backloggd",
    profile_unlink: "Scollega",
    profile_persona_applied: "Ruolo applicato",
    profile_persona_missing: "Ruolo non applicato",
    profile_plugin_missing: "Il plugin Backloggd non \xE8 installato in questo profilo.",
    profile_current: "attuale",
    profile_default: "predefinito",
    profile_created: "Profilo \xAB{profile}\xBB creato.",
    profile_linked_notice: "Profilo \xAB{profile}\xBB collegato.",
    profile_unlinked: "Scollegato.",
    profile_applied_notice: "Ruolo Backloggd applicato.",
    profile_confirm_apply: "Applicare il ruolo Backloggd al profilo \xAB{profile}\xBB?",
    profile_confirm_apply_body: "SOUL.md verr\xE0 sostituito e le voci di memoria unite. I file esistenti vengono prima salvati in un backup.",
    profile_confirm_unlink: "Scollegare \xAB{profile}\xBB?",
    profile_confirm_unlink_body: "I file del profilo restano invariati.",
    profile_warnings: "{count} voci di memoria sono state saltate perch\xE9 la memoria \xE8 piena.",
    connection_title: "Connessione Backloggd",
    connection_connected: "Connesso come",
    connection_disconnected: "Non connesso",
    connection_source_browser: "Browser Hermes",
    connection_source_manual: "Cookie",
    connection_browser_button: "Connetti dal browser Hermes",
    connection_manual_label: "Cookie di sessione",
    connection_manual_placeholder: "Incolla l'intestazione Cookie di backloggd.com",
    connection_manual_button: "Connetti",
    connection_disconnect: "Disconnetti",
    connection_disconnect_body: "Il plugin dimenticher\xE0 la sessione Backloggd salvata. La libreria resta sul disco.",
    connection_confirm_bots: "Conferma modifiche dei bot",
    connection_confirm_bots_body: "Chiedi conferma prima che un bot aggiunga, modifichi o rimuova un log Backloggd.",
    pending_title: "Modifiche in sospeso",
    pending_empty: "Nessuna modifica in sospeso.",
    pending_approve: "Approva",
    pending_reject: "Rifiuta",
    pending_expires: "Scade {when}",
    pending_status_pending: "In attesa di approvazione",
    pending_status_done: "Applicata",
    pending_status_rejected: "Rifiutata",
    pending_status_failed: "Errore",
    pending_status_expired: "Scaduta",
    connection_last_validated: "Ultimo controllo",
    backup_restore_body: "Ripristinare questo backup? La libreria attuale verr\xE0 sostituita.",
    backup_delete_body: "Eliminare definitivamente questo backup?",
    trash_restore_body: "Ripristinare questa voce? Sostituir\xE0 eventuali dati personali pi\xF9 recenti.",
    trash_delete_body: "Eliminare definitivamente questa voce?"
  },
  a11y: {
    loading: "Caricamento giochi",
    filters: "Filtri della libreria"
  },
  nav: {
    games: "Backloggd"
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
    series: "Serie",
    personal: "Personale"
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
    go_to: "Screenshot {index}",
    zoom_in: "Ingrandisci",
    zoom_out: "Riduci"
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
  },
  notify: {
    test: "Messaggio di prova da Backloggd. Il riepilogo arriver\xE0 all\u2019orario programmato.",
    stale: "Libreria sincronizzata per l\u2019ultima volta il {when}. Esegui /games sync per consigli aggiornati."
  },
  personal: {
    note: "Nota privata",
    note_placeholder: "Note su questo gioco\u2026",
    tags: "Tag",
    tags_placeholder: "accogliente, roguelike, rigiocare",
    queue: "Nella mia coda di gioco",
    completed: "Completato il",
    save: "Salva",
    delete: "Cancella",
    open: "Note personali",
    description: "Note private, tag, coda e data di completamento restano su questo dispositivo."
  },
  writes: {
    op_add: "Aggiungi alla libreria",
    op_status: "Cambia stato",
    op_rate: "Imposta voto",
    op_favorite: "Cambia preferito",
    op_fields: "Modifica log",
    op_remove: "Rimuovi da Backloggd",
    label_status: "Stato",
    label_rating: "Voto",
    label_favorite: "Preferito",
    label_review: "Recensione",
    label_spoilers: "La recensione contiene spoiler",
    label_start_date: "Data di inizio",
    label_finish_date: "Data di fine",
    label_platform: "Piattaforma",
    label_hours: "Ore",
    label_minutes: "Minuti",
    save: "Salva",
    saved: "Salvato su Backloggd",
    failed: "Salvataggio su Backloggd non riuscito",
    remove: "Rimuovi",
    remove_body: "Questo rimuove il log Backloggd di questo gioco.",
    pending_banner: "{count} modifica/e in attesa di approvazione",
    unrated: "Senza voto",
    value_on: "S\xEC",
    value_off: "No",
    fields_count: "{count} campo/i",
    add_game_placeholder: "Titolo, slug o id del gioco"
  },
  tools: {
    pending_created: "In attesa di approvazione: {operation} per {game}",
    write_done: "{game} aggiornato su Backloggd"
  },
  series: {
    empty: "Nessun altro gioco in questa serie."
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
    storage_error: "\u30D7\u30E9\u30B0\u30A4\u30F3\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u66F8\u304D\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u30C7\u30A3\u30B9\u30AF\u5BB9\u91CF\u3001\u6A29\u9650\u3001\u30C7\u30FC\u30BF\u30D5\u30A9\u30EB\u30C0\u30FC\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    import_invalid: "\u30A4\u30F3\u30DD\u30FC\u30C8\u30D5\u30A1\u30A4\u30EB\u306F\u6709\u52B9\u306A JSON \u307E\u305F\u306F CSV \u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    import_too_large: "\u30A4\u30F3\u30DD\u30FC\u30C8\u30D5\u30A1\u30A4\u30EB\u304C\u5927\u304D\u3059\u304E\u307E\u3059\u3002",
    import_too_many: "\u30A4\u30F3\u30DD\u30FC\u30C8\u306E\u9805\u76EE\u304C\u591A\u3059\u304E\u307E\u3059\u3002",
    backup_not_found: "\u305D\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u306F\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    trash_not_found: "\u305D\u306E\u524A\u9664\u6E08\u307F\u30A2\u30A4\u30C6\u30E0\u306F\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    notifications_unavailable: "\u3053\u306E Hermes \u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u3067\u306F\u901A\u77E5\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002",
    notifications_failed: "\u901A\u77E5\u3092\u9001\u4FE1\u307E\u305F\u306F\u30B9\u30B1\u30B8\u30E5\u30FC\u30EB\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    profiles_unavailable: "\u3053\u306E\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u3067\u306F Hermes \u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002",
    hermes_profile_not_found: "\u305D\u306E Hermes \u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u306F\u5B58\u5728\u3057\u307E\u305B\u3093\u3002",
    hermes_profile_exists: "\u540C\u3058\u540D\u524D\u306E Hermes \u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u304C\u65E2\u306B\u5B58\u5728\u3057\u307E\u3059\u3002",
    profile_create_failed: "Hermes \u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u3092\u4F5C\u6210\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    auth_required: "\u5148\u306B Backloggd \u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u63A5\u7D9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    auth_expired: "Backloggd \u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u6709\u52B9\u671F\u9650\u304C\u5207\u308C\u307E\u3057\u305F\u3002\u518D\u63A5\u7D9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    auth_invalid: "Backloggd \u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    auth_mismatch: "\u3053\u306E\u4FDD\u7559\u4E2D\u306E\u5909\u66F4\u306F\u5225\u306E Backloggd \u30A2\u30AB\u30A6\u30F3\u30C8\u306E\u3082\u306E\u3067\u3059\u3002",
    browser_unavailable: "Hermes \u30D6\u30E9\u30A6\u30B6\u3078\u306E\u30A2\u30AF\u30BB\u30B9\u304C\u5229\u7528\u3067\u304D\u307E\u305B\u3093\u3002Cookie \u3092\u624B\u52D5\u3067\u8CBC\u308A\u4ED8\u3051\u3066\u304F\u3060\u3055\u3044\u3002",
    browser_no_session: "Hermes \u30D6\u30E9\u30A6\u30B6\u306B Backloggd \u30BB\u30C3\u30B7\u30E7\u30F3\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002",
    log_missing: "\u3053\u306E\u30B2\u30FC\u30E0\u306E Backloggd \u30ED\u30B0\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    write_failed: "\u5909\u66F4\u3092 Backloggd \u306B\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    write_unconfirmed: "\u5909\u66F4\u304C Backloggd \u306B\u5C4A\u3044\u3066\u3044\u306A\u3044\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002\u518D\u8A66\u884C\u524D\u306B\u30B5\u30A4\u30C8\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    write_unsupported: "\u3053\u306E\u5909\u66F4\u306F\u30B5\u30DD\u30FC\u30C8\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002",
    pending_not_found: "\u4FDD\u7559\u4E2D\u306E\u5909\u66F4\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002",
    pending_conflict: "\u3053\u306E\u4FDD\u7559\u4E2D\u306E\u5909\u66F4\u306F\u3059\u3067\u306B\u51E6\u7406\u3055\u308C\u3066\u3044\u307E\u3059\u3002",
    pending_expired: "\u3053\u306E\u4FDD\u7559\u4E2D\u306E\u5909\u66F4\u306F\u671F\u9650\u5207\u308C\u3067\u3059\u3002"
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
    favorites: "\u304A\u6C17\u306B\u5165\u308A",
    dropped: "\u4E2D\u65AD"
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
    body: "Backloggd \u306E\u30CB\u30C3\u30AF\u30CD\u30FC\u30E0\u307E\u305F\u306F\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u30EA\u30F3\u30AF\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u30C7\u30FC\u30BF\u306F\u7AEF\u672B\u304B\u3089\u51FA\u307E\u305B\u3093 \u2014 \u30D7\u30E9\u30B0\u30A4\u30F3\u304C\u516C\u958B\u30D7\u30ED\u30D5\u30A3\u30FC\u30EB\u3092\u76F4\u63A5\u8AAD\u307F\u53D6\u308A\u307E\u3059\u3002 \u8A2D\u5B9A\u3067 Backloggd \u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u63A5\u7D9A\u3059\u308B\u3068\u3001\u30B5\u30A4\u30C8\u4E0A\u306E\u30C7\u30FC\u30BF\u3092\u5909\u66F4\u3067\u304D\u307E\u3059\u3002",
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
    view_grid: "\u30B0\u30EA\u30C3\u30C9",
    view_list: "\u30EA\u30B9\u30C8",
    error_title: "\u30E9\u30A4\u30D6\u30E9\u30EA\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F",
    card_rating: "{value}/10",
    community: "\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3 {value}/10",
    favorite: "\u304A\u6C17\u306B\u5165\u308A",
    cancel_sync: "\u540C\u671F\u3092\u30AD\u30E3\u30F3\u30BB\u30EB",
    collection: "\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3",
    in_collection: "\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3\u5185",
    sections: "\u30BB\u30AF\u30B7\u30E7\u30F3",
    now_playing: "\u30D7\u30EC\u30A4\u4E2D",
    open_game: "\u958B\u304F",
    favorites_count: "\u304A\u6C17\u306B\u5165\u308A {count}",
    synced_short: "{when}\u306B\u540C\u671F"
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
    no_meta: "\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3\u30C7\u30FC\u30BF\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",
    actions_title: "Backloggd \u64CD\u4F5C",
    actions_remove: "\u30ED\u30B0\u3092\u524A\u9664",
    actions_remove_body: "\u3053\u306E\u30B2\u30FC\u30E0\u306E Backloggd \u30ED\u30B0\u3068\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u3059\u3079\u3066\u524A\u9664\u3057\u307E\u3059\u3002"
  },
  stats: {
    placeholder_title: "\u7D71\u8A08\u306F\u8FD1\u65E5\u516C\u958B",
    placeholder_body: "\u30B0\u30E9\u30D5\u3068\u30CF\u30A4\u30E9\u30A4\u30C8\u306F\u5F8C\u306E\u30B9\u30C6\u30C3\u30D7\u3067\u767B\u5834\u3057\u307E\u3059\u3002",
    total: "\u30B2\u30FC\u30E0",
    rated: "\u8A55\u4FA1\u6E08\u307F",
    unrated: "\u672A\u8A55\u4FA1",
    unrated_count: "{count} \u672C\u672A\u8A55\u4FA1",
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
    all_hidden: "\u3059\u3079\u3066\u306E\u7D71\u8A08\u30AB\u30FC\u30C9\u304C\u975E\u8868\u793A\u3067\u3059\u3002\u300C\u8A2D\u5B9A \u2192 \u7D71\u8A08\u300D\u3067\u3044\u304F\u3064\u304B\u3092\u30AA\u30F3\u306B\u623B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    history: "\u5C65\u6B74",
    budget: "\u30D7\u30EC\u30A4\u6642\u9593\u306E\u898B\u7A4D\u3082\u308A",
    budget_backlog: "\u30D0\u30C3\u30AF\u30ED\u30B0",
    budget_wishlist: "\u30A6\u30A3\u30C3\u30B7\u30E5\u30EA\u30B9\u30C8",
    budget_completed: "\u30AF\u30EA\u30A2\u6E08\u307F",
    budget_hours: "{hours} \u6642\u9593",
    budget_games: "{count} \u672C",
    budget_coverage: "{total} \u672C\u4E2D {covered} \u672C\u5206\u306E How Long To Beat \u30C7\u30FC\u30BF",
    history_empty: "\u6570\u56DE\u306E\u540C\u671F\u5F8C\u306B\u5C65\u6B74\u304C\u8868\u793A\u3055\u308C\u307E\u3059\u3002",
    history_added: "\u8FFD\u52A0",
    history_completed: "\u30AF\u30EA\u30A2",
    history_dropped: "\u4E2D\u65AD",
    history_rating: "\u8A55\u4FA1\u306E\u5909\u5316",
    history_snapshots: "\u540C\u671F\u5C65\u6B74",
    insight_backlog_grew: "\u30D0\u30C3\u30AF\u30ED\u30B0\u304C {count} \u5897\u52A0",
    insight_backlog_shrank: "\u30D0\u30C3\u30AF\u30ED\u30B0\u304C {count} \u6E1B\u5C11",
    insight_completed_more: "{count} \u672C\u30AF\u30EA\u30A2\u5897",
    insight_rating_up: "\u5E73\u5747\u8A55\u4FA1\u304C {value} \u4E0A\u6607",
    insight_rating_down: "\u5E73\u5747\u8A55\u4FA1\u304C {value} \u4F4E\u4E0B"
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
    max_pages: "\u540C\u671F\u3042\u305F\u308A\u306E\u6700\u5927\u30EA\u30B9\u30C8\u30DA\u30FC\u30B8\u6570",
    notifications: "\u901A\u77E5",
    notify_enabled: "Hermes \u7D4C\u7531\u3067\u30C0\u30A4\u30B8\u30A7\u30B9\u30C8\u3092\u9001\u4FE1",
    notify_time: "\u9001\u4FE1\u6642\u523B",
    notify_schedule: "\u30B9\u30B1\u30B8\u30E5\u30FC\u30EB",
    notify_daily: "\u6BCE\u65E5",
    notify_weekly: "\u6BCE\u9031",
    notify_weekday: "\u66DC\u65E5",
    notify_target: "\u9001\u4FE1\u5148",
    notify_home: "\u8A2D\u5B9A\u6E08\u307F\u306E\u30DB\u30FC\u30E0\u30C1\u30E3\u30F3\u30CD\u30EB",
    notify_suggestions: "\u304A\u3059\u3059\u3081\u306E\u30B2\u30FC\u30E0\u3092\u542B\u3081\u308B",
    notify_stale: "\u30E9\u30A4\u30D6\u30E9\u30EA\u304C\u53E4\u3044\u3068\u304D\u306B\u8B66\u544A",
    notify_preview: "\u4ECA\u65E5\u306E\u30C0\u30A4\u30B8\u30A7\u30B9\u30C8\u306E\u30D7\u30EC\u30D3\u30E5\u30FC",
    notify_preview_empty: "\u4ECA\u65E5\u9001\u308B\u3082\u306E\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    notify_test: "\u30C6\u30B9\u30C8\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u9001\u4FE1",
    notify_test_sent: "\u30C6\u30B9\u30C8\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u9001\u4FE1\u3057\u307E\u3057\u305F\u3002",
    notify_active: "\u6709\u52B9",
    notify_off: "\u30AA\u30D5",
    export_ics: "\u30A6\u30A3\u30C3\u30B7\u30E5\u30EA\u30B9\u30C8 .ics",
    import_title: "\u30E9\u30A4\u30D6\u30E9\u30EA\u3092\u30A4\u30F3\u30DD\u30FC\u30C8",
    import_hint: "\u30A8\u30AF\u30B9\u30DD\u30FC\u30C8\u3057\u305F JSON \u307E\u305F\u306F CSV \u3092\u8CBC\u308A\u4ED8\u3051\u3001\u30D7\u30EC\u30D3\u30E5\u30FC\u3057\u3066\u304B\u3089\u9069\u7528\u3057\u307E\u3059\u3002",
    import_placeholder: "\u30E9\u30A4\u30D6\u30E9\u30EA\u306E JSON \u307E\u305F\u306F CSV \u3092\u8CBC\u308A\u4ED8\u3051\u2026",
    import_merge: "\u30DE\u30FC\u30B8",
    import_replace: "\u7F6E\u304D\u63DB\u3048",
    import_preview: "\u30D7\u30EC\u30D3\u30E5\u30FC",
    import_apply: "\u30A4\u30F3\u30DD\u30FC\u30C8\u3092\u9069\u7528",
    import_cancel: "\u30AD\u30E3\u30F3\u30BB\u30EB",
    import_done: "\u30A4\u30F3\u30DD\u30FC\u30C8\u3092\u9069\u7528\u3057\u307E\u3057\u305F\u3002",
    import_summary: "\u4F5C\u6210 {created}\u3001\u66F4\u65B0 {updated}\u3001\u30B9\u30AD\u30C3\u30D7 {skipped}",
    import_errors: "\u554F\u984C\u306E\u3042\u308B\u9805\u76EE",
    backups: "\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7",
    backups_empty: "\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",
    backup_restore: "\u5FA9\u5143",
    backup_delete: "\u524A\u9664",
    trash: "\u6700\u8FD1\u524A\u9664\u3057\u305F\u500B\u4EBA\u30C7\u30FC\u30BF",
    trash_empty: "\u307E\u3060\u4F55\u3082\u524A\u9664\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002",
    trash_restore: "\u5FA9\u5143",
    trash_delete: "\u5B8C\u5168\u306B\u524A\u9664",
    corrupt_files: "\u9694\u96E2\u3055\u308C\u305F\u30D5\u30A1\u30A4\u30EB",
    profile: "\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB",
    profile_librarian: "\u53F8\u66F8\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB",
    profile_linked: "\u30EA\u30F3\u30AF\u6E08\u307F",
    profile_not_linked: "\u672A\u30EA\u30F3\u30AF",
    profile_none: "\u53F8\u66F8\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u306F\u307E\u3060\u30EA\u30F3\u30AF\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002",
    profile_create: "Backloggd \u3092\u4F5C\u6210",
    profile_create_hint: "Backloggd \u306E\u5F79\u5272\u3001\u30E1\u30E2\u30EA\u3001\u30A2\u30A4\u30B3\u30F3\u4ED8\u304D\u306E Hermes \u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u300Cbackloggd\u300D\u3092\u4F5C\u6210\u3057\u3001\u73FE\u5728\u306E\u30E9\u30A4\u30D6\u30E9\u30EA\u30C7\u30FC\u30BF\u3092\u30B3\u30D4\u30FC\u3057\u307E\u3059\u3002",
    profile_create_exists: "\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u300Cbackloggd\u300D\u306F\u65E2\u306B\u5B58\u5728\u3057\u307E\u3059\u3002\u4E0B\u306E\u30EA\u30B9\u30C8\u304B\u3089\u30EA\u30F3\u30AF\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    profile_link_existing: "\u30EA\u30F3\u30AF\u3059\u308B\u65E2\u5B58\u306E Hermes \u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    profile_link: "\u30EA\u30F3\u30AF",
    profile_select: "\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB",
    profile_apply_on_link: "Backloggd \u306E\u5F79\u5272\u3001\u30E1\u30E2\u30EA\u3001\u30A2\u30A4\u30B3\u30F3\u3082\u9069\u7528\u3059\u308B",
    profile_apply_hint: "\u65E2\u5B58\u306E SOUL.md\u3001\u30E1\u30E2\u30EA\u3001\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u306E\u30E1\u30BF\u30C7\u30FC\u30BF\u3001\u30A2\u30D0\u30BF\u30FC\u306F\u5148\u306B\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3055\u308C\u307E\u3059\u3002",
    profile_apply: "Backloggd \u306E\u5F79\u5272\u3092\u9069\u7528",
    profile_unlink: "\u30EA\u30F3\u30AF\u89E3\u9664",
    profile_persona_applied: "\u5F79\u5272\u9069\u7528\u6E08\u307F",
    profile_persona_missing: "\u5F79\u5272\u672A\u9069\u7528",
    profile_plugin_missing: "\u3053\u306E\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u306B\u306F Backloggd \u30D7\u30E9\u30B0\u30A4\u30F3\u304C\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002",
    profile_current: "\u73FE\u5728",
    profile_default: "\u30C7\u30D5\u30A9\u30EB\u30C8",
    profile_created: "\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u300C{profile}\u300D\u3092\u4F5C\u6210\u3057\u307E\u3057\u305F\u3002",
    profile_linked_notice: "\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u300C{profile}\u300D\u3092\u30EA\u30F3\u30AF\u3057\u307E\u3057\u305F\u3002",
    profile_unlinked: "\u30EA\u30F3\u30AF\u3092\u89E3\u9664\u3057\u307E\u3057\u305F\u3002",
    profile_applied_notice: "Backloggd \u306E\u5F79\u5272\u3092\u9069\u7528\u3057\u307E\u3057\u305F\u3002",
    profile_confirm_apply: "\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u300C{profile}\u300D\u306B Backloggd \u306E\u5F79\u5272\u3092\u9069\u7528\u3057\u307E\u3059\u304B\uFF1F",
    profile_confirm_apply_body: "SOUL.md \u306F\u7F6E\u304D\u63DB\u3048\u3089\u308C\u3001\u30E1\u30E2\u30EA\u9805\u76EE\u306F\u7D71\u5408\u3055\u308C\u307E\u3059\u3002\u65E2\u5B58\u306E\u30D5\u30A1\u30A4\u30EB\u306F\u5148\u306B\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3055\u308C\u307E\u3059\u3002",
    profile_confirm_unlink: "\u300C{profile}\u300D\u306E\u30EA\u30F3\u30AF\u3092\u89E3\u9664\u3057\u307E\u3059\u304B\uFF1F",
    profile_confirm_unlink_body: "\u30D7\u30ED\u30D5\u30A1\u30A4\u30EB\u306E\u30D5\u30A1\u30A4\u30EB\u306F\u5909\u66F4\u3055\u308C\u307E\u305B\u3093\u3002",
    profile_warnings: "\u30E1\u30E2\u30EA\u304C\u3044\u3063\u3071\u3044\u306E\u305F\u3081 {count} \u4EF6\u306E\u30E1\u30E2\u30EA\u9805\u76EE\u3092\u30B9\u30AD\u30C3\u30D7\u3057\u307E\u3057\u305F\u3002",
    connection_title: "Backloggd \u63A5\u7D9A",
    connection_connected: "\u63A5\u7D9A\u4E2D",
    connection_disconnected: "\u672A\u63A5\u7D9A",
    connection_source_browser: "Hermes \u30D6\u30E9\u30A6\u30B6",
    connection_source_manual: "Cookie",
    connection_browser_button: "Hermes \u30D6\u30E9\u30A6\u30B6\u304B\u3089\u63A5\u7D9A",
    connection_manual_label: "\u30BB\u30C3\u30B7\u30E7\u30F3 Cookie",
    connection_manual_placeholder: "backloggd.com \u306E Cookie \u30D8\u30C3\u30C0\u30FC\u3092\u8CBC\u308A\u4ED8\u3051",
    connection_manual_button: "\u63A5\u7D9A",
    connection_disconnect: "\u5207\u65AD",
    connection_disconnect_body: "\u4FDD\u5B58\u3055\u308C\u305F Backloggd \u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u524A\u9664\u3057\u307E\u3059\u3002\u30E9\u30A4\u30D6\u30E9\u30EA\u306F\u30C7\u30A3\u30B9\u30AF\u306B\u6B8B\u308A\u307E\u3059\u3002",
    connection_confirm_bots: "\u30DC\u30C3\u30C8\u306E\u5909\u66F4\u3092\u78BA\u8A8D\u3059\u308B",
    connection_confirm_bots_body: "\u30DC\u30C3\u30C8\u304C Backloggd \u30ED\u30B0\u3092\u8FFD\u52A0\u30FB\u7DE8\u96C6\u30FB\u524A\u9664\u3059\u308B\u524D\u306B\u627F\u8A8D\u3092\u6C42\u3081\u307E\u3059\u3002",
    pending_title: "\u4FDD\u7559\u4E2D\u306E\u5909\u66F4",
    pending_empty: "\u4FDD\u7559\u4E2D\u306E\u5909\u66F4\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    pending_approve: "\u627F\u8A8D",
    pending_reject: "\u62D2\u5426",
    pending_expires: "\u6709\u52B9\u671F\u9650 {when}",
    pending_status_pending: "\u627F\u8A8D\u5F85\u3061",
    pending_status_done: "\u9069\u7528\u6E08\u307F",
    pending_status_rejected: "\u62D2\u5426\u6E08\u307F",
    pending_status_failed: "\u5931\u6557",
    pending_status_expired: "\u671F\u9650\u5207\u308C",
    connection_last_validated: "\u6700\u7D42\u78BA\u8A8D",
    backup_restore_body: "\u3053\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u5FA9\u5143\u3057\u307E\u3059\u304B\uFF1F\u73FE\u5728\u306E\u30E9\u30A4\u30D6\u30E9\u30EA\u306F\u7F6E\u304D\u63DB\u3048\u3089\u308C\u307E\u3059\u3002",
    backup_delete_body: "\u3053\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u5B8C\u5168\u306B\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F",
    trash_restore_body: "\u3053\u306E\u9805\u76EE\u3092\u5FA9\u5143\u3057\u307E\u3059\u304B\uFF1F\u3088\u308A\u65B0\u3057\u3044\u500B\u4EBA\u30C7\u30FC\u30BF\u306F\u7F6E\u304D\u63DB\u3048\u3089\u308C\u307E\u3059\u3002",
    trash_delete_body: "\u3053\u306E\u9805\u76EE\u3092\u5B8C\u5168\u306B\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F"
  },
  a11y: {
    loading: "\u30B2\u30FC\u30E0\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D",
    filters: "\u30E9\u30A4\u30D6\u30E9\u30EA\u306E\u30D5\u30A3\u30EB\u30BF\u30FC"
  },
  nav: {
    games: "Backloggd"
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
    series: "\u30B7\u30EA\u30FC\u30BA",
    personal: "\u500B\u4EBA"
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
    go_to: "\u30B9\u30AF\u30EA\u30FC\u30F3\u30B7\u30E7\u30C3\u30C8 {index}",
    zoom_in: "\u62E1\u5927",
    zoom_out: "\u7E2E\u5C0F"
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
  },
  notify: {
    test: "Backloggd \u304B\u3089\u306E\u30C6\u30B9\u30C8\u30E1\u30C3\u30BB\u30FC\u30B8\u3067\u3059\u3002\u30C0\u30A4\u30B8\u30A7\u30B9\u30C8\u306F\u4E88\u5B9A\u6642\u523B\u306B\u5C4A\u304D\u307E\u3059\u3002",
    stale: "\u30E9\u30A4\u30D6\u30E9\u30EA\u306E\u6700\u7D42\u540C\u671F\u306F {when} \u3067\u3059\u3002\u6700\u65B0\u306E\u63D0\u6848\u3092\u5F97\u308B\u306B\u306F /games sync \u3092\u5B9F\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002"
  },
  personal: {
    note: "\u30D7\u30E9\u30A4\u30D9\u30FC\u30C8\u30E1\u30E2",
    note_placeholder: "\u3053\u306E\u30B2\u30FC\u30E0\u306B\u3064\u3044\u3066\u306E\u30E1\u30E2\u2026",
    tags: "\u30BF\u30B0",
    tags_placeholder: "\u7A4F\u3084\u304B, \u30ED\u30FC\u30B0\u30E9\u30A4\u30AF, \u518D\u30D7\u30EC\u30A4",
    queue: "\u30D7\u30EC\u30A4\u5F85\u3061\u30EA\u30B9\u30C8\u306B\u5165\u308C\u308B",
    completed: "\u30AF\u30EA\u30A2\u65E5",
    save: "\u4FDD\u5B58",
    delete: "\u6D88\u53BB",
    open: "\u500B\u4EBA\u30E1\u30E2",
    description: "\u30D7\u30E9\u30A4\u30D9\u30FC\u30C8\u306A\u30E1\u30E2\u3001\u30BF\u30B0\u3001\u30AD\u30E5\u30FC\u3001\u5B8C\u4E86\u65E5\u306F\u3053\u306E\u30C7\u30D0\u30A4\u30B9\u306B\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002"
  },
  writes: {
    op_add: "\u30E9\u30A4\u30D6\u30E9\u30EA\u306B\u8FFD\u52A0",
    op_status: "\u30B9\u30C6\u30FC\u30BF\u30B9\u3092\u5909\u66F4",
    op_rate: "\u8A55\u4FA1\u3092\u8A2D\u5B9A",
    op_favorite: "\u304A\u6C17\u306B\u5165\u308A\u3092\u5909\u66F4",
    op_fields: "\u30ED\u30B0\u3092\u7DE8\u96C6",
    op_remove: "Backloggd \u304B\u3089\u524A\u9664",
    label_status: "\u30B9\u30C6\u30FC\u30BF\u30B9",
    label_rating: "\u8A55\u4FA1",
    label_favorite: "\u304A\u6C17\u306B\u5165\u308A",
    label_review: "\u30EC\u30D3\u30E5\u30FC",
    label_spoilers: "\u30EC\u30D3\u30E5\u30FC\u306B\u30CD\u30BF\u30D0\u30EC\u3092\u542B\u3080",
    label_start_date: "\u958B\u59CB\u65E5",
    label_finish_date: "\u5B8C\u4E86\u65E5",
    label_platform: "\u30D7\u30E9\u30C3\u30C8\u30D5\u30A9\u30FC\u30E0",
    label_hours: "\u6642\u9593",
    label_minutes: "\u5206",
    save: "\u4FDD\u5B58",
    saved: "Backloggd \u306B\u4FDD\u5B58\u3057\u307E\u3057\u305F",
    failed: "Backloggd \u306B\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",
    remove: "\u524A\u9664",
    remove_body: "\u3053\u306E\u30B2\u30FC\u30E0\u306E Backloggd \u30ED\u30B0\u3092\u524A\u9664\u3057\u307E\u3059\u3002",
    pending_banner: "\u627F\u8A8D\u5F85\u3061\u306E\u5909\u66F4 {count} \u4EF6",
    unrated: "\u8A55\u4FA1\u306A\u3057",
    value_on: "\u30AA\u30F3",
    value_off: "\u30AA\u30D5",
    fields_count: "{count} \u500B\u306E\u9805\u76EE",
    add_game_placeholder: "\u30B2\u30FC\u30E0\u540D\u3001slug\u3001id"
  },
  tools: {
    pending_created: "\u627F\u8A8D\u5F85\u3061\uFF1A{game} \u306E {operation}",
    write_done: "Backloggd \u3067 {game} \u3092\u66F4\u65B0\u3057\u307E\u3057\u305F"
  },
  series: {
    empty: "\u3053\u306E\u30B7\u30EA\u30FC\u30BA\u306B\u4ED6\u306E\u30B2\u30FC\u30E0\u306F\u3042\u308A\u307E\u305B\u3093\u3002"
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
    storage_error: "\uD50C\uB7EC\uADF8\uC778 \uB370\uC774\uD130\uB97C \uC77D\uAC70\uB098 \uC4F8 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uB514\uC2A4\uD06C \uACF5\uAC04, \uAD8C\uD55C \uBC0F \uB370\uC774\uD130 \uD3F4\uB354\uB97C \uD655\uC778\uD558\uC138\uC694.",
    import_invalid: "\uAC00\uC838\uC624\uAE30 \uD30C\uC77C\uC774 \uC62C\uBC14\uB978 JSON \uB610\uB294 CSV\uAC00 \uC544\uB2D9\uB2C8\uB2E4.",
    import_too_large: "\uAC00\uC838\uC624\uAE30 \uD30C\uC77C\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4.",
    import_too_many: "\uAC00\uC838\uC624\uAE30 \uD56D\uBAA9\uC774 \uB108\uBB34 \uB9CE\uC2B5\uB2C8\uB2E4.",
    backup_not_found: "\uD574\uB2F9 \uBC31\uC5C5\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    trash_not_found: "\uD574\uB2F9 \uC0AD\uC81C\uB41C \uD56D\uBAA9\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    notifications_unavailable: "\uC774 Hermes \uC124\uCE58\uC5D0\uC11C\uB294 \uC54C\uB9BC\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    notifications_failed: "\uC54C\uB9BC\uC744 \uBCF4\uB0B4\uAC70\uB098 \uC608\uC57D\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    profiles_unavailable: "\uC774 \uC124\uCE58\uC5D0\uC11C\uB294 Hermes \uD504\uB85C\uD544\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    hermes_profile_not_found: "\uD574\uB2F9 Hermes \uD504\uB85C\uD544\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
    hermes_profile_exists: "\uAC19\uC740 \uC774\uB984\uC758 Hermes \uD504\uB85C\uD544\uC774 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4.",
    profile_create_failed: "Hermes \uD504\uB85C\uD544\uC744 \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
    auth_required: "\uBA3C\uC800 Backloggd \uC138\uC158\uC744 \uC5F0\uACB0\uD558\uC138\uC694.",
    auth_expired: "Backloggd \uC138\uC158\uC774 \uB9CC\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC5F0\uACB0\uD558\uC138\uC694.",
    auth_invalid: "Backloggd \uC138\uC158\uC744 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    auth_mismatch: "\uC774 \uB300\uAE30 \uC911\uC778 \uBCC0\uACBD\uC740 \uB2E4\uB978 Backloggd \uACC4\uC815\uC758 \uAC83\uC785\uB2C8\uB2E4.",
    browser_unavailable: "Hermes \uBE0C\uB77C\uC6B0\uC800 \uC811\uADFC\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4. \uCFE0\uD0A4\uB97C \uC9C1\uC811 \uBD99\uC5EC\uB123\uC73C\uC138\uC694.",
    browser_no_session: "Hermes \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C Backloggd \uC138\uC158\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
    log_missing: "\uC774 \uAC8C\uC784\uC758 Backloggd \uB85C\uADF8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
    write_failed: "\uBCC0\uACBD \uC0AC\uD56D\uC744 Backloggd\uC5D0 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
    write_unconfirmed: "\uBCC0\uACBD \uC0AC\uD56D\uC774 Backloggd\uC5D0 \uB3C4\uB2EC\uD558\uC9C0 \uC54A\uC558\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uB2E4\uC2DC \uC2DC\uB3C4\uD558\uAE30 \uC804\uC5D0 \uC0AC\uC774\uD2B8\uB97C \uD655\uC778\uD558\uC138\uC694.",
    write_unsupported: "\uC774 \uBCC0\uACBD\uC740 \uC9C0\uC6D0\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
    pending_not_found: "\uB300\uAE30 \uC911\uC778 \uBCC0\uACBD\uC744 \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
    pending_conflict: "\uC774 \uB300\uAE30 \uC911\uC778 \uBCC0\uACBD\uC740 \uC774\uBBF8 \uCC98\uB9AC\uB418\uC5C8\uC2B5\uB2C8\uB2E4.",
    pending_expired: "\uC774 \uB300\uAE30 \uC911\uC778 \uBCC0\uACBD\uC740 \uB9CC\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4."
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
    favorites: "\uC990\uACA8\uCC3E\uAE30",
    dropped: "\uC911\uB2E8"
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
    body: "Backloggd \uB2C9\uB124\uC784 \uB610\uB294 \uD504\uB85C\uD544 \uB9C1\uD06C\uB97C \uC785\uB825\uD558\uC138\uC694. \uB370\uC774\uD130\uB294 \uAE30\uAE30\uB97C \uB5A0\uB098\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4 \u2014 \uD50C\uB7EC\uADF8\uC778\uC774 \uACF5\uAC1C \uD504\uB85C\uD544\uC744 \uC9C1\uC811 \uC77D\uC2B5\uB2C8\uB2E4. \uC124\uC815\uC5D0\uC11C Backloggd \uC138\uC158\uC744 \uC5F0\uACB0\uD558\uBA74 \uC0AC\uC774\uD2B8\uC758 \uB370\uC774\uD130\uB97C \uBCC0\uACBD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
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
    view_grid: "\uADF8\uB9AC\uB4DC",
    view_list: "\uBAA9\uB85D",
    error_title: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uB97C \uBD88\uB7EC\uC62C \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",
    card_rating: "{value}/10",
    community: "\uCEE4\uBBA4\uB2C8\uD2F0 {value}/10",
    favorite: "\uC990\uACA8\uCC3E\uAE30",
    cancel_sync: "\uB3D9\uAE30\uD654 \uCDE8\uC18C",
    collection: "\uCEEC\uB809\uC158",
    in_collection: "\uCEEC\uB809\uC158\uC5D0",
    sections: "\uC139\uC158",
    now_playing: "\uD50C\uB808\uC774 \uC911",
    open_game: "\uC5F4\uAE30",
    favorites_count: "\uC990\uACA8\uCC3E\uAE30 {count}",
    synced_short: "{when} \uB3D9\uAE30\uD654\uB428"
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
    no_meta: "\uC544\uC9C1 \uCEE4\uBBA4\uB2C8\uD2F0 \uB370\uC774\uD130\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
    actions_title: "Backloggd \uC791\uC5C5",
    actions_remove: "\uB85C\uADF8 \uC81C\uAC70",
    actions_remove_body: "\uC774 \uAC8C\uC784\uC758 \uBAA8\uB4E0 Backloggd \uB85C\uADF8\uC640 \uC138\uC158\uC744 \uC0AD\uC81C\uD569\uB2C8\uB2E4."
  },
  stats: {
    placeholder_title: "\uD1B5\uACC4\uAC00 \uACE7 \uC81C\uACF5\uB429\uB2C8\uB2E4",
    placeholder_body: "\uCC28\uD2B8\uC640 \uD558\uC774\uB77C\uC774\uD2B8\uB294 \uC774\uD6C4 \uB2E8\uACC4\uC5D0\uC11C \uC81C\uACF5\uB429\uB2C8\uB2E4.",
    total: "\uAC8C\uC784",
    rated: "\uD3C9\uAC00\uD568",
    unrated: "\uBBF8\uD3C9\uAC00",
    unrated_count: "{count}\uAC1C \uBBF8\uD3C9\uAC00",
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
    all_hidden: "\uBAA8\uB4E0 \uD1B5\uACC4 \uCE74\uB4DC\uAC00 \uC228\uACA8\uC838 \uC788\uC2B5\uB2C8\uB2E4. \uC124\uC815 \u2192 \uD1B5\uACC4\uC5D0\uC11C \uC77C\uBD80\uB97C \uB2E4\uC2DC \uCF1C\uC138\uC694.",
    history: "\uAE30\uB85D",
    budget: "\uC2DC\uAC04 \uC608\uC0B0",
    budget_backlog: "\uBC31\uB85C\uADF8",
    budget_wishlist: "\uC704\uC2DC\uB9AC\uC2A4\uD2B8",
    budget_completed: "\uC644\uB8CC",
    budget_hours: "{hours}\uC2DC\uAC04",
    budget_games: "{count}\uAC1C \uAC8C\uC784",
    budget_coverage: "{total}\uAC1C \uC911 {covered}\uAC1C \uAC8C\uC784\uC758 How Long To Beat \uB370\uC774\uD130",
    history_empty: "\uBA87 \uBC88 \uB3D9\uAE30\uD654\uD558\uBA74 \uAE30\uB85D\uC774 \uD45C\uC2DC\uB429\uB2C8\uB2E4.",
    history_added: "\uCD94\uAC00\uB428",
    history_completed: "\uC644\uB8CC\uB428",
    history_dropped: "\uC911\uB2E8\uB428",
    history_rating: "\uD3C9\uC810 \uBCC0\uACBD",
    history_snapshots: "\uB3D9\uAE30\uD654",
    insight_backlog_grew: "\uBC31\uB85C\uADF8 {count}\uAC1C \uC99D\uAC00",
    insight_backlog_shrank: "\uBC31\uB85C\uADF8 {count}\uAC1C \uAC10\uC18C",
    insight_completed_more: "{count}\uAC1C \uB354 \uC644\uB8CC",
    insight_rating_up: "\uD3C9\uADE0 \uD3C9\uC810 {value} \uC0C1\uC2B9",
    insight_rating_down: "\uD3C9\uADE0 \uD3C9\uC810 {value} \uD558\uB77D"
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
    max_pages: "\uB3D9\uAE30\uD654\uB2F9 \uCD5C\uB300 \uBAA9\uB85D \uD398\uC774\uC9C0 \uC218",
    notifications: "\uC54C\uB9BC",
    notify_enabled: "Hermes\uB97C \uD1B5\uD574 \uC694\uC57D \uC804\uC1A1",
    notify_time: "\uC804\uC1A1 \uC2DC\uAC04",
    notify_schedule: "\uC77C\uC815",
    notify_daily: "\uB9E4\uC77C",
    notify_weekly: "\uB9E4\uC8FC",
    notify_weekday: "\uC694\uC77C",
    notify_target: "\uC804\uC1A1 \uB300\uC0C1",
    notify_home: "\uC124\uC815\uB41C \uD648 \uCC44\uB110",
    notify_suggestions: "\uB2E4\uC74C \uAC8C\uC784 \uCD94\uCC9C \uD3EC\uD568",
    notify_stale: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uAC00 \uC624\uB798\uB418\uBA74 \uACBD\uACE0",
    notify_preview: "\uC624\uB298\uC758 \uC694\uC57D \uBBF8\uB9AC\uBCF4\uAE30",
    notify_preview_empty: "\uC624\uB298 \uBCF4\uB0BC \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
    notify_test: "\uD14C\uC2A4\uD2B8 \uBA54\uC2DC\uC9C0 \uBCF4\uB0B4\uAE30",
    notify_test_sent: "\uD14C\uC2A4\uD2B8 \uBA54\uC2DC\uC9C0\uB97C \uBCF4\uB0C8\uC2B5\uB2C8\uB2E4.",
    notify_active: "\uD65C\uC131",
    notify_off: "\uAEBC\uC9D0",
    export_ics: "\uC704\uC2DC\uB9AC\uC2A4\uD2B8 .ics",
    import_title: "\uB77C\uC774\uBE0C\uB7EC\uB9AC \uAC00\uC838\uC624\uAE30",
    import_hint: "\uB0B4\uBCF4\uB0B8 JSON \uB610\uB294 CSV\uB97C \uBD99\uC5EC\uB123\uACE0 \uBBF8\uB9AC \uBCF8 \uB4A4 \uC801\uC6A9\uD558\uC138\uC694.",
    import_placeholder: "\uB77C\uC774\uBE0C\uB7EC\uB9AC JSON \uB610\uB294 CSV \uBD99\uC5EC\uB123\uAE30\u2026",
    import_merge: "\uBCD1\uD569",
    import_replace: "\uAD50\uCCB4",
    import_preview: "\uBBF8\uB9AC\uBCF4\uAE30",
    import_apply: "\uAC00\uC838\uC624\uAE30 \uC801\uC6A9",
    import_cancel: "\uCDE8\uC18C",
    import_done: "\uAC00\uC838\uC624\uAE30\uB97C \uC801\uC6A9\uD588\uC2B5\uB2C8\uB2E4.",
    import_summary: "\uC0DD\uC131 {created}, \uC5C5\uB370\uC774\uD2B8 {updated}, \uAC74\uB108\uB700 {skipped}",
    import_errors: "\uBB38\uC81C\uAC00 \uC788\uB294 \uD56D\uBAA9",
    backups: "\uBC31\uC5C5",
    backups_empty: "\uC544\uC9C1 \uBC31\uC5C5\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
    backup_restore: "\uBCF5\uC6D0",
    backup_delete: "\uC0AD\uC81C",
    trash: "\uCD5C\uADFC \uC0AD\uC81C\uB41C \uAC1C\uC778 \uB370\uC774\uD130",
    trash_empty: "\uC544\uC9C1 \uC0AD\uC81C\uB41C \uD56D\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
    trash_restore: "\uBCF5\uC6D0",
    trash_delete: "\uC601\uAD6C \uC0AD\uC81C",
    corrupt_files: "\uACA9\uB9AC\uB41C \uD30C\uC77C",
    profile: "\uD504\uB85C\uD544",
    profile_librarian: "\uC0AC\uC11C \uD504\uB85C\uD544",
    profile_linked: "\uC5F0\uACB0\uB428",
    profile_not_linked: "\uC5F0\uACB0 \uC548 \uB428",
    profile_none: "\uC544\uC9C1 \uC5F0\uACB0\uB41C \uC0AC\uC11C \uD504\uB85C\uD544\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
    profile_create: "Backloggd \uB9CC\uB4E4\uAE30",
    profile_create_hint: "Backloggd \uC5ED\uD560, \uBA54\uBAA8\uB9AC, \uC544\uC774\uCF58\uC774 \uC788\uB294 Hermes \uD504\uB85C\uD544 'backloggd'\uB97C \uB9CC\uB4E4\uACE0 \uD604\uC7AC \uB77C\uC774\uBE0C\uB7EC\uB9AC \uB370\uC774\uD130\uB97C \uBCF5\uC0AC\uD569\uB2C8\uB2E4.",
    profile_create_exists: "'backloggd' \uD504\uB85C\uD544\uC774 \uC774\uBBF8 \uC788\uC2B5\uB2C8\uB2E4. \uC544\uB798 \uBAA9\uB85D\uC5D0\uC11C \uC5F0\uACB0\uD558\uC138\uC694.",
    profile_link_existing: "\uC5F0\uACB0\uD560 \uAE30\uC874 Hermes \uD504\uB85C\uD544\uC744 \uC120\uD0DD\uD558\uC138\uC694.",
    profile_link: "\uC5F0\uACB0",
    profile_select: "\uD504\uB85C\uD544",
    profile_apply_on_link: "Backloggd \uC5ED\uD560, \uBA54\uBAA8\uB9AC, \uC544\uC774\uCF58\uB3C4 \uC801\uC6A9",
    profile_apply_hint: "\uAE30\uC874 SOUL.md, \uBA54\uBAA8\uB9AC, \uD504\uB85C\uD544 \uBA54\uD0C0\uB370\uC774\uD130, \uC544\uBC14\uD0C0\uB97C \uBA3C\uC800 \uBC31\uC5C5\uD569\uB2C8\uB2E4.",
    profile_apply: "Backloggd \uC5ED\uD560 \uC801\uC6A9",
    profile_unlink: "\uC5F0\uACB0 \uD574\uC81C",
    profile_persona_applied: "\uC5ED\uD560 \uC801\uC6A9\uB428",
    profile_persona_missing: "\uC5ED\uD560 \uC801\uC6A9 \uC548 \uB428",
    profile_plugin_missing: "\uC774 \uD504\uB85C\uD544\uC5D0\uB294 Backloggd \uD50C\uB7EC\uADF8\uC778\uC774 \uC124\uCE58\uB418\uC5B4 \uC788\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
    profile_current: "\uD604\uC7AC",
    profile_default: "\uAE30\uBCF8",
    profile_created: "\uD504\uB85C\uD544 '{profile}'\uC744(\uB97C) \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4.",
    profile_linked_notice: "\uD504\uB85C\uD544 '{profile}'\uC744(\uB97C) \uC5F0\uACB0\uD588\uC2B5\uB2C8\uB2E4.",
    profile_unlinked: "\uC5F0\uACB0\uC744 \uD574\uC81C\uD588\uC2B5\uB2C8\uB2E4.",
    profile_applied_notice: "Backloggd \uC5ED\uD560\uC744 \uC801\uC6A9\uD588\uC2B5\uB2C8\uB2E4.",
    profile_confirm_apply: "\uD504\uB85C\uD544 '{profile}'\uC5D0 Backloggd \uC5ED\uD560\uC744 \uC801\uC6A9\uD560\uAE4C\uC694?",
    profile_confirm_apply_body: "SOUL.md\uAC00 \uAD50\uCCB4\uB418\uACE0 \uBA54\uBAA8\uB9AC \uD56D\uBAA9\uC774 \uBCD1\uD569\uB429\uB2C8\uB2E4. \uAE30\uC874 \uD30C\uC77C\uC744 \uBA3C\uC800 \uBC31\uC5C5\uD569\uB2C8\uB2E4.",
    profile_confirm_unlink: "'{profile}' \uC5F0\uACB0\uC744 \uD574\uC81C\uD560\uAE4C\uC694?",
    profile_confirm_unlink_body: "\uD504\uB85C\uD544 \uD30C\uC77C\uC740 \uBCC0\uACBD\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
    profile_warnings: "\uBA54\uBAA8\uB9AC\uAC00 \uAC00\uB4DD \uCC28\uC11C \uBA54\uBAA8\uB9AC \uD56D\uBAA9 {count}\uAC1C\uB97C \uAC74\uB108\uB6F0\uC5C8\uC2B5\uB2C8\uB2E4.",
    connection_title: "Backloggd \uC5F0\uACB0",
    connection_connected: "\uC5F0\uACB0\uB41C \uACC4\uC815",
    connection_disconnected: "\uC5F0\uACB0 \uC548 \uB428",
    connection_source_browser: "Hermes \uBE0C\uB77C\uC6B0\uC800",
    connection_source_manual: "\uCFE0\uD0A4",
    connection_browser_button: "Hermes \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uC5F0\uACB0",
    connection_manual_label: "\uC138\uC158 \uCFE0\uD0A4",
    connection_manual_placeholder: "backloggd.com\uC758 Cookie \uD5E4\uB354 \uBD99\uC5EC\uB123\uAE30",
    connection_manual_button: "\uC5F0\uACB0",
    connection_disconnect: "\uC5F0\uACB0 \uD574\uC81C",
    connection_disconnect_body: "\uD50C\uB7EC\uADF8\uC778\uC774 \uC800\uC7A5\uB41C Backloggd \uC138\uC158\uC744 \uC78A\uC2B5\uB2C8\uB2E4. \uB77C\uC774\uBE0C\uB7EC\uB9AC\uB294 \uB514\uC2A4\uD06C\uC5D0 \uB0A8\uC2B5\uB2C8\uB2E4.",
    connection_confirm_bots: "\uBD07 \uBCC0\uACBD \uD655\uC778",
    connection_confirm_bots_body: "\uBD07\uC774 Backloggd \uB85C\uADF8\uB97C \uCD94\uAC00, \uD3B8\uC9D1 \uB610\uB294 \uC0AD\uC81C\uD558\uAE30 \uC804\uC5D0 \uC2B9\uC778\uC744 \uC694\uCCAD\uD569\uB2C8\uB2E4.",
    pending_title: "\uB300\uAE30 \uC911\uC778 \uBCC0\uACBD",
    pending_empty: "\uB300\uAE30 \uC911\uC778 \uBCC0\uACBD\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
    pending_approve: "\uC2B9\uC778",
    pending_reject: "\uAC70\uBD80",
    pending_expires: "\uB9CC\uB8CC {when}",
    pending_status_pending: "\uC2B9\uC778 \uB300\uAE30 \uC911",
    pending_status_done: "\uC801\uC6A9\uB428",
    pending_status_rejected: "\uAC70\uBD80\uB428",
    pending_status_failed: "\uC2E4\uD328",
    pending_status_expired: "\uB9CC\uB8CC\uB428",
    connection_last_validated: "\uB9C8\uC9C0\uB9C9 \uD655\uC778",
    backup_restore_body: "\uC774 \uBC31\uC5C5\uC744 \uBCF5\uC6D0\uD560\uAE4C\uC694? \uD604\uC7AC \uB77C\uC774\uBE0C\uB7EC\uB9AC\uAC00 \uB300\uCCB4\uB429\uB2C8\uB2E4.",
    backup_delete_body: "\uC774 \uBC31\uC5C5\uC744 \uC601\uAD6C \uC0AD\uC81C\uD560\uAE4C\uC694?",
    trash_restore_body: "\uC774 \uD56D\uBAA9\uC744 \uBCF5\uC6D0\uD560\uAE4C\uC694? \uB354 \uCD5C\uC2E0 \uAC1C\uC778 \uB370\uC774\uD130\uAC00 \uB300\uCCB4\uB429\uB2C8\uB2E4.",
    trash_delete_body: "\uC774 \uD56D\uBAA9\uC744 \uC601\uAD6C \uC0AD\uC81C\uD560\uAE4C\uC694?"
  },
  a11y: {
    loading: "\uAC8C\uC784 \uBD88\uB7EC\uC624\uB294 \uC911",
    filters: "\uB77C\uC774\uBE0C\uB7EC\uB9AC \uD544\uD130"
  },
  nav: {
    games: "Backloggd"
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
    series: "\uC2DC\uB9AC\uC988",
    personal: "\uAC1C\uC778"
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
    go_to: "\uC2A4\uD06C\uB9B0\uC0F7 {index}",
    zoom_in: "\uD655\uB300",
    zoom_out: "\uCD95\uC18C"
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
  },
  notify: {
    test: "Backloggd\uC758 \uD14C\uC2A4\uD2B8 \uBA54\uC2DC\uC9C0\uC785\uB2C8\uB2E4. \uC694\uC57D\uC740 \uC608\uC57D\uB41C \uC2DC\uAC04\uC5D0 \uB3C4\uCC29\uD569\uB2C8\uB2E4.",
    stale: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uAC00 {when}\uC5D0 \uB9C8\uC9C0\uB9C9\uC73C\uB85C \uB3D9\uAE30\uD654\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uCD5C\uC2E0 \uCD94\uCC9C\uC744 \uBC1B\uC73C\uB824\uBA74 /games sync\uB97C \uC2E4\uD589\uD558\uC138\uC694."
  },
  personal: {
    note: "\uBE44\uACF5\uAC1C \uBA54\uBAA8",
    note_placeholder: "\uC774 \uAC8C\uC784\uC5D0 \uB300\uD55C \uBA54\uBAA8\u2026",
    tags: "\uD0DC\uADF8",
    tags_placeholder: "\uC544\uB291\uD568, \uB85C\uADF8\uB77C\uC774\uD06C, \uC7AC\uB3C4\uC804",
    queue: "\uD50C\uB808\uC774 \uB300\uAE30\uC5F4\uC5D0 \uCD94\uAC00",
    completed: "\uC644\uB8CC\uC77C",
    save: "\uC800\uC7A5",
    delete: "\uC9C0\uC6B0\uAE30",
    open: "\uAC1C\uC778 \uBA54\uBAA8",
    description: "\uAC1C\uC778 \uBA54\uBAA8, \uD0DC\uADF8, \uB300\uAE30\uC5F4, \uC644\uB8CC \uB0A0\uC9DC\uB294 \uC774 \uAE30\uAE30\uC5D0 \uC800\uC7A5\uB429\uB2C8\uB2E4."
  },
  writes: {
    op_add: "\uB77C\uC774\uBE0C\uB7EC\uB9AC\uC5D0 \uCD94\uAC00",
    op_status: "\uC0C1\uD0DC \uBCC0\uACBD",
    op_rate: "\uD3C9\uC810 \uC124\uC815",
    op_favorite: "\uC990\uACA8\uCC3E\uAE30 \uBCC0\uACBD",
    op_fields: "\uB85C\uADF8 \uD3B8\uC9D1",
    op_remove: "Backloggd\uC5D0\uC11C \uC81C\uAC70",
    label_status: "\uC0C1\uD0DC",
    label_rating: "\uD3C9\uC810",
    label_favorite: "\uC990\uACA8\uCC3E\uAE30",
    label_review: "\uB9AC\uBDF0",
    label_spoilers: "\uB9AC\uBDF0\uC5D0 \uC2A4\uD3EC\uC77C\uB7EC \uD3EC\uD568",
    label_start_date: "\uC2DC\uC791\uC77C",
    label_finish_date: "\uC644\uB8CC\uC77C",
    label_platform: "\uD50C\uB7AB\uD3FC",
    label_hours: "\uC2DC\uAC04",
    label_minutes: "\uBD84",
    save: "\uC800\uC7A5",
    saved: "Backloggd\uC5D0 \uC800\uC7A5\uB428",
    failed: "Backloggd\uC5D0 \uC800\uC7A5\uD558\uC9C0 \uBABB\uD568",
    remove: "\uC81C\uAC70",
    remove_body: "\uC774 \uAC8C\uC784\uC758 Backloggd \uB85C\uADF8\uB97C \uC81C\uAC70\uD569\uB2C8\uB2E4.",
    pending_banner: "\uC2B9\uC778 \uB300\uAE30 \uC911\uC778 \uBCC0\uACBD {count}\uAC1C",
    unrated: "\uD3C9\uC810 \uC5C6\uC74C",
    value_on: "\uCF1C\uC9D0",
    value_off: "\uAEBC\uC9D0",
    fields_count: "\uD544\uB4DC {count}\uAC1C",
    add_game_placeholder: "\uAC8C\uC784 \uC81C\uBAA9, slug \uB610\uB294 id"
  },
  tools: {
    pending_created: "\uC2B9\uC778 \uB300\uAE30: {game}\uC758 {operation}",
    write_done: "Backloggd\uC5D0\uC11C {game} \uC5C5\uB370\uC774\uD2B8\uB428"
  },
  series: {
    empty: "\uC774 \uC2DC\uB9AC\uC988\uC5D0 \uB2E4\uB978 \uAC8C\uC784\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."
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
    storage_error: "N\xE3o foi poss\xEDvel ler ou gravar os dados do plugin. Verifique o espa\xE7o em disco, as permiss\xF5es e a pasta de dados.",
    import_invalid: "O arquivo de importa\xE7\xE3o n\xE3o \xE9 um JSON ou CSV v\xE1lido.",
    import_too_large: "O arquivo de importa\xE7\xE3o \xE9 muito grande.",
    import_too_many: "A importa\xE7\xE3o tem entradas demais.",
    backup_not_found: "Esse backup n\xE3o foi encontrado.",
    trash_not_found: "Esse item exclu\xEDdo n\xE3o foi encontrado.",
    notifications_unavailable: "As notifica\xE7\xF5es n\xE3o est\xE3o dispon\xEDveis nesta instala\xE7\xE3o do Hermes.",
    notifications_failed: "N\xE3o foi poss\xEDvel enviar ou agendar as notifica\xE7\xF5es.",
    profiles_unavailable: "Os perfis do Hermes n\xE3o est\xE3o dispon\xEDveis nesta instala\xE7\xE3o.",
    hermes_profile_not_found: "Esse perfil do Hermes n\xE3o existe.",
    hermes_profile_exists: "J\xE1 existe um perfil do Hermes com esse nome.",
    profile_create_failed: "N\xE3o foi poss\xEDvel criar o perfil do Hermes.",
    auth_required: "Conecte primeiro uma sess\xE3o do Backloggd.",
    auth_expired: "Sua sess\xE3o do Backloggd expirou. Conecte-a novamente.",
    auth_invalid: "N\xE3o foi poss\xEDvel verificar a sess\xE3o do Backloggd.",
    auth_mismatch: "Esta altera\xE7\xE3o pendente pertence a outra conta do Backloggd.",
    browser_unavailable: "O acesso ao navegador do Hermes n\xE3o est\xE1 dispon\xEDvel. Cole o cookie manualmente.",
    browser_no_session: "Nenhuma sess\xE3o do Backloggd foi encontrada no navegador do Hermes.",
    log_missing: "N\xE3o existe registro no Backloggd para este jogo.",
    write_failed: "N\xE3o foi poss\xEDvel salvar a altera\xE7\xE3o no Backloggd.",
    write_unconfirmed: "A altera\xE7\xE3o pode n\xE3o ter chegado ao Backloggd. Verifique o site antes de tentar novamente.",
    write_unsupported: "Esta altera\xE7\xE3o n\xE3o \xE9 suportada.",
    pending_not_found: "Essa altera\xE7\xE3o pendente n\xE3o foi encontrada.",
    pending_conflict: "Essa altera\xE7\xE3o pendente j\xE1 foi decidida.",
    pending_expired: "Essa altera\xE7\xE3o pendente expirou."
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
    favorites: "Favoritos",
    dropped: "Abandonados"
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
    body: "Digite seu apelido ou link de perfil do Backloggd. Nada sai do seu computador \u2014 o plugin l\xEA seu perfil p\xFAblico diretamente. Conecte uma sess\xE3o do Backloggd nas Configura\xE7\xF5es para alterar dados no site.",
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
    view_grid: "Grade",
    view_list: "Lista",
    error_title: "N\xE3o foi poss\xEDvel carregar sua biblioteca",
    card_rating: "{value}/10",
    community: "{value}/10 da comunidade",
    favorite: "Favorito",
    cancel_sync: "Cancelar sincroniza\xE7\xE3o",
    collection: "Cole\xE7\xE3o",
    in_collection: "na cole\xE7\xE3o",
    sections: "Se\xE7\xF5es",
    now_playing: "Jogando agora",
    open_game: "Abrir",
    favorites_count: "{count} nos favoritos",
    synced_short: "sincronizado {when}"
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
    no_meta: "Ainda n\xE3o h\xE1 dados da comunidade.",
    actions_title: "A\xE7\xF5es do Backloggd",
    actions_remove: "Remover registro",
    actions_remove_body: "Isso apaga todos os registros e sess\xF5es de di\xE1rio deste jogo no Backloggd."
  },
  stats: {
    placeholder_title: "As estat\xEDsticas est\xE3o a caminho",
    placeholder_body: "Gr\xE1ficos e destaques chegam em uma etapa posterior.",
    total: "Jogos",
    rated: "Avaliados",
    unrated: "Sem avalia\xE7\xE3o",
    unrated_count: "{count} sem avalia\xE7\xE3o",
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
    all_hidden: "Todos os cart\xF5es de estat\xEDsticas est\xE3o ocultos. Reative alguns em Configura\xE7\xF5es \u2192 Estat\xEDsticas.",
    history: "Hist\xF3rico",
    budget: "Or\xE7amento de tempo",
    budget_backlog: "Backlog",
    budget_wishlist: "Lista de desejos",
    budget_completed: "Conclu\xEDdos",
    budget_hours: "{hours} h",
    budget_games: "{count} jogos",
    budget_coverage: "Dados do How Long To Beat para {covered} de {total} jogos",
    history_empty: "O hist\xF3rico aparece ap\xF3s algumas sincroniza\xE7\xF5es.",
    history_added: "Adicionados",
    history_completed: "Conclu\xEDdos",
    history_dropped: "Abandonados",
    history_rating: "Nota alterada",
    history_snapshots: "Sincroniza\xE7\xF5es",
    insight_backlog_grew: "Backlog cresceu {count}",
    insight_backlog_shrank: "Backlog diminuiu {count}",
    insight_completed_more: "{count} a mais conclu\xEDdos",
    insight_rating_up: "Nota m\xE9dia subiu {value}",
    insight_rating_down: "Nota m\xE9dia caiu {value}"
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
    max_pages: "M\xE1ximo de p\xE1ginas de lista por sincroniza\xE7\xE3o",
    notifications: "Notifica\xE7\xF5es",
    notify_enabled: "Enviar um resumo pelo Hermes",
    notify_time: "Hor\xE1rio de envio",
    notify_schedule: "Frequ\xEAncia",
    notify_daily: "Di\xE1rio",
    notify_weekly: "Semanal",
    notify_weekday: "Dia da semana",
    notify_target: "Destino de entrega",
    notify_home: "Canal principal configurado",
    notify_suggestions: "Incluir sugest\xF5es do que jogar",
    notify_stale: "Avisar se a biblioteca estiver desatualizada",
    notify_preview: "Pr\xE9via do resumo de hoje",
    notify_preview_empty: "Nada para enviar hoje.",
    notify_test: "Enviar mensagem de teste",
    notify_test_sent: "Mensagem de teste enviada.",
    notify_active: "Ativo",
    notify_off: "Desligado",
    export_ics: "Lista .ics",
    import_title: "Importar biblioteca",
    import_hint: "Cole o JSON ou CSV exportado. Visualize primeiro e depois aplique.",
    import_placeholder: "Cole o JSON ou CSV da biblioteca\u2026",
    import_merge: "Mesclar",
    import_replace: "Substituir",
    import_preview: "Pr\xE9-visualizar",
    import_apply: "Aplicar importa\xE7\xE3o",
    import_cancel: "Cancelar",
    import_done: "Importa\xE7\xE3o aplicada.",
    import_summary: "Criar {created}, atualizar {updated}, ignorados {skipped}",
    import_errors: "Entradas com problemas",
    backups: "Backups",
    backups_empty: "Nenhum backup ainda.",
    backup_restore: "Restaurar",
    backup_delete: "Excluir",
    trash: "Dados pessoais exclu\xEDdos recentemente",
    trash_empty: "Nada exclu\xEDdo ainda.",
    trash_restore: "Restaurar",
    trash_delete: "Excluir para sempre",
    corrupt_files: "Arquivos em quarentena",
    profile: "Perfil",
    profile_librarian: "Perfil bibliotec\xE1rio",
    profile_linked: "Vinculado",
    profile_not_linked: "N\xE3o vinculado",
    profile_none: "Nenhum perfil bibliotec\xE1rio vinculado ainda.",
    profile_create: "Criar Backloggd",
    profile_create_hint: "Cria o perfil do Hermes \xABbackloggd\xBB com o papel, a mem\xF3ria e o \xEDcone do Backloggd e copia os dados atuais da biblioteca.",
    profile_create_exists: "O perfil \xABbackloggd\xBB j\xE1 existe. Vincule-o na lista abaixo.",
    profile_link_existing: "Escolha um perfil do Hermes existente para vincular.",
    profile_link: "Vincular",
    profile_select: "Perfil",
    profile_apply_on_link: "Aplicar tamb\xE9m o papel, a mem\xF3ria e o \xEDcone do Backloggd",
    profile_apply_hint: "SOUL.md, mem\xF3ria, metadados do perfil e avatar existentes s\xE3o copiados como backup primeiro.",
    profile_apply: "Aplicar papel do Backloggd",
    profile_unlink: "Desvincular",
    profile_persona_applied: "Papel aplicado",
    profile_persona_missing: "Papel n\xE3o aplicado",
    profile_plugin_missing: "O plugin Backloggd n\xE3o est\xE1 instalado neste perfil.",
    profile_current: "atual",
    profile_default: "padr\xE3o",
    profile_created: "Perfil \xAB{profile}\xBB criado.",
    profile_linked_notice: "Perfil \xAB{profile}\xBB vinculado.",
    profile_unlinked: "Desvinculado.",
    profile_applied_notice: "Papel do Backloggd aplicado.",
    profile_confirm_apply: "Aplicar o papel do Backloggd ao perfil \xAB{profile}\xBB?",
    profile_confirm_apply_body: "SOUL.md ser\xE1 substitu\xEDdo e as entradas de mem\xF3ria mescladas. Os arquivos existentes s\xE3o copiados como backup primeiro.",
    profile_confirm_unlink: "Desvincular \xAB{profile}\xBB?",
    profile_confirm_unlink_body: "Os arquivos do perfil permanecem intactos.",
    profile_warnings: "{count} entradas de mem\xF3ria foram ignoradas porque a mem\xF3ria est\xE1 cheia.",
    connection_title: "Conex\xE3o com o Backloggd",
    connection_connected: "Conectado como",
    connection_disconnected: "Desconectado",
    connection_source_browser: "Navegador do Hermes",
    connection_source_manual: "Cookie",
    connection_browser_button: "Conectar pelo navegador do Hermes",
    connection_manual_label: "Cookie de sess\xE3o",
    connection_manual_placeholder: "Cole o cabe\xE7alho Cookie do backloggd.com",
    connection_manual_button: "Conectar",
    connection_disconnect: "Desconectar",
    connection_disconnect_body: "O plugin esquecer\xE1 a sess\xE3o salva do Backloggd. Sua biblioteca continua no disco.",
    connection_confirm_bots: "Confirmar altera\xE7\xF5es de bots",
    connection_confirm_bots_body: "Pedir aprova\xE7\xE3o antes que um bot adicione, edite ou remova um registro do Backloggd.",
    pending_title: "Altera\xE7\xF5es pendentes",
    pending_empty: "Nenhuma altera\xE7\xE3o pendente.",
    pending_approve: "Aprovar",
    pending_reject: "Rejeitar",
    pending_expires: "Expira em {when}",
    pending_status_pending: "Aguardando aprova\xE7\xE3o",
    pending_status_done: "Aplicado",
    pending_status_rejected: "Rejeitado",
    pending_status_failed: "Falhou",
    pending_status_expired: "Expirado",
    connection_last_validated: "\xDAltima verifica\xE7\xE3o",
    backup_restore_body: "Restaurar este backup? A biblioteca atual ser\xE1 substitu\xEDda.",
    backup_delete_body: "Excluir este backup permanentemente?",
    trash_restore_body: "Restaurar esta entrada? Ela substituir\xE1 dados pessoais mais recentes.",
    trash_delete_body: "Excluir esta entrada permanentemente?"
  },
  a11y: {
    loading: "Carregando jogos",
    filters: "Filtros da biblioteca"
  },
  nav: {
    games: "Backloggd"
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
    series: "S\xE9rie",
    personal: "Pessoal"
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
    go_to: "Captura {index}",
    zoom_in: "Ampliar",
    zoom_out: "Reduzir"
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
  },
  notify: {
    test: "Mensagem de teste do Backloggd. O resumo chegar\xE1 no hor\xE1rio agendado.",
    stale: "Biblioteca sincronizada pela \xFAltima vez em {when}. Execute /games sync para recomenda\xE7\xF5es atualizadas."
  },
  personal: {
    note: "Nota privada",
    note_placeholder: "Notas sobre este jogo\u2026",
    tags: "Tags",
    tags_placeholder: "aconchegante, roguelike, rejogar",
    queue: "Na minha fila de jogos",
    completed: "Conclu\xEDdo em",
    save: "Salvar",
    delete: "Limpar",
    open: "Notas pessoais",
    description: "Notas privadas, tags, fila e data de conclus\xE3o ficam neste dispositivo."
  },
  writes: {
    op_add: "Adicionar \xE0 biblioteca",
    op_status: "Alterar status",
    op_rate: "Definir nota",
    op_favorite: "Alterar favorito",
    op_fields: "Editar registro",
    op_remove: "Remover do Backloggd",
    label_status: "Status",
    label_rating: "Nota",
    label_favorite: "Favorito",
    label_review: "Resenha",
    label_spoilers: "A resenha cont\xE9m spoilers",
    label_start_date: "Data de in\xEDcio",
    label_finish_date: "Data de t\xE9rmino",
    label_platform: "Plataforma",
    label_hours: "Horas",
    label_minutes: "Minutos",
    save: "Salvar",
    saved: "Salvo no Backloggd",
    failed: "N\xE3o foi poss\xEDvel salvar no Backloggd",
    remove: "Remover",
    remove_body: "Isso remove o registro deste jogo no Backloggd.",
    pending_banner: "{count} altera\xE7\xE3o(\xF5es) aguardando aprova\xE7\xE3o",
    unrated: "Sem nota",
    value_on: "Ligado",
    value_off: "Desligado",
    fields_count: "{count} campo(s)",
    add_game_placeholder: "T\xEDtulo, slug ou id do jogo"
  },
  tools: {
    pending_created: "Aguardando aprova\xE7\xE3o: {operation} para {game}",
    write_done: "{game} atualizado no Backloggd"
  },
  series: {
    empty: "N\xE3o h\xE1 outros jogos nesta s\xE9rie."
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
    storage_error: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0438\u043B\u0438 \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u043B\u0430\u0433\u0438\u043D\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E, \u043F\u0440\u0430\u0432\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u0438 \u043F\u0430\u043F\u043A\u0443 \u0434\u0430\u043D\u043D\u044B\u0445.",
    import_invalid: "\u0424\u0430\u0439\u043B \u0438\u043C\u043F\u043E\u0440\u0442\u0430 \u043D\u0435 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u043C JSON \u0438\u043B\u0438 CSV.",
    import_too_large: "\u0424\u0430\u0439\u043B \u0438\u043C\u043F\u043E\u0440\u0442\u0430 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0439.",
    import_too_many: "\u0412 \u0438\u043C\u043F\u043E\u0440\u0442\u0435 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u0437\u0430\u043F\u0438\u0441\u0435\u0439.",
    backup_not_found: "\u0422\u0430\u043A\u043E\u0439 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u043E\u0439 \u043A\u043E\u043F\u0438\u0438 \u043D\u0435\u0442.",
    trash_not_found: "\u0422\u0430\u043A\u043E\u0433\u043E \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u043D\u0435\u0442.",
    notifications_unavailable: "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0432 \u044D\u0442\u043E\u0439 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0435 Hermes.",
    notifications_failed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0438\u043B\u0438 \u0437\u0430\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F.",
    profiles_unavailable: "\u041F\u0440\u043E\u0444\u0438\u043B\u0438 Hermes \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0432 \u044D\u0442\u043E\u0439 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0435.",
    hermes_profile_not_found: "\u0422\u0430\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044F Hermes \u043D\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442.",
    hermes_profile_exists: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C Hermes \u0441 \u0442\u0430\u043A\u0438\u043C \u0438\u043C\u0435\u043D\u0435\u043C \u0443\u0436\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442.",
    profile_create_failed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C Hermes.",
    auth_required: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0441\u0435\u0441\u0441\u0438\u044E Backloggd.",
    auth_expired: "\u0421\u0435\u0441\u0441\u0438\u044F Backloggd \u0438\u0441\u0442\u0435\u043A\u043B\u0430. \u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0435\u0451 \u0441\u043D\u043E\u0432\u0430.",
    auth_invalid: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0441\u0435\u0441\u0441\u0438\u044E Backloggd.",
    auth_mismatch: "\u042D\u0442\u043E \u043E\u0442\u043B\u043E\u0436\u0435\u043D\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0441\u044F \u043A \u0434\u0440\u0443\u0433\u043E\u043C\u0443 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0443 Backloggd.",
    browser_unavailable: "\u0414\u043E\u0441\u0442\u0443\u043F \u043A \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0443 Hermes \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 cookie \u0432\u0440\u0443\u0447\u043D\u0443\u044E.",
    browser_no_session: "\u0412 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 Hermes \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u0441\u0435\u0441\u0441\u0438\u044F Backloggd.",
    log_missing: "\u0423 \u044D\u0442\u043E\u0439 \u0438\u0433\u0440\u044B \u043D\u0435\u0442 \u043B\u043E\u0433\u0430 \u043D\u0430 Backloggd.",
    write_failed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u043D\u0430 Backloggd.",
    write_unconfirmed: "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u043C\u043E\u0433\u043B\u043E \u043D\u0435 \u0434\u043E\u0439\u0442\u0438 \u0434\u043E Backloggd. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0430\u0439\u0442 \u043F\u0435\u0440\u0435\u0434 \u043F\u043E\u0432\u0442\u043E\u0440\u043E\u043C.",
    write_unsupported: "\u042D\u0442\u043E \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F.",
    pending_not_found: "\u041E\u0442\u043B\u043E\u0436\u0435\u043D\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E.",
    pending_conflict: "\u042D\u0442\u043E \u043E\u0442\u043B\u043E\u0436\u0435\u043D\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0443\u0436\u0435 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E.",
    pending_expired: "\u0421\u0440\u043E\u043A \u043E\u0442\u043B\u043E\u0436\u0435\u043D\u043D\u043E\u0433\u043E \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0438\u0441\u0442\u0451\u043A."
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
    favorites: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
    dropped: "\u0411\u0440\u043E\u0448\u0435\u043D\u043E"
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
    body: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0441\u0432\u043E\u0439 \u043D\u0438\u043A \u0432 Backloggd \u0438\u043B\u0438 \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u043F\u0440\u043E\u0444\u0438\u043B\u044C. \u0414\u0430\u043D\u043D\u044B\u0435 \u043D\u0435 \u043F\u043E\u043A\u0438\u0434\u0430\u044E\u0442 \u0432\u0430\u0448 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440 \u2014 \u043F\u043B\u0430\u0433\u0438\u043D \u0447\u0438\u0442\u0430\u0435\u0442 \u043F\u0443\u0431\u043B\u0438\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E. \u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0441\u0435\u0441\u0441\u0438\u044E Backloggd \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445, \u0447\u0442\u043E\u0431\u044B \u0438\u0437\u043C\u0435\u043D\u044F\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u043D\u0430 \u0441\u0430\u0439\u0442\u0435.",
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
    view_grid: "\u0421\u0435\u0442\u043A\u0430",
    view_list: "\u0421\u043F\u0438\u0441\u043E\u043A",
    error_title: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443",
    card_rating: "{value} \u0438\u0437 10",
    community: "{value}/10 \u0432 \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0435",
    favorite: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
    cancel_sync: "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044E",
    collection: "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F",
    in_collection: "\u0432 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438",
    sections: "\u0420\u0430\u0437\u0434\u0435\u043B\u044B",
    now_playing: "\u0421\u0435\u0439\u0447\u0430\u0441 \u0438\u0433\u0440\u0430\u044E",
    open_game: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C",
    favorites_count: "{count} \u0432 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u043C",
    synced_short: "\u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u043E {when}"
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
    no_meta: "\u0414\u0430\u043D\u043D\u044B\u0445 \u0441\u043E\u043E\u0431\u0449\u0435\u0441\u0442\u0432\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442.",
    actions_title: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F Backloggd",
    actions_remove: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043B\u043E\u0433",
    actions_remove_body: "\u042D\u0442\u043E \u0443\u0434\u0430\u043B\u0438\u0442 \u0432\u0441\u0435 \u043B\u043E\u0433\u0438 \u0438 \u0436\u0443\u0440\u043D\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0435\u0441\u0441\u0438\u0438 \u044D\u0442\u043E\u0439 \u0438\u0433\u0440\u044B \u043D\u0430 Backloggd."
  },
  stats: {
    placeholder_title: "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0441\u043A\u043E\u0440\u043E \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F",
    placeholder_body: "\u0413\u0440\u0430\u0444\u0438\u043A\u0438 \u0438 \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0438 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043D\u0430 \u0431\u043E\u043B\u0435\u0435 \u043F\u043E\u0437\u0434\u043D\u0435\u043C \u0448\u0430\u0433\u0435.",
    total: "\u0418\u0433\u0440\u044B",
    rated: "\u0421 \u043E\u0446\u0435\u043D\u043A\u043E\u0439",
    unrated: "\u0411\u0435\u0437 \u043E\u0446\u0435\u043D\u043A\u0438",
    unrated_count: "{count} \u0431\u0435\u0437 \u043E\u0446\u0435\u043D\u043A\u0438",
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
    all_hidden: "\u0412\u0441\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438 \u0441\u043A\u0440\u044B\u0442\u044B. \u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u043D\u0435\u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0432 \xAB\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u2192 \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430\xBB.",
    history: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F",
    budget: "\u0411\u044E\u0434\u0436\u0435\u0442 \u0432\u0440\u0435\u043C\u0435\u043D\u0438",
    budget_backlog: "\u0411\u044D\u043A\u043B\u043E\u0433",
    budget_wishlist: "\u0412\u0438\u0448\u043B\u0438\u0441\u0442",
    budget_completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    budget_hours: "{hours} \u0447",
    budget_games: "{count} \u0438\u0433\u0440",
    budget_coverage: "\u0414\u0430\u043D\u043D\u044B\u0435 How Long To Beat \u0434\u043B\u044F {covered} \u0438\u0437 {total} \u0438\u0433\u0440",
    history_empty: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u0438\u0445 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u0439.",
    history_added: "\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E",
    history_completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    history_dropped: "\u0411\u0440\u043E\u0448\u0435\u043D\u043E",
    history_rating: "\u041E\u0446\u0435\u043D\u043A\u0430 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0430\u0441\u044C",
    history_snapshots: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u0438",
    insight_backlog_grew: "\u0411\u044D\u043A\u043B\u043E\u0433 \u0432\u044B\u0440\u043E\u0441 \u043D\u0430 {count}",
    insight_backlog_shrank: "\u0411\u044D\u043A\u043B\u043E\u0433 \u0443\u043C\u0435\u043D\u044C\u0448\u0438\u043B\u0441\u044F \u043D\u0430 {count}",
    insight_completed_more: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E \u0435\u0449\u0451 {count}",
    insight_rating_up: "\u0421\u0440\u0435\u0434\u043D\u044F\u044F \u043E\u0446\u0435\u043D\u043A\u0430 \u0432\u044B\u0440\u043E\u0441\u043B\u0430 \u043D\u0430 {value}",
    insight_rating_down: "\u0421\u0440\u0435\u0434\u043D\u044F\u044F \u043E\u0446\u0435\u043D\u043A\u0430 \u0443\u043F\u0430\u043B\u0430 \u043D\u0430 {value}"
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
    max_pages: "\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \u0441\u0442\u0440\u0430\u043D\u0438\u0446 \u0441\u043F\u0438\u0441\u043A\u0430 \u0437\u0430 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044E",
    notifications: "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F",
    notify_enabled: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u0434\u0430\u0439\u0434\u0436\u0435\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 Hermes",
    notify_time: "\u0412\u0440\u0435\u043C\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438",
    notify_schedule: "\u0420\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0435",
    notify_daily: "\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u043E",
    notify_weekly: "\u0415\u0436\u0435\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u043E",
    notify_weekday: "\u0414\u0435\u043D\u044C \u043D\u0435\u0434\u0435\u043B\u0438",
    notify_target: "\u041A\u0443\u0434\u0430 \u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0442\u044C",
    notify_home: "\u041D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0439 \u0434\u043E\u043C\u0430\u0448\u043D\u0438\u0439 \u043A\u0430\u043D\u0430\u043B",
    notify_suggestions: "\u0414\u043E\u0431\u0430\u0432\u043B\u044F\u0442\u044C \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0443 \xAB\u0432\u043E \u0447\u0442\u043E \u043F\u043E\u0438\u0433\u0440\u0430\u0442\u044C\xBB",
    notify_stale: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0430\u0442\u044C \u043E\u0431 \u0443\u0441\u0442\u0430\u0440\u0435\u0432\u0448\u0435\u0439 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0435",
    notify_preview: "\u041F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0434\u0430\u0439\u0434\u0436\u0435\u0441\u0442\u0430 \u043D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F",
    notify_preview_empty: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u043D\u0435\u0447\u0435\u0433\u043E.",
    notify_test: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0442\u0435\u0441\u0442\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435",
    notify_test_sent: "\u0422\u0435\u0441\u0442\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E.",
    notify_active: "\u0410\u043A\u0442\u0438\u0432\u043D\u043E",
    notify_off: "\u0412\u044B\u043A\u043B.",
    export_ics: "\u0412\u0438\u0448\u043B\u0438\u0441\u0442 .ics",
    import_title: "\u0418\u043C\u043F\u043E\u0440\u0442 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438",
    import_hint: "\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 JSON \u0438\u043B\u0438 CSV. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440, \u0437\u0430\u0442\u0435\u043C \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u0435.",
    import_placeholder: "\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 JSON \u0438\u043B\u0438 CSV \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438\u2026",
    import_merge: "\u041E\u0431\u044A\u0435\u0434\u0438\u043D\u0438\u0442\u044C",
    import_replace: "\u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C",
    import_preview: "\u041F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440",
    import_apply: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u043C\u043F\u043E\u0440\u0442",
    import_cancel: "\u041E\u0442\u043C\u0435\u043D\u0430",
    import_done: "\u0418\u043C\u043F\u043E\u0440\u0442 \u043F\u0440\u0438\u043C\u0435\u043D\u0451\u043D.",
    import_summary: "\u0421\u043E\u0437\u0434\u0430\u043D\u043E {created}, \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E {updated}, \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E {skipped}",
    import_errors: "\u0417\u0430\u043F\u0438\u0441\u0438 \u0441 \u043E\u0448\u0438\u0431\u043A\u0430\u043C\u0438",
    backups: "\u0420\u0435\u0437\u0435\u0440\u0432\u043D\u044B\u0435 \u043A\u043E\u043F\u0438\u0438",
    backups_empty: "\u0420\u0435\u0437\u0435\u0440\u0432\u043D\u044B\u0445 \u043A\u043E\u043F\u0438\u0439 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442.",
    backup_restore: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C",
    backup_delete: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
    trash: "\u041D\u0435\u0434\u0430\u0432\u043D\u043E \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u044B\u0435 \u043B\u0438\u0447\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435",
    trash_empty: "\u041F\u043E\u043A\u0430 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u043E.",
    trash_restore: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C",
    trash_delete: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430",
    corrupt_files: "\u041A\u0430\u0440\u0430\u043D\u0442\u0438\u043D\u043D\u044B\u0435 \u0444\u0430\u0439\u043B\u044B",
    profile: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C",
    profile_librarian: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C-\u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430\u0440\u044C",
    profile_linked: "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u043D",
    profile_not_linked: "\u041D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D",
    profile_none: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C-\u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430\u0440\u044C \u043F\u043E\u043A\u0430 \u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D.",
    profile_create: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C Backloggd",
    profile_create_hint: "\u0421\u043E\u0437\u0434\u0430\u0451\u0442 \u043F\u0440\u043E\u0444\u0438\u043B\u044C Hermes \xABbackloggd\xBB \u0441 \u0440\u043E\u043B\u044C\u044E, \u043F\u0430\u043C\u044F\u0442\u044C\u044E \u0438 \u0438\u043A\u043E\u043D\u043A\u043E\u0439 Backloggd \u0438 \u043A\u043E\u043F\u0438\u0440\u0443\u0435\u0442 \u0442\u0435\u043A\u0443\u0449\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438.",
    profile_create_exists: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C \xABbackloggd\xBB \u0443\u0436\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442. \u041F\u0440\u0438\u0432\u044F\u0436\u0438 \u0435\u0433\u043E \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430 \u043D\u0438\u0436\u0435.",
    profile_link_existing: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C Hermes \u0434\u043B\u044F \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0438.",
    profile_link: "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C",
    profile_select: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C",
    profile_apply_on_link: "\u0422\u0430\u043A\u0436\u0435 \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u0440\u043E\u043B\u044C, \u043F\u0430\u043C\u044F\u0442\u044C \u0438 \u0438\u043A\u043E\u043D\u043A\u0443 Backloggd",
    profile_apply_hint: "\u0421\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0435 SOUL.md, \u043F\u0430\u043C\u044F\u0442\u044C, \u043C\u0435\u0442\u0430\u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u044F \u0438 \u0430\u0432\u0430\u0442\u0430\u0440 \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F \u0432 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0443\u044E \u043A\u043E\u043F\u0438\u044E.",
    profile_apply: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u0440\u043E\u043B\u044C Backloggd",
    profile_unlink: "\u041E\u0442\u0432\u044F\u0437\u0430\u0442\u044C",
    profile_persona_applied: "\u0420\u043E\u043B\u044C \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0430",
    profile_persona_missing: "\u0420\u043E\u043B\u044C \u043D\u0435 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0430",
    profile_plugin_missing: "\u041F\u043B\u0430\u0433\u0438\u043D Backloggd \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D \u0432 \u044D\u0442\u043E\u043C \u043F\u0440\u043E\u0444\u0438\u043B\u0435.",
    profile_current: "\u0442\u0435\u043A\u0443\u0449\u0438\u0439",
    profile_default: "\u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
    profile_created: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C \xAB{profile}\xBB \u0441\u043E\u0437\u0434\u0430\u043D.",
    profile_linked_notice: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C \xAB{profile}\xBB \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D.",
    profile_unlinked: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u043E\u0442\u0432\u044F\u0437\u0430\u043D.",
    profile_applied_notice: "\u0420\u043E\u043B\u044C Backloggd \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0430.",
    profile_confirm_apply: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u0440\u043E\u043B\u044C Backloggd \u043A \u043F\u0440\u043E\u0444\u0438\u043B\u044E \xAB{profile}\xBB?",
    profile_confirm_apply_body: "SOUL.md \u0431\u0443\u0434\u0435\u0442 \u0437\u0430\u043C\u0435\u043D\u0451\u043D, \u0430 \u0437\u0430\u043F\u0438\u0441\u0438 \u043F\u0430\u043C\u044F\u0442\u0438 \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u0435\u043D\u044B. \u0421\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0435 \u0444\u0430\u0439\u043B\u044B \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F \u0432 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0443\u044E \u043A\u043E\u043F\u0438\u044E.",
    profile_confirm_unlink: "\u041E\u0442\u0432\u044F\u0437\u0430\u0442\u044C \xAB{profile}\xBB?",
    profile_confirm_unlink_body: "\u0424\u0430\u0439\u043B\u044B \u043F\u0440\u043E\u0444\u0438\u043B\u044F \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F \u0431\u0435\u0437 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439.",
    profile_warnings: "\u041F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u043F\u0430\u043C\u044F\u0442\u0438: {count} \u2014 \u043F\u0430\u043C\u044F\u0442\u044C \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0430.",
    connection_title: "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 Backloggd",
    connection_connected: "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043E \u043A\u0430\u043A",
    connection_disconnected: "\u041D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043E",
    connection_source_browser: "\u0411\u0440\u0430\u0443\u0437\u0435\u0440 Hermes",
    connection_source_manual: "Cookie",
    connection_browser_button: "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0438\u0437 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 Hermes",
    connection_manual_label: "Cookie \u0441\u0435\u0441\u0441\u0438\u0438",
    connection_manual_placeholder: "\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A Cookie \u0441 backloggd.com",
    connection_manual_button: "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C",
    connection_disconnect: "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C",
    connection_disconnect_body: "\u041F\u043B\u0430\u0433\u0438\u043D \u0437\u0430\u0431\u0443\u0434\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u0443\u044E \u0441\u0435\u0441\u0441\u0438\u044E Backloggd. \u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043D\u0430 \u0434\u0438\u0441\u043A\u0435.",
    connection_confirm_bots: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0431\u043E\u0442\u043E\u0432",
    connection_confirm_bots_body: "\u0421\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u0442\u044C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435, \u043F\u0440\u0435\u0436\u0434\u0435 \u0447\u0435\u043C \u0431\u043E\u0442 \u0434\u043E\u0431\u0430\u0432\u0438\u0442, \u0438\u0437\u043C\u0435\u043D\u0438\u0442 \u0438\u043B\u0438 \u0443\u0434\u0430\u043B\u0438\u0442 \u043B\u043E\u0433 Backloggd.",
    pending_title: "\u041E\u0442\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F",
    pending_empty: "\u041E\u0442\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0445 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \u043D\u0435\u0442.",
    pending_approve: "\u041E\u0434\u043E\u0431\u0440\u0438\u0442\u044C",
    pending_reject: "\u041E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C",
    pending_expires: "\u0418\u0441\u0442\u0435\u043A\u0430\u0435\u0442 {when}",
    pending_status_pending: "\u0416\u0434\u0451\u0442 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F",
    pending_status_done: "\u041F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u043E",
    pending_status_rejected: "\u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u043E",
    pending_status_failed: "\u041E\u0448\u0438\u0431\u043A\u0430",
    pending_status_expired: "\u0418\u0441\u0442\u0435\u043A\u043B\u043E",
    connection_last_validated: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430",
    backup_restore_body: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u044D\u0442\u0443 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0443\u044E \u043A\u043E\u043F\u0438\u044E? \u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0431\u0443\u0434\u0435\u0442 \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u0430.",
    backup_delete_body: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u0443 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0443\u044E \u043A\u043E\u043F\u0438\u044E \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430?",
    trash_restore_body: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C? \u041E\u043D\u0430 \u0437\u0430\u043C\u0435\u043D\u0438\u0442 \u0431\u043E\u043B\u0435\u0435 \u043D\u043E\u0432\u044B\u0435 \u043B\u0438\u0447\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u044D\u0442\u043E\u0439 \u0438\u0433\u0440\u044B.",
    trash_delete_body: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u0443 \u0437\u0430\u043F\u0438\u0441\u044C \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430?"
  },
  a11y: {
    loading: "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0438\u0433\u0440",
    filters: "\u0424\u0438\u043B\u044C\u0442\u0440\u044B \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0438"
  },
  nav: {
    games: "Backloggd"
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
    series: "\u0421\u0435\u0440\u0438\u044F",
    personal: "\u041B\u0438\u0447\u043D\u043E\u0435"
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
    go_to: "\u0421\u043A\u0440\u0438\u043D\u0448\u043E\u0442 {index}",
    zoom_in: "\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C",
    zoom_out: "\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C"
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
  },
  notify: {
    test: "\u0422\u0435\u0441\u0442\u043E\u0432\u043E\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u043E\u0442 Backloggd. \u0414\u0430\u0439\u0434\u0436\u0435\u0441\u0442 \u0431\u0443\u0434\u0435\u0442 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442\u044C \u043F\u043E \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u044E.",
    stale: "\u0411\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043B\u0430\u0441\u044C {when}. \u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 /games sync \u0434\u043B\u044F \u0441\u0432\u0435\u0436\u0438\u0445 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0438\u0439."
  },
  personal: {
    note: "\u041B\u0438\u0447\u043D\u0430\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0430",
    note_placeholder: "\u0417\u0430\u043C\u0435\u0442\u043A\u0438 \u043E\u0431 \u044D\u0442\u043E\u0439 \u0438\u0433\u0440\u0435\u2026",
    tags: "\u0422\u0435\u0433\u0438",
    tags_placeholder: "\u0443\u044E\u0442\u043D\u0430\u044F, \u0440\u043E\u0433\u0430\u043B\u0438\u043A, \u043F\u0435\u0440\u0435\u043F\u0440\u043E\u0439\u0442\u0438",
    queue: "\u0412 \u043E\u0447\u0435\u0440\u0435\u0434\u0438 \u043D\u0430 \u0438\u0433\u0440\u0443",
    completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    save: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
    delete: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C",
    open: "\u041B\u0438\u0447\u043D\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438",
    description: "\u041B\u0438\u0447\u043D\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438, \u0442\u0435\u0433\u0438, \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u0438 \u0434\u0430\u0442\u0430 \u043F\u0440\u043E\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435."
  },
  writes: {
    op_add: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0432 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0443",
    op_status: "\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441",
    op_rate: "\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043E\u0446\u0435\u043D\u043A\u0443",
    op_favorite: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
    op_fields: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043B\u043E\u0433",
    op_remove: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0441 Backloggd",
    label_status: "\u0421\u0442\u0430\u0442\u0443\u0441",
    label_rating: "\u041E\u0446\u0435\u043D\u043A\u0430",
    label_favorite: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",
    label_review: "\u041E\u0431\u0437\u043E\u0440",
    label_spoilers: "\u041E\u0431\u0437\u043E\u0440 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u0441\u043F\u043E\u0439\u043B\u0435\u0440\u044B",
    label_start_date: "\u0414\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u0430",
    label_finish_date: "\u0414\u0430\u0442\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F",
    label_platform: "\u041F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u0430",
    label_hours: "\u0427\u0430\u0441\u044B",
    label_minutes: "\u041C\u0438\u043D\u0443\u0442\u044B",
    save: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C",
    saved: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E \u043D\u0430 Backloggd",
    failed: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430 Backloggd",
    remove: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C",
    remove_body: "\u042D\u0442\u043E \u0443\u0434\u0430\u043B\u0438\u0442 \u043B\u043E\u0433 \u044D\u0442\u043E\u0439 \u0438\u0433\u0440\u044B \u043D\u0430 Backloggd.",
    pending_banner: "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439, \u0436\u0434\u0443\u0449\u0438\u0445 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F: {count}",
    unrated: "\u0411\u0435\u0437 \u043E\u0446\u0435\u043D\u043A\u0438",
    value_on: "\u0412\u043A\u043B.",
    value_off: "\u0412\u044B\u043A\u043B.",
    fields_count: "\u041F\u043E\u043B\u0435\u0439: {count}",
    add_game_placeholder: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0438\u0433\u0440\u044B, slug \u0438\u043B\u0438 id"
  },
  tools: {
    pending_created: "\u0416\u0434\u0451\u0442 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F: {operation} \u0434\u043B\u044F {game}",
    write_done: "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E \u043D\u0430 Backloggd: {game}"
  },
  series: {
    empty: "\u0414\u0440\u0443\u0433\u0438\u0445 \u0438\u0433\u0440 \u0432 \u044D\u0442\u043E\u0439 \u0441\u0435\u0440\u0438\u0438 \u043D\u0435\u0442."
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
    storage_error: "Eklenti verileri okunamad\u0131 veya yaz\u0131lamad\u0131. Disk alan\u0131n\u0131, izinleri ve veri klas\xF6r\xFCn\xFC kontrol edin.",
    import_invalid: "\u0130\xE7e aktarma dosyas\u0131 ge\xE7erli bir JSON veya CSV de\u011Fil.",
    import_too_large: "\u0130\xE7e aktarma dosyas\u0131 \xE7ok b\xFCy\xFCk.",
    import_too_many: "\u0130\xE7e aktarmada \xE7ok fazla kay\u0131t var.",
    backup_not_found: "Bu yedek bulunamad\u0131.",
    trash_not_found: "Bu silinmi\u015F \xF6\u011Fe bulunamad\u0131.",
    notifications_unavailable: "Bildirimler bu Hermes kurulumunda kullan\u0131lam\u0131yor.",
    notifications_failed: "Bildirimler g\xF6nderilemedi veya planlanamad\u0131.",
    profiles_unavailable: "Hermes profilleri bu kurulumda kullan\u0131lam\u0131yor.",
    hermes_profile_not_found: "Bu Hermes profili mevcut de\u011Fil.",
    hermes_profile_exists: "Bu adda bir Hermes profili zaten var.",
    profile_create_failed: "Hermes profili olu\u015Fturulamad\u0131.",
    auth_required: "\xD6nce bir Backloggd oturumu ba\u011Flay\u0131n.",
    auth_expired: "Backloggd oturumunuzun s\xFCresi doldu. Yeniden ba\u011Flay\u0131n.",
    auth_invalid: "Backloggd oturumu do\u011Frulanamad\u0131.",
    auth_mismatch: "Bu bekleyen de\u011Fi\u015Fiklik ba\u015Fka bir Backloggd hesab\u0131na ait.",
    browser_unavailable: "Hermes taray\u0131c\u0131 eri\u015Fimi kullan\u0131lam\u0131yor. \xC7erezi elle yap\u0131\u015Ft\u0131r\u0131n.",
    browser_no_session: "Hermes taray\u0131c\u0131s\u0131nda Backloggd oturumu bulunamad\u0131.",
    log_missing: "Bu oyun i\xE7in Backloggd g\xFCnl\xFC\u011F\xFC yok.",
    write_failed: "De\u011Fi\u015Fiklik Backloggd'ye kaydedilemedi.",
    write_unconfirmed: "De\u011Fi\u015Fiklik Backloggd'ye ula\u015Fmam\u0131\u015F olabilir. Yeniden denemeden \xF6nce siteyi kontrol edin.",
    write_unsupported: "Bu de\u011Fi\u015Fiklik desteklenmiyor.",
    pending_not_found: "Bekleyen de\u011Fi\u015Fiklik bulunamad\u0131.",
    pending_conflict: "Bu bekleyen de\u011Fi\u015Fiklik zaten kararla\u015Ft\u0131r\u0131ld\u0131.",
    pending_expired: "Bu bekleyen de\u011Fi\u015Fikli\u011Fin s\xFCresi doldu."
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
    favorites: "Favoriler",
    dropped: "B\u0131rak\u0131lan"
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
    body: "Backloggd takma ad\u0131n\u0131z\u0131 veya profil ba\u011Flant\u0131n\u0131z\u0131 girin. Hi\xE7bir \u015Fey makinenizden \xE7\u0131kmaz \u2014 eklenti herkese a\xE7\u0131k profilinizi do\u011Frudan okur. Sitede de\u011Fi\u015Fiklik yapmak i\xE7in Ayarlar'dan bir Backloggd oturumu ba\u011Flay\u0131n.",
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
    view_grid: "Izgara",
    view_list: "Liste",
    error_title: "Kitapl\u0131\u011F\u0131n\u0131z y\xFCklenemedi",
    card_rating: "{value}/10",
    community: "Topluluk {value}/10",
    favorite: "Favori",
    cancel_sync: "E\u015Fitlemeyi iptal et",
    collection: "Koleksiyon",
    in_collection: "koleksiyonda",
    sections: "B\xF6l\xFCmler",
    now_playing: "\u015Eimdi oynuyorum",
    open_game: "A\xE7",
    favorites_count: "{count} favori",
    synced_short: "senkronize edildi {when}"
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
    no_meta: "Hen\xFCz topluluk verisi yok.",
    actions_title: "Backloggd eylemleri",
    actions_remove: "G\xFCnl\xFC\u011F\xFC kald\u0131r",
    actions_remove_body: "Bu, bu oyunun t\xFCm Backloggd g\xFCnl\xFCklerini ve oturumlar\u0131n\u0131 siler."
  },
  stats: {
    placeholder_title: "\u0130statistikler yolda",
    placeholder_body: "Grafikler ve \xF6ne \xE7\u0131kanlar sonraki bir ad\u0131mda geliyor.",
    total: "Oyunlar",
    rated: "Puanlanan",
    unrated: "Puanlanmayan",
    unrated_count: "{count} puanlanmayan",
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
    all_hidden: "T\xFCm istatistik kartlar\u0131 gizli. Baz\u0131lar\u0131n\u0131 Ayarlar \u2192 \u0130statistikler b\xF6l\xFCm\xFCnden yeniden a\xE7\u0131n.",
    history: "Ge\xE7mi\u015F",
    budget: "Zaman b\xFCt\xE7esi",
    budget_backlog: "Biriktirilenler",
    budget_wishlist: "\u0130stek listesi",
    budget_completed: "Tamamlananlar",
    budget_hours: "{hours} sa",
    budget_games: "{count} oyun",
    budget_coverage: "How Long To Beat verileri: {total} oyundan {covered} tanesi",
    history_empty: "Ge\xE7mi\u015F birka\xE7 senkrondan sonra g\xF6r\xFCn\xFCr.",
    history_added: "Eklenenler",
    history_completed: "Tamamlananlar",
    history_dropped: "B\u0131rak\u0131lanlar",
    history_rating: "Puan de\u011Fi\u015Fti",
    history_snapshots: "Senkronlar",
    insight_backlog_grew: "Biriktirilenler {count} artt\u0131",
    insight_backlog_shrank: "Biriktirilenler {count} azald\u0131",
    insight_completed_more: "{count} tane daha tamamland\u0131",
    insight_rating_up: "Ortalama puan {value} artt\u0131",
    insight_rating_down: "Ortalama puan {value} d\xFC\u015Ft\xFC"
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
    max_pages: "Senkronizasyon ba\u015F\u0131na en fazla liste sayfas\u0131",
    notifications: "Bildirimler",
    notify_enabled: "Hermes \xFCzerinden \xF6zet g\xF6nder",
    notify_time: "G\xF6nderim saati",
    notify_schedule: "Zamanlama",
    notify_daily: "G\xFCnl\xFCk",
    notify_weekly: "Haftal\u0131k",
    notify_weekday: "Haftan\u0131n g\xFCn\xFC",
    notify_target: "Teslim hedefi",
    notify_home: "Yap\u0131land\u0131r\u0131lm\u0131\u015F ana kanal",
    notify_suggestions: "Ne oynanmal\u0131 \xF6nerilerini ekle",
    notify_stale: "K\xFCt\xFCphane eskiyse uyar",
    notify_preview: "Bug\xFCn\xFCn \xF6zeti \xF6nizlemesi",
    notify_preview_empty: "Bug\xFCn g\xF6nderilecek bir \u015Fey yok.",
    notify_test: "Test mesaj\u0131 g\xF6nder",
    notify_test_sent: "Test mesaj\u0131 g\xF6nderildi.",
    notify_active: "Etkin",
    notify_off: "Kapal\u0131",
    export_ics: "\u0130stek listesi .ics",
    import_title: "K\xFCt\xFCphaneyi i\xE7e aktar",
    import_hint: "D\u0131\u015Fa aktar\u0131lan JSON veya CSV\u2019yi yap\u0131\u015Ft\u0131r\u0131n. \xD6nce \xF6nizleyin, sonra uygulay\u0131n.",
    import_placeholder: "K\xFCt\xFCphane JSON veya CSV\u2019sini yap\u0131\u015Ft\u0131r\u0131n\u2026",
    import_merge: "Birle\u015Ftir",
    import_replace: "De\u011Fi\u015Ftir",
    import_preview: "\xD6nizle",
    import_apply: "\u0130\xE7e aktarmay\u0131 uygula",
    import_cancel: "\u0130ptal",
    import_done: "\u0130\xE7e aktarma uyguland\u0131.",
    import_summary: "Olu\u015Ftur {created}, g\xFCncelle {updated}, atlanan {skipped}",
    import_errors: "Sorunlu kay\u0131tlar",
    backups: "Yedekler",
    backups_empty: "Hen\xFCz yedek yok.",
    backup_restore: "Geri y\xFCkle",
    backup_delete: "Sil",
    trash: "Yak\u0131n zamanda silinen ki\u015Fisel veriler",
    trash_empty: "Hen\xFCz silinen bir \u015Fey yok.",
    trash_restore: "Geri y\xFCkle",
    trash_delete: "Kal\u0131c\u0131 olarak sil",
    corrupt_files: "Karantinaya al\u0131nan dosyalar",
    profile: "Profil",
    profile_librarian: "K\xFCt\xFCphaneci profili",
    profile_linked: "Ba\u011Fl\u0131",
    profile_not_linked: "Ba\u011Fl\u0131 de\u011Fil",
    profile_none: "Hen\xFCz ba\u011Fl\u0131 bir k\xFCt\xFCphaneci profili yok.",
    profile_create: "Backloggd olu\u015Ftur",
    profile_create_hint: "Backloggd rol\xFC, belle\u011Fi ve simgesiyle Hermes \xABbackloggd\xBB profilini olu\u015Fturur ve mevcut kitapl\u0131k verilerini kopyalar.",
    profile_create_exists: "\xABbackloggd\xBB profili zaten var. A\u015Fa\u011F\u0131daki listeden ba\u011Flay\u0131n.",
    profile_link_existing: "Ba\u011Flamak i\xE7in mevcut bir Hermes profili se\xE7in.",
    profile_link: "Ba\u011Fla",
    profile_select: "Profil",
    profile_apply_on_link: "Backloggd rol\xFCn\xFC, belle\u011Fini ve simgesini de uygula",
    profile_apply_hint: "Mevcut SOUL.md, bellek, profil meta verileri ve avatar \xF6nce yedeklenir.",
    profile_apply: "Backloggd rol\xFCn\xFC uygula",
    profile_unlink: "Ba\u011Flant\u0131y\u0131 kald\u0131r",
    profile_persona_applied: "Rol uyguland\u0131",
    profile_persona_missing: "Rol uygulanmad\u0131",
    profile_plugin_missing: "Backloggd eklentisi bu profilde y\xFCkl\xFC de\u011Fil.",
    profile_current: "ge\xE7erli",
    profile_default: "varsay\u0131lan",
    profile_created: "\xAB{profile}\xBB profili olu\u015Fturuldu.",
    profile_linked_notice: "\xAB{profile}\xBB profili ba\u011Fland\u0131.",
    profile_unlinked: "Ba\u011Flant\u0131 kald\u0131r\u0131ld\u0131.",
    profile_applied_notice: "Backloggd rol\xFC uyguland\u0131.",
    profile_confirm_apply: "Backloggd rol\xFC \xAB{profile}\xBB profiline uygulans\u0131n m\u0131?",
    profile_confirm_apply_body: "SOUL.md de\u011Fi\u015Ftirilecek ve bellek girdileri birle\u015Ftirilecek. Mevcut dosyalar \xF6nce yedeklenir.",
    profile_confirm_unlink: "\xAB{profile}\xBB ba\u011Flant\u0131s\u0131 kald\u0131r\u0131ls\u0131n m\u0131?",
    profile_confirm_unlink_body: "Profil dosyalar\u0131 de\u011Fi\u015Fmeden kal\u0131r.",
    profile_warnings: "Bellek dolu oldu\u011Fu i\xE7in {count} bellek girdisi atland\u0131.",
    connection_title: "Backloggd ba\u011Flant\u0131s\u0131",
    connection_connected: "Ba\u011Fl\u0131 hesap",
    connection_disconnected: "Ba\u011Fl\u0131 de\u011Fil",
    connection_source_browser: "Hermes taray\u0131c\u0131s\u0131",
    connection_source_manual: "\xC7erez",
    connection_browser_button: "Hermes taray\u0131c\u0131s\u0131ndan ba\u011Flan",
    connection_manual_label: "Oturum \xE7erezi",
    connection_manual_placeholder: "backloggd.com Cookie ba\u015Fl\u0131\u011F\u0131n\u0131 yap\u0131\u015Ft\u0131r\u0131n",
    connection_manual_button: "Ba\u011Flan",
    connection_disconnect: "Ba\u011Flant\u0131y\u0131 kes",
    connection_disconnect_body: "Eklenti kay\u0131tl\u0131 Backloggd oturumunu unutur. Kitapl\u0131\u011F\u0131n\u0131z diskte kal\u0131r.",
    connection_confirm_bots: "Bot de\u011Fi\u015Fikliklerini onayla",
    connection_confirm_bots_body: "Bir bot Backloggd g\xFCnl\xFC\u011F\xFC eklemeden, d\xFCzenlemeden veya kald\u0131rmadan \xF6nce onay isteyin.",
    pending_title: "Bekleyen de\u011Fi\u015Fiklikler",
    pending_empty: "Bekleyen de\u011Fi\u015Fiklik yok.",
    pending_approve: "Onayla",
    pending_reject: "Reddet",
    pending_expires: "S\xFCre biti\u015Fi: {when}",
    pending_status_pending: "Onay bekliyor",
    pending_status_done: "Uyguland\u0131",
    pending_status_rejected: "Reddedildi",
    pending_status_failed: "Ba\u015Far\u0131s\u0131z",
    pending_status_expired: "S\xFCresi doldu",
    connection_last_validated: "Son kontrol",
    backup_restore_body: "Bu yedek geri y\xFCklensin mi? Mevcut kitapl\u0131k de\u011Fi\u015Ftirilecek.",
    backup_delete_body: "Bu yedek kal\u0131c\u0131 olarak silinsin mi?",
    trash_restore_body: "Bu kay\u0131t geri y\xFCklensin mi? Daha yeni ki\u015Fisel verilerin yerine ge\xE7er.",
    trash_delete_body: "Bu kay\u0131t kal\u0131c\u0131 olarak silinsin mi?"
  },
  a11y: {
    loading: "Oyunlar y\xFCkleniyor",
    filters: "Kitapl\u0131k filtreleri"
  },
  nav: {
    games: "Backloggd"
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
    series: "Seri",
    personal: "Ki\u015Fisel"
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
    go_to: "Ekran g\xF6r\xFCnt\xFCs\xFC {index}",
    zoom_in: "Yak\u0131nla\u015Ft\u0131r",
    zoom_out: "Uzakla\u015Ft\u0131r"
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
  },
  notify: {
    test: "Backloggd\u2019den test mesaj\u0131. \xD6zetiniz planlanan saatte gelecek.",
    stale: "K\xFCt\xFCphane en son {when} tarihinde e\u015Fitlendi. G\xFCncel \xF6neriler i\xE7in /games sync \xE7al\u0131\u015Ft\u0131r\u0131n."
  },
  personal: {
    note: "\xD6zel not",
    note_placeholder: "Bu oyun hakk\u0131nda notlar\u2026",
    tags: "Etiketler",
    tags_placeholder: "huzurlu, roguelike, tekrar",
    queue: "Oyun s\u0131ramda",
    completed: "Tamamlanma tarihi",
    save: "Kaydet",
    delete: "Temizle",
    open: "Ki\u015Fisel notlar",
    description: "\xD6zel notlar, etiketler, kuyruk ve tamamlanma tarihi bu cihazda kal\u0131r."
  },
  writes: {
    op_add: "Kitapl\u0131\u011Fa ekle",
    op_status: "Durumu de\u011Fi\u015Ftir",
    op_rate: "Puan ver",
    op_favorite: "Favoriyi de\u011Fi\u015Ftir",
    op_fields: "G\xFCnl\xFC\u011F\xFC d\xFCzenle",
    op_remove: "Backloggd'den kald\u0131r",
    label_status: "Durum",
    label_rating: "Puan",
    label_favorite: "Favori",
    label_review: "\u0130nceleme",
    label_spoilers: "\u0130nceleme spoiler i\xE7eriyor",
    label_start_date: "Ba\u015Flang\u0131\xE7 tarihi",
    label_finish_date: "Biti\u015F tarihi",
    label_platform: "Platform",
    label_hours: "Saat",
    label_minutes: "Dakika",
    save: "Kaydet",
    saved: "Backloggd'ye kaydedildi",
    failed: "Backloggd'ye kaydedilemedi",
    remove: "Kald\u0131r",
    remove_body: "Bu, oyunun Backloggd g\xFCnl\xFC\u011F\xFCn\xFC kald\u0131r\u0131r.",
    pending_banner: "Onay bekleyen {count} de\u011Fi\u015Fiklik",
    unrated: "Puan yok",
    value_on: "A\xE7\u0131k",
    value_off: "Kapal\u0131",
    fields_count: "{count} alan",
    add_game_placeholder: "Oyun ad\u0131, slug veya id"
  },
  tools: {
    pending_created: "Onay bekliyor: {game} i\xE7in {operation}",
    write_done: "{game} Backloggd'de g\xFCncellendi"
  },
  series: {
    empty: "Bu seride ba\u015Fka oyun yok."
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
    storage_error: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u0438 \u0430\u0431\u043E \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u0438 \u0434\u0430\u043D\u0456 \u043F\u043B\u0430\u0433\u0456\u043D\u0430. \u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0432\u0456\u043B\u044C\u043D\u0435 \u043C\u0456\u0441\u0446\u0435, \u043F\u0440\u0430\u0432\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u0443 \u0442\u0430 \u043F\u0430\u043F\u043A\u0443 \u0434\u0430\u043D\u0438\u0445.",
    import_invalid: "\u0424\u0430\u0439\u043B \u0456\u043C\u043F\u043E\u0440\u0442\u0443 \u043D\u0435 \u0454 \u043A\u043E\u0440\u0435\u043A\u0442\u043D\u0438\u043C JSON \u0430\u0431\u043E CSV.",
    import_too_large: "\u0424\u0430\u0439\u043B \u0456\u043C\u043F\u043E\u0440\u0442\u0443 \u0437\u0430\u0432\u0435\u043B\u0438\u043A\u0438\u0439.",
    import_too_many: "\u0412 \u0456\u043C\u043F\u043E\u0440\u0442\u0456 \u0437\u0430\u043D\u0430\u0434\u0442\u043E \u0431\u0430\u0433\u0430\u0442\u043E \u0437\u0430\u043F\u0438\u0441\u0456\u0432.",
    backup_not_found: "\u0422\u0430\u043A\u043E\u0457 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u043E\u0457 \u043A\u043E\u043F\u0456\u0457 \u043D\u0435\u043C\u0430\u0454.",
    trash_not_found: "\u0422\u0430\u043A\u043E\u0433\u043E \u0432\u0438\u0434\u0430\u043B\u0435\u043D\u043E\u0433\u043E \u0435\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u043D\u0435\u043C\u0430\u0454.",
    notifications_unavailable: "\u0421\u043F\u043E\u0432\u0456\u0449\u0435\u043D\u043D\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0456 \u0432 \u0446\u0456\u0439 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0446\u0456 Hermes.",
    notifications_failed: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438 \u0430\u0431\u043E \u0437\u0430\u043F\u043B\u0430\u043D\u0443\u0432\u0430\u0442\u0438 \u0441\u043F\u043E\u0432\u0456\u0449\u0435\u043D\u043D\u044F.",
    profiles_unavailable: "\u041F\u0440\u043E\u0444\u0456\u043B\u0456 Hermes \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0456 \u0432 \u0446\u0456\u0439 \u0456\u043D\u0441\u0442\u0430\u043B\u044F\u0446\u0456\u0457.",
    hermes_profile_not_found: "\u0422\u0430\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u0444\u0456\u043B\u044E Hermes \u043D\u0435 \u0456\u0441\u043D\u0443\u0454.",
    hermes_profile_exists: "\u041F\u0440\u043E\u0444\u0456\u043B\u044C Hermes \u0437 \u0442\u0430\u043A\u0438\u043C \u0456\u043C'\u044F\u043C \u0443\u0436\u0435 \u0456\u0441\u043D\u0443\u0454.",
    profile_create_failed: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0441\u0442\u0432\u043E\u0440\u0438\u0442\u0438 \u043F\u0440\u043E\u0444\u0456\u043B\u044C Hermes.",
    auth_required: "\u0421\u043F\u043E\u0447\u0430\u0442\u043A\u0443 \u043F\u0456\u0434\u043A\u043B\u044E\u0447\u0456\u0442\u044C \u0441\u0435\u0441\u0456\u044E Backloggd.",
    auth_expired: "\u0421\u0435\u0441\u0456\u044F Backloggd \u0437\u0430\u043A\u0456\u043D\u0447\u0438\u043B\u0430\u0441\u044F. \u041F\u0456\u0434\u043A\u043B\u044E\u0447\u0456\u0442\u044C \u0457\u0457 \u0437\u043D\u043E\u0432\u0443.",
    auth_invalid: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u0438\u0442\u0438 \u0441\u0435\u0441\u0456\u044E Backloggd.",
    auth_mismatch: "\u0426\u044F \u0432\u0456\u0434\u043A\u043B\u0430\u0434\u0435\u043D\u0430 \u0437\u043C\u0456\u043D\u0430 \u043D\u0430\u043B\u0435\u0436\u0438\u0442\u044C \u0434\u043E \u0456\u043D\u0448\u043E\u0433\u043E \u0430\u043A\u0430\u0443\u043D\u0442\u0430 Backloggd.",
    browser_unavailable: "\u0414\u043E\u0441\u0442\u0443\u043F \u0434\u043E \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 Hermes \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439. \u0412\u0441\u0442\u0430\u0432\u0442\u0435 cookie \u0432\u0440\u0443\u0447\u043D\u0443.",
    browser_no_session: "\u0423 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0456 Hermes \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E \u0441\u0435\u0441\u0456\u044E Backloggd.",
    log_missing: "\u0414\u043B\u044F \u0446\u0456\u0454\u0457 \u0433\u0440\u0438 \u043D\u0435\u043C\u0430\u0454 \u043B\u043E\u0433\u0443 \u043D\u0430 Backloggd.",
    write_failed: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0431\u0435\u0440\u0435\u0433\u0442\u0438 \u0437\u043C\u0456\u043D\u0443 \u043D\u0430 Backloggd.",
    write_unconfirmed: "\u0417\u043C\u0456\u043D\u0430 \u043C\u043E\u0433\u043B\u0430 \u043D\u0435 \u0434\u0456\u0439\u0442\u0438 \u0434\u043E Backloggd. \u041F\u0435\u0440\u0435\u0432\u0456\u0440\u0442\u0435 \u0441\u0430\u0439\u0442 \u043F\u0435\u0440\u0435\u0434 \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u043D\u044F\u043C.",
    write_unsupported: "\u0426\u044F \u0437\u043C\u0456\u043D\u0430 \u043D\u0435 \u043F\u0456\u0434\u0442\u0440\u0438\u043C\u0443\u0454\u0442\u044C\u0441\u044F.",
    pending_not_found: "\u0412\u0456\u0434\u043A\u043B\u0430\u0434\u0435\u043D\u0443 \u0437\u043C\u0456\u043D\u0443 \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E.",
    pending_conflict: "\u0426\u044E \u0432\u0456\u0434\u043A\u043B\u0430\u0434\u0435\u043D\u0443 \u0437\u043C\u0456\u043D\u0443 \u0432\u0436\u0435 \u043E\u0431\u0440\u043E\u0431\u043B\u0435\u043D\u043E.",
    pending_expired: "\u0422\u0435\u0440\u043C\u0456\u043D \u0432\u0456\u0434\u043A\u043B\u0430\u0434\u0435\u043D\u043E\u0457 \u0437\u043C\u0456\u043D\u0438 \u043C\u0438\u043D\u0443\u0432."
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
    favorites: "\u041E\u0431\u0440\u0430\u043D\u0435",
    dropped: "\u041F\u043E\u043A\u0438\u043D\u0443\u0442\u043E"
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
    body: "\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u0441\u0432\u0456\u0439 \u043D\u0456\u043A \u0443 Backloggd \u0430\u0431\u043E \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F \u043D\u0430 \u043F\u0440\u043E\u0444\u0456\u043B\u044C. \u041D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u0437\u0430\u043B\u0438\u0448\u0430\u0454 \u0432\u0430\u0448 \u043A\u043E\u043C\u043F'\u044E\u0442\u0435\u0440 \u2014 \u043F\u043B\u0430\u0433\u0456\u043D \u0447\u0438\u0442\u0430\u0454 \u0432\u0430\u0448 \u043F\u0443\u0431\u043B\u0456\u0447\u043D\u0438\u0439 \u043F\u0440\u043E\u0444\u0456\u043B\u044C \u043D\u0430\u043F\u0440\u044F\u043C\u0443. \u041F\u0456\u0434\u043A\u043B\u044E\u0447\u0456\u0442\u044C \u0441\u0435\u0441\u0456\u044E Backloggd \u0443 \u043D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F\u0445, \u0449\u043E\u0431 \u0437\u043C\u0456\u043D\u044E\u0432\u0430\u0442\u0438 \u0434\u0430\u043D\u0456 \u043D\u0430 \u0441\u0430\u0439\u0442\u0456.",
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
    view_grid: "\u0421\u0456\u0442\u043A\u0430",
    view_list: "\u0421\u043F\u0438\u0441\u043E\u043A",
    error_title: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0443",
    card_rating: "{value} \u0437 10",
    community: "{value}/10 \u0443 \u0441\u043F\u0456\u043B\u044C\u043D\u043E\u0442\u0456",
    favorite: "\u041E\u0431\u0440\u0430\u043D\u0435",
    cancel_sync: "\u0421\u043A\u0430\u0441\u0443\u0432\u0430\u0442\u0438 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044E",
    collection: "\u041A\u043E\u043B\u0435\u043A\u0446\u0456\u044F",
    in_collection: "\u0443 \u043A\u043E\u043B\u0435\u043A\u0446\u0456\u0457",
    sections: "\u0420\u043E\u0437\u0434\u0456\u043B\u0438",
    now_playing: "\u0417\u0430\u0440\u0430\u0437 \u0433\u0440\u0430\u044E",
    open_game: "\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438",
    favorites_count: "{count} \u0432 \u043E\u0431\u0440\u0430\u043D\u043E\u043C\u0443",
    synced_short: "\u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u043E\u0432\u0430\u043D\u043E {when}"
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
    no_meta: "\u0414\u0430\u043D\u0438\u0445 \u0441\u043F\u0456\u043B\u044C\u043D\u043E\u0442\u0438 \u0449\u0435 \u043D\u0435\u043C\u0430\u0454.",
    actions_title: "\u0414\u0456\u0457 Backloggd",
    actions_remove: "\u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438 \u043B\u043E\u0433",
    actions_remove_body: "\u0426\u0435 \u0432\u0438\u0434\u0430\u043B\u0438\u0442\u044C \u0443\u0441\u0456 \u043B\u043E\u0433\u0438 \u0442\u0430 \u0436\u0443\u0440\u043D\u0430\u043B\u044C\u043D\u0456 \u0441\u0435\u0441\u0456\u0457 \u0446\u0456\u0454\u0457 \u0433\u0440\u0438 \u043D\u0430 Backloggd."
  },
  stats: {
    placeholder_title: "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0441\u043A\u043E\u0440\u043E \u0437'\u044F\u0432\u0438\u0442\u044C\u0441\u044F",
    placeholder_body: "\u0413\u0440\u0430\u0444\u0456\u043A\u0438 \u0439 \u0434\u043E\u0431\u0456\u0440\u043A\u0438 \u0437'\u044F\u0432\u043B\u044F\u0442\u044C\u0441\u044F \u043D\u0430 \u043F\u0456\u0437\u043D\u0456\u0448\u043E\u043C\u0443 \u043A\u0440\u043E\u0446\u0456.",
    total: "\u0406\u0433\u0440\u0438",
    rated: "\u0417 \u043E\u0446\u0456\u043D\u043A\u043E\u044E",
    unrated: "\u0411\u0435\u0437 \u043E\u0446\u0456\u043D\u043A\u0438",
    unrated_count: "{count} \u0431\u0435\u0437 \u043E\u0446\u0456\u043D\u043A\u0438",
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
    all_hidden: "\u0423\u0441\u0456 \u043A\u0430\u0440\u0442\u043A\u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438 \u043F\u0440\u0438\u0445\u043E\u0432\u0430\u043D\u043E. \u0423\u0432\u0456\u043C\u043A\u043D\u0456\u0442\u044C \u0434\u0435\u044F\u043A\u0456 \u0432 \xAB\u041D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F \u2192 \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430\xBB.",
    history: "\u0406\u0441\u0442\u043E\u0440\u0456\u044F",
    budget: "\u0411\u044E\u0434\u0436\u0435\u0442 \u0447\u0430\u0441\u0443",
    budget_backlog: "\u0411\u0435\u043A\u043B\u043E\u0433",
    budget_wishlist: "\u0421\u043F\u0438\u0441\u043E\u043A \u0431\u0430\u0436\u0430\u043D\u044C",
    budget_completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    budget_hours: "{hours} \u0433\u043E\u0434",
    budget_games: "{count} \u0456\u0433\u043E\u0440",
    budget_coverage: "\u0414\u0430\u043D\u0456 How Long To Beat \u0434\u043B\u044F {covered} \u0437 {total} \u0456\u0433\u043E\u0440",
    history_empty: "\u0406\u0441\u0442\u043E\u0440\u0456\u044F \u0437\u2019\u044F\u0432\u0438\u0442\u044C\u0441\u044F \u043F\u0456\u0441\u043B\u044F \u043A\u0456\u043B\u044C\u043A\u043E\u0445 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u0439.",
    history_added: "\u0414\u043E\u0434\u0430\u043D\u043E",
    history_completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    history_dropped: "\u041F\u043E\u043A\u0438\u043D\u0443\u0442\u043E",
    history_rating: "\u041E\u0446\u0456\u043D\u043A\u0430 \u0437\u043C\u0456\u043D\u0438\u043B\u0430\u0441\u044F",
    history_snapshots: "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u0457",
    insight_backlog_grew: "\u0411\u0435\u043A\u043B\u043E\u0433 \u0437\u0440\u0456\u0441 \u043D\u0430 {count}",
    insight_backlog_shrank: "\u0411\u0435\u043A\u043B\u043E\u0433 \u0437\u043C\u0435\u043D\u0448\u0438\u0432\u0441\u044F \u043D\u0430 {count}",
    insight_completed_more: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E \u0449\u0435 {count}",
    insight_rating_up: "\u0421\u0435\u0440\u0435\u0434\u043D\u044F \u043E\u0446\u0456\u043D\u043A\u0430 \u0437\u0440\u043E\u0441\u043B\u0430 \u043D\u0430 {value}",
    insight_rating_down: "\u0421\u0435\u0440\u0435\u0434\u043D\u044F \u043E\u0446\u0456\u043D\u043A\u0430 \u0432\u043F\u0430\u043B\u0430 \u043D\u0430 {value}"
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
    max_pages: "\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C \u0441\u0442\u043E\u0440\u0456\u043D\u043E\u043A \u0441\u043F\u0438\u0441\u043A\u0443 \u0437\u0430 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u0430\u0446\u0456\u044E",
    notifications: "\u0421\u043F\u043E\u0432\u0456\u0449\u0435\u043D\u043D\u044F",
    notify_enabled: "\u041D\u0430\u0434\u0441\u0438\u043B\u0430\u0442\u0438 \u0434\u0430\u0439\u0434\u0436\u0435\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 Hermes",
    notify_time: "\u0427\u0430\u0441 \u043D\u0430\u0434\u0441\u0438\u043B\u0430\u043D\u043D\u044F",
    notify_schedule: "\u0420\u043E\u0437\u043A\u043B\u0430\u0434",
    notify_daily: "\u0429\u043E\u0434\u043D\u044F",
    notify_weekly: "\u0429\u043E\u0442\u0438\u0436\u043D\u044F",
    notify_weekday: "\u0414\u0435\u043D\u044C \u0442\u0438\u0436\u043D\u044F",
    notify_target: "\u041A\u0443\u0434\u0438 \u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0442\u0438",
    notify_home: "\u041D\u0430\u043B\u0430\u0448\u0442\u043E\u0432\u0430\u043D\u0438\u0439 \u0434\u043E\u043C\u0430\u0448\u043D\u0456\u0439 \u043A\u0430\u043D\u0430\u043B",
    notify_suggestions: "\u0414\u043E\u0434\u0430\u0432\u0430\u0442\u0438 \u043F\u0456\u0434\u0431\u0456\u0440\u043A\u0443 \xAB\u0443 \u0449\u043E \u043F\u043E\u0433\u0440\u0430\u0442\u0438\xBB",
    notify_stale: "\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u0436\u0430\u0442\u0438 \u043F\u0440\u043E \u0437\u0430\u0441\u0442\u0430\u0440\u0456\u043B\u0443 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0443",
    notify_preview: "\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u0456\u0439 \u043F\u0435\u0440\u0435\u0433\u043B\u044F\u0434 \u0434\u0430\u0439\u0434\u0436\u0435\u0441\u0442\u0443 \u043D\u0430 \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456",
    notify_preview_empty: "\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456 \u043D\u0430\u0434\u0441\u0438\u043B\u0430\u0442\u0438 \u043D\u0456\u0447\u043E\u0433\u043E.",
    notify_test: "\u041D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438 \u0442\u0435\u0441\u0442\u043E\u0432\u0435 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F",
    notify_test_sent: "\u0422\u0435\u0441\u0442\u043E\u0432\u0435 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F \u043D\u0430\u0434\u0456\u0441\u043B\u0430\u043D\u043E.",
    notify_active: "\u0410\u043A\u0442\u0438\u0432\u043D\u043E",
    notify_off: "\u0412\u0438\u043C\u043A.",
    export_ics: "\u0421\u043F\u0438\u0441\u043E\u043A \u0431\u0430\u0436\u0430\u043D\u044C .ics",
    import_title: "\u0406\u043C\u043F\u043E\u0440\u0442 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0438",
    import_hint: "\u0412\u0441\u0442\u0430\u0432\u0442\u0435 \u0435\u043A\u0441\u043F\u043E\u0440\u0442\u043E\u0432\u0430\u043D\u0438\u0439 JSON \u0430\u0431\u043E CSV. \u0421\u043F\u043E\u0447\u0430\u0442\u043A\u0443 \u043F\u0435\u0440\u0435\u0433\u043B\u044F\u0434, \u043F\u043E\u0442\u0456\u043C \u0437\u0430\u0441\u0442\u043E\u0441\u0443\u0432\u0430\u043D\u043D\u044F.",
    import_placeholder: "\u0412\u0441\u0442\u0430\u0432\u0442\u0435 JSON \u0430\u0431\u043E CSV \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0438\u2026",
    import_merge: "\u041E\u0431\u2019\u0454\u0434\u043D\u0430\u0442\u0438",
    import_replace: "\u0417\u0430\u043C\u0456\u043D\u0438\u0442\u0438",
    import_preview: "\u041F\u0435\u0440\u0435\u0433\u043B\u044F\u0434",
    import_apply: "\u0417\u0430\u0441\u0442\u043E\u0441\u0443\u0432\u0430\u0442\u0438 \u0456\u043C\u043F\u043E\u0440\u0442",
    import_cancel: "\u0421\u043A\u0430\u0441\u0443\u0432\u0430\u0442\u0438",
    import_done: "\u0406\u043C\u043F\u043E\u0440\u0442 \u0437\u0430\u0441\u0442\u043E\u0441\u043E\u0432\u0430\u043D\u043E.",
    import_summary: "\u0421\u0442\u0432\u043E\u0440\u0435\u043D\u043E {created}, \u043E\u043D\u043E\u0432\u043B\u0435\u043D\u043E {updated}, \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E {skipped}",
    import_errors: "\u0417\u0430\u043F\u0438\u0441\u0438 \u0437 \u043F\u043E\u043C\u0438\u043B\u043A\u0430\u043C\u0438",
    backups: "\u0420\u0435\u0437\u0435\u0440\u0432\u043D\u0456 \u043A\u043E\u043F\u0456\u0457",
    backups_empty: "\u0420\u0435\u0437\u0435\u0440\u0432\u043D\u0438\u0445 \u043A\u043E\u043F\u0456\u0439 \u0449\u0435 \u043D\u0435\u043C\u0430\u0454.",
    backup_restore: "\u0412\u0456\u0434\u043D\u043E\u0432\u0438\u0442\u0438",
    backup_delete: "\u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438",
    trash: "\u041D\u0435\u0449\u043E\u0434\u0430\u0432\u043D\u043E \u0432\u0438\u0434\u0430\u043B\u0435\u043D\u0456 \u043E\u0441\u043E\u0431\u0438\u0441\u0442\u0456 \u0434\u0430\u043D\u0456",
    trash_empty: "\u0429\u0435 \u043D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u0432\u0438\u0434\u0430\u043B\u0435\u043D\u043E.",
    trash_restore: "\u0412\u0456\u0434\u043D\u043E\u0432\u0438\u0442\u0438",
    trash_delete: "\u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438 \u043D\u0430\u0437\u0430\u0432\u0436\u0434\u0438",
    corrupt_files: "\u041A\u0430\u0440\u0430\u043D\u0442\u0438\u043D\u043D\u0456 \u0444\u0430\u0439\u043B\u0438",
    profile: "\u041F\u0440\u043E\u0444\u0456\u043B\u044C",
    profile_librarian: "\u041F\u0440\u043E\u0444\u0456\u043B\u044C-\u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0430\u0440",
    profile_linked: "\u041F\u0440\u0438\u0432'\u044F\u0437\u0430\u043D\u043E",
    profile_not_linked: "\u041D\u0435 \u043F\u0440\u0438\u0432'\u044F\u0437\u0430\u043D\u043E",
    profile_none: "\u041F\u0440\u043E\u0444\u0456\u043B\u044C-\u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0430\u0440 \u0449\u0435 \u043D\u0435 \u043F\u0440\u0438\u0432'\u044F\u0437\u0430\u043D\u043E.",
    profile_create: "\u0421\u0442\u0432\u043E\u0440\u0438\u0442\u0438 Backloggd",
    profile_create_hint: "\u0421\u0442\u0432\u043E\u0440\u044E\u0454 \u043F\u0440\u043E\u0444\u0456\u043B\u044C Hermes \xABbackloggd\xBB \u0456\u0437 \u0440\u043E\u043B\u043B\u044E, \u043F\u0430\u043C'\u044F\u0442\u0442\u044E \u0442\u0430 \u0456\u043A\u043E\u043D\u043A\u043E\u044E Backloggd \u0456 \u043A\u043E\u043F\u0456\u044E\u0454 \u043F\u043E\u0442\u043E\u0447\u043D\u0456 \u0434\u0430\u043D\u0456 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0438.",
    profile_create_exists: "\u041F\u0440\u043E\u0444\u0456\u043B\u044C \xABbackloggd\xBB \u0443\u0436\u0435 \u0456\u0441\u043D\u0443\u0454. \u041F\u0440\u0438\u0432'\u044F\u0436\u0438 \u0439\u043E\u0433\u043E \u0437\u0456 \u0441\u043F\u0438\u0441\u043A\u0443 \u043D\u0438\u0436\u0447\u0435.",
    profile_link_existing: "\u0412\u0438\u0431\u0435\u0440\u0456\u0442\u044C \u043D\u0430\u044F\u0432\u043D\u0438\u0439 \u043F\u0440\u043E\u0444\u0456\u043B\u044C Hermes \u0434\u043B\u044F \u043F\u0440\u0438\u0432'\u044F\u0437\u043A\u0438.",
    profile_link: "\u041F\u0440\u0438\u0432'\u044F\u0437\u0430\u0442\u0438",
    profile_select: "\u041F\u0440\u043E\u0444\u0456\u043B\u044C",
    profile_apply_on_link: "\u0422\u0430\u043A\u043E\u0436 \u0437\u0430\u0441\u0442\u043E\u0441\u0443\u0432\u0430\u0442\u0438 \u0440\u043E\u043B\u044C, \u043F\u0430\u043C'\u044F\u0442\u044C \u0442\u0430 \u0456\u043A\u043E\u043D\u043A\u0443 Backloggd",
    profile_apply_hint: "\u041D\u0430\u044F\u0432\u043D\u0456 SOUL.md, \u043F\u0430\u043C'\u044F\u0442\u044C, \u043C\u0435\u0442\u0430\u0434\u0430\u043D\u0456 \u043F\u0440\u043E\u0444\u0456\u043B\u044E \u0442\u0430 \u0430\u0432\u0430\u0442\u0430\u0440 \u0441\u043F\u0435\u0440\u0448\u0443 \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u044E\u0442\u044C\u0441\u044F \u0432 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0443 \u043A\u043E\u043F\u0456\u044E.",
    profile_apply: "\u0417\u0430\u0441\u0442\u043E\u0441\u0443\u0432\u0430\u0442\u0438 \u0440\u043E\u043B\u044C Backloggd",
    profile_unlink: "\u0412\u0456\u0434\u0432'\u044F\u0437\u0430\u0442\u0438",
    profile_persona_applied: "\u0420\u043E\u043B\u044C \u0437\u0430\u0441\u0442\u043E\u0441\u043E\u0432\u0430\u043D\u043E",
    profile_persona_missing: "\u0420\u043E\u043B\u044C \u043D\u0435 \u0437\u0430\u0441\u0442\u043E\u0441\u043E\u0432\u0430\u043D\u043E",
    profile_plugin_missing: "\u041F\u043B\u0430\u0433\u0456\u043D Backloggd \u043D\u0435 \u0432\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E \u0432 \u0446\u044C\u043E\u043C\u0443 \u043F\u0440\u043E\u0444\u0456\u043B\u0456.",
    profile_current: "\u043F\u043E\u0442\u043E\u0447\u043D\u0438\u0439",
    profile_default: "\u0437\u0430 \u0437\u0430\u043C\u043E\u0432\u0447\u0443\u0432\u0430\u043D\u043D\u044F\u043C",
    profile_created: "\u041F\u0440\u043E\u0444\u0456\u043B\u044C \xAB{profile}\xBB \u0441\u0442\u0432\u043E\u0440\u0435\u043D\u043E.",
    profile_linked_notice: "\u041F\u0440\u043E\u0444\u0456\u043B\u044C \xAB{profile}\xBB \u043F\u0440\u0438\u0432'\u044F\u0437\u0430\u043D\u043E.",
    profile_unlinked: "\u041F\u0440\u043E\u0444\u0456\u043B\u044C \u0432\u0456\u0434\u0432'\u044F\u0437\u0430\u043D\u043E.",
    profile_applied_notice: "\u0420\u043E\u043B\u044C Backloggd \u0437\u0430\u0441\u0442\u043E\u0441\u043E\u0432\u0430\u043D\u043E.",
    profile_confirm_apply: "\u0417\u0430\u0441\u0442\u043E\u0441\u0443\u0432\u0430\u0442\u0438 \u0440\u043E\u043B\u044C Backloggd \u0434\u043E \u043F\u0440\u043E\u0444\u0456\u043B\u044E \xAB{profile}\xBB?",
    profile_confirm_apply_body: "SOUL.md \u0431\u0443\u0434\u0435 \u0437\u0430\u043C\u0456\u043D\u0435\u043D\u043E, \u0430 \u0437\u0430\u043F\u0438\u0441\u0438 \u043F\u0430\u043C'\u044F\u0442\u0456 \u043E\u0431'\u0454\u0434\u043D\u0430\u043D\u043E. \u041D\u0430\u044F\u0432\u043D\u0456 \u0444\u0430\u0439\u043B\u0438 \u0441\u043F\u0435\u0440\u0448\u0443 \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u044E\u0442\u044C\u0441\u044F \u0432 \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0443 \u043A\u043E\u043F\u0456\u044E.",
    profile_confirm_unlink: "\u0412\u0456\u0434\u0432'\u044F\u0437\u0430\u0442\u0438 \xAB{profile}\xBB?",
    profile_confirm_unlink_body: "\u0424\u0430\u0439\u043B\u0438 \u043F\u0440\u043E\u0444\u0456\u043B\u044E \u0437\u0430\u043B\u0438\u0448\u0430\u0442\u044C\u0441\u044F \u0431\u0435\u0437 \u0437\u043C\u0456\u043D.",
    profile_warnings: "\u041F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u043E \u0437\u0430\u043F\u0438\u0441\u0456\u0432 \u043F\u0430\u043C'\u044F\u0442\u0456: {count} \u2014 \u043F\u0430\u043C'\u044F\u0442\u044C \u0437\u0430\u043F\u043E\u0432\u043D\u0435\u043D\u0430.",
    connection_title: "\u041F\u0456\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043D\u044F Backloggd",
    connection_connected: "\u041F\u0456\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043E \u044F\u043A",
    connection_disconnected: "\u041D\u0435 \u043F\u0456\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043E",
    connection_source_browser: "\u0411\u0440\u0430\u0443\u0437\u0435\u0440 Hermes",
    connection_source_manual: "Cookie",
    connection_browser_button: "\u041F\u0456\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0438 \u0437 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 Hermes",
    connection_manual_label: "Cookie \u0441\u0435\u0441\u0456\u0457",
    connection_manual_placeholder: "\u0412\u0441\u0442\u0430\u0432\u0442\u0435 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A Cookie \u0437 backloggd.com",
    connection_manual_button: "\u041F\u0456\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0438",
    connection_disconnect: "\u0412\u0456\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0438",
    connection_disconnect_body: "\u041F\u043B\u0430\u0433\u0456\u043D \u0437\u0430\u0431\u0443\u0434\u0435 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u0443 \u0441\u0435\u0441\u0456\u044E Backloggd. \u0411\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0430 \u0437\u0430\u043B\u0438\u0448\u0438\u0442\u044C\u0441\u044F \u043D\u0430 \u0434\u0438\u0441\u043A\u0443.",
    connection_confirm_bots: "\u041F\u0456\u0434\u0442\u0432\u0435\u0440\u0434\u0436\u0443\u0432\u0430\u0442\u0438 \u0437\u043C\u0456\u043D\u0438 \u0431\u043E\u0442\u0456\u0432",
    connection_confirm_bots_body: "\u041F\u0438\u0442\u0430\u0442\u0438 \u043F\u0456\u0434\u0442\u0432\u0435\u0440\u0434\u0436\u0435\u043D\u043D\u044F, \u043F\u0435\u0440\u0448 \u043D\u0456\u0436 \u0431\u043E\u0442 \u0434\u043E\u0434\u0430\u0441\u0442\u044C, \u0437\u043C\u0456\u043D\u0438\u0442\u044C \u0430\u0431\u043E \u0432\u0438\u0434\u0430\u043B\u0438\u0442\u044C \u043B\u043E\u0433 Backloggd.",
    pending_title: "\u0412\u0456\u0434\u043A\u043B\u0430\u0434\u0435\u043D\u0456 \u0437\u043C\u0456\u043D\u0438",
    pending_empty: "\u0412\u0456\u0434\u043A\u043B\u0430\u0434\u0435\u043D\u0438\u0445 \u0437\u043C\u0456\u043D \u043D\u0435\u043C\u0430\u0454.",
    pending_approve: "\u0421\u0445\u0432\u0430\u043B\u0438\u0442\u0438",
    pending_reject: "\u0412\u0456\u0434\u0445\u0438\u043B\u0438\u0442\u0438",
    pending_expires: "\u0421\u043F\u043B\u0438\u0432\u0430\u0454 {when}",
    pending_status_pending: "\u041E\u0447\u0456\u043A\u0443\u0454 \u043F\u0456\u0434\u0442\u0432\u0435\u0440\u0434\u0436\u0435\u043D\u043D\u044F",
    pending_status_done: "\u0417\u0430\u0441\u0442\u043E\u0441\u043E\u0432\u0430\u043D\u043E",
    pending_status_rejected: "\u0412\u0456\u0434\u0445\u0438\u043B\u0435\u043D\u043E",
    pending_status_failed: "\u041F\u043E\u043C\u0438\u043B\u043A\u0430",
    pending_status_expired: "\u0422\u0435\u0440\u043C\u0456\u043D \u043C\u0438\u043D\u0443\u0432",
    connection_last_validated: "\u041E\u0441\u0442\u0430\u043D\u043D\u044F \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u043A\u0430",
    backup_restore_body: "\u0412\u0456\u0434\u043D\u043E\u0432\u0438\u0442\u0438 \u0446\u044E \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0443 \u043A\u043E\u043F\u0456\u044E? \u041F\u043E\u0442\u043E\u0447\u043D\u0430 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0430 \u0431\u0443\u0434\u0435 \u0437\u0430\u043C\u0456\u043D\u0435\u043D\u0430.",
    backup_delete_body: "\u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438 \u0446\u044E \u0440\u0435\u0437\u0435\u0440\u0432\u043D\u0443 \u043A\u043E\u043F\u0456\u044E \u043D\u0430\u0437\u0430\u0432\u0436\u0434\u0438?",
    trash_restore_body: "\u0412\u0456\u0434\u043D\u043E\u0432\u0438\u0442\u0438 \u0437\u0430\u043F\u0438\u0441? \u0412\u0456\u043D \u0437\u0430\u043C\u0456\u043D\u0438\u0442\u044C \u043D\u043E\u0432\u0456\u0448\u0456 \u043E\u0441\u043E\u0431\u0438\u0441\u0442\u0456 \u0434\u0430\u043D\u0456 \u0446\u0456\u0454\u0457 \u0433\u0440\u0438.",
    trash_delete_body: "\u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438 \u0446\u0435\u0439 \u0437\u0430\u043F\u0438\u0441 \u043D\u0430\u0437\u0430\u0432\u0436\u0434\u0438?"
  },
  a11y: {
    loading: "\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F \u0456\u0433\u043E\u0440",
    filters: "\u0424\u0456\u043B\u044C\u0442\u0440\u0438 \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0438"
  },
  nav: {
    games: "Backloggd"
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
    series: "\u0421\u0435\u0440\u0456\u044F",
    personal: "\u041E\u0441\u043E\u0431\u0438\u0441\u0442\u0435"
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
    go_to: "\u0421\u043A\u0440\u0438\u043D\u0448\u043E\u0442 {index}",
    zoom_in: "\u0417\u0431\u0456\u043B\u044C\u0448\u0438\u0442\u0438",
    zoom_out: "\u0417\u043C\u0435\u043D\u0448\u0438\u0442\u0438"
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
  },
  notify: {
    test: "\u0422\u0435\u0441\u0442\u043E\u0432\u0435 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F \u0432\u0456\u0434 Backloggd. \u0414\u0430\u0439\u0434\u0436\u0435\u0441\u0442 \u043D\u0430\u0434\u0445\u043E\u0434\u0438\u0442\u0438\u043C\u0435 \u0437\u0430 \u0440\u043E\u0437\u043A\u043B\u0430\u0434\u043E\u043C.",
    stale: "\u0411\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0443 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0456\u0437\u043E\u0432\u0430\u043D\u043E {when}. \u0417\u0430\u043F\u0443\u0441\u0442\u0456\u0442\u044C /games sync \u0434\u043B\u044F \u0441\u0432\u0456\u0436\u0438\u0445 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0430\u0446\u0456\u0439."
  },
  personal: {
    note: "\u041E\u0441\u043E\u0431\u0438\u0441\u0442\u0430 \u043D\u043E\u0442\u0430\u0442\u043A\u0430",
    note_placeholder: "\u041D\u043E\u0442\u0430\u0442\u043A\u0438 \u043F\u0440\u043E \u0446\u044E \u0433\u0440\u0443\u2026",
    tags: "\u0422\u0435\u0433\u0438",
    tags_placeholder: "\u0437\u0430\u0442\u0438\u0448\u043D\u0430, \u0440\u043E\u0433\u0430\u043B\u0438\u043A, \u043F\u0435\u0440\u0435\u043F\u0440\u043E\u0439\u0442\u0438",
    queue: "\u0423 \u0447\u0435\u0440\u0437\u0456 \u043D\u0430 \u0433\u0440\u0443",
    completed: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E",
    save: "\u0417\u0431\u0435\u0440\u0435\u0433\u0442\u0438",
    delete: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u0438",
    open: "\u041E\u0441\u043E\u0431\u0438\u0441\u0442\u0456 \u043D\u043E\u0442\u0430\u0442\u043A\u0438",
    description: "\u041E\u0441\u043E\u0431\u0438\u0441\u0442\u0456 \u043D\u043E\u0442\u0430\u0442\u043A\u0438, \u0442\u0435\u0433\u0438, \u0447\u0435\u0440\u0433\u0430 \u0442\u0430 \u0434\u0430\u0442\u0430 \u043F\u0440\u043E\u0445\u043E\u0434\u0436\u0435\u043D\u043D\u044F \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u044E\u0442\u044C\u0441\u044F \u043B\u0438\u0448\u0435 \u043D\u0430 \u0446\u044C\u043E\u043C\u0443 \u043F\u0440\u0438\u0441\u0442\u0440\u043E\u0457."
  },
  writes: {
    op_add: "\u0414\u043E\u0434\u0430\u0442\u0438 \u0434\u043E \u0431\u0456\u0431\u043B\u0456\u043E\u0442\u0435\u043A\u0438",
    op_status: "\u0417\u043C\u0456\u043D\u0438\u0442\u0438 \u0441\u0442\u0430\u0442\u0443\u0441",
    op_rate: "\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u0438 \u043E\u0446\u0456\u043D\u043A\u0443",
    op_favorite: "\u0417\u043C\u0456\u043D\u0438\u0442\u0438 \u043E\u0431\u0440\u0430\u043D\u0435",
    op_fields: "\u0417\u043C\u0456\u043D\u0438\u0442\u0438 \u043B\u043E\u0433",
    op_remove: "\u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438 \u0437 Backloggd",
    label_status: "\u0421\u0442\u0430\u0442\u0443\u0441",
    label_rating: "\u041E\u0446\u0456\u043D\u043A\u0430",
    label_favorite: "\u041E\u0431\u0440\u0430\u043D\u0435",
    label_review: "\u041E\u0433\u043B\u044F\u0434",
    label_spoilers: "\u041E\u0433\u043B\u044F\u0434 \u043C\u0456\u0441\u0442\u0438\u0442\u044C \u0441\u043F\u043E\u0439\u043B\u0435\u0440\u0438",
    label_start_date: "\u0414\u0430\u0442\u0430 \u043F\u043E\u0447\u0430\u0442\u043A\u0443",
    label_finish_date: "\u0414\u0430\u0442\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043D\u044F",
    label_platform: "\u041F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u0430",
    label_hours: "\u0413\u043E\u0434\u0438\u043D\u0438",
    label_minutes: "\u0425\u0432\u0438\u043B\u0438\u043D\u0438",
    save: "\u0417\u0431\u0435\u0440\u0435\u0433\u0442\u0438",
    saved: "\u0417\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043E \u043D\u0430 Backloggd",
    failed: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0431\u0435\u0440\u0435\u0433\u0442\u0438 \u043D\u0430 Backloggd",
    remove: "\u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438",
    remove_body: "\u0426\u0435 \u0432\u0438\u0434\u0430\u043B\u0438\u0442\u044C \u043B\u043E\u0433 \u0446\u0456\u0454\u0457 \u0433\u0440\u0438 \u043D\u0430 Backloggd.",
    pending_banner: "\u0417\u043C\u0456\u043D, \u0449\u043E \u0447\u0435\u043A\u0430\u044E\u0442\u044C \u043F\u0456\u0434\u0442\u0432\u0435\u0440\u0434\u0436\u0435\u043D\u043D\u044F: {count}",
    unrated: "\u0411\u0435\u0437 \u043E\u0446\u0456\u043D\u043A\u0438",
    value_on: "\u0423\u0432\u0456\u043C\u043A.",
    value_off: "\u0412\u0438\u043C\u043A.",
    fields_count: "\u041F\u043E\u043B\u0456\u0432: {count}",
    add_game_placeholder: "\u041D\u0430\u0437\u0432\u0430 \u0433\u0440\u0438, slug \u0430\u0431\u043E id"
  },
  tools: {
    pending_created: "\u041E\u0447\u0456\u043A\u0443\u0454 \u043F\u0456\u0434\u0442\u0432\u0435\u0440\u0434\u0436\u0435\u043D\u043D\u044F: {operation} \u0434\u043B\u044F {game}",
    write_done: "\u041E\u043D\u043E\u0432\u043B\u0435\u043D\u043E \u043D\u0430 Backloggd: {game}"
  },
  series: {
    empty: "\u0406\u043D\u0448\u0438\u0445 \u0456\u0433\u043E\u0440 \u0443 \u0446\u0456\u0439 \u0441\u0435\u0440\u0456\u0457 \u043D\u0435\u043C\u0430\u0454."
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
    storage_error: "\u65E0\u6CD5\u8BFB\u53D6\u6216\u5199\u5165\u63D2\u4EF6\u6570\u636E\u3002\u8BF7\u68C0\u67E5\u78C1\u76D8\u7A7A\u95F4\u3001\u6743\u9650\u548C\u6570\u636E\u6587\u4EF6\u5939\u3002",
    import_invalid: "\u5BFC\u5165\u6587\u4EF6\u4E0D\u662F\u6709\u6548\u7684 JSON \u6216 CSV\u3002",
    import_too_large: "\u5BFC\u5165\u6587\u4EF6\u8FC7\u5927\u3002",
    import_too_many: "\u5BFC\u5165\u7684\u6761\u76EE\u8FC7\u591A\u3002",
    backup_not_found: "\u672A\u627E\u5230\u8BE5\u5907\u4EFD\u3002",
    trash_not_found: "\u672A\u627E\u5230\u8BE5\u5DF2\u5220\u9664\u9879\u76EE\u3002",
    notifications_unavailable: "\u6B64 Hermes \u5B89\u88C5\u4E0D\u652F\u6301\u901A\u77E5\u3002",
    notifications_failed: "\u65E0\u6CD5\u53D1\u9001\u6216\u5B89\u6392\u901A\u77E5\u3002",
    profiles_unavailable: "\u6B64\u5B89\u88C5\u4E2D\u65E0\u6CD5\u4F7F\u7528 Hermes \u914D\u7F6E\u6587\u4EF6\u3002",
    hermes_profile_not_found: "\u8BE5 Hermes \u914D\u7F6E\u6587\u4EF6\u4E0D\u5B58\u5728\u3002",
    hermes_profile_exists: "\u5DF2\u5B58\u5728\u540C\u540D Hermes \u914D\u7F6E\u6587\u4EF6\u3002",
    profile_create_failed: "\u65E0\u6CD5\u521B\u5EFA Hermes \u914D\u7F6E\u6587\u4EF6\u3002",
    auth_required: "\u8BF7\u5148\u8FDE\u63A5 Backloggd \u4F1A\u8BDD\u3002",
    auth_expired: "\u4F60\u7684 Backloggd \u4F1A\u8BDD\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002",
    auth_invalid: "\u65E0\u6CD5\u9A8C\u8BC1 Backloggd \u4F1A\u8BDD\u3002",
    auth_mismatch: "\u6B64\u5F85\u5904\u7406\u66F4\u6539\u5C5E\u4E8E\u53E6\u4E00\u4E2A Backloggd \u8D26\u6237\u3002",
    browser_unavailable: "Hermes \u6D4F\u89C8\u5668\u8BBF\u95EE\u4E0D\u53EF\u7528\uFF0C\u8BF7\u624B\u52A8\u7C98\u8D34 Cookie\u3002",
    browser_no_session: "\u5728 Hermes \u6D4F\u89C8\u5668\u4E2D\u672A\u627E\u5230 Backloggd \u4F1A\u8BDD\u3002",
    log_missing: "\u6B64\u6E38\u620F\u6CA1\u6709 Backloggd \u65E5\u5FD7\u3002",
    write_failed: "\u65E0\u6CD5\u5C06\u66F4\u6539\u4FDD\u5B58\u5230 Backloggd\u3002",
    write_unconfirmed: "\u66F4\u6539\u53EF\u80FD\u672A\u5230\u8FBE Backloggd\uFF0C\u8BF7\u5148\u68C0\u67E5\u7F51\u7AD9\u518D\u91CD\u8BD5\u3002",
    write_unsupported: "\u4E0D\u652F\u6301\u6B64\u66F4\u6539\u3002",
    pending_not_found: "\u672A\u627E\u5230\u8BE5\u5F85\u5904\u7406\u66F4\u6539\u3002",
    pending_conflict: "\u8BE5\u5F85\u5904\u7406\u66F4\u6539\u5DF2\u5904\u7406\u3002",
    pending_expired: "\u8BE5\u5F85\u5904\u7406\u66F4\u6539\u5DF2\u8FC7\u671F\u3002"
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
    favorites: "\u6536\u85CF",
    dropped: "\u5DF2\u5F03\u5751"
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
    body: "\u8F93\u5165\u4F60\u7684 Backloggd \u6635\u79F0\u6216\u4E2A\u4EBA\u8D44\u6599\u94FE\u63A5\u3002\u6570\u636E\u4E0D\u4F1A\u79BB\u5F00\u4F60\u7684\u8BBE\u5907 \u2014 \u63D2\u4EF6\u76F4\u63A5\u8BFB\u53D6\u4F60\u7684\u516C\u5F00\u8D44\u6599\u3002 \u5728\u8BBE\u7F6E\u4E2D\u8FDE\u63A5 Backloggd \u4F1A\u8BDD\u5373\u53EF\u5728\u7F51\u7AD9\u4E0A\u4FEE\u6539\u6570\u636E\u3002",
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
    view_grid: "\u7F51\u683C",
    view_list: "\u5217\u8868",
    error_title: "\u65E0\u6CD5\u52A0\u8F7D\u4F60\u7684\u6E38\u620F\u5E93",
    card_rating: "{value}/10",
    community: "{value}/10 \u793E\u533A\u8BC4\u5206",
    favorite: "\u6536\u85CF",
    cancel_sync: "\u53D6\u6D88\u540C\u6B65",
    collection: "\u6536\u85CF",
    in_collection: "\u5728\u6536\u85CF\u4E2D",
    sections: "\u5206\u533A",
    now_playing: "\u6B63\u5728\u6E38\u73A9",
    open_game: "\u6253\u5F00",
    favorites_count: "{count} \u4E2A\u6536\u85CF",
    synced_short: "\u5DF2\u540C\u6B65 {when}"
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
    no_meta: "\u6682\u65E0\u793E\u533A\u6570\u636E\u3002",
    actions_title: "Backloggd \u64CD\u4F5C",
    actions_remove: "\u79FB\u9664\u65E5\u5FD7",
    actions_remove_body: "\u8FD9\u5C06\u5220\u9664\u8BE5\u6E38\u620F\u7684\u6240\u6709 Backloggd \u65E5\u5FD7\u548C\u65E5\u5FD7\u4F1A\u8BDD\u3002"
  },
  stats: {
    placeholder_title: "\u7EDF\u8BA1\u6570\u636E\u5373\u5C06\u63A8\u51FA",
    placeholder_body: "\u56FE\u8868\u548C\u4EAE\u70B9\u5C06\u5728\u540E\u7EED\u6B65\u9AA4\u63A8\u51FA\u3002",
    total: "\u6E38\u620F",
    rated: "\u5DF2\u8BC4\u5206",
    unrated: "\u672A\u8BC4\u5206",
    unrated_count: "{count} \u6B3E\u672A\u8BC4\u5206",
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
    all_hidden: "\u6240\u6709\u7EDF\u8BA1\u5361\u7247\u90FD\u5DF2\u9690\u85CF\u3002\u8BF7\u5728\u201C\u8BBE\u7F6E \u2192 \u7EDF\u8BA1\u6570\u636E\u201D\u4E2D\u91CD\u65B0\u5F00\u542F\u4E00\u4E9B\u3002",
    history: "\u5386\u53F2",
    budget: "\u65F6\u95F4\u9884\u7B97",
    budget_backlog: "\u5F85\u73A9",
    budget_wishlist: "\u5FC3\u613F\u5355",
    budget_completed: "\u5DF2\u5B8C\u6210",
    budget_hours: "{hours} \u5C0F\u65F6",
    budget_games: "{count} \u6B3E\u6E38\u620F",
    budget_coverage: "How Long To Beat \u6570\u636E\u8986\u76D6 {total} \u6B3E\u6E38\u620F\u4E2D\u7684 {covered} \u6B3E",
    history_empty: "\u591A\u6B21\u540C\u6B65\u540E\u4F1A\u663E\u793A\u5386\u53F2\u8BB0\u5F55\u3002",
    history_added: "\u65B0\u589E",
    history_completed: "\u5DF2\u5B8C\u6210",
    history_dropped: "\u5DF2\u653E\u5F03",
    history_rating: "\u8BC4\u5206\u53D8\u5316",
    history_snapshots: "\u540C\u6B65\u8BB0\u5F55",
    insight_backlog_grew: "\u5F85\u73A9\u589E\u52A0 {count}",
    insight_backlog_shrank: "\u5F85\u73A9\u51CF\u5C11 {count}",
    insight_completed_more: "\u591A\u5B8C\u6210 {count} \u6B3E",
    insight_rating_up: "\u5E73\u5747\u8BC4\u5206\u4E0A\u5347 {value}",
    insight_rating_down: "\u5E73\u5747\u8BC4\u5206\u4E0B\u964D {value}"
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
    max_pages: "\u6BCF\u6B21\u540C\u6B65\u7684\u6700\u5927\u5217\u8868\u9875\u6570",
    notifications: "\u901A\u77E5",
    notify_enabled: "\u901A\u8FC7 Hermes \u53D1\u9001\u6458\u8981",
    notify_time: "\u53D1\u9001\u65F6\u95F4",
    notify_schedule: "\u9891\u7387",
    notify_daily: "\u6BCF\u5929",
    notify_weekly: "\u6BCF\u5468",
    notify_weekday: "\u661F\u671F",
    notify_target: "\u6295\u9012\u76EE\u6807",
    notify_home: "\u5DF2\u914D\u7F6E\u7684\u9ED8\u8BA4\u9891\u9053",
    notify_suggestions: "\u5305\u542B\u201C\u63A5\u4E0B\u6765\u73A9\u4EC0\u4E48\u201D\u63A8\u8350",
    notify_stale: "\u5A92\u4F53\u5E93\u8FC7\u671F\u65F6\u63D0\u9192",
    notify_preview: "\u4ECA\u65E5\u6458\u8981\u9884\u89C8",
    notify_preview_empty: "\u4ECA\u5929\u6CA1\u6709\u8981\u53D1\u9001\u7684\u5185\u5BB9\u3002",
    notify_test: "\u53D1\u9001\u6D4B\u8BD5\u6D88\u606F",
    notify_test_sent: "\u6D4B\u8BD5\u6D88\u606F\u5DF2\u53D1\u9001\u3002",
    notify_active: "\u5DF2\u542F\u7528",
    notify_off: "\u5173\u95ED",
    export_ics: "\u5FC3\u613F\u5355 .ics",
    import_title: "\u5BFC\u5165\u5A92\u4F53\u5E93",
    import_hint: "\u7C98\u8D34\u5BFC\u51FA\u7684 JSON \u6216 CSV\u3002\u5148\u9884\u89C8\uFF0C\u518D\u5E94\u7528\u3002",
    import_placeholder: "\u7C98\u8D34\u5A92\u4F53\u5E93 JSON \u6216 CSV\u2026",
    import_merge: "\u5408\u5E76",
    import_replace: "\u66FF\u6362",
    import_preview: "\u9884\u89C8",
    import_apply: "\u5E94\u7528\u5BFC\u5165",
    import_cancel: "\u53D6\u6D88",
    import_done: "\u5BFC\u5165\u5DF2\u5E94\u7528\u3002",
    import_summary: "\u521B\u5EFA {created}\uFF0C\u66F4\u65B0 {updated}\uFF0C\u8DF3\u8FC7 {skipped}",
    import_errors: "\u6709\u95EE\u9898\u7684\u6761\u76EE",
    backups: "\u5907\u4EFD",
    backups_empty: "\u6682\u65E0\u5907\u4EFD\u3002",
    backup_restore: "\u6062\u590D",
    backup_delete: "\u5220\u9664",
    trash: "\u6700\u8FD1\u5220\u9664\u7684\u4E2A\u4EBA\u6570\u636E",
    trash_empty: "\u5C1A\u672A\u5220\u9664\u4EFB\u4F55\u5185\u5BB9\u3002",
    trash_restore: "\u6062\u590D",
    trash_delete: "\u6C38\u4E45\u5220\u9664",
    corrupt_files: "\u9694\u79BB\u6587\u4EF6",
    profile: "\u914D\u7F6E\u6587\u4EF6",
    profile_librarian: "\u56FE\u4E66\u7BA1\u7406\u5458\u914D\u7F6E\u6587\u4EF6",
    profile_linked: "\u5DF2\u5173\u8054",
    profile_not_linked: "\u672A\u5173\u8054",
    profile_none: "\u5C1A\u672A\u5173\u8054\u56FE\u4E66\u7BA1\u7406\u5458\u914D\u7F6E\u6587\u4EF6\u3002",
    profile_create: "\u521B\u5EFA Backloggd",
    profile_create_hint: "\u521B\u5EFA\u5E26\u6709 Backloggd \u89D2\u8272\u3001\u8BB0\u5FC6\u548C\u56FE\u6807\u7684 Hermes \u914D\u7F6E\u6587\u4EF6\u201Cbackloggd\u201D\uFF0C\u5E76\u590D\u5236\u5F53\u524D\u6E38\u620F\u5E93\u6570\u636E\u3002",
    profile_create_exists: "\u914D\u7F6E\u6587\u4EF6\u201Cbackloggd\u201D\u5DF2\u5B58\u5728\u3002\u8BF7\u4ECE\u4E0B\u65B9\u5217\u8868\u5173\u8054\u3002",
    profile_link_existing: "\u9009\u62E9\u4E00\u4E2A\u73B0\u6709\u7684 Hermes \u914D\u7F6E\u6587\u4EF6\u8FDB\u884C\u5173\u8054\u3002",
    profile_link: "\u5173\u8054",
    profile_select: "\u914D\u7F6E\u6587\u4EF6",
    profile_apply_on_link: "\u540C\u65F6\u5E94\u7528 Backloggd \u7684\u89D2\u8272\u3001\u8BB0\u5FC6\u548C\u56FE\u6807",
    profile_apply_hint: "\u4F1A\u5148\u5907\u4EFD\u73B0\u6709\u7684 SOUL.md\u3001\u8BB0\u5FC6\u3001\u914D\u7F6E\u6587\u4EF6\u5143\u6570\u636E\u548C\u5934\u50CF\u3002",
    profile_apply: "\u5E94\u7528 Backloggd \u89D2\u8272",
    profile_unlink: "\u53D6\u6D88\u5173\u8054",
    profile_persona_applied: "\u5DF2\u5E94\u7528\u89D2\u8272",
    profile_persona_missing: "\u672A\u5E94\u7528\u89D2\u8272",
    profile_plugin_missing: "\u6B64\u914D\u7F6E\u6587\u4EF6\u4E2D\u672A\u5B89\u88C5 Backloggd \u63D2\u4EF6\u3002",
    profile_current: "\u5F53\u524D",
    profile_default: "\u9ED8\u8BA4",
    profile_created: "\u5DF2\u521B\u5EFA\u914D\u7F6E\u6587\u4EF6\u201C{profile}\u201D\u3002",
    profile_linked_notice: "\u5DF2\u5173\u8054\u914D\u7F6E\u6587\u4EF6\u201C{profile}\u201D\u3002",
    profile_unlinked: "\u5DF2\u53D6\u6D88\u5173\u8054\u3002",
    profile_applied_notice: "\u5DF2\u5E94\u7528 Backloggd \u89D2\u8272\u3002",
    profile_confirm_apply: "\u5C06 Backloggd \u89D2\u8272\u5E94\u7528\u5230\u914D\u7F6E\u6587\u4EF6\u201C{profile}\u201D\uFF1F",
    profile_confirm_apply_body: "\u5C06\u66FF\u6362 SOUL.md \u5E76\u5408\u5E76\u8BB0\u5FC6\u6761\u76EE\u3002\u4F1A\u5148\u5907\u4EFD\u73B0\u6709\u6587\u4EF6\u3002",
    profile_confirm_unlink: "\u53D6\u6D88\u5173\u8054\u201C{profile}\u201D\uFF1F",
    profile_confirm_unlink_body: "\u914D\u7F6E\u6587\u4EF6\u4E2D\u7684\u6587\u4EF6\u4FDD\u6301\u4E0D\u53D8\u3002",
    profile_warnings: "\u7531\u4E8E\u8BB0\u5FC6\u5DF2\u6EE1\uFF0C\u8DF3\u8FC7\u4E86 {count} \u6761\u8BB0\u5FC6\u6761\u76EE\u3002",
    connection_title: "Backloggd \u8FDE\u63A5",
    connection_connected: "\u5DF2\u8FDE\u63A5\u4E3A",
    connection_disconnected: "\u672A\u8FDE\u63A5",
    connection_source_browser: "Hermes \u6D4F\u89C8\u5668",
    connection_source_manual: "Cookie",
    connection_browser_button: "\u4ECE Hermes \u6D4F\u89C8\u5668\u8FDE\u63A5",
    connection_manual_label: "\u4F1A\u8BDD Cookie",
    connection_manual_placeholder: "\u7C98\u8D34 backloggd.com \u7684 Cookie \u8BF7\u6C42\u5934",
    connection_manual_button: "\u8FDE\u63A5",
    connection_disconnect: "\u65AD\u5F00\u8FDE\u63A5",
    connection_disconnect_body: "\u63D2\u4EF6\u5C06\u5FD8\u8BB0\u5DF2\u4FDD\u5B58\u7684 Backloggd \u4F1A\u8BDD\uFF0C\u672C\u5730\u5E93\u4ECD\u4FDD\u7559\u5728\u78C1\u76D8\u4E0A\u3002",
    connection_confirm_bots: "\u786E\u8BA4\u673A\u5668\u4EBA\u66F4\u6539",
    connection_confirm_bots_body: "\u5728\u673A\u5668\u4EBA\u6DFB\u52A0\u3001\u7F16\u8F91\u6216\u5220\u9664 Backloggd \u65E5\u5FD7\u524D\u8BF7\u6C42\u786E\u8BA4\u3002",
    pending_title: "\u5F85\u5904\u7406\u66F4\u6539",
    pending_empty: "\u6CA1\u6709\u5F85\u5904\u7406\u66F4\u6539\u3002",
    pending_approve: "\u6279\u51C6",
    pending_reject: "\u62D2\u7EDD",
    pending_expires: "\u5230\u671F\u65F6\u95F4 {when}",
    pending_status_pending: "\u7B49\u5F85\u6279\u51C6",
    pending_status_done: "\u5DF2\u5E94\u7528",
    pending_status_rejected: "\u5DF2\u62D2\u7EDD",
    pending_status_failed: "\u5931\u8D25",
    pending_status_expired: "\u5DF2\u8FC7\u671F",
    connection_last_validated: "\u6700\u540E\u68C0\u67E5",
    backup_restore_body: "\u6062\u590D\u6B64\u5907\u4EFD\uFF1F\u5F53\u524D\u5E93\u5C06\u88AB\u66FF\u6362\u3002",
    backup_delete_body: "\u6C38\u4E45\u5220\u9664\u6B64\u5907\u4EFD\uFF1F",
    trash_restore_body: "\u6062\u590D\u6B64\u6761\u76EE\uFF1F\u5B83\u5C06\u66FF\u6362\u8BE5\u6E38\u620F\u66F4\u65B0\u7684\u4E2A\u4EBA\u6570\u636E\u3002",
    trash_delete_body: "\u6C38\u4E45\u5220\u9664\u6B64\u6761\u76EE\uFF1F"
  },
  a11y: {
    loading: "\u6B63\u5728\u52A0\u8F7D\u6E38\u620F",
    filters: "\u6E38\u620F\u5E93\u7B5B\u9009"
  },
  nav: {
    games: "Backloggd"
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
    series: "\u7CFB\u5217",
    personal: "\u4E2A\u4EBA"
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
    go_to: "\u622A\u56FE {index}",
    zoom_in: "\u653E\u5927",
    zoom_out: "\u7F29\u5C0F"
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
  },
  notify: {
    test: "\u6765\u81EA Backloggd \u7684\u6D4B\u8BD5\u6D88\u606F\u3002\u6458\u8981\u5C06\u6309\u8BA1\u5212\u65F6\u95F4\u53D1\u9001\u3002",
    stale: "\u5A92\u4F53\u5E93\u4E0A\u6B21\u540C\u6B65\u4E8E {when}\u3002\u8FD0\u884C /games sync \u83B7\u53D6\u6700\u65B0\u63A8\u8350\u3002"
  },
  personal: {
    note: "\u79C1\u4EBA\u5907\u6CE8",
    note_placeholder: "\u5173\u4E8E\u8FD9\u6B3E\u6E38\u620F\u7684\u5907\u6CE8\u2026",
    tags: "\u6807\u7B7E",
    tags_placeholder: "\u6E29\u99A8, roguelike, \u91CD\u73A9",
    queue: "\u5728\u6211\u7684\u6E38\u73A9\u961F\u5217\u4E2D",
    completed: "\u5B8C\u6210\u65E5\u671F",
    save: "\u4FDD\u5B58",
    delete: "\u6E05\u9664",
    open: "\u4E2A\u4EBA\u7B14\u8BB0",
    description: "\u79C1\u4EBA\u7B14\u8BB0\u3001\u6807\u7B7E\u3001\u961F\u5217\u548C\u5B8C\u6210\u65E5\u671F\u4EC5\u4FDD\u5B58\u5728\u6B64\u8BBE\u5907\u4E0A\u3002"
  },
  writes: {
    op_add: "\u6DFB\u52A0\u5230\u5E93",
    op_status: "\u66F4\u6539\u72B6\u6001",
    op_rate: "\u8BBE\u7F6E\u8BC4\u5206",
    op_favorite: "\u66F4\u6539\u6536\u85CF",
    op_fields: "\u7F16\u8F91\u65E5\u5FD7",
    op_remove: "\u4ECE Backloggd \u79FB\u9664",
    label_status: "\u72B6\u6001",
    label_rating: "\u8BC4\u5206",
    label_favorite: "\u6536\u85CF",
    label_review: "\u8BC4\u6D4B",
    label_spoilers: "\u8BC4\u6D4B\u5305\u542B\u5267\u900F",
    label_start_date: "\u5F00\u59CB\u65E5\u671F",
    label_finish_date: "\u5B8C\u6210\u65E5\u671F",
    label_platform: "\u5E73\u53F0",
    label_hours: "\u5C0F\u65F6",
    label_minutes: "\u5206\u949F",
    save: "\u4FDD\u5B58",
    saved: "\u5DF2\u4FDD\u5B58\u5230 Backloggd",
    failed: "\u65E0\u6CD5\u4FDD\u5B58\u5230 Backloggd",
    remove: "\u79FB\u9664",
    remove_body: "\u8FD9\u5C06\u79FB\u9664\u8BE5\u6E38\u620F\u7684 Backloggd \u65E5\u5FD7\u3002",
    pending_banner: "{count} \u9879\u66F4\u6539\u7B49\u5F85\u6279\u51C6",
    unrated: "\u65E0\u8BC4\u5206",
    value_on: "\u5F00",
    value_off: "\u5173",
    fields_count: "{count} \u4E2A\u5B57\u6BB5",
    add_game_placeholder: "\u6E38\u620F\u540D\u79F0\u3001slug \u6216 id"
  },
  tools: {
    pending_created: "\u7B49\u5F85\u6279\u51C6\uFF1A{operation}\uFF08{game}\uFF09",
    write_done: "\u5DF2\u5728 Backloggd \u66F4\u65B0 {game}"
  },
  series: {
    empty: "\u6B64\u7CFB\u5217\u6CA1\u6709\u5176\u4ED6\u6E38\u620F\u3002"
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
    storage_error: "\u7121\u6CD5\u8B80\u53D6\u6216\u5BEB\u5165\u5916\u639B\u8CC7\u6599\u3002\u8ACB\u6AA2\u67E5\u78C1\u789F\u7A7A\u9593\u3001\u6B0A\u9650\u548C\u8CC7\u6599\u8CC7\u6599\u593E\u3002",
    import_invalid: "\u532F\u5165\u6A94\u6848\u4E0D\u662F\u6709\u6548\u7684 JSON \u6216 CSV\u3002",
    import_too_large: "\u532F\u5165\u6A94\u6848\u904E\u5927\u3002",
    import_too_many: "\u532F\u5165\u7684\u9805\u76EE\u904E\u591A\u3002",
    backup_not_found: "\u627E\u4E0D\u5230\u8A72\u5099\u4EFD\u3002",
    trash_not_found: "\u627E\u4E0D\u5230\u8A72\u5DF2\u522A\u9664\u9805\u76EE\u3002",
    notifications_unavailable: "\u6B64 Hermes \u5B89\u88DD\u4E0D\u652F\u63F4\u901A\u77E5\u3002",
    notifications_failed: "\u7121\u6CD5\u50B3\u9001\u6216\u6392\u5B9A\u901A\u77E5\u3002",
    profiles_unavailable: "\u6B64\u5B89\u88DD\u4E2D\u7121\u6CD5\u4F7F\u7528 Hermes \u8A2D\u5B9A\u6A94\u3002",
    hermes_profile_not_found: "\u8A72 Hermes \u8A2D\u5B9A\u6A94\u4E0D\u5B58\u5728\u3002",
    hermes_profile_exists: "\u5DF2\u5B58\u5728\u540C\u540D\u7684 Hermes \u8A2D\u5B9A\u6A94\u3002",
    profile_create_failed: "\u7121\u6CD5\u5EFA\u7ACB Hermes \u8A2D\u5B9A\u6A94\u3002",
    auth_required: "\u8ACB\u5148\u9023\u63A5 Backloggd \u5DE5\u4F5C\u968E\u6BB5\u3002",
    auth_expired: "\u4F60\u7684 Backloggd \u5DE5\u4F5C\u968E\u6BB5\u5DF2\u904E\u671F\uFF0C\u8ACB\u91CD\u65B0\u9023\u63A5\u3002",
    auth_invalid: "\u7121\u6CD5\u9A57\u8B49 Backloggd \u5DE5\u4F5C\u968E\u6BB5\u3002",
    auth_mismatch: "\u6B64\u5F85\u8655\u7406\u8B8A\u66F4\u5C6C\u65BC\u53E6\u4E00\u500B Backloggd \u5E33\u6236\u3002",
    browser_unavailable: "Hermes \u700F\u89BD\u5668\u5B58\u53D6\u4E0D\u53EF\u7528\uFF0C\u8ACB\u624B\u52D5\u8CBC\u4E0A Cookie\u3002",
    browser_no_session: "\u5728 Hermes \u700F\u89BD\u5668\u4E2D\u627E\u4E0D\u5230 Backloggd \u5DE5\u4F5C\u968E\u6BB5\u3002",
    log_missing: "\u6B64\u904A\u6232\u6C92\u6709 Backloggd \u65E5\u8A8C\u3002",
    write_failed: "\u7121\u6CD5\u5C07\u8B8A\u66F4\u5132\u5B58\u5230 Backloggd\u3002",
    write_unconfirmed: "\u8B8A\u66F4\u53EF\u80FD\u672A\u9001\u9054 Backloggd\uFF0C\u8ACB\u5148\u6AA2\u67E5\u7DB2\u7AD9\u518D\u91CD\u8A66\u3002",
    write_unsupported: "\u4E0D\u652F\u63F4\u6B64\u8B8A\u66F4\u3002",
    pending_not_found: "\u627E\u4E0D\u5230\u8A72\u5F85\u8655\u7406\u8B8A\u66F4\u3002",
    pending_conflict: "\u8A72\u5F85\u8655\u7406\u8B8A\u66F4\u5DF2\u8655\u7406\u3002",
    pending_expired: "\u8A72\u5F85\u8655\u7406\u8B8A\u66F4\u5DF2\u904E\u671F\u3002"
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
    favorites: "\u6536\u85CF",
    dropped: "\u5DF2\u68C4\u5751"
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
    body: "\u8F38\u5165\u4F60\u7684 Backloggd \u66B1\u7A31\u6216\u500B\u4EBA\u6A94\u6848\u9023\u7D50\u3002\u8CC7\u6599\u4E0D\u6703\u96E2\u958B\u4F60\u7684\u88DD\u7F6E \u2014 \u5916\u639B\u6703\u76F4\u63A5\u8B80\u53D6\u4F60\u7684\u516C\u958B\u500B\u4EBA\u6A94\u6848\u3002 \u5728\u8A2D\u5B9A\u4E2D\u9023\u63A5 Backloggd \u5DE5\u4F5C\u968E\u6BB5\u5373\u53EF\u5728\u7DB2\u7AD9\u4E0A\u4FEE\u6539\u8CC7\u6599\u3002",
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
    view_grid: "\u683C\u72C0",
    view_list: "\u6E05\u55AE",
    error_title: "\u7121\u6CD5\u8F09\u5165\u4F60\u7684\u904A\u6232\u5EAB",
    card_rating: "{value}/10",
    community: "{value}/10 \u793E\u7FA4\u8A55\u5206",
    favorite: "\u6536\u85CF",
    cancel_sync: "\u53D6\u6D88\u540C\u6B65",
    collection: "\u6536\u85CF",
    in_collection: "\u5728\u6536\u85CF\u4E2D",
    sections: "\u5206\u5340",
    now_playing: "\u6B63\u5728\u904A\u73A9",
    open_game: "\u958B\u555F",
    favorites_count: "{count} \u500B\u6536\u85CF",
    synced_short: "\u5DF2\u540C\u6B65 {when}"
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
    no_meta: "\u5C1A\u7121\u793E\u7FA4\u8CC7\u6599\u3002",
    actions_title: "Backloggd \u64CD\u4F5C",
    actions_remove: "\u79FB\u9664\u65E5\u8A8C",
    actions_remove_body: "\u9019\u6703\u522A\u9664\u6B64\u904A\u6232\u7684\u6240\u6709 Backloggd \u65E5\u8A8C\u548C\u5DE5\u4F5C\u968E\u6BB5\u3002"
  },
  stats: {
    placeholder_title: "\u7D71\u8A08\u8CC7\u6599\u5373\u5C07\u63A8\u51FA",
    placeholder_body: "\u5716\u8868\u548C\u4EAE\u9EDE\u5C07\u5728\u5F8C\u7E8C\u6B65\u9A5F\u63A8\u51FA\u3002",
    total: "\u904A\u6232",
    rated: "\u5DF2\u8A55\u5206",
    unrated: "\u672A\u8A55\u5206",
    unrated_count: "{count} \u6B3E\u672A\u8A55\u5206",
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
    all_hidden: "\u6240\u6709\u7D71\u8A08\u5361\u7247\u90FD\u5DF2\u96B1\u85CF\u3002\u8ACB\u5728\u300C\u8A2D\u5B9A \u2192 \u7D71\u8A08\u8CC7\u6599\u300D\u4E2D\u91CD\u65B0\u958B\u555F\u4E00\u4E9B\u3002",
    history: "\u6B77\u53F2",
    budget: "\u6642\u9593\u9810\u7B97",
    budget_backlog: "\u5F85\u73A9",
    budget_wishlist: "\u9858\u671B\u6E05\u55AE",
    budget_completed: "\u5DF2\u5B8C\u6210",
    budget_hours: "{hours} \u5C0F\u6642",
    budget_games: "{count} \u6B3E\u904A\u6232",
    budget_coverage: "How Long To Beat \u8CC7\u6599\u6DB5\u84CB {total} \u6B3E\u904A\u6232\u4E2D\u7684 {covered} \u6B3E",
    history_empty: "\u591A\u6B21\u540C\u6B65\u5F8C\u6703\u986F\u793A\u6B77\u53F2\u7D00\u9304\u3002",
    history_added: "\u65B0\u589E",
    history_completed: "\u5DF2\u5B8C\u6210",
    history_dropped: "\u5DF2\u653E\u68C4",
    history_rating: "\u8A55\u5206\u8B8A\u5316",
    history_snapshots: "\u540C\u6B65\u7D00\u9304",
    insight_backlog_grew: "\u5F85\u73A9\u589E\u52A0 {count}",
    insight_backlog_shrank: "\u5F85\u73A9\u6E1B\u5C11 {count}",
    insight_completed_more: "\u591A\u5B8C\u6210 {count} \u6B3E",
    insight_rating_up: "\u5E73\u5747\u8A55\u5206\u4E0A\u5347 {value}",
    insight_rating_down: "\u5E73\u5747\u8A55\u5206\u4E0B\u964D {value}"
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
    max_pages: "\u6BCF\u6B21\u540C\u6B65\u7684\u5217\u8868\u9801\u6578\u4E0A\u9650",
    notifications: "\u901A\u77E5",
    notify_enabled: "\u900F\u904E Hermes \u50B3\u9001\u6458\u8981",
    notify_time: "\u50B3\u9001\u6642\u9593",
    notify_schedule: "\u983B\u7387",
    notify_daily: "\u6BCF\u5929",
    notify_weekly: "\u6BCF\u9031",
    notify_weekday: "\u661F\u671F",
    notify_target: "\u6295\u905E\u76EE\u6A19",
    notify_home: "\u5DF2\u8A2D\u5B9A\u7684\u9810\u8A2D\u983B\u9053",
    notify_suggestions: "\u5305\u542B\u300C\u63A5\u4E0B\u4F86\u73A9\u4EC0\u9EBC\u300D\u63A8\u85A6",
    notify_stale: "\u5A92\u9AD4\u5EAB\u904E\u671F\u6642\u63D0\u9192",
    notify_preview: "\u4ECA\u65E5\u6458\u8981\u9810\u89BD",
    notify_preview_empty: "\u4ECA\u5929\u6C92\u6709\u8981\u50B3\u9001\u7684\u5167\u5BB9\u3002",
    notify_test: "\u50B3\u9001\u6E2C\u8A66\u8A0A\u606F",
    notify_test_sent: "\u6E2C\u8A66\u8A0A\u606F\u5DF2\u50B3\u9001\u3002",
    notify_active: "\u5DF2\u555F\u7528",
    notify_off: "\u95DC\u9589",
    export_ics: "\u9858\u671B\u6E05\u55AE .ics",
    import_title: "\u532F\u5165\u5A92\u9AD4\u5EAB",
    import_hint: "\u8CBC\u4E0A\u532F\u51FA\u7684 JSON \u6216 CSV\u3002\u5148\u9810\u89BD\uFF0C\u518D\u5957\u7528\u3002",
    import_placeholder: "\u8CBC\u4E0A\u5A92\u9AD4\u5EAB JSON \u6216 CSV\u2026",
    import_merge: "\u5408\u4F75",
    import_replace: "\u53D6\u4EE3",
    import_preview: "\u9810\u89BD",
    import_apply: "\u5957\u7528\u532F\u5165",
    import_cancel: "\u53D6\u6D88",
    import_done: "\u532F\u5165\u5DF2\u5957\u7528\u3002",
    import_summary: "\u5EFA\u7ACB {created}\uFF0C\u66F4\u65B0 {updated}\uFF0C\u7565\u904E {skipped}",
    import_errors: "\u6709\u554F\u984C\u7684\u9805\u76EE",
    backups: "\u5099\u4EFD",
    backups_empty: "\u5C1A\u7121\u5099\u4EFD\u3002",
    backup_restore: "\u9084\u539F",
    backup_delete: "\u522A\u9664",
    trash: "\u6700\u8FD1\u522A\u9664\u7684\u500B\u4EBA\u8CC7\u6599",
    trash_empty: "\u5C1A\u672A\u522A\u9664\u4EFB\u4F55\u5167\u5BB9\u3002",
    trash_restore: "\u9084\u539F",
    trash_delete: "\u6C38\u4E45\u522A\u9664",
    corrupt_files: "\u9694\u96E2\u6A94\u6848",
    profile: "\u8A2D\u5B9A\u6A94",
    profile_librarian: "\u5716\u66F8\u7BA1\u7406\u54E1\u8A2D\u5B9A\u6A94",
    profile_linked: "\u5DF2\u95DC\u806F",
    profile_not_linked: "\u672A\u95DC\u806F",
    profile_none: "\u5C1A\u672A\u95DC\u806F\u5716\u66F8\u7BA1\u7406\u54E1\u8A2D\u5B9A\u6A94\u3002",
    profile_create: "\u5EFA\u7ACB Backloggd",
    profile_create_hint: "\u5EFA\u7ACB\u5177\u6709 Backloggd \u89D2\u8272\u3001\u8A18\u61B6\u8207\u5716\u793A\u7684 Hermes \u8A2D\u5B9A\u6A94\u300Cbackloggd\u300D\uFF0C\u4E26\u8907\u88FD\u76EE\u524D\u7684\u904A\u6232\u5EAB\u8CC7\u6599\u3002",
    profile_create_exists: "\u8A2D\u5B9A\u6A94\u300Cbackloggd\u300D\u5DF2\u5B58\u5728\u3002\u8ACB\u5F9E\u4E0B\u65B9\u6E05\u55AE\u95DC\u806F\u3002",
    profile_link_existing: "\u9078\u64C7\u73FE\u6709\u7684 Hermes \u8A2D\u5B9A\u6A94\u9032\u884C\u95DC\u806F\u3002",
    profile_link: "\u95DC\u806F",
    profile_select: "\u8A2D\u5B9A\u6A94",
    profile_apply_on_link: "\u540C\u6642\u5957\u7528 Backloggd \u7684\u89D2\u8272\u3001\u8A18\u61B6\u8207\u5716\u793A",
    profile_apply_hint: "\u6703\u5148\u5099\u4EFD\u73FE\u6709\u7684 SOUL.md\u3001\u8A18\u61B6\u3001\u8A2D\u5B9A\u6A94\u4E2D\u7E7C\u8CC7\u6599\u8207\u982D\u50CF\u3002",
    profile_apply: "\u5957\u7528 Backloggd \u89D2\u8272",
    profile_unlink: "\u53D6\u6D88\u95DC\u806F",
    profile_persona_applied: "\u5DF2\u5957\u7528\u89D2\u8272",
    profile_persona_missing: "\u672A\u5957\u7528\u89D2\u8272",
    profile_plugin_missing: "\u6B64\u8A2D\u5B9A\u6A94\u4E2D\u672A\u5B89\u88DD Backloggd \u5916\u639B\u3002",
    profile_current: "\u76EE\u524D",
    profile_default: "\u9810\u8A2D",
    profile_created: "\u5DF2\u5EFA\u7ACB\u8A2D\u5B9A\u6A94\u300C{profile}\u300D\u3002",
    profile_linked_notice: "\u5DF2\u95DC\u806F\u8A2D\u5B9A\u6A94\u300C{profile}\u300D\u3002",
    profile_unlinked: "\u5DF2\u53D6\u6D88\u95DC\u806F\u3002",
    profile_applied_notice: "\u5DF2\u5957\u7528 Backloggd \u89D2\u8272\u3002",
    profile_confirm_apply: "\u8981\u5C07 Backloggd \u89D2\u8272\u5957\u7528\u5230\u8A2D\u5B9A\u6A94\u300C{profile}\u300D\u55CE\uFF1F",
    profile_confirm_apply_body: "\u5C07\u53D6\u4EE3 SOUL.md \u4E26\u5408\u4F75\u8A18\u61B6\u9805\u76EE\u3002\u6703\u5148\u5099\u4EFD\u73FE\u6709\u6A94\u6848\u3002",
    profile_confirm_unlink: "\u8981\u53D6\u6D88\u95DC\u806F\u300C{profile}\u300D\u55CE\uFF1F",
    profile_confirm_unlink_body: "\u8A2D\u5B9A\u6A94\u4E2D\u7684\u6A94\u6848\u4FDD\u6301\u4E0D\u8B8A\u3002",
    profile_warnings: "\u7531\u65BC\u8A18\u61B6\u5DF2\u6EFF\uFF0C\u7565\u904E\u4E86 {count} \u689D\u8A18\u61B6\u9805\u76EE\u3002",
    connection_title: "Backloggd \u9023\u7DDA",
    connection_connected: "\u5DF2\u9023\u63A5\u70BA",
    connection_disconnected: "\u672A\u9023\u63A5",
    connection_source_browser: "Hermes \u700F\u89BD\u5668",
    connection_source_manual: "Cookie",
    connection_browser_button: "\u5F9E Hermes \u700F\u89BD\u5668\u9023\u63A5",
    connection_manual_label: "\u5DE5\u4F5C\u968E\u6BB5 Cookie",
    connection_manual_placeholder: "\u8CBC\u4E0A backloggd.com \u7684 Cookie \u6A19\u982D",
    connection_manual_button: "\u9023\u63A5",
    connection_disconnect: "\u4E2D\u65B7\u9023\u63A5",
    connection_disconnect_body: "\u5916\u639B\u6703\u5FD8\u8A18\u5DF2\u5132\u5B58\u7684 Backloggd \u5DE5\u4F5C\u968E\u6BB5\uFF0C\u672C\u6A5F\u5A92\u9AD4\u5EAB\u4ECD\u4FDD\u7559\u5728\u78C1\u789F\u4E0A\u3002",
    connection_confirm_bots: "\u78BA\u8A8D\u6A5F\u5668\u4EBA\u8B8A\u66F4",
    connection_confirm_bots_body: "\u5728\u6A5F\u5668\u4EBA\u65B0\u589E\u3001\u7DE8\u8F2F\u6216\u79FB\u9664 Backloggd \u65E5\u8A8C\u524D\u8981\u6C42\u78BA\u8A8D\u3002",
    pending_title: "\u5F85\u8655\u7406\u8B8A\u66F4",
    pending_empty: "\u6C92\u6709\u5F85\u8655\u7406\u8B8A\u66F4\u3002",
    pending_approve: "\u6838\u51C6",
    pending_reject: "\u62D2\u7D55",
    pending_expires: "\u5230\u671F\u6642\u9593 {when}",
    pending_status_pending: "\u7B49\u5F85\u6838\u51C6",
    pending_status_done: "\u5DF2\u5957\u7528",
    pending_status_rejected: "\u5DF2\u62D2\u7D55",
    pending_status_failed: "\u5931\u6557",
    pending_status_expired: "\u5DF2\u904E\u671F",
    connection_last_validated: "\u6700\u5F8C\u6AA2\u67E5",
    backup_restore_body: "\u9084\u539F\u6B64\u5099\u4EFD\uFF1F\u76EE\u524D\u7684\u5A92\u9AD4\u5EAB\u5C07\u88AB\u53D6\u4EE3\u3002",
    backup_delete_body: "\u6C38\u4E45\u522A\u9664\u6B64\u5099\u4EFD\uFF1F",
    trash_restore_body: "\u9084\u539F\u6B64\u9805\u76EE\uFF1F\u5B83\u5C07\u53D6\u4EE3\u8A72\u904A\u6232\u8F03\u65B0\u7684\u500B\u4EBA\u8CC7\u6599\u3002",
    trash_delete_body: "\u6C38\u4E45\u522A\u9664\u6B64\u9805\u76EE\uFF1F"
  },
  a11y: {
    loading: "\u6B63\u5728\u8F09\u5165\u904A\u6232",
    filters: "\u904A\u6232\u5EAB\u7BE9\u9078"
  },
  nav: {
    games: "Backloggd"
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
    series: "\u7CFB\u5217",
    personal: "\u500B\u4EBA"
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
    go_to: "\u622A\u5716 {index}",
    zoom_in: "\u653E\u5927",
    zoom_out: "\u7E2E\u5C0F"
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
  },
  notify: {
    test: "\u4F86\u81EA Backloggd \u7684\u6E2C\u8A66\u8A0A\u606F\u3002\u6458\u8981\u5C07\u6309\u6392\u5B9A\u6642\u9593\u9001\u9054\u3002",
    stale: "\u5A92\u9AD4\u5EAB\u4E0A\u6B21\u540C\u6B65\u65BC {when}\u3002\u57F7\u884C /games sync \u53D6\u5F97\u6700\u65B0\u63A8\u85A6\u3002"
  },
  personal: {
    note: "\u79C1\u4EBA\u5099\u8A3B",
    note_placeholder: "\u95DC\u65BC\u9019\u6B3E\u904A\u6232\u7684\u5099\u8A3B\u2026",
    tags: "\u6A19\u7C64",
    tags_placeholder: "\u6EAB\u99A8, roguelike, \u91CD\u73A9",
    queue: "\u5728\u6211\u7684\u904A\u73A9\u4F47\u5217\u4E2D",
    completed: "\u5B8C\u6210\u65E5\u671F",
    save: "\u5132\u5B58",
    delete: "\u6E05\u9664",
    open: "\u500B\u4EBA\u7B46\u8A18",
    description: "\u79C1\u4EBA\u7B46\u8A18\u3001\u6A19\u7C64\u3001\u4F47\u5217\u548C\u5B8C\u6210\u65E5\u671F\u50C5\u5132\u5B58\u5728\u6B64\u88DD\u7F6E\u4E0A\u3002"
  },
  writes: {
    op_add: "\u52A0\u5165\u5A92\u9AD4\u5EAB",
    op_status: "\u8B8A\u66F4\u72C0\u614B",
    op_rate: "\u8A2D\u5B9A\u8A55\u5206",
    op_favorite: "\u8B8A\u66F4\u6700\u611B",
    op_fields: "\u7DE8\u8F2F\u65E5\u8A8C",
    op_remove: "\u5F9E Backloggd \u79FB\u9664",
    label_status: "\u72C0\u614B",
    label_rating: "\u8A55\u5206",
    label_favorite: "\u6700\u611B",
    label_review: "\u8A55\u8AD6",
    label_spoilers: "\u8A55\u8AD6\u5305\u542B\u5287\u900F",
    label_start_date: "\u958B\u59CB\u65E5\u671F",
    label_finish_date: "\u5B8C\u6210\u65E5\u671F",
    label_platform: "\u5E73\u53F0",
    label_hours: "\u5C0F\u6642",
    label_minutes: "\u5206\u9418",
    save: "\u5132\u5B58",
    saved: "\u5DF2\u5132\u5B58\u5230 Backloggd",
    failed: "\u7121\u6CD5\u5132\u5B58\u5230 Backloggd",
    remove: "\u79FB\u9664",
    remove_body: "\u9019\u6703\u79FB\u9664\u6B64\u904A\u6232\u7684 Backloggd \u65E5\u8A8C\u3002",
    pending_banner: "{count} \u9805\u8B8A\u66F4\u7B49\u5F85\u6838\u51C6",
    unrated: "\u7121\u8A55\u5206",
    value_on: "\u958B",
    value_off: "\u95DC",
    fields_count: "{count} \u500B\u6B04\u4F4D",
    add_game_placeholder: "\u904A\u6232\u540D\u7A31\u3001slug \u6216 id"
  },
  tools: {
    pending_created: "\u7B49\u5F85\u6838\u51C6\uFF1A{operation}\uFF08{game}\uFF09",
    write_done: "\u5DF2\u5728 Backloggd \u66F4\u65B0 {game}"
  },
  series: {
    empty: "\u6B64\u7CFB\u5217\u6C92\u6709\u5176\u4ED6\u904A\u6232\u3002"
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
  Badge as Badge8,
  Button as Button16,
  Codicon as Codicon9,
  DropdownMenu as DropdownMenu2,
  DropdownMenuContent as DropdownMenuContent2,
  DropdownMenuItem as DropdownMenuItem2,
  DropdownMenuSeparator,
  DropdownMenuTrigger as DropdownMenuTrigger2,
  ErrorState as ErrorState3,
  SegmentedControl,
  Tip as Tip2,
  host as host5,
  pluginSettingsHref,
  queryClient as queryClient4,
  useI18n as useI18n3,
  usePluginI18n as usePluginI18n4,
  useQuery as useQuery6
} from "@hermes/plugin-sdk";
import { useCallback as useCallback5, useEffect as useEffect10, useRef as useRef5, useState as useState9 } from "react";
import { jsx as jsx32, jsxs as jsxs27 } from "react/jsx-runtime";

// desktop/assets/plugin-icon.png
var plugin_icon_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAXFklEQVR42uWbe5Rdd3XfP/v3O+feOy/N6GnJEpaNLWzJVvGLKClkyYvwMNhNgulENMElz5WXU0pX00KaoMoNTkqa0mDCCrQ1SYHQoNTURbYpULAANzg4sWNkSRgjJMt6WNI878zcxznnt/vH75x7f+fMHdnualdWV2etWXPn3nPP+e3924/v/u79g//Pf+TlXb7XwCPmb3XFu1/k84O3ONjn/g8/ddL+v7exL23N8hI+F8BrdNNtNxmVXSp6Fc4N+0uMgIoCggEBzb+kCIJBTflBioiI8df5P0BoWMbf1t9e/f0NEt7E2NLliF1Q5DuIeZSj9x3qW+w+heIZL0sBe03PlC5560+IyD8BdiH2Il/P/++tVPLXUr60917xfvV6gs+C63vfURDjf3tfzz9zSYrI1xX9fY7+yYPLZHlpCsi/sPHW9aLyMSR6GyhomqFkvUWp38/eAjV/LZUwEQpVEpblihAD6nLrsGXFyAAFFvcRb04YImwtX0D2J6oLd3F4/8JKSpCVhX/rVlF9GIm245Kuv7szIN6yqRhWKHQgqCL5v4OUUBUmtJ7CCqTyumI1PcXkfuav85sUN2Ky5DF1yW0c/eTUICWYgQoZ/7EJcfogYrbjuh0g8sIHW+d3X5HKoi+q4YoFlC7KXVW1bwkigZbz69Xl1wTP1fB2CqgFLGm7g4l2iTGfY8dkjcnDUl1SRQGTBvY5aXQ+iomuxaUdIC5vtfYXULWCcCdLu1MOgb2/JcWFQg94zrL/A6VV79O3kpis08E2flh0+HfYvz9jctKssEGTFvZnbHjLG8XYL+KSLkrkH/BiAU9QVUSqCjADFgcYU961kvt4L1sWGCWIO6FbGFO5vfgM0n+2gjqMtZrpzRy574merGUL2K/+6+79qIL2olxgfhXti/cCVPNnDdgJpWyyUgTLQf6Sm7xSCZQs33mh4iIEyim5lyCi2NiI4Tf8Xi9zgb0GcKx/4/UgfxeXZt6PwoheXUzwoJL/hQsIFyrLTdgY/2vzXaua/KDXoUWpVhRcvNbq96y4xInIbVz7069g//4sl7lQgIe3RuRHkdgAWUkOpCycDlLEoOgdmipgBYkMEnnz1NShi110poUudHJAM2j3ZXBaZRBOMMvTMIiiKVE8ZIQ3ekj9SKiAW5xXqPxgLp2UN0CXm3LxvgSalsAirCCRIDZPh4lDFxLcdAs33ULbXexoROOGSxj7+9sZfu0WtJNBpjkK1N5SevfXQdmkqgRdMWiqoGrM68L3Iv+tfQ4wqG71aQbBI9ABCG6F3bd5HnaKdjPoOjRz/rPhGLt+mNrlE9SuXsPQDZto7NxAtG0N8cgoBouizP23Q5z+R1/wKV0MqiZXvlRMekB6DLOB5u4VZlxVQZ3g9Mp+0XSQqCfLlsk6nfnR0o2qKY3CODQPuIXwgi52IXEwWiPeNEL8yjU0rl1P/dUbaey8hNqVq7G1EQQho0VyYo7Fr50gOXSe9lNnGL39Gtbs2UXzy8eYv/cv0fWjYAxSiyA2iOmnN9W8OlkRf+gg1xFvsWbM/+sBUV8BWUt6cEr6KXZ5MBKf7grztII2uwz/8GWs/pkbqV+/kforJzBmyN82bdE9Nkvzwe/SfuoF2ofOkhyfIT235JWmDrqO1pNnGHvL1ay56zVE64boHpslOT5HcnoB1+x690AgslC3yFCcx6PAHXpQvFiqLleSliNYVAnLeZpy0s//oSZN2c8jg861GXv7drb+8R4cSuup08z82dO0nzxN58gFkhOzpBcWoZX4RUUGahZTj5CJhg+GzqGJIz0/T+NV6xl6/xuwWFJS0vlFkufm6DwzTXJ0is6zM3SemSL53hwyUu/Hi2U1RRUu9zKSrKyAMLi9WL0kgiYZZqLOhnveQPvkLM/t+TTd71yANIerNQu1CIktTMQ+OOfryLoppmbRHJm7uRbaTOiemOHUu/6c+rY11K/ZQO1V66i9ai1jt15FfMdOICKlw8zHHufCPd+EugzICpTBU6gUcRdRgOrgtDdIGSLQTYmumCC6dDVTH36U7rdOYl4x0QuePkkIBshchjpRMSJZkrF+/RjnzzextQgVQbuO5NQ8w9vW0j05Q+ep0zmiU6KROnZ8mGjTKGbjKkYnr2XdL76WztFp5j9zBFkzDG6A3/dcooQc9WLFUL8ykUrkraIuFKyQzbVx3S524yiM1Hz2yRyaaZ6JlHSxgyBEkRE33+JNu6/hO//jbtlz+41ks4tEtQico3tiBjMyRLx53N9rJIKGJV3q0Dl+jsWvP0vzz5/k7LsP0JmfZeTNVw6AzIOKrAJ02WUWvdwFZCWz1wq2FySGbLpNeqpJ/ep1UItKoAzncMbwA7uu5C+f+D7aSVi3aZx//9t7ZPVYzMfveYc8/cwZPXT0FBIZkudmfDm/dhg5co4HPvUrXPPKDRz97lmOn57l2Atz3P/5x3l+YQlbs7j5brBBFTjd4wcKNKsDU3nfAlxHgoQry03fLA+K1kArpXtshnjrBGas4f1fBGsNrtnig//0rTz2+d+QD/3mHUirw0f2TXLZ5RtYmm+yaqzBZ+/9aVaNNdBuhjuziCDUtkxA5njsqec4O7XAzqs3yy/ueS0f+hd38uYfuAa3tkHcGKV16HyetatI1AQWURRXg9Nm3wJMXUlzRwqLlRBmhu8XYCNxdJ+ZYuRHrsKsHyb9/gxxIyY5N8ddv/pmfv2uN0l7fpZ//HO3yK7rL9Mbt2+R9twi1hoW5xbZvmOz3Pdv7tQ9d36U5MwCSkb0igk0Uz7wh/+dD/zbA5A5pR4xsnqE9tkmYz91PRmQPjvjM5EGe5b7vRIas+kDJXOxLFCqrbUSIrTMO4ggCGqE5LtTGGrEW1bhjk2TTDd5y9+7gXvvfrukix0asQVVfugHtwukvWRdR6Gb6Ntv38U/eMdTfOqLf40lI1k/zHXXXMq3v7GX+bklOXFqRk+cneOb3z7BB3/389SvvYSMhO7xWahFPgCWeEbxwKlQiCnBZH2RGJCbu/Z5gLLoUsIdRJbOsRkUpbFtHa0DR7jhlqt56BO/DIi2Wok0l7o6PbvE2QtNOT+9wLmpBT1zYYEzLzQ5c36Os9OLnDo5haRC+3yTkStW8/y5eX7z3z3M1Zet062bJrhxxxau2LKGP7j3S8RXbyA7u0B6vpXXbheh0UoxYDl9FZVjQCw9ZsoX0qUIW/q/qApjS/p8k4wO8bZ1YAyznZQf+9X7OHlymumZJZ1ptmi2ErSdKZ20n7LE+Dhixe9kktF9YYGhHRs500n5wN33e+AUGxhqQOYgFjZsX0f78DQspbCqERRNYVUYFFOyQpZYFgOcarWU1D61mfMNFRIzjkinWmQXFomvXAOjdb7/xEm+/43vwZoGDNUgUVjKkFpMtHaszHLlf50RXDul8zfnyTa3sEM1zHgD7WRkzY4vsCJDtHEc1o3QPvI9SPM45IKdDxliGcQe6UXSYMCnFbstBNVxVXgFiQw61yE7s0i0bS0ojP74dibuuJZ422p0KCZb6NA5dI75//Rt2o+e8kqpWmOWQZKx8NVnGbttG5c+sAdGGtBs037qBRY/d4Slh75LbfflGBp0j0wFvh2wwiUrYGWMMFgBveCn4ER99YSIqRAEIQPls0P7W2fIFlps/MTbGLt9e+5JGZo5xELtuk2Mvn07cx/5KxYeeAaXZN6k8QFLhixjP3Udq/7hq5EowuEQB2ImiP/OpYy+89XM3vsYydMXcDi6x+cgtsGGalCumbLgxoSbNpDOUTbdPiyO7yBmC+oyldwO5CJICwEL2kqoXTXBho/dRmPnJpKFVs6J+OszdagqJrbYeh3XbePyWCA5iSmNCI1jXCuBzCHG0MIRK0QqpALRyAgLBw6THp1h8cAJkueaSD0uBzxTgJ8cpxgpLMVhbYTLntBvfuTGwVBYRHMhtS+8DCY7CxNzPlus/Z3XU9+5me78Iliha5UpkzAjqe8oWINzSnexTeYEV4vRRg1txGS1mDRV0oWO3yJrWBLHNolYawxL1mGNkDYXGLl9B8SG5OiFvCQO/d/0/xpTXq/pWcLF+gIixU3CYKclf3X9h1rv/+O/dBNDu6+i21xAYqtdnG5Qwzt1FW/TIWqquNz21IBTxWX5r1NfDue1hQBLZLzHreKRbDNfcJu5gRpLZNjIkrVajP3KzdRu2oguJLmggQLCqG9spaO0PA2awX2cHBKXyE0pQ2IRtJNir5hg4q6bSbsdMIYYaON4j5vg3mwj/8Ft5haGaaPERWgtaPQSvypYIFFlDOHndQxRlY0ulp90Y7RwqqiKQ4ktY3fdCGlWIT0qbJbq8vRYSQOmKr8PXqaHeYuSttQEJc/dC13G3nktZv0qtJvRNcoFMmZyUjkjE4dKCpwnZYaUDIdKn3AqVuPU0cQRo7ygXb5gWhixmonTAyx6KkadLJhMtN3VxusvI75+nWeVRCseapZ3j/rF3sWgsKiP6rnpB8C/eC15sNFEMRuGGZvcgWYJXaNsxfJONy5dlOtp9Boze3SUG2jQJOM+maetGhBL/kUq8Ftugtt1lAPS5L3mPF+WJU7QZUocX3abWaOWf2WmeSBbklWjowzfcTVzTzwKYwUWMMubpkVcKDKBsStAYTukZGmf7Sl5S4gCc0tY7NB40zaiy1ejix0WjfLjbphfc2s8o4yS5pq/VUe41fk28aO2rY9Jh1GEnDPWJo7XuZq8202IQ3k3a/Xr2uF+WSQR0U+4dfIa1xBEdJ+u5YumTZKlWn/DZWI+/Ne4JEOsrXRJpdK70QJ0reACWUu0x4NLD/xo2P0pBRNl+K1XkWFwRdugl0EGsCwBY60CLr+/yxcxK0oqYDA4lBdIcSKkqJwkAzEKIqc1owO4dordOq61my6BpcSnvBKt50oNV0UGttqi8irLzcyQ+u4RTgUXeMkotV2XkqZdMDCC4XMsMSxTJKjeqsNc6wk7DsiiPqMdaQp6hIS6GrKecpUGhm+T8DPmnN6mozwgTWZwfMit5ZgkfNjMgArrNdJ7ZdZTaE5wGIlfu4X2l54rtwqqtX+REsW8GCm6ArsuQeSwAosJtV0bMZtXkbYTRAwxynFJeT/TNMnYwCXs0DqC8J+lyadlTsekxojYUv/TKeJEdFisPqCLcr9ZQBC+mm3iNQyDCpmBfyYXGBVLrEJMpCqI4ohu2uCpM+fARP02nLEBY7wy27W8FhCDkoksA79BcEkd8Q0b/QNdglrIgBqGMSwiKaKCJVLy9yekrquI8DFbe64oPmKLA8aIUNA6yGVEoJkgkV7hYoZtpGuI6eAkA1EB6aQaXTEu9tIRsjNtZCgKdrq67gGt+GoQVHUeAatoAYXDUlJRH98iQ7xzQw/cFKpyCB2BBoYPmXm+pV2WcHxFWtRU6GjYtRVVdaLB5qT5aMcUjr1mjve5CX2eJf7INGlg6AqoiPbYqFRFxutEV0yQPXcKRiqUfo8P8JlNSpltUAzIg5uExGJv1kf9bqnzvb7LJ3A4nBRN3X5Qs1hOkvEfZQEjoqMpYmuRuJoNI6IUZXavn4qII2O4leins6Y8aBZpoWTGaB1Lpioqon4jNNd7hFwxAV99fsDwlJTAnKqA6AppMGsJ0VBAfw/oBeIpbzNWR9YNQ1oIIAGw8d+PMaxR8ZlhtIZOL5GdnCabbaOtBO061HmlisV3i0ZrRGuHkMvHZHyopt2FLpE1WIUM7U+hFK0ebwxiN46UJ0RCJKjh1EjeKV/JAjRgWHUQTygKmSLDFjMUoU61AM2IoEXqQcicw8UGjJGl3/sLWn96BDfdRhPNy2B6gAty3i7yVWH0ynHG/vkuqb1+K+lCC6zJm5KmZ+EuX6RFMavqfaATUvdhwHdacKPmRVwgp79UeySIb1UHHWHtsznqL0C1zxyK86UvTpj95Yfp7H8GJoaQyCI1U0lPIWb3Pf3k0BTT73qQVb93C0Pv2EHWbItEFhHBOdf3oKLAyrJyR7g0U1jhDA0r9AXskPZAgxZkh/G+nZueIhBHuJkO2YUWREYQz5sUOEKcIrFF1DD78w/Ruf9ZZNO4b3OLQV3uixhwOewO2hEqBlk1hAzVmX/PV2h98mmisRHIXLEhWsWn2enFYD7IBd2gANcZGTjXFiDB1QEf5lXYLyMKnt2PuOhMl+43nicyNSTVPqp36tvXKsz8wkN0HjqGrB+FVPMAZMocQ3V4MmefcAI2QlYNM//er7H0p4eQ0SFc4lDV3qSml9eRPn4OGnGZHA0Doa4wVVI2iNO5AeaN9TCChkNiTmE4ZvHjT5LNLGLGakjq/G8jxhjD3C89TOdAIbzLLdHkbi+9WkPz3mFhqhqasBZKGGL+fV+n/WeHicby+ezMxxEzMkz3iydInjjnW+UMGNNdNvCxEh/gJvLuuRSjZcu5kjxwyVCN9Pg8s7/wIHJqiWhsmGhsGLnQYe7nHqbz+WPI+hE0pU9KAJorQQqeUcTPA4vJSRdPYWmPwTVeCSMN5t/3NVqfeJKoHmNH69jROp2Dx2ne/RdIIy67krAsBQbKWIETZHckl206jIm2oZqCml5YK8poqXCBzQ72khHqr3sFaoXuo6fInl9Axhu+Oyzidz4cf61A7MIqBMmTQtniep0t59ClLvHNG4m2rcGdWaD7+DmwfgbBg6OCBSKgwArFmgwbxbjka/qV391dzA1H/jl7DexLVX7yOTF2m2aJhrBRBsFhBzLWwM2nLO1/xgs5HCPjDf+ZBP4XjrVXJ8wlGD2mPOlVqluiCJmISJ6aInn8HMQWGa37KlCDmcNe7a/VTpFirOLS7+UnTwwHcVEwJ+jA/E8wPyIiqqqVokjKQ54iHshEBlk91M+1WpnfXzYaH0LrQEipeJ1UprwKODtSh1VBYCt2PpwIYcBgRP6pih4cEANuySMV/8XPtomVChcoOXAtzQeIAazPPM6nNsWnSw36jMqAQUaxiNjlQTbfQS3Sbm/wMSA9s5xdDd8L5wRLgCg/0CJiyTrzmORhPyb3L8NZ4X0O9hqOf+pvQL+stmZBMsl9WIxBxQSZ1/SBTLUrKwYxuXDYoFPrc3xxTZgRRGyeJYpr+r+aC6NVylsCsw87RKErkAdS0Yx4yCj6Sb70++eY/KwtfCTIGYclJ1LeK6qZDyYFOSp9n5YKBR342bIdQwNBbO97mtPuBbgqagivuKpCpaTE3v1NWVF936+M3AsOiSxJa5q0/tugwv6n+0PEgQIUJi1znznNxM5MoqE3qqZJ0eDpK8FW+noBfDamMp2R1xXSJ1R7Zp6jzL6QgXUUlifBDlcbHxK0vUwofDjUYRQjjrgea9L+WQ7e800mD1sOf9QNUECghNnPHGT8uq0SD90s6pJciF6rTIOCtnpuoHzExQT1hJQaLj6m5a+N6VlEmdGVftFsAtMP2V6pzAH06wuHtUqtUdPOwt0c/OBHmPysZf++LJR4wNm6w358fvYP/ivjO9eJjX8IESOQSBHQxB97C13CH2sb0EfMrUYKnwyVUCDEIGBp4FolpVXBTWjq/QMSiogDdUS1GGOspu3f4pF/fbcX/ieyl3psTmCvH6K+/F13Shzdg61vQR3qUh+He4jqImPyvZMhZVL1xQ9GaeUkWDBhSVDchAowxkdTG4GJwSVH1KW/ziP3PMjkpPVnBF72wcn8aMk1d64lq/+sIHcA12HMKMGOlgYrTaWhKhc5IUbpuNvyUrY/2FRmdw2BUoKzhOrmMPKkKp+hef6T/NXHly4m/Es8O9w/XwPAVb+2BZItGIbRzBBFxYCDYnukpPp54/y1SF4OFnKZ/mfWCURlZqKwLslnaawRMqPY/Hslx3VCZBSpNRFzkoP7zvaXfnHhX95Z3N27o5d/2Ppv40eF3Xtf8lr/NwTaawrMUD2A9H//ZxLYHzy08nr/Dn25J8f/FzPGxCCGZuEuAAAAAElFTkSuQmCC";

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

// desktop/src/components/skeletons.js
import { Skeleton } from "@hermes/plugin-sdk";
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
var RAIL_ROWS = [72, 58, 84, 64, 76, 52, 68, 60];
function loadingLabel(t) {
  return t ? t("app.loading") : "Loading\u2026";
}
function statusProps(t, className) {
  return {
    "aria-busy": true,
    "aria-label": loadingLabel(t),
    className,
    role: "status"
  };
}
function cardSkeleton(index, ratio = "poster") {
  return jsxs2(
    "div",
    {
      className: "hg-card hg-skel-card",
      children: [
        jsx3(Skeleton, {
          className: `hg-skeleton hg-skel-poster hg-skel-poster--${ratio}`
        }),
        jsx3(Skeleton, {
          className: "hg-skel hg-skel-line hg-skel-line--title",
          style: { width: `${52 + index % 4 * 11}%` }
        }),
        jsxs2("div", {
          className: "hg-skel-badge-row",
          children: [
            jsx3(Skeleton, { className: "hg-skel hg-skel-line hg-skel-line--meta" }),
            jsx3(Skeleton, { className: "hg-skel hg-skel-badge" })
          ]
        })
      ]
    },
    `card-${index}`
  );
}
function PageSkeleton({ dir, t }) {
  return jsxs2("div", {
    ...statusProps(t, "hg-page hg-skeleton-page"),
    dir,
    children: [
      jsxs2("div", {
        className: "hg-page-header hg-skeleton-header",
        children: [
          jsx3(Skeleton, { className: "hg-skel hg-skel-icon" }),
          jsx3(Skeleton, { className: "hg-skel hg-skel-title" }),
          jsx3(Skeleton, { className: "hg-skel hg-skel-badge" }),
          jsxs2("div", {
            className: "hg-skeleton-tabs",
            children: [
              jsx3(Skeleton, { className: "hg-skel hg-skel-tab" }, "tab-1"),
              jsx3(Skeleton, { className: "hg-skel hg-skel-tab" }, "tab-2")
            ]
          }),
          jsx3("div", { className: "hg-grow" }),
          jsx3(Skeleton, { className: "hg-skel hg-skel-action hg-skel-action--icon" }, "action-1"),
          jsx3(Skeleton, { className: "hg-skel hg-skel-action hg-skel-action--icon" }, "action-2"),
          jsx3(Skeleton, { className: "hg-skel hg-skel-action hg-skel-action--icon" }, "action-3")
        ]
      }),
      jsxs2("div", {
        className: "hg-skeleton-banner",
        children: [
          jsx3(Skeleton, { className: "hg-skel hg-skel-note", style: { width: 180 } }),
          jsx3("div", { className: "hg-grow" }),
          jsx3(Skeleton, { className: "hg-skel hg-skel-note", style: { width: 64 } })
        ]
      }),
      jsxs2("div", {
        className: "hg-skeleton-library",
        children: [
          jsxs2("div", {
            className: "hg-skeleton-rail",
            children: [
              jsxs2("div", {
                className: "hg-skel-rail-group",
                children: RAIL_ROWS.map(
                  (width, index) => jsxs2(
                    "div",
                    {
                      className: "hg-skel-rail-row",
                      children: [
                        jsx3(Skeleton, { className: "hg-skel hg-skel-note", style: { width } }),
                        jsx3(Skeleton, { className: "hg-skel hg-skel-count" })
                      ]
                    },
                    `rail-${index}`
                  )
                )
              }),
              jsxs2("div", {
                className: "hg-skel-rail-group",
                children: [
                  jsx3(Skeleton, { className: "hg-skel hg-skel-note", style: { width: 54 } }),
                  jsx3("div", {
                    className: "hg-skel-pills",
                    children: [0, 1, 2, 3, 4, 5, 6, 7].map(
                      (index) => jsx3(Skeleton, { className: "hg-skel hg-skel-pill" }, `pill-${index}`)
                    )
                  })
                ]
              })
            ]
          }),
          jsxs2("div", {
            className: "hg-skeleton-main",
            children: [
              jsxs2("div", {
                className: "hg-skeleton-toolbar",
                children: [
                  jsx3(Skeleton, { className: "hg-skel hg-skel-search" }),
                  jsx3(Skeleton, { className: "hg-skel hg-skel-note", style: { width: 74 } }),
                  jsx3("div", { className: "hg-grow" }),
                  jsx3(Skeleton, { className: "hg-skel hg-skel-chip" }),
                  jsx3(Skeleton, { className: "hg-skel hg-skel-chip" }),
                  jsx3(Skeleton, { className: "hg-skel hg-skel-action" })
                ]
              }),
              jsx3("div", {
                className: "hg-skeleton-scroll",
                children: jsx3("div", {
                  className: "hg-grid hg-skeleton-grid",
                  children: [0, 1, 2, 3, 4, 5, 6, 7].map((index) => cardSkeleton(index))
                })
              })
            ]
          })
        ]
      })
    ]
  });
}
function LibrarySkeleton({ t, count = 12, view = "grid", style, ratio = "poster" }) {
  const items = Array.from({ length: view === "list" ? 8 : count }, (_, index) => index);
  if (view === "list") {
    return jsx3("div", {
      ...statusProps(t, "hg-list hg-skeleton-library-list"),
      style,
      children: items.map(
        (index) => jsxs2(
          "div",
          {
            className: "hg-list-row hg-skel-list-row",
            children: [
              jsx3(Skeleton, { className: "hg-skel hg-skel-row-cover" }),
              jsxs2("div", {
                className: "hg-list-row__main hg-skel-list-main",
                children: [
                  jsx3(Skeleton, {
                    className: "hg-skel hg-skel-line hg-skel-line--title",
                    style: { width: `${48 + index % 4 * 9}%` }
                  }),
                  jsx3(Skeleton, {
                    className: "hg-skel hg-skel-line hg-skel-line--meta",
                    style: { width: `${30 + index % 3 * 8}%` }
                  })
                ]
              }),
              jsx3(Skeleton, { className: "hg-skel hg-skel-badge" })
            ]
          },
          `row-${index}`
        )
      )
    });
  }
  return jsx3("div", {
    ...statusProps(t, "hg-grid hg-skeleton-library-grid"),
    style,
    children: items.map((index) => cardSkeleton(index, ratio))
  });
}
function StatsSkeleton({ t }) {
  return jsx3("div", {
    ...statusProps(t, "hg-scroll hg-skeleton-stats"),
    children: jsxs2("div", {
      className: "hg-content hg-skeleton-stats-body hg-stats-page",
      children: [
        jsxs2("div", {
          className: "hg-stats__overview",
          children: [
            jsx3("div", {
              className: "hg-stats__strip",
              children: [0, 1, 2, 3, 4, 5].map(
                (index) => jsxs2(
                  "div",
                  {
                    className: "hg-tile hg-skel-tile",
                    children: [
                      jsx3(Skeleton, { className: "hg-skel hg-skel-line hg-skel-line--meta" }),
                      jsx3(Skeleton, {
                        className: "hg-skel hg-skel-line hg-skel-line--value",
                        style: { width: `${48 + index % 3 * 12}%` }
                      }),
                      jsx3(Skeleton, {
                        className: "hg-skel hg-skel-note",
                        style: { width: `${58 + index % 2 * 14}%` }
                      })
                    ]
                  },
                  `tile-${index}`
                )
              )
            }),
            jsx3("div", { className: "hg-stats__rule" }),
            jsxs2("div", {
              className: "hg-mix",
              children: [
                jsxs2("div", {
                  className: "hg-mix__head",
                  children: [
                    jsx3(Skeleton, {
                      className: "hg-skel hg-skel-heading",
                      style: { width: 96 }
                    }),
                    jsx3(Skeleton, { className: "hg-skel hg-skel-note", style: { width: 56 } })
                  ]
                }),
                jsx3(Skeleton, { className: "hg-skel hg-skel-bar" }),
                jsx3("div", {
                  className: "hg-mix__legend",
                  children: [0, 1, 2, 3, 4, 5].map(
                    (index) => jsx3(
                      Skeleton,
                      {
                        className: "hg-skel hg-skel-line hg-skel-line--meta",
                        style: { width: `${64 + index % 3 * 10}%` }
                      },
                      `legend-${index}`
                    )
                  )
                })
              ]
            })
          ]
        }),
        jsx3("div", {
          className: "hg-stats__grid",
          children: [0, 1, 2, 3].map(
            (index) => jsxs2(
              "div",
              {
                className: "hg-stat-card hg-skel-chart-card",
                children: [
                  jsx3("div", {
                    className: "hg-stat-card__head",
                    children: jsx3(Skeleton, {
                      className: "hg-skel hg-skel-heading",
                      style: { width: 108 + index % 2 * 24 }
                    })
                  }),
                  jsx3(Skeleton, { className: "hg-skel hg-skel-chart" })
                ]
              },
              `chart-${index}`
            )
          )
        }),
        jsxs2("div", {
          className: "hg-stat-card hg-skel-history",
          children: [
            jsx3("div", {
              className: "hg-stat-card__head",
              children: jsx3(Skeleton, {
                className: "hg-skel hg-skel-heading",
                style: { width: 92 }
              })
            }),
            jsx3(Skeleton, { className: "hg-skel hg-skel-history-line" }),
            jsx3(Skeleton, {
              className: "hg-skel hg-skel-history-line hg-skel-history-line--short"
            })
          ]
        })
      ]
    })
  });
}
function SettingsSkeleton({ t }) {
  return jsxs2("div", {
    ...statusProps(t, "hg-settings-section hg-skeleton-settings"),
    children: [
      jsxs2("div", {
        className: "hg-skel-section-head",
        children: [
          jsx3(Skeleton, { className: "hg-skel hg-skel-heading", style: { width: 148 } }),
          jsx3(Skeleton, { className: "hg-skel hg-skel-note", style: { width: 236 } })
        ]
      }),
      [0, 1, 2, 3].map(
        (index) => jsxs2(
          "div",
          {
            className: "hg-skel-setting-row",
            children: [
              jsxs2("div", {
                className: "hg-skel-setting-text",
                children: [
                  jsx3(Skeleton, {
                    className: "hg-skel hg-skel-setting-label",
                    style: { width: 112 + index * 20 }
                  }),
                  jsx3(Skeleton, {
                    className: "hg-skel hg-skel-setting-hint",
                    style: { width: 196 + index * 26 }
                  })
                ]
              }),
              jsx3(Skeleton, {
                className: `hg-skel hg-skel-setting-control${index === 1 ? " hg-skel-setting-control--toggle" : ""}`
              })
            ]
          },
          `setting-${index}`
        )
      ),
      jsxs2("div", {
        className: "hg-skel-setting-note",
        children: [
          jsx3(Skeleton, { className: "hg-skel hg-skel-note", style: { width: "42%" } }),
          jsx3(Skeleton, { className: "hg-skel hg-skel-note", style: { width: "68%" } })
        ]
      })
    ]
  });
}
function PlayDialogSkeleton({ t }) {
  return jsxs2("div", {
    ...statusProps(t, "hg-dialog__list hg-skeleton-play"),
    children: [0, 1, 2].map(
      (index) => jsxs2(
        "div",
        {
          className: "hg-skel-choice",
          children: [
            jsx3(Skeleton, { className: "hg-skel hg-skel-choice-cover" }),
            jsxs2("div", {
              className: "hg-grow hg-skel-choice-body",
              children: [
                jsx3(Skeleton, {
                  className: "hg-skel hg-skel-choice-title",
                  style: { width: `${54 + index * 9}%` }
                }),
                jsx3(Skeleton, {
                  className: "hg-skel hg-skel-choice-meta",
                  style: { width: `${68 - index * 8}%` }
                })
              ]
            }),
            jsx3(Skeleton, { className: "hg-skel hg-skel-badge" })
          ]
        },
        `choice-${index}`
      )
    )
  });
}
function ImportPreviewSkeleton({ t }) {
  return jsxs2("div", {
    ...statusProps(t, "hg-stack hg-stack--xs hg-skeleton-import"),
    children: [0, 1, 2].map(
      (index) => jsxs2(
        "div",
        {
          className: "hg-skel-import-row",
          children: [
            jsx3(Skeleton, { className: "hg-skel hg-skel-import-check" }),
            jsxs2("div", {
              className: "hg-skel-import-body",
              children: [
                jsx3(Skeleton, {
                  className: "hg-skel hg-skel-import-name",
                  style: { width: `${50 + index * 10}%` }
                }),
                jsx3(Skeleton, {
                  className: "hg-skel hg-skel-import-meta",
                  style: { width: `${72 - index * 6}%` }
                })
              ]
            }),
            jsx3(Skeleton, { className: "hg-skel hg-skel-badge" }),
            jsx3(Skeleton, { className: "hg-skel hg-skel-import-action" })
          ]
        },
        `import-${index}`
      )
    )
  });
}

// desktop/src/components/PendingWrites.js
import { Button as Button2, queryClient, useQuery } from "@hermes/plugin-sdk";
import { useEffect, useState } from "react";
import { jsx as jsx4, jsxs as jsxs3 } from "react/jsx-runtime";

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
    const host11 = url.hostname.toLowerCase().replace(/^www\./, "");
    if (host11 !== "backloggd.com") return false;
    const parts = url.pathname.split("/").filter(Boolean);
    return parts.length === 2 && parts[0].toLowerCase() === "u" && NAME.test(parts[1]);
  }
  return NAME.test(raw);
}
function errorText(t, error) {
  let code = typeof error === "string" ? error : error?.code || error?.body?.error;
  if (code && typeof code === "object") code = code.code;
  if (typeof code !== "string" || !code) code = "unknown";
  const params = error?.params || error?.body?.params || error?.body?.error?.params || {};
  const key = `errors.${code}`;
  const text = t(key, params);
  return !text || text === key ? t("errors.unknown", params) : text;
}

// desktop/src/lib/writes.js
var WRITE_STATUSES = [
  "playing",
  "completed",
  "backlog",
  "wishlist",
  "shelved",
  "abandoned",
  "retired",
  "played"
];
var NUMERIC_FIELDS = ["platform", "hours", "minutes"];
var PENDING_STATUSES = ["pending", "done", "rejected", "failed", "expired"];
function optionalNumber(value) {
  if (value === "" || value === null || value === void 0) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : void 0;
}
function writeFields(operation, form = {}) {
  if (operation === "add" || operation === "status") return { status: form.status };
  if (operation === "rate") {
    const value = form.rating;
    return { rating: value === "" || value === null || value === void 0 ? null : Number(value) };
  }
  if (operation === "favorite") return { favorite: Boolean(form.favorite) };
  if (operation === "fields") {
    const out = {};
    if ("review" in form) out.review = form.review == null ? "" : String(form.review);
    if ("reviewSpoilers" in form) out.reviewSpoilers = Boolean(form.reviewSpoilers);
    if ("startDate" in form) out.startDate = form.startDate == null ? "" : String(form.startDate);
    if ("finishDate" in form)
      out.finishDate = form.finishDate == null ? "" : String(form.finishDate);
    for (const key of NUMERIC_FIELDS) {
      if (!(key in form)) continue;
      const parsed = optionalNumber(form[key]);
      if (parsed !== void 0) out[key] = parsed;
    }
    return out;
  }
  return {};
}
function pendingText(t, item) {
  const operation = item?.operation || "";
  const label = t(`writes.op_${operation}`);
  const game = item?.game ?? {};
  const title = game.title || game.slug || "";
  const params = item?.params ?? {};
  let detail = "";
  if (operation === "add" || operation === "status") {
    detail = params.status ? t(`status.${params.status}`) : "";
  } else if (operation === "rate") {
    detail = params.rating === null || params.rating === void 0 ? t("writes.unrated") : String(params.rating);
  } else if (operation === "favorite") {
    detail = params.favorite ? t("writes.value_on") : t("writes.value_off");
  } else if (operation === "fields") {
    const count = Object.keys(params).length;
    detail = count ? t("writes.fields_count", { count }) : "";
  }
  return [label, title, detail].filter(Boolean).join(" \xB7 ");
}
function pendingStatusKey(status) {
  return PENDING_STATUSES.includes(status) ? `settings.pending_status_${status}` : "settings.pending_status_pending";
}

// desktop/src/components/PendingWrites.js
function PendingWrites({ api, t, compact = false, onChanged }) {
  const pending = useQuery({
    queryKey: [ID, "pending"],
    queryFn: () => api.pending(),
    staleTime: 5e3
  });
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const items = pending.data?.items ?? [];
  const open = items.filter((item) => item.status === "pending");
  const refetch = pending.refetch;
  useEffect(() => {
    if (!refetch) return void 0;
    const id = window.setInterval(() => refetch(), 5e3);
    return () => window.clearInterval(id);
  }, [refetch]);
  const act = async (id, action) => {
    setBusy(id);
    setError("");
    try {
      if (action === "approve") await api.approvePending(id);
      else await api.rejectPending(id);
      await queryClient.invalidateQueries?.({ queryKey: [ID] });
      onChanged?.();
    } catch (err) {
      setError(errorText(t, err));
      await queryClient.invalidateQueries?.({ queryKey: [ID, "pending"] });
    } finally {
      setBusy("");
    }
  };
  if (!open.length && compact) return null;
  const itemRow = (item) => jsxs3(
    "div",
    {
      className: "hg-pending__item",
      children: [
        jsxs3("div", {
          className: "hg-grow hg-stack hg-stack--xs",
          children: [
            jsx4("span", { className: "hg-pending__text", children: pendingText(t, item) }),
            item.status !== "pending" ? jsx4("span", {
              className: "hg-note",
              children: t(pendingStatusKey(item.status))
            }) : item.expires_at ? jsx4("span", {
              className: "hg-note",
              children: t("settings.pending_expires", { when: item.expires_at })
            }) : null
          ]
        }),
        item.status === "pending" ? jsxs3("div", {
          className: "hg-pending__actions hg-row",
          children: [
            jsx4(Button2, {
              type: "button",
              variant: "secondary",
              size: "xs",
              disabled: Boolean(busy),
              onClick: () => act(item.id, "approve"),
              children: t("settings.pending_approve")
            }),
            jsx4(Button2, {
              type: "button",
              variant: "ghost",
              size: "xs",
              disabled: Boolean(busy),
              onClick: () => act(item.id, "reject"),
              children: t("settings.pending_reject")
            })
          ]
        }) : null
      ]
    },
    item.id
  );
  if (compact) {
    return jsxs3("div", {
      className: "hg-pending hg-pending--compact",
      role: "status",
      children: [
        jsx4("span", {
          className: "hg-pending__text",
          children: t("writes.pending_banner", { count: open.length })
        }),
        itemRow(open[0]),
        error ? jsx4("p", { className: "hg-error", role: "alert", children: error }) : null
      ]
    });
  }
  return jsxs3("div", {
    className: "hg-pending hg-stack hg-stack--sm",
    children: [
      jsx4("h3", { className: "hg-label", children: t("settings.pending_title") }),
      error ? jsx4("p", { className: "hg-error", role: "alert", children: error }) : null,
      items.length ? jsx4("div", {
        className: "hg-stack hg-stack--xs",
        children: items.map(itemRow)
      }) : jsx4("p", { className: "hg-note", children: t("settings.pending_empty") })
    ]
  });
}

// desktop/src/components/PlayDialog.js
import {
  Badge,
  Button as Button3,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@hermes/plugin-sdk";
import { jsx as jsx6, jsxs as jsxs4 } from "react/jsx-runtime";

// desktop/src/components/Cover.js
import { useEffect as useEffect2, useRef, useState as useState2 } from "react";
import { jsx as jsx5 } from "react/jsx-runtime";
function Cover({ alt = "", className, fallback, fallbackClassName, priority = false, src }) {
  const [status, setStatus] = useState2(src ? "loading" : "error");
  const imgRef = useRef(null);
  useEffect2(() => {
    setStatus(src ? "loading" : "error");
  }, [src]);
  useEffect2(() => {
    const settled = imageStatus(imgRef.current);
    if (settled) setStatus(settled);
  });
  if (!src || status === "error") {
    return jsx5("span", {
      className: join(fallbackClassName, "hg-cover-fallback"),
      "aria-hidden": "true",
      children: fallback
    });
  }
  return jsx5("img", {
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
  return jsx6(Dialog, {
    open: true,
    onOpenChange: (open) => {
      if (!open) onClose?.();
    },
    children: jsxs4(DialogContent, {
      className: "hg-dialog",
      children: [
        jsxs4(DialogHeader, {
          children: [
            jsx6(DialogTitle, { children: t("play.title") }),
            jsx6(DialogDescription, { children: t("play.body") })
          ]
        }),
        body(),
        jsxs4(DialogFooter, {
          children: [
            jsx6(Button3, {
              variant: "secondary",
              size: "sm",
              onClick: onAnother,
              disabled: loading,
              children: t("play.another")
            }),
            jsx6(Button3, {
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
    if (loading) return jsx6(PlayDialogSkeleton, { t });
    if (error) return jsx6("p", { className: "hg-note", children: errorText(t, error) });
    if (!items?.length) return jsx6("p", { className: "hg-note", children: t("play.empty") });
    return jsx6("div", {
      className: "hg-dialog__list",
      children: items.map((item) => {
        const reasons = (item.reasons ?? []).map((reason) => reasonLabel(reason, t)).filter(Boolean);
        return jsxs4(
          "button",
          {
            type: "button",
            className: "hg-choice",
            onClick: () => onOpen?.(item),
            children: [
              jsx6(Cover, {
                className: "hg-choice__cover",
                fallbackClassName: "hg-choice__cover",
                src: item.cover
              }),
              jsxs4("span", {
                className: "hg-grow",
                children: [
                  jsxs4("span", {
                    className: "hg-choice__title",
                    children: [
                      item.title,
                      item.rating !== null && item.rating !== void 0 ? jsx6(Badge, {
                        variant: "secondary",
                        children: t("library.card_rating", { value: item.rating })
                      }) : null
                    ]
                  }),
                  reasons.length ? jsx6("span", { className: "hg-choice__meta", children: reasons.join(" \xB7 ") }) : null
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
import { Button as Button4, Loader } from "@hermes/plugin-sdk";
import { jsx as jsx7, jsxs as jsxs5 } from "react/jsx-runtime";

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
function shortDate(iso, locale = "en") {
  if (!iso) return "";
  const then = Date.parse(iso);
  if (Number.isNaN(then)) return String(iso).slice(0, 10);
  return new Intl.DateTimeFormat(locale || "en", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(then);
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
    return jsxs5("div", {
      role: "status",
      "aria-live": "polite",
      className: "hg-banner",
      children: [
        jsx7(Loader, { className: "hg-banner__loader", label: label2 }),
        jsx7("span", { className: "hg-banner__text", children: label2 }),
        jsx7("span", { className: "hg-progress", "aria-hidden": "true" }),
        jsx7(Button4, {
          variant: "ghost",
          size: "xs",
          onClick: onRefresh,
          children: t("library.refresh")
        }),
        onCancel ? jsx7(Button4, {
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
  return jsxs5("div", {
    role: "status",
    className: "hg-banner hg-banner--stale",
    children: [
      jsx7("span", { className: "hg-banner__dot", "aria-hidden": "true" }),
      jsx7("span", { className: "hg-banner__text", children: label }),
      jsx7(Button4, {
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
  "sections.dropped": "Dropped",
  "series.empty": "No other games in this series.",
  "settings.connection_last_validated": "Last checked",
  "settings.backup_restore_body": "Restore this backup? The current library will be replaced.",
  "settings.backup_delete_body": "Delete this backup permanently?",
  "settings.trash_restore_body": "Restore this entry? It will replace any newer personal data for that game.",
  "settings.trash_delete_body": "Delete this entry permanently?",
  "writes.add_game_placeholder": "Game title, slug or id",
  // Writes / connection
  "errors.auth_required": "Connect a Backloggd session first.",
  "errors.auth_expired": "Your Backloggd session has expired. Reconnect it.",
  "errors.auth_invalid": "The Backloggd session could not be verified.",
  "errors.auth_mismatch": "This pending change belongs to a different Backloggd account.",
  "errors.browser_unavailable": "Hermes browser access is unavailable. Paste your cookie manually instead.",
  "errors.browser_no_session": "No Backloggd session was found in the Hermes browser.",
  "errors.log_missing": "No Backloggd log exists for this game.",
  "errors.write_failed": "The change could not be saved to Backloggd.",
  "errors.write_unconfirmed": "The change may not have reached Backloggd. Check the site before retrying.",
  "errors.write_unsupported": "This change is not supported.",
  "errors.pending_not_found": "That pending change was not found.",
  "errors.pending_conflict": "That pending change was already decided.",
  "errors.pending_expired": "That pending change has expired.",
  "settings.connection_title": "Backloggd connection",
  "settings.connection_connected": "Connected as",
  "settings.connection_disconnected": "Not connected",
  "settings.connection_source_browser": "Hermes browser",
  "settings.connection_source_manual": "Cookie",
  "settings.connection_browser_button": "Connect from Hermes browser",
  "settings.connection_manual_label": "Session cookie",
  "settings.connection_manual_placeholder": "Paste the Cookie header from backloggd.com",
  "settings.connection_manual_button": "Connect",
  "settings.connection_disconnect": "Disconnect",
  "settings.connection_disconnect_body": "The plugin will forget the saved Backloggd session. Your library stays on disk.",
  "settings.connection_confirm_bots": "Confirm bot changes",
  "settings.connection_confirm_bots_body": "Ask for approval before a bot adds, edits or removes a Backloggd log.",
  "settings.pending_title": "Pending changes",
  "settings.pending_empty": "No pending changes.",
  "settings.pending_approve": "Approve",
  "settings.pending_reject": "Reject",
  "settings.pending_expires": "Expires {when}",
  "settings.pending_status_pending": "Waiting for approval",
  "settings.pending_status_done": "Applied",
  "settings.pending_status_rejected": "Rejected",
  "settings.pending_status_failed": "Failed",
  "settings.pending_status_expired": "Expired",
  "writes.op_add": "Add to library",
  "writes.op_status": "Change status",
  "writes.op_rate": "Set rating",
  "writes.op_favorite": "Change favorite",
  "writes.op_fields": "Edit log",
  "writes.op_remove": "Remove from Backloggd",
  "writes.label_status": "Status",
  "writes.label_rating": "Rating",
  "writes.label_favorite": "Favorite",
  "writes.label_review": "Review",
  "writes.label_spoilers": "Review contains spoilers",
  "writes.label_start_date": "Start date",
  "writes.label_finish_date": "Finish date",
  "writes.label_platform": "Platform",
  "writes.label_hours": "Hours",
  "writes.label_minutes": "Minutes",
  "writes.save": "Save",
  "writes.saved": "Saved to Backloggd",
  "writes.failed": "Could not save to Backloggd",
  "writes.remove": "Remove",
  "writes.remove_body": "This removes the Backloggd log for this game.",
  "writes.pending_banner": "{count} change(s) awaiting approval",
  "writes.unrated": "No rating",
  "writes.value_on": "On",
  "writes.value_off": "Off",
  "writes.fields_count": "{count} field(s)",
  "game.actions_title": "Backloggd actions",
  "game.actions_remove": "Remove log",
  "game.actions_remove_body": "This deletes all Backloggd logs and journal sessions for this game.",
  "tools.pending_created": "Pending approval: {operation} for {game}",
  "tools.write_done": "Updated {game} on Backloggd",
  "nav.games": "Backloggd",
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
  "library.view_grid": "Grid",
  "library.view_list": "List",
  "library.error_title": "Could not load your library",
  "library.card_rating": "{value}/10",
  "library.community": "{value}/10 community",
  "library.favorite": "Favorite",
  "library.cancel_sync": "Cancel sync",
  "library.collection": "Collection",
  "library.in_collection": "in collection",
  "library.sections": "Sections",
  "library.now_playing": "Now playing",
  "library.open_game": "Open",
  "library.favorites_count": "{count} favorites",
  "library.synced_short": "synced {when}",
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
  "viewer.zoom_in": "Zoom in",
  "viewer.zoom_out": "Zoom out",
  "stats.placeholder_title": "Stats are on their way",
  "stats.placeholder_body": "Charts and highlights land in a later step.",
  "stats.total": "Games",
  "stats.rated": "Rated",
  "stats.unrated": "Unrated",
  "stats.unrated_count": "{count} unrated",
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
  "errors.profiles_unavailable": "Hermes profiles are unavailable in this install.",
  "errors.hermes_profile_not_found": "That Hermes profile does not exist.",
  "errors.hermes_profile_exists": "A Hermes profile with that name already exists.",
  "errors.profile_create_failed": "Could not create the Hermes profile.",
  "errors.game_ambiguous": "Several games match \u201C{query}\u201D: {names}. Use a more specific title or slug.",
  "errors.storage_error": "Could not read or write plugin data. Check disk space, permissions and the data folder.",
  "chat.help": "/games \u2014 library summary\n/games help \u2014 this help\n/games status \u2014 sync state and account\n/games setup <user> \u2014 connect a profile and sync\n/games sync \u2014 start a sync\n/games lang <code> \u2014 set the chat language\n/games top [N] \u2014 highest-rated games\n/games suggest [N] \u2014 what to play next\n/games playing|backlog|wishlist|completed|dropped \u2014 list a section\n/games <text> \u2014 search your library",
  // New parity features (kept in sync with locales/en.json).
  "blocks.personal": "Personal",
  "personal.note": "Private note",
  "personal.note_placeholder": "Notes about this game\u2026",
  "personal.tags": "Tags",
  "personal.tags_placeholder": "cozy, roguelike, replay",
  "personal.queue": "In my play queue",
  "personal.completed": "Completed on",
  "personal.save": "Save",
  "personal.delete": "Clear",
  "personal.open": "Personal notes",
  "personal.description": "Private notes, tags, queue and completion date stay on this device.",
  "stats.history": "History",
  "stats.budget": "Time budget",
  "stats.budget_backlog": "Backlog",
  "stats.budget_wishlist": "Wishlist",
  "stats.budget_completed": "Completed",
  "stats.budget_hours": "{hours} h",
  "stats.budget_games": "{count} games",
  "stats.budget_coverage": "How Long To Beat data for {covered} of {total} games",
  "stats.history_empty": "History appears after a couple of syncs.",
  "stats.history_added": "Added",
  "stats.history_completed": "Completed",
  "stats.history_dropped": "Dropped",
  "stats.history_rating": "Rating changed",
  "stats.history_snapshots": "Syncs",
  "stats.insight_backlog_grew": "Backlog grew by {count}",
  "stats.insight_backlog_shrank": "Backlog shrank by {count}",
  "stats.insight_completed_more": "{count} more completed",
  "stats.insight_rating_up": "Average rating up by {value}",
  "stats.insight_rating_down": "Average rating down by {value}",
  "settings.notifications": "Notifications",
  "settings.notify_enabled": "Send a digest via Hermes",
  "settings.notify_time": "Send time",
  "settings.notify_schedule": "Schedule",
  "settings.notify_daily": "Daily",
  "settings.notify_weekly": "Weekly",
  "settings.notify_weekday": "Weekday",
  "settings.notify_target": "Delivery target",
  "settings.notify_home": "Configured home channel",
  "settings.notify_suggestions": "Include what-to-play picks",
  "settings.notify_stale": "Warn when the library is stale",
  "settings.notify_preview": "Today's digest preview",
  "settings.notify_preview_empty": "Nothing to send today.",
  "settings.notify_test": "Send test message",
  "settings.notify_test_sent": "Test message sent.",
  "settings.notify_active": "Active",
  "settings.notify_off": "Off",
  "settings.export_ics": "Wishlist .ics",
  "settings.import_title": "Import library",
  "settings.import_hint": "Paste exported JSON or CSV. Preview first, then apply.",
  "settings.import_placeholder": "Paste library JSON or CSV\u2026",
  "settings.import_merge": "Merge",
  "settings.import_replace": "Replace",
  "settings.import_preview": "Preview",
  "settings.import_apply": "Apply import",
  "settings.import_cancel": "Cancel",
  "settings.import_done": "Import applied.",
  "settings.import_summary": "Create {created}, update {updated}, skipped {skipped}",
  "settings.import_errors": "Entries with problems",
  "settings.backups": "Backups",
  "settings.backups_empty": "No backups yet.",
  "settings.backup_restore": "Restore",
  "settings.backup_delete": "Delete",
  "settings.trash": "Recently deleted personal data",
  "settings.trash_empty": "Nothing deleted yet.",
  "settings.trash_restore": "Restore",
  "settings.trash_delete": "Delete forever",
  "settings.corrupt_files": "Quarantined files",
  "settings.profile": "Profile",
  "settings.profile_librarian": "Librarian profile",
  "settings.profile_linked": "Linked",
  "settings.profile_not_linked": "Not linked",
  "settings.profile_none": "No librarian profile is linked yet.",
  "settings.profile_create": "Create Backloggd",
  "settings.profile_create_hint": "Creates the Hermes profile \u201Cbackloggd\u201D with the Backloggd role, memory and icon, and copies the current library data.",
  "settings.profile_create_exists": "The \u201Cbackloggd\u201D profile already exists. Link it from the list below.",
  "settings.profile_link_existing": "Pick an existing Hermes profile to link.",
  "settings.profile_link": "Link",
  "settings.profile_select": "Profile",
  "settings.profile_apply_on_link": "Also apply the Backloggd role, memory and icon",
  "settings.profile_apply_hint": "Existing SOUL.md, memory, profile metadata and avatar are backed up first.",
  "settings.profile_apply": "Apply Backloggd role",
  "settings.profile_unlink": "Unlink",
  "settings.profile_persona_applied": "Role applied",
  "settings.profile_persona_missing": "Role not applied",
  "settings.profile_plugin_missing": "The Backloggd plugin is not installed in this profile.",
  "settings.profile_current": "current",
  "settings.profile_default": "default",
  "settings.profile_created": "Created profile \u201C{profile}\u201D.",
  "settings.profile_linked_notice": "Linked profile \u201C{profile}\u201D.",
  "settings.profile_unlinked": "Unlinked.",
  "settings.profile_applied_notice": "Backloggd role applied.",
  "settings.profile_confirm_apply": "Apply the Backloggd role to \u201C{profile}\u201D?",
  "settings.profile_confirm_apply_body": "SOUL.md will be replaced and memory entries merged. Existing files are backed up first.",
  "settings.profile_confirm_unlink": "Unlink \u201C{profile}\u201D?",
  "settings.profile_confirm_unlink_body": "The profile files stay untouched.",
  "settings.profile_warnings": "{count} memory entries were skipped because memory is full."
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
import { Badge as Badge6, Button as Button10, Codicon as Codicon2, Tip, host as host2, usePluginI18n, useQuery as useQuery3 } from "@hermes/plugin-sdk";
import { useCallback as useCallback2, useEffect as useEffect6, useState as useState6 } from "react";
import { jsx as jsx18, jsxs as jsxs14 } from "react/jsx-runtime";

// desktop/src/components/GameActions.js
import { Button as Button5, ConfirmDialog, Input, queryClient as queryClient2, useQuery as useQuery2 } from "@hermes/plugin-sdk";
import { useEffect as useEffect3, useState as useState3 } from "react";
import { jsx as jsx8, jsxs as jsxs6 } from "react/jsx-runtime";
var EMPTY_FORM = {
  status: "",
  rating: "",
  favorite: false,
  review: "",
  reviewSpoilers: false,
  startDate: "",
  finishDate: "",
  platform: "",
  hours: "",
  minutes: ""
};
function inferStatus(log) {
  if (!log) return "";
  if (log.status && WRITE_STATUSES.includes(log.status)) return log.status;
  const flags = log.flags ?? {};
  if (flags.is_wishlist) return "wishlist";
  if (flags.is_backlog) return "backlog";
  if (flags.is_playing) return "playing";
  if (flags.is_play) return "played";
  return "";
}
function GameActions({ game, t, onChanged }) {
  const api = getApi();
  const auth = useQuery2({
    queryKey: [ID, "auth"],
    queryFn: () => api.auth(),
    staleTime: 15e3
  });
  const connected = Boolean(auth.data?.connected);
  const gameKey = game.id ?? game.slug;
  const logQuery = useQuery2({
    queryKey: [ID, "game-log", gameKey],
    queryFn: () => api.gameLog(gameKey),
    enabled: connected,
    staleTime: 5e3
  });
  const [form, setForm] = useState3(EMPTY_FORM);
  const [busy, setBusy] = useState3(false);
  const [dirty, setDirty] = useState3(false);
  const [error, setError] = useState3("");
  const [saved, setSaved] = useState3(false);
  const [confirmRemove, setConfirmRemove] = useState3(false);
  useEffect3(() => {
    setForm(EMPTY_FORM);
    setDirty(false);
  }, [gameKey]);
  useEffect3(() => {
    const log = logQuery.data?.log;
    if (!log || dirty) return;
    const pt = log.playthrough ?? {};
    setForm({
      status: inferStatus(log),
      rating: pt.rating == null ? "" : String(pt.rating),
      favorite: Boolean(log.game_liked),
      review: pt.review ?? "",
      reviewSpoilers: Boolean(pt.review_spoilers),
      startDate: pt.start_date ?? "",
      finishDate: pt.finish_date ?? "",
      platform: pt.platform == null ? "" : String(pt.platform),
      hours: pt.hours_played == null ? "" : String(pt.hours_played),
      minutes: pt.mins_played == null ? "" : String(pt.mins_played)
    });
  }, [gameKey, logQuery.data, dirty]);
  if (!connected) return null;
  const ready = Boolean(logQuery.data?.log);
  const update = (patch) => {
    setSaved(false);
    setDirty(true);
    setForm((current) => ({ ...current, ...patch }));
  };
  const submit = async (operation, fields, { resetOnFailure = false } = {}) => {
    if (!ready) return;
    const preserveDirty = dirty;
    setBusy(true);
    setError("");
    setSaved(false);
    try {
      await api.write({ operation, game: game.slug, fields });
      setSaved(true);
      if (operation === "fields" || !preserveDirty) setDirty(false);
      await Promise.all([
        queryClient2.invalidateQueries?.({ queryKey: [ID, "games"] }),
        queryClient2.invalidateQueries?.({ queryKey: [ID, "overview"] }),
        queryClient2.invalidateQueries?.({ queryKey: [ID, "stats"] }),
        queryClient2.invalidateQueries?.({ queryKey: [ID, "game"] })
      ]);
      await logQuery.refetch?.();
      onChanged?.();
    } catch (err) {
      setError(errorText(t, err));
      if (resetOnFailure && !preserveDirty) setDirty(false);
      await logQuery.refetch?.();
    } finally {
      setBusy(false);
    }
  };
  const changeStatus = (value) => {
    update({ status: value });
    if (value) void submit("status", { status: value }, { resetOnFailure: true });
  };
  const changeFavorite = (checked) => {
    update({ favorite: checked });
    void submit("favorite", { favorite: checked }, { resetOnFailure: true });
  };
  return jsxs6("section", {
    className: "hg-game-actions hg-panel hg-stack hg-stack--sm",
    children: [
      jsx8("h3", { className: "hg-label", children: t("game.actions_title") }),
      logQuery.isPending ? jsx8("p", { className: "hg-note", children: t("app.loading") }) : null,
      logQuery.error ? jsx8("p", { className: "hg-error", children: errorText(t, logQuery.error) }) : null,
      error ? jsx8("p", { className: "hg-error", role: "alert", children: error }) : null,
      saved ? jsx8("p", { className: "hg-note", children: t("writes.saved") }) : null,
      jsxs6("div", {
        className: "hg-game-actions__row hg-row hg-row--wrap",
        children: [
          jsxs6("label", {
            className: "hg-field",
            children: [
              jsx8("span", { className: "hg-label", children: t("writes.label_status") }),
              jsx8("select", {
                className: "hg-select",
                value: form.status,
                disabled: busy || !ready,
                "aria-label": t("writes.label_status"),
                onChange: (event) => changeStatus(event.target.value),
                children: [
                  jsx8("option", { value: "", children: "\u2014" }),
                  ...WRITE_STATUSES.map(
                    (status) => jsx8("option", { value: status, children: t(`status.${status}`) }, status)
                  )
                ]
              })
            ]
          }),
          jsxs6("label", {
            className: "hg-field",
            children: [
              jsx8("span", { className: "hg-label", children: t("writes.label_rating") }),
              jsxs6("div", {
                className: "hg-row hg-row--wrap",
                children: [
                  jsx8(Input, {
                    type: "number",
                    min: 1,
                    max: 10,
                    value: form.rating,
                    disabled: busy || !ready,
                    className: "hg-input--num",
                    "aria-label": t("writes.label_rating"),
                    onChange: (event) => update({ rating: event.target.value })
                  }),
                  jsx8(Button5, {
                    type: "button",
                    variant: "secondary",
                    size: "xs",
                    disabled: busy || !ready,
                    onClick: () => submit("rate", writeFields("rate", form)),
                    children: t("writes.save")
                  })
                ]
              })
            ]
          }),
          jsxs6("label", {
            className: "hg-check-row",
            children: [
              jsx8("input", {
                type: "checkbox",
                checked: form.favorite,
                disabled: busy || !ready,
                onChange: (event) => changeFavorite(event.target.checked)
              }),
              jsx8("span", { children: t("writes.label_favorite") })
            ]
          })
        ]
      }),
      jsxs6("div", {
        className: "hg-game-actions__form hg-stack hg-stack--sm",
        children: [
          jsxs6("label", {
            className: "hg-field",
            children: [
              jsx8("span", { className: "hg-label", children: t("writes.label_review") }),
              jsx8("textarea", {
                className: "hg-textarea",
                rows: 3,
                value: form.review,
                disabled: busy || !ready,
                onChange: (event) => update({ review: event.target.value })
              })
            ]
          }),
          jsxs6("label", {
            className: "hg-check-row",
            children: [
              jsx8("input", {
                type: "checkbox",
                checked: form.reviewSpoilers,
                disabled: busy || !ready,
                onChange: (event) => update({ reviewSpoilers: event.target.checked })
              }),
              jsx8("span", { children: t("writes.label_spoilers") })
            ]
          }),
          jsxs6("div", {
            className: "hg-row hg-row--wrap",
            children: [
              jsxs6("label", {
                className: "hg-field",
                children: [
                  jsx8("span", { className: "hg-label", children: t("writes.label_start_date") }),
                  jsx8(Input, {
                    type: "date",
                    disabled: busy || !ready,
                    value: form.startDate,
                    onChange: (event) => update({ startDate: event.target.value })
                  })
                ]
              }),
              jsxs6("label", {
                className: "hg-field",
                children: [
                  jsx8("span", { className: "hg-label", children: t("writes.label_finish_date") }),
                  jsx8(Input, {
                    type: "date",
                    disabled: busy || !ready,
                    value: form.finishDate,
                    onChange: (event) => update({ finishDate: event.target.value })
                  })
                ]
              }),
              jsxs6("label", {
                className: "hg-field",
                children: [
                  jsx8("span", { className: "hg-label", children: t("writes.label_platform") }),
                  jsx8(Input, {
                    type: "number",
                    disabled: busy || !ready,
                    value: form.platform,
                    className: "hg-input--num",
                    onChange: (event) => update({ platform: event.target.value })
                  })
                ]
              }),
              jsxs6("label", {
                className: "hg-field",
                children: [
                  jsx8("span", { className: "hg-label", children: t("writes.label_hours") }),
                  jsx8(Input, {
                    type: "number",
                    disabled: busy || !ready,
                    value: form.hours,
                    className: "hg-input--num",
                    onChange: (event) => update({ hours: event.target.value })
                  })
                ]
              }),
              jsxs6("label", {
                className: "hg-field",
                children: [
                  jsx8("span", { className: "hg-label", children: t("writes.label_minutes") }),
                  jsx8(Input, {
                    type: "number",
                    disabled: busy || !ready,
                    value: form.minutes,
                    className: "hg-input--num",
                    onChange: (event) => update({ minutes: event.target.value })
                  })
                ]
              })
            ]
          })
        ]
      }),
      jsxs6("div", {
        className: "hg-row hg-row--wrap",
        children: [
          jsx8(Button5, {
            type: "button",
            variant: "secondary",
            size: "xs",
            disabled: busy || !ready,
            onClick: () => submit("fields", writeFields("fields", form)),
            children: t("writes.save")
          }),
          jsx8(Button5, {
            type: "button",
            variant: "ghost",
            size: "xs",
            disabled: busy || !ready,
            onClick: () => setConfirmRemove(true),
            children: t("game.actions_remove")
          })
        ]
      }),
      jsx8(ConfirmDialog, {
        open: confirmRemove,
        onClose: () => setConfirmRemove(false),
        onConfirm: async () => {
          await submit("remove", {});
          setConfirmRemove(false);
        },
        title: t("game.actions_remove"),
        description: t("game.actions_remove_body"),
        confirmLabel: t("game.actions_remove"),
        busyLabel: t("settings.saving"),
        destructive: true
      })
    ]
  });
}

// desktop/src/components/PersonalDialog.js
import {
  Button as Button6,
  Dialog as Dialog2,
  DialogContent as DialogContent2,
  DialogDescription as DialogDescription2,
  DialogFooter as DialogFooter2,
  DialogHeader as DialogHeader2,
  DialogTitle as DialogTitle2,
  Input as Input2,
  queryClient as queryClient3
} from "@hermes/plugin-sdk";
import { useEffect as useEffect4, useState as useState4 } from "react";
import { jsx as jsx9, jsxs as jsxs7 } from "react/jsx-runtime";
function PersonalDialog({ game, open, onClose, t }) {
  const api = getApi();
  const personal = game?.personal ?? {};
  const [note, setNote] = useState4(personal.note ?? "");
  const [tags, setTags] = useState4((personal.tags ?? []).join(", "));
  const [queue, setQueue] = useState4(Boolean(personal.queue));
  const [completedAt, setCompletedAt] = useState4(personal.completed_at ?? "");
  const [busy, setBusy] = useState4(false);
  const [error, setError] = useState4("");
  const [saved, setSaved] = useState4(false);
  useEffect4(() => {
    if (!open) return;
    const next = game?.personal ?? {};
    setNote(next.note ?? "");
    setTags((next.tags ?? []).join(", "));
    setQueue(Boolean(next.queue));
    setCompletedAt(next.completed_at ?? "");
    setError("");
    setSaved(false);
  }, [open, game?.slug, personal.updated_at]);
  const refresh = async () => {
    await queryClient3.invalidateQueries?.({ queryKey: [ID] });
  };
  const save = async () => {
    setBusy(true);
    setError("");
    setSaved(false);
    try {
      const list = tags.split(",").map((tag) => tag.trim()).filter(Boolean);
      await api.saveOverlay(game.slug, {
        note,
        tags: list,
        queue,
        completed_at: completedAt || null
      });
      setSaved(true);
      await refresh();
    } catch (err) {
      setError(errorText(t, err));
    } finally {
      setBusy(false);
    }
  };
  const clear = async () => {
    setBusy(true);
    setError("");
    setSaved(false);
    try {
      await api.deleteOverlay(game.slug);
      await refresh();
      onClose?.();
    } catch (err) {
      setError(errorText(t, err));
    } finally {
      setBusy(false);
    }
  };
  if (!game) return null;
  return jsx9(Dialog2, {
    open: Boolean(open),
    onOpenChange: (next) => {
      if (!next) onClose?.();
    },
    children: jsxs7(DialogContent2, {
      className: "hg-personal-dialog",
      children: [
        jsxs7(DialogHeader2, {
          children: [
            jsx9(DialogTitle2, { children: t("blocks.personal") }),
            jsx9(DialogDescription2, {
              children: game.title ? `${game.title} \xB7 ${t("personal.description")}` : t("personal.description")
            })
          ]
        }),
        jsxs7("div", {
          className: "hg-personal__form",
          children: [
            jsxs7("label", {
              className: "hg-field",
              children: [
                jsx9("span", { className: "hg-label", children: t("personal.note") }),
                jsx9("textarea", {
                  className: "hg-textarea",
                  rows: 5,
                  autoFocus: true,
                  value: note,
                  placeholder: t("personal.note_placeholder"),
                  onChange: (event) => {
                    setSaved(false);
                    setNote(event.target.value);
                  }
                })
              ]
            }),
            jsxs7("label", {
              className: "hg-field",
              children: [
                jsx9("span", { className: "hg-label", children: t("personal.tags") }),
                jsx9(Input2, {
                  value: tags,
                  placeholder: t("personal.tags_placeholder"),
                  onChange: (event) => {
                    setSaved(false);
                    setTags(event.target.value);
                  }
                })
              ]
            }),
            jsxs7("div", {
              className: "hg-personal__row",
              children: [
                jsxs7("label", {
                  className: "hg-check-row",
                  children: [
                    jsx9("input", {
                      type: "checkbox",
                      checked: queue,
                      onChange: (event) => {
                        setSaved(false);
                        setQueue(event.target.checked);
                      }
                    }),
                    jsx9("span", { children: t("personal.queue") })
                  ]
                }),
                jsxs7("label", {
                  className: "hg-check-row",
                  children: [
                    jsx9("span", { children: t("personal.completed") }),
                    jsx9(Input2, {
                      type: "date",
                      value: completedAt,
                      onChange: (event) => {
                        setSaved(false);
                        setCompletedAt(event.target.value);
                      }
                    })
                  ]
                })
              ]
            }),
            error ? jsx9("p", { role: "alert", className: "hg-error", children: error }) : null
          ]
        }),
        jsxs7(DialogFooter2, {
          children: [
            jsx9(Button6, {
              variant: "ghost",
              size: "xs",
              onClick: () => void clear(),
              disabled: busy,
              children: t("personal.delete")
            }),
            jsx9("span", { className: "hg-personal__spacer" }),
            saved ? jsx9("span", {
              role: "status",
              "aria-live": "polite",
              className: "hg-note",
              children: t("settings.saved")
            }) : null,
            jsx9(Button6, {
              variant: "secondary",
              size: "xs",
              onClick: onClose,
              disabled: busy,
              children: t("play.close")
            }),
            jsx9(Button6, {
              size: "xs",
              onClick: () => void save(),
              disabled: busy,
              children: t("personal.save")
            })
          ]
        })
      ]
    })
  });
}

// desktop/src/components/ErrorView.js
import { Button as Button7, ErrorState as ErrorState2 } from "@hermes/plugin-sdk";
import { jsx as jsx10 } from "react/jsx-runtime";
function ErrorView({ error, onRetry, t, titleKey = "library.error_title" }) {
  return jsx10("div", {
    className: "hg-empty",
    children: jsx10(ErrorState2, {
      title: t(titleKey),
      description: errorText(t, error),
      children: onRetry ? jsx10(Button7, { onClick: onRetry, children: t("app.retry") }) : null
    })
  });
}

// desktop/src/components/ScreenshotViewer.js
import {
  Button as Button8,
  Codicon,
  Dialog as Dialog3,
  DialogContent as DialogContent3,
  DialogDescription as DialogDescription3,
  DialogTitle as DialogTitle3
} from "@hermes/plugin-sdk";
import { useCallback, useEffect as useEffect5, useRef as useRef2, useState as useState5 } from "react";
import { jsx as jsx11, jsxs as jsxs8 } from "react/jsx-runtime";

// desktop/src/lib/viewer.js
var KEYS = {
  ArrowRight: "next",
  ArrowLeft: "prev",
  Escape: "close",
  0: "reset",
  "+": "zoom_in",
  "=": "zoom_in",
  "-": "zoom_out",
  _: "zoom_out"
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
  const [zoom, setZoom] = useState5(1);
  const [offset, setOffset] = useState5({ x: 0, y: 0 });
  const [dragging, setDragging] = useState5(false);
  const [failedSrc, setFailedSrc] = useState5(null);
  const drag = useRef2(null);
  const frame = useRef2(null);
  const thumbs = useRef2([]);
  const reset = useCallback(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setDragging(false);
    drag.current = null;
  }, []);
  const changeZoom = useCallback((nextZoom) => {
    const next = clampZoom(nextZoom);
    const width = frame.current?.clientWidth ?? 800;
    const height = frame.current?.clientHeight ?? 600;
    setOffset((current) => panBounds(next, width, height, current));
    setZoom(next);
  }, []);
  const go = useCallback(
    (delta) => {
      onIndex(nextIndex(index, shots.length, delta));
      reset();
    },
    [index, onIndex, reset, shots.length]
  );
  useEffect5(() => {
    const node = thumbs.current[index];
    node?.scrollIntoView?.({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index, shots.length]);
  useEffect5(() => {
    const onKey = (event) => {
      const action = keyToAction(event.key);
      if (!action) return;
      event.preventDefault();
      if (action === "next") go(1);
      if (action === "prev") go(-1);
      if (action === "zoom_in") changeZoom(zoom * 1.25);
      if (action === "zoom_out") changeZoom(zoom / 1.25);
      if (action === "reset") reset();
      if (action === "close") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [changeZoom, go, onClose, reset, zoom]);
  if (!shot) return null;
  const transformed = `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`;
  const failed = failedSrc === shot.full;
  const count = shots.length;
  const canNavigate = count > 1;
  const zoomPercent = Math.round(zoom * 100);
  const cursor = zoom > 1 ? dragging ? "grabbing" : "grab" : "zoom-in";
  return jsx11(Dialog3, {
    open: true,
    onOpenChange: (open) => {
      if (!open) onClose();
    },
    children: jsxs8(DialogContent3, {
      className: "hg-viewer",
      showCloseButton: false,
      children: [
        jsx11(DialogTitle3, {
          className: "hg-visually-hidden",
          children: shot.alt ?? t("blocks.screenshots")
        }),
        jsx11(DialogDescription3, {
          className: "hg-visually-hidden",
          children: t("viewer.hint")
        }),
        jsxs8("div", {
          className: "hg-viewer__bar",
          children: [
            jsxs8("div", {
              className: "hg-viewer__meta",
              children: [
                jsx11("span", {
                  className: "hg-viewer__counter hg-num",
                  children: `${index + 1} / ${count}`
                }),
                jsx11("span", {
                  className: "hg-viewer__caption",
                  children: shot.alt || t("blocks.screenshots")
                })
              ]
            }),
            jsxs8("div", {
              className: "hg-viewer__tools",
              children: [
                jsx11(Button8, {
                  variant: "secondary",
                  size: "icon-xs",
                  "aria-label": t("viewer.zoom_out"),
                  disabled: zoom <= 1,
                  onClick: () => changeZoom(zoom / 1.25),
                  children: jsx11(Codicon, { name: "zoom-out" })
                }),
                jsx11("span", {
                  className: "hg-viewer__zoom hg-num",
                  "aria-hidden": "true",
                  children: `${zoomPercent}%`
                }),
                jsx11(Button8, {
                  variant: "secondary",
                  size: "icon-xs",
                  "aria-label": t("viewer.zoom_in"),
                  disabled: zoom >= 4,
                  onClick: () => changeZoom(zoom * 1.25),
                  children: jsx11(Codicon, { name: "zoom-in" })
                }),
                jsx11(Button8, {
                  variant: "secondary",
                  size: "icon-xs",
                  "aria-label": t("viewer.reset"),
                  disabled: zoom <= 1 && offset.x === 0 && offset.y === 0,
                  onClick: reset,
                  children: jsx11(Codicon, { name: "screen-normal" })
                }),
                jsx11(Button8, {
                  variant: "secondary",
                  size: "icon-xs",
                  "aria-label": t("viewer.open_original"),
                  onClick: () => {
                    const opened = ctx?.os?.openExternal?.(shot.full);
                    if (opened === void 0)
                      window.open(shot.full, "_blank", "noopener,noreferrer");
                  },
                  children: jsx11(Codicon, { name: "link-external" })
                }),
                jsx11(Button8, {
                  variant: "secondary",
                  size: "icon-xs",
                  "aria-label": t("viewer.close"),
                  onClick: onClose,
                  children: jsx11(Codicon, { name: "close" })
                })
              ]
            })
          ]
        }),
        jsxs8("div", {
          ref: frame,
          className: "hg-viewer__frame",
          style: { cursor },
          onWheel: (event) => {
            event.preventDefault();
            changeZoom(zoom * (event.deltaY < 0 ? 1.15 : 0.87));
          },
          onDoubleClick: () => zoom > 1 ? reset() : changeZoom(2),
          onPointerDown: (event) => {
            if (zoom <= 1) return;
            drag.current = { x: event.clientX - offset.x, y: event.clientY - offset.y };
            setDragging(true);
            event.currentTarget.setPointerCapture?.(event.pointerId);
          },
          onPointerMove: (event) => {
            if (!drag.current) return;
            const next = { x: event.clientX - drag.current.x, y: event.clientY - drag.current.y };
            const width = frame.current?.clientWidth ?? 800;
            const height = frame.current?.clientHeight ?? 600;
            setOffset(panBounds(zoom, width, height, next));
          },
          onPointerUp: (event) => {
            drag.current = null;
            setDragging(false);
            event.currentTarget.releasePointerCapture?.(event.pointerId);
          },
          onPointerCancel: () => {
            drag.current = null;
            setDragging(false);
          },
          children: [
            jsx11("div", {
              className: "hg-viewer__image",
              children: failed ? jsx11("div", {
                className: "hg-viewer__error",
                role: "alert",
                children: t("errors.unknown")
              }) : jsx11("img", {
                src: shot.full,
                alt: shot.alt ?? "",
                draggable: false,
                onError: () => setFailedSrc(shot.full),
                style: {
                  transform: transformed,
                  transition: drag.current ? "none" : "transform 90ms ease-out"
                }
              })
            }),
            canNavigate ? jsx11(Button8, {
              variant: "secondary",
              size: "icon-sm",
              "aria-label": t("viewer.prev"),
              onClick: () => go(-1),
              onPointerDown: (event) => event.stopPropagation(),
              className: "hg-viewer__nav hg-viewer__nav--prev",
              children: jsx11(Codicon, { name: "chevron-left" })
            }) : null,
            canNavigate ? jsx11(Button8, {
              variant: "secondary",
              size: "icon-sm",
              "aria-label": t("viewer.next"),
              onClick: () => go(1),
              onPointerDown: (event) => event.stopPropagation(),
              className: "hg-viewer__nav hg-viewer__nav--next",
              children: jsx11(Codicon, { name: "chevron-right" })
            }) : null
          ]
        }),
        jsx11("div", {
          role: "list",
          "aria-label": t("blocks.screenshots"),
          className: "hg-viewer__thumbs",
          children: jsx11("div", {
            className: "hg-viewer__thumbs-track",
            children: shots.map(
              (item, i) => jsx11(
                "button",
                {
                  type: "button",
                  ref: (node) => {
                    thumbs.current[i] = node;
                  },
                  "aria-current": i === index,
                  "aria-label": t("viewer.go_to", { index: i + 1 }),
                  className: "hg-viewer__thumb",
                  onClick: () => {
                    onIndex(i);
                    reset();
                  },
                  children: jsx11("img", {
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
        })
      ]
    })
  });
}

// desktop/src/components/blocks/HltbBlock.js
import { Skeleton as Skeleton3 } from "@hermes/plugin-sdk";
import { jsx as jsx13, jsxs as jsxs10 } from "react/jsx-runtime";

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
import { jsx as jsx12, jsxs as jsxs9 } from "react/jsx-runtime";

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
var SETTINGS_SECTIONS = [
  "account",
  "profile",
  "library",
  "game",
  "stats",
  "prices",
  "notifications",
  "data",
  "about"
];
var BLOCK_KEYS = [
  "backloggd",
  "hltb",
  "steam",
  "screenshots",
  "metacritic",
  "similar",
  "series",
  "personal",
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
  "dropped",
  "history",
  "budget"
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
  "series",
  "personal"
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
  if (loading) return jsx12(Skeleton2, { style: { height: "64px" } });
  if (error) return jsx12(Note, { text: t("errors.meta_unavailable") });
  if (!meta) return jsx12(Note, { text: t("game.no_meta") });
  const distribution = distributionBars(meta);
  const head = meta.community_rating || meta.year || meta.plays ? jsxs9("div", {
    className: "hg-meta__head",
    children: [
      meta.community_rating ? jsx12("span", {
        className: "hg-meta__rating",
        children: t("game.community", {
          value: meta.community_rating,
          count: meta.rating_count ?? 0
        })
      }) : null,
      meta.year ? jsx12("span", { className: "hg-note", children: t("game.year", { year: meta.year }) }) : null,
      meta.plays ? jsx12("span", {
        className: "hg-note",
        children: t("game.plays", { count: meta.plays })
      }) : null
    ]
  }) : null;
  return jsxs9("div", {
    className: "hg-stack hg-stack--sm",
    children: [
      head,
      showGenres && meta.genres?.length ? jsx12("div", {
        className: "hg-chips",
        children: meta.genres.map(
          (genre) => jsx12(Badge2, { variant: "outline", children: genre }, genre)
        )
      }) : null,
      showDistribution && distribution.length ? jsx12("div", {
        className: "hg-meta__distribution",
        children: distribution.map(bar)
      }) : null
    ]
  });
}
function bar(item, index) {
  const width = `${Math.max(0, Math.min(100, item.share))}%`;
  return jsxs9(
    "div",
    {
      className: "hg-bar",
      children: [
        jsx12("span", { className: "hg-bar__label", children: item.label }),
        jsx12("div", {
          className: "hg-bar__track",
          children: jsx12("div", { className: "hg-bar__fill", style: { width } })
        }),
        jsx12("span", { className: "hg-bar__value", children: item.count })
      ]
    },
    index
  );
}
function Note({ text }) {
  return jsx12("p", { className: "hg-note", children: text });
}

// desktop/src/components/blocks/HltbBlock.js
function HltbBlock({ data, error, loading, t }) {
  if (loading) return jsx13(Skeleton3, { style: { height: "64px" } });
  if (error) return jsx13(Note, { text: t("errors.hltb_unavailable") });
  const cells = hltbCells(data);
  if (!cells.length) return jsx13(Note, { text: t("hltb.empty") });
  return jsxs10("div", {
    className: "hg-stack hg-stack--sm",
    children: [
      jsx13("div", {
        className: "hg-hltb__grid",
        children: cells.map(
          (cell) => jsxs10(
            "div",
            {
              className: "hg-metric",
              children: [
                jsx13("span", {
                  className: "hg-metric__value",
                  children: t("hltb.hours", { hours: cell.hours })
                }),
                jsx13("span", { className: "hg-metric__label", children: t(cell.labelKey) })
              ]
            },
            cell.key
          )
        )
      }),
      data.matched ? jsx13("div", {
        className: "hg-note",
        children: `${data.matched} \xB7 ${Math.round((data.match ?? 0) * 100)}%`
      }) : null
    ]
  });
}

// desktop/src/components/blocks/ScreenshotsBlock.js
import { Skeleton as Skeleton4, host } from "@hermes/plugin-sdk";
import { jsx as jsx14 } from "react/jsx-runtime";
function ScreenshotsBlock({ error, loading, onOpenShot, screenshots, t }) {
  if (loading) return jsx14(Skeleton4, { style: { height: "160px" } });
  if (error) return jsx14(Note, { text: t("errors.steam_unavailable") });
  if (!screenshots?.length) return null;
  return jsx14("div", {
    className: "hg-shots",
    children: screenshots.slice(0, 6).map(
      (shot, index) => jsx14(
        "button",
        {
          type: "button",
          className: "hg-shot-button",
          "aria-label": `${t("blocks.screenshots")} ${index + 1}`,
          onClick: () => onOpenShot ? onOpenShot(index) : host.openExternal(shot.full),
          children: jsx14("img", {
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
import { jsx as jsx15, jsxs as jsxs11 } from "react/jsx-runtime";
function SeriesBlock({ items, limit = 0, onOpen, t }) {
  if (!items?.length) return jsx15(Note, { text: t("similar.empty") });
  const shown = limit > 0 ? items.slice(0, limit) : items;
  return jsx15("div", {
    className: "hg-stack hg-stack--xs",
    children: shown.map(
      (game, index) => jsxs11(
        "button",
        {
          type: "button",
          className: "hg-series-row",
          onClick: () => onOpen?.(game),
          children: [
            jsx15("span", { className: "hg-series-row__index", children: index + 1 }),
            jsx15(Cover, {
              className: "hg-series-row__cover",
              fallbackClassName: "hg-series-row__cover",
              src: game.cover
            }),
            jsx15("span", { className: "hg-grow", children: game.title }),
            game.rating !== null && game.rating !== void 0 ? jsx15(Badge3, { variant: "secondary", children: `${game.rating}/10` }) : null
          ]
        },
        game.slug
      )
    )
  });
}

// desktop/src/components/blocks/SimilarBlock.js
import { Badge as Badge4, Skeleton as Skeleton5 } from "@hermes/plugin-sdk";
import { jsx as jsx16, jsxs as jsxs12 } from "react/jsx-runtime";
function SimilarBlock({ error, items, loading, onOpen, showPlayed = true, t }) {
  if (loading) return jsx16(Skeleton5, { style: { height: "120px" } });
  if (error) return jsx16(Note, { text: t("errors.unknown") });
  if (!items?.length) return jsx16(Note, { text: t("similar.empty") });
  const groups = similarGroups(items);
  const played = showPlayed ? groups.played : [];
  if (!groups.fresh.length && !played.length) return jsx16(Note, { text: t("similar.empty") });
  return jsxs12("div", {
    className: "hg-stack hg-stack--sm",
    children: [group(t("similar.fresh"), groups.fresh), group(t("similar.played"), played)]
  });
  function group(label, list) {
    if (!list.length) return null;
    return jsxs12("div", {
      className: "hg-stack hg-stack--xs hg-similar__group",
      children: [
        jsx16("div", {
          className: "hg-similar__group-head",
          children: [
            jsx16("span", { className: "hg-label", children: label }),
            jsx16("span", { className: "hg-similar__count hg-num", children: String(list.length) })
          ]
        }),
        jsx16("div", {
          className: "hg-similar__grid",
          children: list.map((item) => card(item))
        })
      ]
    });
  }
  function card(item) {
    const chips = signalChips(item.signals, t);
    const genres = (item.genres ?? []).filter(Boolean).slice(0, 3);
    const topics = genres.length ? genres : (item.tags ?? []).filter(Boolean).slice(0, 3);
    const statuses = (item.statuses ?? []).filter(Boolean);
    return jsxs12(
      "button",
      {
        type: "button",
        className: "hg-similar__card",
        onClick: () => onOpen?.(item),
        children: [
          jsx16(Cover, {
            className: "hg-similar__cover",
            fallbackClassName: "hg-similar__cover",
            src: item.cover
          }),
          jsxs12("span", {
            className: "hg-similar__body",
            children: [
              jsxs12("span", {
                className: "hg-similar__head",
                children: [
                  jsx16("span", { className: "hg-similar__title", children: item.title }),
                  jsx16("span", {
                    className: "hg-similar__score",
                    children: jsx16(Badge4, {
                      variant: "secondary",
                      children: t("similar.score", { score: item.score })
                    })
                  })
                ]
              }),
              jsxs12("span", {
                className: "hg-similar__meta",
                children: [
                  item.rating !== null && item.rating !== void 0 ? jsx16(Badge4, {
                    variant: "outline",
                    children: t("library.card_rating", { value: item.rating })
                  }) : null,
                  item.year ? jsx16(Badge4, {
                    variant: "outline",
                    children: t("game.year", { year: item.year })
                  }) : null,
                  item.favorite ? jsx16(Badge4, { variant: "secondary", children: t("library.favorite") }) : null,
                  ...statuses.slice(0, 2).map(
                    (status) => jsx16(Badge4, { variant: "outline", children: t(`status.${status}`) }, status)
                  )
                ]
              }),
              topics.length ? jsx16("span", {
                className: "hg-similar__genres",
                title: topics.join(" \xB7 "),
                children: topics.join(" \xB7 ")
              }) : null,
              chips.length ? jsxs12("span", {
                className: "hg-chips hg-similar__chips",
                children: chips.map(
                  (chip) => jsx16(Badge4, { variant: "outline", children: chip }, chip)
                )
              }) : null
            ]
          })
        ]
      },
      item.slug
    );
  }
}

// desktop/src/components/blocks/SteamBlock.js
import { Badge as Badge5, Button as Button9, Skeleton as Skeleton6 } from "@hermes/plugin-sdk";
import { jsx as jsx17, jsxs as jsxs13 } from "react/jsx-runtime";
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
  if (loading) return jsx17(Skeleton6, { style: { height: "120px" } });
  if (error) return jsx17(Note, { text: t("errors.steam_unavailable") });
  if (!data || !data.available) return jsx17(Note, { text: t("steam.empty") });
  const { native, converted } = priceParts(data, locale);
  const level = confidenceLabel(data.match);
  const reviews = data.reviews ?? {};
  const total = Number(reviews.total_reviews ?? 0);
  const positive = Number(reviews.total_positive ?? 0);
  const positiveShare = total ? Math.round(positive / total * 100) : 0;
  const priceContent = [
    showPrice ? data.price === 0 ? jsx17("span", { className: "hg-price__native", children: t("steam.free") }) : native ? jsx17("span", { className: "hg-price__native", children: native }) : null : null,
    showPrice && data.discount ? jsx17(Badge5, {
      variant: "secondary",
      children: t("steam.discount", { percent: data.discount })
    }) : null,
    converted ? jsx17("span", {
      className: "hg-note",
      children: t("steam.converted", {
        amount: converted,
        rate: data.fx.rate,
        date: data.fx.date,
        source: data.fx.source
      })
    }) : null
  ].filter(Boolean);
  return jsxs13("div", {
    className: "hg-stack hg-stack--sm",
    children: [
      jsxs13("div", {
        className: "hg-row hg-row--wrap",
        children: [
          jsx17("strong", { children: data.name }),
          jsx17(Badge5, { variant: "outline", children: t("steam.appid", { appid: data.appid }) }),
          jsx17(Badge5, {
            variant: "secondary",
            children: t("steam.region", { region: data.region })
          }),
          jsx17(Badge5, {
            variant: level === "high" ? "secondary" : "outline",
            title: t("steam.confidence", { level: t(`steam.confidence_${level}`) }),
            children: t(`steam.confidence_${level}`)
          })
        ]
      }),
      priceContent.length || showReviews && total ? jsxs13("div", {
        className: "hg-steam__top",
        children: [
          priceContent.length ? jsx17("div", {
            className: "hg-steam__price",
            children: jsx17("div", { className: "hg-price", children: priceContent })
          }) : null,
          showReviews && total ? jsx17("div", {
            className: "hg-steam__reviews",
            children: jsxs13("div", {
              className: "hg-meter",
              children: [
                jsx17("span", {
                  className: "hg-note",
                  children: t("steam.reviews", { percent: positiveShare, total })
                }),
                jsx17("div", {
                  className: "hg-meter__track",
                  role: "img",
                  "aria-label": t("steam.reviews", { percent: positiveShare, total }),
                  children: jsx17("div", {
                    className: "hg-meter__fill",
                    style: { width: `${positiveShare}%` }
                  })
                })
              ]
            })
          }) : null
        ]
      }) : null,
      jsx17("div", {
        className: "hg-steam__facts",
        children: [
          showMetacritic && data.metacritic ? jsx17("span", { children: t("steam.metacritic", { score: data.metacritic }) }) : null,
          data.release ? jsx17("span", { children: t("steam.release", { date: data.release }) }) : null,
          data.developer ? jsx17("span", { children: t("steam.developer", { name: data.developer }) }) : null,
          data.owners ? jsx17("span", { children: t("steam.owners", { range: data.owners }) }) : null,
          data.average_playtime ? jsx17("span", {
            children: t("steam.playtime", { hours: Math.round(data.average_playtime / 60) })
          }) : null
        ]
      }),
      showDescription && data.description ? jsx17("p", { className: "hg-note", children: data.description }) : null,
      showTags && (data.genres?.length || data.categories?.length || data.tags?.length) ? jsx17("div", {
        className: "hg-chips",
        children: [
          ...(data.genres ?? []).map(
            (item) => jsx17(Badge5, { variant: "outline", children: item }, `g:${item}`)
          ),
          ...(data.categories ?? []).map(
            (item) => jsx17(Badge5, { variant: "outline", children: item }, `c:${item}`)
          ),
          ...(data.tags ?? []).slice(0, 12).map((item) => jsx17(Badge5, { variant: "outline", children: item }, `t:${item}`))
        ]
      }) : null,
      onRefine ? jsx17(Button9, {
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
  const [shotIndex, setShotIndex] = useState6(null);
  const [steamRefresh, setSteamRefresh] = useState6(0);
  const [personalOpen, setPersonalOpen] = useState6(false);
  const gameKey = game.id ?? game.slug;
  useEffect6(() => {
    setSteamRefresh(0);
    setPersonalOpen(false);
  }, [gameKey]);
  const detail = useQuery3({
    queryKey: [ID, "game", gameKey],
    queryFn: () => api.game(gameKey),
    staleTime: 6e4
  });
  const row = detail.data?.game ?? game;
  const series = detail.data?.series ?? [];
  const meta = useQuery3({
    queryKey: [ID, "game-meta", row.slug],
    queryFn: () => api.meta([row.slug]),
    enabled: queries.meta,
    staleTime: 10 * 6e4
  });
  const hltb = useQuery3({
    queryKey: [ID, "game-hltb", row.title],
    queryFn: () => api.hltb([row.title]),
    enabled: queries.hltb,
    staleTime: 10 * 6e4
  });
  const steam = useQuery3({
    queryKey: [ID, "game-steam", row.title, steamRefresh],
    queryFn: () => api.steamGame(row.title, steamRefresh > 0 ? { refresh: true } : {}),
    enabled: queries.steam,
    staleTime: 10 * 6e4
  });
  const similar = useQuery3({
    queryKey: [ID, "game-similar", row.id ?? gameKey],
    queryFn: () => api.similar(row.id ?? gameKey),
    enabled: queries.similar,
    staleTime: 6e4
  });
  const hasScreenshots = steam.isPending ? true : Boolean(steam.data?.screenshots?.length);
  const sections = gameSections(blocks, { hasScreenshots });
  const refine = useCallback2(async () => {
    const titles = (similar.data?.items ?? []).map((item) => item.title);
    try {
      if (titles.length) await api.steamPrefetch(titles, 8);
    } finally {
      setSteamRefresh((value) => value + 1);
      similar.refetch?.();
    }
  }, [api, similar]);
  const copyTitle = async () => {
    const ok = await ctx?.os?.writeClipboard?.(row.title);
    host2.notify({ kind: ok ? "info" : "error", message: ok ? t("game.copied") : row.title });
  };
  return jsxs14("div", {
    className: "hg-game-page",
    children: [
      header(),
      detail.error ? jsx18("div", {
        className: "hg-scroll hg-content",
        children: jsx18(ErrorView, {
          error: detail.error,
          onRetry: () => detail.refetch?.(),
          t,
          titleKey: "game.not_found"
        })
      }) : body(),
      shotIndex !== null && steam.data?.screenshots?.length ? jsx18(ScreenshotViewer, {
        ctx,
        index: shotIndex,
        onClose: () => setShotIndex(null),
        onIndex: setShotIndex,
        shots: steam.data.screenshots.map((shot) => ({ ...shot, alt: row.title })),
        t
      }) : null,
      blocks.includes("personal") ? jsx18(PersonalDialog, {
        game: row,
        open: personalOpen,
        onClose: () => setPersonalOpen(false),
        t
      }) : null
    ]
  });
  function header() {
    return jsx18(PageHeader, {
      id: "hermes-backloggd:game-header",
      children: [
        jsx18(Button10, {
          variant: "ghost",
          size: "icon-xs",
          "aria-label": t("game.back"),
          onClick: onBack,
          children: jsx18(Codicon2, { name: "arrow-left" })
        }),
        jsx18("span", { className: "hg-page-header__title", children: row.title }),
        jsx18("div", { className: "hg-grow" }),
        row.url ? jsx18(Tip, {
          label: t("game.open"),
          children: jsx18(Button10, {
            variant: "ghost",
            size: "icon-xs",
            "aria-label": t("game.open"),
            onClick: () => host2.openExternal(row.url),
            children: jsx18(Codicon2, { name: "link-external" })
          })
        }) : null,
        jsx18(Tip, {
          label: t("game.copy"),
          children: jsx18(Button10, {
            variant: "ghost",
            size: "icon-xs",
            "aria-label": t("game.copy"),
            onClick: copyTitle,
            children: jsx18(Codicon2, { name: "copy" })
          })
        })
      ]
    });
  }
  function body() {
    return jsx18("div", {
      className: "hg-scroll",
      children: jsx18("div", {
        className: "hg-content",
        children: jsxs14("div", {
          className: "hg-game",
          children: [
            hero(),
            jsx18(GameActions, {
              game: row,
              t,
              onChanged: () => {
                detail.refetch?.();
              }
            }),
            jsx18("div", {
              className: "hg-bento",
              children: sections.map(
                (item) => jsxs14(
                  "section",
                  {
                    className: `hg-section hg-section--${item.span}`,
                    children: [
                      jsx18("div", {
                        className: "hg-section__head",
                        children: jsx18("h3", {
                          className: "hg-label",
                          children: t(`blocks.${item.id}`)
                        })
                      }),
                      jsx18("div", {
                        className: "hg-panel",
                        children: jsx18(ErrorBoundary, { t, children: blockFor(item.id) })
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
    const personal = row.personal ?? {};
    const hasPersonal = Boolean(
      personal.note || (personal.tags ?? []).length || personal.queue || personal.completed_at
    );
    return jsxs14("section", {
      className: "hg-hero",
      children: [
        row.cover ? jsx18(Cover, {
          alt: row.title,
          priority: true,
          className: "hg-hero__cover",
          fallbackClassName: "hg-hero__cover",
          src: row.cover
        }) : jsx18("div", { className: "hg-hero__cover" }),
        jsxs14("div", {
          className: "hg-hero__main",
          children: [
            jsx18("h1", { className: "hg-hero__title", children: row.title }),
            jsxs14("div", {
              className: "hg-hero__facts",
              children: [
                ...(row.statuses ?? []).map(
                  (status) => jsx18(Badge6, { variant: "outline", children: t(`status.${status}`) }, status)
                ),
                row.rating !== null && row.rating !== void 0 ? jsxs14("span", {
                  className: "hg-hero__rating",
                  children: [
                    jsx18(Codicon2, { name: "star-full" }),
                    t("library.card_rating", { value: row.rating })
                  ]
                }) : null,
                row.favorite ? jsx18(Badge6, { variant: "secondary", children: t("library.favorite") }) : null
              ]
            }),
            row.franchise ? jsx18("div", { className: "hg-note", children: row.franchise }) : null,
            summary.length ? jsx18("div", {
              className: "hg-hero__summary",
              children: summary.map((item) => jsx18("span", { children: item.text }, item.id))
            }) : null
          ]
        }),
        blocks.includes("personal") ? jsx18(Tip, {
          label: t("personal.open"),
          children: jsx18(Button10, {
            variant: "ghost",
            size: "icon-sm",
            "aria-label": t("personal.open"),
            "aria-haspopup": "dialog",
            className: `hg-hero__note${hasPersonal ? " hg-hero__note--active" : ""}`,
            onClick: () => setPersonalOpen(true),
            children: jsx18(Codicon2, { name: "note" })
          })
        }) : null
      ]
    });
  }
  function blockFor(id) {
    if (id === "screenshots") {
      return jsx18(ScreenshotsBlock, {
        error: steam.error,
        loading: queries.steam && steam.isPending,
        onOpenShot: setShotIndex,
        screenshots: steam.data?.screenshots,
        t
      });
    }
    if (id === "steam") {
      return jsx18(SteamBlock, {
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
      return jsx18(MetaBlock, {
        error: meta.error,
        loading: queries.meta && meta.isPending,
        meta: meta.data?.[row.slug],
        showDistribution: details.metaDistribution,
        showGenres: details.metaGenres,
        t
      });
    }
    if (id === "hltb") {
      return jsx18(HltbBlock, {
        data: hltb.data?.[row.title],
        error: hltb.error,
        loading: queries.hltb && hltb.isPending,
        t
      });
    }
    if (id === "similar") {
      return jsx18(SimilarBlock, {
        error: similar.error,
        items: similar.data?.items,
        loading: queries.similar && similar.isPending,
        onOpen: onOpenGame,
        showPlayed: details.similarPlayed,
        t
      });
    }
    if (id === "series") {
      return jsx18(SeriesBlock, {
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
import { Button as Button14, useI18n, usePluginI18n as usePluginI18n2, useQuery as useQuery4 } from "@hermes/plugin-sdk";
import { useCallback as useCallback3, useEffect as useEffect8, useLayoutEffect, useMemo, useRef as useRef4, useState as useState7 } from "react";
import { jsx as jsx25, jsxs as jsxs21 } from "react/jsx-runtime";

// desktop/src/components/EmptyLibrary.js
import { Button as Button11, EmptyState } from "@hermes/plugin-sdk";
import { jsx as jsx19, jsxs as jsxs15 } from "react/jsx-runtime";
function EmptyLibrary({ onClear, t, variant }) {
  const noMatch = variant === "no-match";
  return jsxs15("div", {
    className: "hg-empty",
    children: [
      jsx19(EmptyState, {
        title: noMatch ? t("library.no_match_title") : t("library.empty_title"),
        description: noMatch ? t("library.no_match_body") : t("library.empty_body")
      }),
      noMatch ? jsx19(Button11, {
        variant: "secondary",
        onClick: onClear,
        children: t("library.clear_filters")
      }) : null
    ]
  });
}

// desktop/src/components/FilterSidebar.js
import { Codicon as Codicon3 } from "@hermes/plugin-sdk";
import { jsx as jsx20, jsxs as jsxs16 } from "react/jsx-runtime";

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
function collectionSummary(overview) {
  const counts = new Map(
    (overview?.sections ?? []).map((item) => [item.id, Number(item.count) || 0])
  );
  let rated = 0;
  let total = 0;
  for (const item of overview?.rating_histogram ?? []) {
    if (item.rating === "unrated") continue;
    const rating = Number(item.rating);
    const count = Number(item.count) || 0;
    if (!Number.isFinite(rating) || rating <= 0 || count <= 0) continue;
    rated += count;
    total += rating * count;
  }
  return {
    total: Number(overview?.total) || 0,
    playing: counts.get("playing") ?? 0,
    completed: counts.get("completed") ?? 0,
    favorites: counts.get("favorites") ?? 0,
    average: rated ? Math.round(total / rated * 10) / 10 : 0
  };
}
function spotlightVisible(filters) {
  return (filters?.view ?? "grid") === "grid" && (!filters?.section || filters.section === "all") && (filters?.rating === null || filters?.rating === void 0) && !filters?.favorites && !filters?.q && !filters?.offset;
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
function FilterSidebar({ config, filters, onChange, sections, summary, t }) {
  const counts = new Map((sections ?? []).map((item) => [item.id, item.count]));
  const showCounts = config?.appearance?.showSectionCounts !== false;
  const total = Number(summary?.total) || 0;
  const completed = Number(summary?.completed) || 0;
  const playing = Number(summary?.playing) || 0;
  const favoritesCount = Number(summary?.favorites) || 0;
  const average = Number(summary?.average);
  const donePct = total ? Math.min(100, Math.round(completed / total * 100)) : 0;
  const playingPct = total ? Math.min(100 - donePct, Math.round(playing / total * 100)) : 0;
  const favoritesActive = Boolean(filters.favorites || filters.section === "favorites");
  return jsxs16("div", {
    className: "hg-sidebar",
    children: [
      total ? jsxs16("div", {
        className: "hg-rail-card",
        children: [
          jsx20("span", {
            className: "hg-rail-card__kicker",
            children: t("library.collection")
          }),
          jsxs16("span", {
            className: "hg-rail-card__big",
            children: [String(total), jsx20("small", { children: t("library.in_collection") })]
          }),
          jsx20("div", {
            className: "hg-rail-progress",
            "aria-hidden": "true",
            children: [
              donePct ? jsx20("span", {
                className: "hg-rail-progress__done",
                style: { width: `${donePct}%` }
              }) : null,
              playingPct ? jsx20("span", {
                className: "hg-rail-progress__playing",
                style: { width: `${playingPct}%` }
              }) : null
            ]
          }),
          jsxs16("div", {
            className: "hg-rail-card__stats",
            children: [
              jsxs16("span", {
                children: [jsx20("b", { children: completed }), " ", t("stats.completed")]
              }),
              jsxs16("span", {
                children: [
                  jsx20("b", {
                    children: Number.isFinite(average) && average > 0 ? average.toFixed(1) : "\u2014"
                  }),
                  " ",
                  t("stats.average")
                ]
              })
            ]
          })
        ]
      }) : null,
      jsxs16("div", {
        className: "hg-rail__group",
        children: [
          jsx20("div", { className: "hg-rail__heading", children: t("library.sections") }),
          ...orderedSections(config, counts).filter((id) => id !== "favorites").map((id) => {
            const active = filters.section === id;
            const count = counts.get(id) ?? 0;
            return jsxs16(
              "button",
              {
                type: "button",
                "aria-pressed": active,
                className: "hg-rail-row",
                onClick: () => onChange({ section: id }),
                children: [
                  jsx20("span", {
                    className: `hg-rail-dot hg-rail-dot--${id}`,
                    "aria-hidden": "true"
                  }),
                  jsx20("span", {
                    className: "hg-rail-row__label",
                    children: t(`sections.${id}`)
                  }),
                  showCounts ? jsx20("span", { className: "hg-rail-row__count", children: count }) : null
                ]
              },
              id
            );
          })
        ]
      }),
      jsxs16("div", {
        className: "hg-rail__group",
        children: [
          jsx20("div", { className: "hg-rail__heading", children: t("filters.rating") }),
          jsxs16("div", {
            className: "hg-rating-grid",
            children: [
              ...Array.from({ length: 10 }, (_, index) => 10 - index).map(
                (value) => jsx20(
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
              jsx20("button", {
                type: "button",
                "aria-pressed": filters.rating === NO_RATING,
                className: "hg-pill hg-pill--wide",
                onClick: () => onChange({ rating: filters.rating === NO_RATING ? null : NO_RATING }),
                children: t("filters.no_rating")
              })
            ]
          })
        ]
      }),
      jsxs16("button", {
        type: "button",
        "aria-pressed": favoritesActive,
        className: "hg-rail-row hg-rail-row--fav",
        onClick: () => onChange(
          favoritesActive ? {
            favorites: false,
            section: filters.section === "favorites" ? "all" : filters.section
          } : { favorites: true }
        ),
        children: [
          jsx20(Codicon3, { name: "star-full", className: "hg-rail-row__star" }),
          jsx20("span", { className: "hg-rail-row__label", children: t("sections.favorites") }),
          showCounts && favoritesCount ? jsx20("span", { className: "hg-rail-row__count", children: favoritesCount }) : null
        ]
      })
    ]
  });
}

// desktop/src/components/GameCard.js
import { Codicon as Codicon4, Skeleton as Skeleton7, host as host3 } from "@hermes/plugin-sdk";
import { jsx as jsx21, jsxs as jsxs17 } from "react/jsx-runtime";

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
  const statusId = game.statuses?.[0] ?? null;
  const status = show.status && statusId ? t(`status.${statusId}`) : null;
  const showCommunity = show.community && Boolean(community);
  return jsxs17("button", {
    type: "button",
    className: "hg-card",
    "data-focus-id": game.slug,
    onClick: open,
    title: game.title,
    children: [
      jsxs17("span", {
        className: `hg-card__poster hg-card__poster--${ratio}`,
        children: [
          jsx21(Cover, {
            className: "hg-card__img",
            fallback: game.title,
            fallbackClassName: "hg-card__fallback",
            priority,
            src: game.cover
          }),
          show.favorite && game.favorite ? jsx21("span", {
            className: "hg-card__fav",
            title: t("library.favorite"),
            children: jsx21(Codicon4, { name: "star-full" })
          }) : null,
          show.rating && game.rating !== null && game.rating !== void 0 ? jsx21("span", {
            className: `hg-card__rating ${ratingTone(game.rating)}`,
            children: t("library.card_rating", { value: game.rating })
          }) : null
        ]
      }),
      show.title ? jsx21("span", { className: "hg-card__title", children: game.title }) : null,
      status || showCommunity ? jsxs17("span", {
        className: "hg-card__badges",
        children: [
          status ? jsxs17("span", {
            className: "hg-card__status",
            children: [
              jsx21("span", {
                className: `hg-status-dot hg-status-dot--${statusId}`,
                "aria-hidden": "true"
              }),
              jsx21("span", { className: "hg-card__status-text", children: status })
            ]
          }) : null,
          showCommunity ? jsx21("span", {
            className: "hg-card__community",
            title: t("library.community", { value: community }),
            children: `\u2605 ${community}`
          }) : null
        ]
      }) : null
    ]
  });
}

// desktop/src/components/GameRow.js
import { Codicon as Codicon5, host as host4 } from "@hermes/plugin-sdk";
import { jsx as jsx22, jsxs as jsxs18 } from "react/jsx-runtime";
function GameRow({ flags, game, meta, onOpen, t }) {
  const community = meta?.[game.slug]?.community_rating;
  const open = () => onOpen ? onOpen(game) : host4.openExternal(game.url);
  const statusId = game.statuses?.[0] ?? null;
  const show = {
    title: flags?.title !== false,
    rating: flags?.rating !== false,
    favorite: flags?.favorite !== false,
    status: flags?.status !== false,
    community: flags?.community !== false
  };
  const showStatus = show.status && Boolean(statusId);
  const showCommunity = show.community && Boolean(community);
  const showFavorite = show.favorite && Boolean(game.favorite);
  return jsxs18("button", {
    type: "button",
    className: "hg-list-row",
    "data-focus-id": game.slug,
    onClick: open,
    title: game.title,
    "aria-label": show.title ? void 0 : game.title,
    children: [
      jsx22(Cover, {
        className: "hg-list-row__cover",
        fallbackClassName: "hg-list-row__cover",
        src: game.cover
      }),
      jsxs18("span", {
        className: "hg-list-row__main",
        children: [
          show.title || showFavorite ? jsxs18("span", {
            className: "hg-list-row__title",
            children: [
              show.title ? jsx22("span", { children: game.title }) : null,
              showFavorite ? jsx22(Codicon5, { name: "star-full", title: t("library.favorite") }) : null
            ]
          }) : null,
          showStatus || showCommunity ? jsxs18("span", {
            className: "hg-card__badges",
            children: [
              showStatus ? jsxs18("span", {
                className: "hg-card__status",
                children: [
                  jsx22("span", {
                    className: `hg-status-dot hg-status-dot--${statusId}`,
                    "aria-hidden": "true"
                  }),
                  jsx22("span", {
                    className: "hg-card__status-text",
                    children: t(`status.${statusId}`)
                  })
                ]
              }) : null,
              showCommunity ? jsx22("span", {
                className: "hg-card__community",
                title: t("library.community", { value: community }),
                children: `\u2605 ${community}`
              }) : null
            ]
          }) : null
        ]
      }),
      show.rating && game.rating !== null && game.rating !== void 0 ? jsx22("span", {
        className: `hg-list-row__rating ${ratingTone(game.rating)}`,
        children: t("library.card_rating", { value: game.rating })
      }) : null
    ]
  });
}

// desktop/src/components/Pagination.js
import { Button as Button12 } from "@hermes/plugin-sdk";
import { jsx as jsx23, jsxs as jsxs19 } from "react/jsx-runtime";
function Pagination({ limit, offset, onChange, t, total }) {
  const { from, to } = pageLabel(offset, limit, total);
  const prev = Math.max(0, offset - limit);
  const next = offset + limit;
  return jsxs19("div", {
    className: "hg-pagination",
    children: [
      jsx23("span", { className: "hg-pagination__spacer" }),
      jsx23("span", { className: "hg-num", children: t("library.results", { from, to, total }) }),
      jsx23(Button12, {
        variant: "secondary",
        size: "xs",
        disabled: offset <= 0,
        onClick: () => onChange({ offset: prev }),
        children: t("library.prev")
      }),
      jsx23(Button12, {
        variant: "secondary",
        size: "xs",
        disabled: next >= total,
        onClick: () => onChange({ offset: next }),
        children: t("library.next")
      }),
      next < total ? jsx23(Button12, {
        variant: "ghost",
        size: "xs",
        onClick: () => onChange({ limit: Math.min(200, limit + PAGE_SIZES[1]), offset: 0 }),
        children: t("library.load_more")
      }) : null
    ]
  });
}

// desktop/src/components/Toolbar.js
import {
  Button as Button13,
  Codicon as Codicon6,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  SearchField
} from "@hermes/plugin-sdk";
import { useEffect as useEffect7, useRef as useRef3 } from "react";
import { jsx as jsx24, jsxs as jsxs20 } from "react/jsx-runtime";

// desktop/src/lib/keys.js
var EDITABLE = /* @__PURE__ */ new Set(["INPUT", "TEXTAREA", "SELECT"]);
function shouldFocusSearch(event) {
  if (!event || event.key !== "/") return false;
  if (event.metaKey || event.ctrlKey || event.altKey) return false;
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return false;
  const target = event.target;
  if (target?.isContentEditable) return false;
  if (target?.closest?.('[role="dialog"], [aria-modal="true"]')) return false;
  if (typeof document !== "undefined" && document.querySelector('[role="dialog"], [aria-modal="true"]')) {
    return false;
  }
  return !EDITABLE.has(target?.tagName);
}

// desktop/src/components/Toolbar.js
function Toolbar({ filters, filtersPanel, onChange, onSearch, search, subtitle, t, view }) {
  const searchRef = useRef3(null);
  const chips = filterChips(filters, t);
  useEffect7(() => {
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
  return jsxs20("div", {
    className: "hg-library-head",
    children: [
      jsxs20("div", {
        className: "hg-library-head__row",
        children: [
          jsxs20("div", {
            className: "hg-library-head__titles",
            children: [
              jsx24("h1", {
                className: "hg-library-head__title",
                children: t("app.tab_library")
              }),
              subtitle ? jsx24("p", {
                className: "hg-library-head__subtitle",
                children: subtitle
              }) : null
            ]
          }),
          jsxs20("div", {
            className: "hg-library-head__tools",
            children: [
              jsx24(SearchField, {
                containerClassName: "hg-library-head__search",
                inputRef: searchRef,
                placeholder: t("app.search"),
                value: search ?? "",
                onChange: onSearch,
                onClear: () => onSearch(""),
                "aria-label": t("app.search")
              }),
              jsx24(DropdownMenu, {
                children: [
                  jsx24(DropdownMenuTrigger, {
                    asChild: true,
                    children: jsx24(Button13, {
                      variant: "secondary",
                      size: "xs",
                      children: [
                        jsx24(Codicon6, { name: "sort-precedence" }),
                        jsx24("span", { children: t(`sort.${filters.sort}`) })
                      ]
                    })
                  }),
                  jsx24(DropdownMenuContent, {
                    align: "end",
                    children: options.map(
                      (option) => jsx24(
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
              jsx24("div", {
                className: "hg-viewtoggle",
                role: "group",
                children: [
                  jsx24(
                    "button",
                    {
                      type: "button",
                      "aria-pressed": view === "grid",
                      "aria-label": t("library.view_grid"),
                      title: t("library.view_grid"),
                      className: `hg-viewtoggle__btn${view === "grid" ? " is-active" : ""}`,
                      onClick: () => onChange({ view: "grid" }),
                      children: jsx24("svg", {
                        width: 12,
                        height: 12,
                        viewBox: "0 0 16 16",
                        fill: "currentColor",
                        "aria-hidden": "true",
                        children: jsx24("path", {
                          d: "M2 2h5v5H2V2Zm7 0h5v5H9V2ZM2 9h5v5H2V9Zm7 0h5v5H9V9Z"
                        })
                      })
                    },
                    "grid"
                  ),
                  jsx24(
                    "button",
                    {
                      type: "button",
                      "aria-pressed": view === "list",
                      "aria-label": t("library.view_list"),
                      title: t("library.view_list"),
                      className: `hg-viewtoggle__btn${view === "list" ? " is-active" : ""}`,
                      onClick: () => onChange({ view: "list" }),
                      children: jsx24("svg", {
                        width: 12,
                        height: 12,
                        viewBox: "0 0 16 16",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 1.6,
                        strokeLinecap: "round",
                        "aria-hidden": "true",
                        children: jsx24("path", {
                          d: "M5 4h9M5 8h9M5 12h9M2.5 4h.01M2.5 8h.01M2.5 12h.01"
                        })
                      })
                    },
                    "list"
                  )
                ]
              }),
              jsxs20(Popover, {
                children: [
                  jsx24(PopoverTrigger, {
                    asChild: true,
                    children: jsx24(Button13, {
                      className: "hg-library__filters",
                      variant: "secondary",
                      size: "xs",
                      children: [jsx24(Codicon6, { name: "filter" }), t("filters.show")]
                    })
                  }),
                  jsx24(PopoverContent, {
                    align: "end",
                    className: "hg-filters-popover",
                    children: filtersPanel
                  })
                ]
              })
            ]
          })
        ]
      }),
      chips.length ? jsxs20("div", {
        className: "hg-library-head__chips",
        children: [
          ...chips.map(
            (chip) => jsxs20(
              "button",
              {
                type: "button",
                className: "hg-chip",
                onClick: () => clear(chip.key),
                children: [
                  jsx24("span", { children: chip.label }),
                  jsx24(Codicon6, { name: "close" })
                ]
              },
              chip.key
            )
          ),
          jsx24(Button13, {
            variant: "text",
            size: "xs",
            onClick: () => onChange({ section: "all", rating: null, favorites: false, q: "", offset: 0 }),
            children: t("filters.clear")
          })
        ]
      }) : null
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
  const { locale } = useI18n();
  const api = getApi();
  const storage = ctx?.storage;
  const scrollRef = useRef4(null);
  const [filters, setFilters] = useState7(() => ({
    ...defaultFilters(config),
    ...loadPrefs(storage),
    q: query ?? ""
  }));
  useEffect8(() => {
    setFilters((current) => {
      if (current.q === query) return current;
      scrollMemory = 0;
      return { ...current, q: query ?? "", offset: 0 };
    });
  }, [query]);
  const update = useCallback3(
    (patch) => {
      const keys = Object.keys(patch);
      const viewOnly = keys.length === 1 && keys[0] === "view";
      if (!viewOnly) scrollMemory = 0;
      if ("q" in patch) onSearch?.(patch.q);
      setFilters((current) => {
        const next = { ...current, ...patch };
        if (!("offset" in patch) && !viewOnly) next.offset = 0;
        return next;
      });
    },
    [onSearch]
  );
  useEffect8(() => {
    savePrefs(storage, filters);
  }, [filters, storage]);
  const overview = useQuery4({
    queryKey: [ID, "overview"],
    queryFn: () => api.overview(),
    staleTime: 3e4
  });
  const summary = collectionSummary(overview.data);
  const playing = useQuery4({
    queryKey: [ID, "playing"],
    queryFn: () => api.games({ section: "playing", sort: "played", limit: 1 }),
    enabled: summary.playing > 0,
    staleTime: 3e4
  });
  const playingGame = playing.data?.items?.[0] ?? null;
  useEffect8(() => {
    const sections = overview.data?.sections;
    if (!sections) return;
    const counts = new Map(sections.map((item) => [item.id, item.count]));
    if (!orderedSections(config, counts).includes(filters.section)) {
      update({ section: "all" });
    }
  }, [config, filters.section, overview.data, update]);
  const apiFilters = useMemo(() => {
    const rest = { ...filters };
    delete rest.view;
    return rest;
  }, [filters]);
  const games = useQuery4({
    queryKey: [ID, "games", apiFilters],
    queryFn: () => api.games({
      section: apiFilters.section,
      rating: apiFilters.rating,
      favorites: apiFilters.favorites || void 0,
      q: apiFilters.q || void 0,
      sort: apiFilters.sort,
      offset: apiFilters.offset,
      limit: apiFilters.limit,
      seed: apiFilters.seed
    }),
    staleTime: 3e4
  });
  const items = games.data?.items ?? [];
  useLayoutEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = scrollMemory;
  }, [items.length, filters.offset, filters.section, filters.q, filters.sort, filters.limit]);
  const slugs = useMemo(() => items.map((game) => game.slug), [items]);
  const metaSlugs = useMemo(() => {
    const list = [...slugs];
    if (playingGame?.slug && !list.includes(playingGame.slug)) list.push(playingGame.slug);
    return list;
  }, [slugs, playingGame?.slug]);
  const flags = cardFlags(config);
  const meta = useQuery4({
    queryKey: [ID, "meta", metaSlugs.join(",")],
    queryFn: () => api.meta(metaSlugs),
    enabled: flags.community && metaSlugs.length > 0,
    staleTime: 10 * 6e4
  });
  const clear = () => {
    onSearch?.("");
    update({ section: "all", rating: null, favorites: false, q: "", offset: 0 });
  };
  if (games.error) {
    return jsx25("div", {
      className: "hg-scroll hg-content",
      children: jsx25(ErrorView, { error: games.error, onRetry: () => games.refetch?.(), t })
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
  const syncedWhen = ageText(overview.data?.synced_at, Date.now(), locale);
  const subtitle = [
    libraryTotal ? t("app.games_total", { count: libraryTotal }) : null,
    summary.favorites > 0 ? t("library.favorites_count", { count: summary.favorites }) : null,
    syncedWhen ? t("library.synced_short", { when: syncedWhen }) : null
  ].filter(Boolean).join(" \xB7 ");
  const favorites = overview.data?.favorites ?? [];
  const sidebar = jsx25(FilterSidebar, {
    config,
    filters,
    onChange: update,
    sections: overview.data?.sections,
    summary,
    t
  });
  return jsxs21("div", {
    className: "hg-library",
    children: [
      jsx25("nav", { className: "hg-rail", "aria-label": t("a11y.filters"), children: sidebar }),
      jsxs21("div", {
        className: "hg-library__main",
        children: [
          jsx25(Toolbar, {
            filters,
            filtersPanel: sidebar,
            onChange: update,
            onSearch,
            search,
            subtitle,
            t,
            view: filters.view
          }),
          jsx25("div", {
            ref: scrollRef,
            className: "hg-library__scroll",
            onScroll: (event) => {
              scrollMemory = event.currentTarget.scrollTop;
            },
            children: body()
          }),
          total ? jsx25(Pagination, {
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
    if (loading) {
      return jsx25("div", {
        className: "hg-library__body",
        children: jsx25(LibrarySkeleton, {
          t,
          count: 12,
          view: filters.view,
          style: gridStyle,
          ratio: coverRatio
        })
      });
    }
    if (!items.length) {
      return jsx25(EmptyLibrary, {
        variant: libraryTotal > 0 || filters.q ? "no-match" : "empty",
        onClear: clear,
        t
      });
    }
    const content = filters.view === "list" ? jsx25("div", {
      className: "hg-list",
      children: items.map(
        (game) => jsx25(GameRow, { flags, game, meta: meta.data, onOpen, t }, game.slug)
      )
    }) : jsx25("div", {
      className: "hg-grid",
      style: gridStyle,
      children: items.map(
        (game, index) => jsx25(
          GameCard,
          { flags, game, meta: meta.data, onOpen, priority: index < 8, ratio: coverRatio, t },
          game.slug
        )
      )
    });
    const spot = showSpotlight() ? spotlight() : null;
    return jsxs21("div", {
      className: "hg-library__body",
      children: [spot, content]
    });
  }
  function showSpotlight() {
    return spotlightVisible(filters) && Boolean(playingGame || favorites.length);
  }
  function spotlight() {
    const showFavorites = favorites.length > 0;
    return jsxs21("div", {
      className: `hg-spotlight${playingGame && showFavorites ? "" : " hg-spotlight--single"}`,
      children: [
        playingGame ? nowCard(playingGame) : null,
        showFavorites ? favoritesCard(favorites) : null
      ]
    });
  }
  function nowCard(game) {
    const community = meta.data?.[game.slug]?.community_rating;
    const statusId = game.statuses?.[0] ?? "playing";
    return jsxs21("section", {
      className: "hg-now",
      children: [
        jsx25(Cover, {
          className: "hg-now__cover",
          fallback: game.title,
          fallbackClassName: "hg-now__cover",
          alt: game.title,
          priority: true,
          src: game.cover
        }),
        jsxs21("div", {
          className: "hg-now__body",
          children: [
            jsx25("span", { className: "hg-now__kicker", children: t("library.now_playing") }),
            jsx25("h2", {
              className: "hg-now__title",
              title: game.title,
              children: game.title
            }),
            jsxs21("div", {
              className: "hg-now__meta",
              children: [
                jsxs21("span", {
                  className: "hg-now__status",
                  children: [
                    jsx25("span", {
                      className: `hg-status-dot hg-status-dot--${statusId}`,
                      "aria-hidden": "true"
                    }),
                    t(`status.${statusId}`)
                  ]
                }),
                game.rating !== null && game.rating !== void 0 ? jsx25("span", {
                  className: "hg-now__rating",
                  children: t("library.card_rating", { value: game.rating })
                }) : null,
                community ? jsx25("span", { children: t("library.community", { value: community }) }) : null
              ]
            }),
            jsx25(Button14, {
              size: "xs",
              onClick: () => onOpen?.(game),
              children: t("library.open_game")
            })
          ]
        })
      ]
    });
  }
  function favoritesCard(list) {
    const shown = list.slice(0, 4);
    return jsxs21("section", {
      className: "hg-favs",
      children: [
        jsxs21("div", {
          className: "hg-favs__head",
          children: [
            jsx25("h2", { className: "hg-favs__title", children: t("sections.favorites") }),
            jsx25("span", {
              className: "hg-favs__count",
              children: t("library.favorites_count", {
                count: summary.favorites || list.length
              })
            })
          ]
        }),
        jsx25("div", {
          className: "hg-favs__row",
          children: shown.map(
            (game, index) => jsx25(
              "button",
              {
                type: "button",
                className: "hg-favs__item",
                title: game.title,
                "aria-label": game.title,
                onClick: () => onOpen?.(game),
                children: jsx25(Cover, {
                  className: "hg-favs__cover",
                  fallback: game.title,
                  fallbackClassName: "hg-favs__cover",
                  alt: game.title,
                  priority: index < 4,
                  src: game.cover
                })
              },
              game.slug
            )
          )
        })
      ]
    });
  }
}

// desktop/src/pages/StatsPage.js
import { Codicon as Codicon7, EmptyState as EmptyState2, Skeleton as Skeleton8, useI18n as useI18n2, usePluginI18n as usePluginI18n3, useQuery as useQuery5 } from "@hermes/plugin-sdk";
import { jsx as jsx30, jsxs as jsxs25 } from "react/jsx-runtime";

// desktop/src/components/charts/BarChart.js
import { jsx as jsx26, jsxs as jsxs22 } from "react/jsx-runtime";

// desktop/src/lib/charts.js
function barScale(values) {
  const numbers = (values ?? []).map((value) => Number(value) || 0);
  const max = Math.max(1, ...numbers);
  return { max, bars: numbers.map((value) => value / max) };
}
function sharePercent(value, total) {
  const part = Number(value) || 0;
  const whole = Number(total) || 0;
  if (whole <= 0) return 0;
  return Math.round(part / whole * 100);
}
function sparklinePoints(values, width = 120, height = 32, pad = 3) {
  const numbers = (values ?? []).map((value) => Number(value) || 0);
  if (numbers.length < 2) return null;
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  const span = max - min || 1;
  const step = (width - pad * 2) / (numbers.length - 1);
  const points = numbers.map((value, index) => [
    round2(pad + index * step),
    round2(height - pad - (value - min) / span * (height - pad * 2))
  ]);
  const line = points.map(([x, y]) => `${x},${y}`).join(" ");
  const area = `${pad},${height - pad} ${line} ${width - pad},${height - pad}`;
  return { line, area, points, last: points[points.length - 1] };
}
function round2(value) {
  return Math.round(value * 100) / 100;
}

// desktop/src/components/charts/BarChart.js
function BarChart({ columns = 1, items, showShare = false }) {
  const rows = items ?? [];
  const values = rows.map((item) => Number(item.value) || 0);
  const { bars } = barScale(values);
  const total = values.reduce((sum, value) => sum + value, 0);
  const grid = columns > 1;
  const className = ["hg-chart", showShare ? "hg-chart--share" : "", grid ? "hg-chart--grid" : ""].filter(Boolean).join(" ");
  return jsx26("div", {
    className,
    role: "list",
    style: grid ? {
      "--hg-cols": String(columns),
      "--hg-rows": String(Math.max(1, Math.ceil(rows.length / columns)))
    } : void 0,
    children: rows.map((item, index) => {
      const share = sharePercent(values[index], total);
      const title = showShare ? `${item.label}: ${item.value} (${share}%)` : `${item.label}: ${item.value}`;
      return jsxs22(
        "div",
        {
          className: "hg-chart__row",
          role: "listitem",
          title,
          children: [
            jsx26("span", { className: "hg-chart__label", children: item.label }),
            jsx26("div", {
              className: "hg-chart__track",
              children: jsx26("div", {
                className: "hg-chart__fill",
                style: {
                  width: `${Math.round(bars[index] * 100)}%`,
                  minWidth: values[index] ? "2px" : 0,
                  background: item.color
                }
              })
            }),
            jsx26("span", { className: "hg-chart__value hg-num", children: item.value }),
            showShare ? jsx26("span", { className: "hg-chart__share hg-num", children: `${share}%` }) : null
          ]
        },
        item.key ?? item.label
      );
    })
  });
}

// desktop/src/components/charts/ColumnChart.js
import { jsx as jsx27, jsxs as jsxs23 } from "react/jsx-runtime";
function ColumnChart({ items, label, showValues = false }) {
  const rows = items ?? [];
  const { max } = barScale(rows.map((item) => item.value));
  const summary = rows.map((item) => `${item.label}: ${item.value}`).join(", ");
  return jsx27("figure", {
    className: `hg-columns${showValues ? " hg-columns--values" : ""}`,
    role: "img",
    "aria-label": label ? `${label}: ${summary}` : summary,
    children: jsx27("div", {
      className: "hg-columns__plot",
      style: { "--hg-cols": String(Math.max(1, rows.length)) },
      children: rows.map((item) => {
        const value = Number(item.value) || 0;
        return jsxs23(
          "div",
          {
            className: "hg-columns__col",
            title: `${item.label}: ${value}`,
            children: [
              jsx27("span", {
                className: `hg-columns__value hg-num${showValues ? " hg-columns__value--static" : ""}`,
                "aria-hidden": "true",
                children: value
              }),
              jsx27("div", {
                className: "hg-columns__bar-area",
                children: jsx27("div", {
                  className: "hg-columns__bar",
                  style: {
                    height: `${Math.round(value / max * 100)}%`,
                    minHeight: value ? "2px" : "0",
                    background: item.color
                  }
                })
              }),
              jsx27("span", { className: "hg-columns__tick", children: item.label })
            ]
          },
          item.key ?? item.label
        );
      })
    })
  });
}

// desktop/src/components/charts/Histogram.js
import { jsx as jsx28 } from "react/jsx-runtime";
function Histogram({ items, label }) {
  return jsx28(ColumnChart, {
    label,
    items: (items ?? []).map((item) => ({
      key: String(item.rating),
      label: item.rating === "unrated" ? "\u2014" : String(item.rating),
      value: item.count
    }))
  });
}

// desktop/src/components/charts/StatTile.js
import { jsx as jsx29, jsxs as jsxs24 } from "react/jsx-runtime";
function StatTile({ hint, label, lead = false, value }) {
  return jsxs24("div", {
    className: `hg-tile${lead ? " hg-tile--lead" : ""}`,
    children: [
      jsx29("span", { className: "hg-tile__label", children: label }),
      jsx29("span", { className: "hg-tile__value", children: value }),
      hint ? jsx29("span", { className: "hg-tile__hint", children: hint }) : null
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
var STATUS_COLORS = {
  completed: "var(--hg-status-completed)",
  playing: "var(--hg-status-playing)",
  dropped: "var(--hg-status-dropped)",
  played_only: "var(--hg-status-played-only)",
  backlog: "var(--hg-status-backlog)",
  wishlist: "var(--hg-status-wishlist)"
};
var BANDS = [
  { key: "high", labelKey: "stats.high", color: "var(--hg-good)" },
  { key: "mid", labelKey: "stats.mid", color: "var(--hg-warn)" },
  { key: "low", labelKey: "stats.low", color: "var(--ui-red)" }
];
var BUDGET_ROWS = [
  { key: "backlog", labelKey: "stats.budget_backlog", color: STATUS_COLORS.backlog },
  { key: "wishlist", labelKey: "stats.budget_wishlist", color: STATUS_COLORS.wishlist },
  { key: "completed", labelKey: "stats.budget_completed", color: STATUS_COLORS.completed }
];
function StatsPage({ config, onOpenGame }) {
  const t = makeT(usePluginI18n3(ID));
  const { locale } = useI18n2();
  const api = getApi();
  const stats = useQuery5({
    queryKey: [ID, "stats"],
    queryFn: () => api.stats(),
    staleTime: 3e4
  });
  const historyQuery = useQuery5({
    queryKey: [ID, "history"],
    queryFn: () => api.history(),
    staleTime: 3e4
  });
  const visible = new Set(visibleStatCards(config));
  const limits = statLimits(config);
  if (stats.error) {
    return jsx30("div", {
      className: "hg-scroll",
      children: jsx30("div", {
        className: "hg-content",
        children: jsx30(ErrorView, {
          error: stats.error,
          onRetry: () => stats.refetch?.(),
          t,
          titleKey: "stats.error_title"
        })
      })
    });
  }
  if (stats.isPending) return jsx30(StatsSkeleton, { t });
  if (visible.size === 0) {
    return jsx30("div", {
      className: "hg-scroll",
      children: jsx30("div", {
        className: "hg-content",
        children: jsx30("div", {
          className: "hg-empty",
          children: jsx30(EmptyState2, {
            title: t("stats.all_hidden")
          })
        })
      })
    });
  }
  const data = stats.data ?? {};
  const totals = data.totals ?? {};
  if (!totals.total) {
    return jsx30("div", {
      className: "hg-scroll",
      children: jsx30("div", {
        className: "hg-content",
        children: jsx30("div", {
          className: "hg-empty",
          children: jsx30(EmptyState2, {
            title: t("stats.empty"),
            description: t("stats.empty_body")
          })
        })
      })
    });
  }
  const dropped = (data.status_partition ?? []).find((item) => item.id === "dropped")?.count ?? 0;
  const partition = data.status_partition ?? [];
  const showTiles = visible.has("tiles");
  const showMix = visible.has("partition");
  const charts = [];
  if (visible.has("bands")) {
    charts.push(
      card(
        "stats.bands",
        jsx30(ColumnChart, {
          label: t("stats.bands"),
          showValues: true,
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
        jsx30(Histogram, { items: data.rating_histogram ?? [], label: t("stats.histogram") })
      )
    );
  }
  if (visible.has("genres")) {
    const genres = (data.genres ?? []).slice(0, limits.genres);
    charts.push(
      card(
        "stats.genres",
        jsxs25("div", {
          className: "hg-stack hg-stack--sm",
          children: [
            genres.length ? jsx30(BarChart, {
              columns: 2,
              showShare: true,
              items: genres.map((item) => ({
                key: item.name,
                label: item.name,
                value: item.count
              }))
            }) : jsx30("p", { className: "hg-note", children: "\u2014" }),
            jsx30("p", {
              className: "hg-stat-card__foot",
              children: t("stats.coverage", {
                count: data.coverage?.meta ?? 0,
                total: data.coverage?.total ?? totals.total
              })
            })
          ]
        }),
        { wide: true }
      )
    );
  }
  if (visible.has("lengths")) {
    const lengths = data.lengths ?? [];
    charts.push(
      card(
        "stats.lengths",
        lengths.length ? jsx30(ColumnChart, {
          label: t("stats.lengths"),
          showValues: true,
          items: lengths.map((item) => ({
            key: item.id,
            label: t(`stats.${item.id}`),
            value: item.count
          }))
        }) : jsx30("p", { className: "hg-note", children: "\u2014" })
      )
    );
  }
  if (visible.has("years")) {
    const years = (data.years ?? []).slice(0, limits.years);
    charts.push(
      card(
        "stats.years",
        years.length ? jsx30(ColumnChart, {
          label: t("stats.years"),
          items: years.map((item) => ({
            key: String(item.year),
            label: String(item.year),
            value: item.count
          }))
        }) : jsx30("p", { className: "hg-note", children: "\u2014" })
      )
    );
  }
  const split = [];
  if (visible.has("budget") && data.budget) {
    split.push(card("stats.budget", budgetView(data.budget)));
  }
  if (visible.has("history")) {
    split.push(card("stats.history", historyView()));
  }
  const recentGames = data.recent ?? [];
  const droppedGames = data.dropped ?? [];
  const tail = [];
  if (recentGames.length || visible.has("recent")) {
    tail.push(
      card(
        "stats.recent",
        recentGames.length ? jsx30("div", {
          className: "hg-pills hg-stats__pills",
          children: recentGames.map(
            (game) => jsx30(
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
        }) : jsx30("p", { className: "hg-note", children: "\u2014" })
      )
    );
  }
  if (visible.has("dropped") && droppedGames.length) {
    tail.push(
      card(
        "stats.dropped_title",
        jsx30("div", {
          className: "hg-pills hg-stats__pills",
          children: droppedGames.map(
            (game) => jsx30(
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
      )
    );
  }
  return jsx30("div", {
    className: "hg-scroll",
    children: jsxs25("div", {
      className: "hg-content hg-stats-page",
      children: [
        showTiles || showMix ? jsxs25("section", {
          className: "hg-stats__overview",
          children: [
            showTiles ? jsxs25("div", {
              className: "hg-stats__strip",
              children: [
                jsx30(
                  StatTile,
                  { lead: true, label: t("stats.total"), value: totals.total },
                  "total"
                ),
                jsx30(
                  StatTile,
                  {
                    label: t("stats.rated"),
                    value: totals.rated,
                    hint: totals.unrated ? t("stats.unrated_count", { count: totals.unrated }) : null
                  },
                  "rated"
                ),
                jsx30(
                  StatTile,
                  {
                    label: t("stats.average"),
                    value: t("stats.avg_rating", { value: totals.average_rating ?? 0 })
                  },
                  "average"
                ),
                jsx30(
                  StatTile,
                  { label: t("stats.favorites"), value: totals.favorites },
                  "favorites"
                ),
                jsx30(
                  StatTile,
                  { label: t("stats.completed"), value: totals.completed },
                  "completed"
                ),
                jsx30(StatTile, { label: t("stats.dropped"), value: dropped }, "dropped")
              ]
            }) : null,
            showTiles && showMix ? jsx30("div", { className: "hg-stats__rule" }) : null,
            showMix ? statusMix(partition, totals.total) : null
          ]
        }) : null,
        charts.length ? jsx30("div", { className: "hg-stats__grid", children: charts }) : null,
        split.length ? jsx30("div", { className: "hg-stats__split", children: split }) : null,
        visible.has("series") ? card("stats.series", seriesTable(data.series ?? [], limits.series), { wide: true }) : null,
        visible.has("top") ? card("stats.top", topPodium(data.top_games ?? [], limits.top), { wide: true }) : null,
        tail.length ? jsx30("div", { className: "hg-stats__split", children: tail }) : null
      ]
    })
  });
  function statusMix(items, total) {
    const segments = items.filter((item) => Number(item.count) > 0);
    const legend = items.map((item) => {
      const count = Number(item.count) || 0;
      return {
        id: item.id,
        count,
        pct: sharePercent(count, total)
      };
    });
    const summary = legend.map((item) => `${t(`sections.${item.id}`)}: ${item.count} (${item.pct}%)`).join(", ");
    return jsxs25("div", {
      className: "hg-mix",
      children: [
        jsxs25("div", {
          className: "hg-mix__head",
          children: [
            jsx30("h3", { className: "hg-stat-card__title", children: t("stats.partition") }),
            jsx30("span", {
              className: "hg-mix__total hg-num",
              children: `${total} ${t("stats.partition_total")}`
            })
          ]
        }),
        jsx30("div", {
          className: "hg-mix__bar",
          role: "img",
          "aria-label": `${t("stats.partition")}: ${summary}`,
          children: segments.map(
            (item) => jsx30(
              "span",
              {
                className: "hg-mix__seg",
                title: `${t(`sections.${item.id}`)}: ${item.count} (${sharePercent(item.count, total)}%)`,
                style: {
                  flexGrow: Number(item.count),
                  background: STATUS_COLORS[item.id] ?? "var(--ui-accent)"
                }
              },
              item.id
            )
          )
        }),
        jsx30("div", {
          className: "hg-mix__legend",
          children: legend.map(
            (item) => jsxs25(
              "div",
              {
                className: `hg-mix__item${item.count ? "" : " hg-mix__item--zero"}`,
                children: [
                  jsx30("span", {
                    className: "hg-mix__swatch",
                    style: { background: STATUS_COLORS[item.id] ?? "var(--ui-accent)" }
                  }),
                  jsx30("span", {
                    className: "hg-mix__name",
                    title: t(`sections.${item.id}`),
                    children: t(`sections.${item.id}`)
                  }),
                  jsx30("span", { className: "hg-mix__count hg-num", children: item.count }),
                  jsx30("span", { className: "hg-mix__pct hg-num", children: `${item.pct}%` })
                ]
              },
              item.id
            )
          )
        })
      ]
    });
  }
  function budgetView(budget) {
    const items = BUDGET_ROWS.map((row) => {
      const bucket = budget?.[row.key] ?? {};
      return {
        ...row,
        hours: Number(bucket.hours) || 0,
        games: Number(bucket.games) || 0
      };
    });
    const totalHours = items.reduce((sum, item) => sum + item.hours, 0);
    const barLabel = items.map((item) => `${t(item.labelKey)}: ${t("stats.budget_hours", { hours: item.hours })}`).join(", ");
    return jsxs25("div", {
      className: "hg-budget",
      children: [
        totalHours > 0 ? jsx30("div", {
          className: "hg-mix__bar hg-budget__bar",
          role: "img",
          "aria-label": `${t("stats.budget")}: ${barLabel}`,
          children: items.filter((item) => item.hours > 0).map(
            (item) => jsx30(
              "span",
              {
                className: "hg-mix__seg",
                title: `${t(item.labelKey)}: ${t("stats.budget_hours", { hours: item.hours })}`,
                style: { flexGrow: item.hours, background: item.color }
              },
              item.key
            )
          )
        }) : null,
        jsx30("div", {
          className: "hg-budget__cells",
          children: items.map(
            (item) => jsxs25(
              "div",
              {
                className: "hg-budget__cell",
                children: [
                  jsxs25("span", {
                    className: "hg-budget__label",
                    children: [
                      jsx30("span", {
                        className: "hg-mix__swatch",
                        style: { background: item.color }
                      }),
                      t(item.labelKey)
                    ]
                  }),
                  jsx30("span", {
                    className: "hg-budget__value",
                    children: t("stats.budget_hours", { hours: item.hours })
                  }),
                  jsx30("span", {
                    className: "hg-budget__hint",
                    children: t("stats.budget_games", { count: item.games })
                  })
                ]
              },
              item.key
            )
          )
        }),
        jsx30("p", {
          className: "hg-stat-card__foot",
          children: t("stats.budget_coverage", {
            covered: budget?.coverage?.with_hltb ?? 0,
            total: budget?.coverage?.total ?? 0
          })
        })
      ]
    });
  }
  function historyView() {
    if (historyQuery.error) {
      return jsx30("p", {
        role: "alert",
        className: "hg-error",
        children: errorText(t, historyQuery.error)
      });
    }
    if (historyQuery.isPending) return jsx30(Skeleton8, { style: { height: "96px" } });
    const history = historyQuery.data ?? {};
    const snapshots = history.snapshots ?? [];
    if (!snapshots.length) {
      return jsx30("p", { className: "hg-note", children: t("stats.history_empty") });
    }
    const diff = history.latest_diff;
    const insights = history.insights ?? [];
    const spark = sparklinePoints(
      snapshots.map((item) => Number(item.total ?? item.totals?.total ?? 0) || 0)
    );
    const rows = diff ? [
      diffRow("stats.history_added", diff.added, "added"),
      diffRow("stats.history_completed", diff.completed, "done"),
      diffRow("stats.history_dropped", diff.dropped, "dropped"),
      ratingRow(diff.rating_changed)
    ].filter(Boolean) : [];
    return jsxs25("div", {
      className: "hg-history",
      children: [
        insights.length ? jsx30("div", {
          className: "hg-history__insights",
          children: insights.map(
            (item, index) => jsxs25(
              "span",
              {
                className: "hg-insight",
                children: [
                  jsx30("span", {
                    className: "hg-insight__icon",
                    children: jsx30(Codicon7, { name: insightIcon(item.code) })
                  }),
                  jsx30("span", {
                    children: t(`stats.insight_${item.code}`, item.params)
                  })
                ]
              },
              `${item.code}-${index}`
            )
          )
        }) : null,
        rows.length ? jsx30("div", { className: "hg-history__diff", children: rows }) : null,
        jsxs25("div", {
          className: "hg-history__snaps",
          children: [
            spark ? jsxs25("div", {
              className: "hg-spark",
              children: jsxs25("svg", {
                viewBox: "0 0 120 32",
                role: "img",
                "aria-label": t("stats.history_snapshots"),
                children: [
                  jsx30("polygon", { className: "hg-spark__area", points: spark.area }),
                  jsx30("polyline", { className: "hg-spark__line", points: spark.line }),
                  jsx30("circle", {
                    className: "hg-spark__dot",
                    cx: spark.last[0],
                    cy: spark.last[1],
                    r: 2.5
                  })
                ]
              })
            }) : null,
            jsxs25("div", {
              className: "hg-history__snap-list",
              children: [
                jsx30("span", {
                  className: "hg-label",
                  children: t("stats.history_snapshots")
                }),
                ...snapshots.slice(-5).reverse().map(
                  (item) => jsxs25(
                    "div",
                    {
                      className: "hg-history__snap",
                      children: [
                        jsx30("span", {
                          className: "hg-history__snap-date",
                          children: shortDate(item.synced_at, locale)
                        }),
                        jsx30("span", {
                          className: "hg-history__snap-total hg-num",
                          children: item.total ?? 0
                        })
                      ]
                    },
                    item.synced_at
                  )
                )
              ]
            })
          ]
        })
      ]
    });
  }
  function diffRow(labelKey, items, tone) {
    if (!items?.length) return null;
    const names = items.slice(0, 4).map((item) => item.title).join(", ");
    const more = items.length > 4 ? ` +${items.length - 4}` : "";
    return jsxs25("div", {
      className: `hg-diff hg-diff--${tone}`,
      children: [
        jsx30("span", { className: "hg-diff__label", children: t(labelKey) }),
        jsx30("span", {
          className: "hg-diff__names",
          title: items.map((item) => item.title).join(", "),
          children: `${names}${more}`
        }),
        jsx30("span", { className: "hg-diff__count hg-num", children: items.length })
      ]
    });
  }
  function ratingRow(items) {
    if (!items?.length) return null;
    const text = items.slice(0, 4).map((item) => `${item.title} ${item.from ?? "\u2014"} \u2192 ${item.to ?? "\u2014"}`).join(", ");
    const more = items.length > 4 ? ` +${items.length - 4}` : "";
    return jsxs25("div", {
      className: "hg-diff hg-diff--rating",
      children: [
        jsx30("span", { className: "hg-diff__label", children: t("stats.history_rating") }),
        jsx30("span", {
          className: "hg-diff__names",
          title: items.map((item) => item.title).join(", "),
          children: `${text}${more}`
        }),
        jsx30("span", { className: "hg-diff__count hg-num", children: items.length })
      ]
    });
  }
  function card(labelKey, children, options = {}) {
    return jsxs25(
      "section",
      {
        className: `hg-stat-card${options.wide ? " hg-stat-card--wide" : ""}`,
        children: [
          jsx30("header", {
            className: "hg-stat-card__head",
            children: jsx30("h3", { className: "hg-stat-card__title", children: t(labelKey) })
          }),
          children
        ]
      },
      labelKey
    );
  }
  function seriesTable(rows, limit) {
    if (!rows.length) return jsx30("p", { className: "hg-note", children: "\u2014" });
    return jsxs25("div", {
      className: "hg-table hg-table--series",
      children: [
        jsxs25("div", {
          className: "hg-table__row hg-table__head",
          children: [
            jsx30("span", {}),
            jsx30("span", { className: "hg-table__num", children: t("stats.series_count") }),
            jsx30("span", { className: "hg-table__num", children: t("stats.series_completed") }),
            jsx30("span", { className: "hg-table__num", children: t("stats.series_avg") }),
            jsx30("span", { className: "hg-table__best", children: t("stats.series_best") })
          ]
        }),
        ...rows.slice(0, limit).map((row) => {
          const share = sharePercent(row.completed, row.count);
          return jsxs25(
            "div",
            {
              className: "hg-table__row",
              children: [
                jsx30("span", { className: "hg-table__name", title: row.name, children: row.name }),
                jsx30("span", { className: "hg-table__num", children: row.count }),
                jsxs25("span", {
                  className: "hg-table__done",
                  title: `${row.completed}/${row.count}`,
                  children: [
                    jsx30("span", {
                      className: "hg-meter",
                      children: jsx30("span", {
                        className: "hg-meter__fill",
                        style: { width: `${share}%` }
                      })
                    }),
                    jsx30("span", { className: "hg-table__num", children: row.completed })
                  ]
                }),
                jsx30("span", {
                  className: "hg-table__num",
                  children: row.avg ? `${row.avg}/10` : "\u2014"
                }),
                jsx30("span", {
                  className: "hg-table__best",
                  title: row.best || "",
                  children: row.best || "\u2014"
                })
              ]
            },
            row.name
          );
        })
      ]
    });
  }
  function topPodium(games, limit) {
    return jsx30("div", {
      className: "hg-top",
      children: games.slice(0, limit).map(
        (game, index) => jsxs25(
          "button",
          {
            type: "button",
            className: "hg-top__item",
            "data-focus-id": game.slug,
            onClick: () => onOpenGame?.(game),
            children: [
              jsxs25("span", {
                className: "hg-top__cover-wrap",
                children: [
                  jsx30(Cover, {
                    className: "hg-top__cover",
                    fallbackClassName: "hg-top__cover",
                    alt: game.title,
                    src: game.cover
                  }),
                  jsx30("span", {
                    className: "hg-top__rank hg-num",
                    children: index + 1
                  })
                ]
              }),
              jsxs25("span", {
                className: "hg-top__body",
                children: [
                  jsx30("span", {
                    className: "hg-top__title",
                    title: game.title,
                    children: game.title
                  }),
                  jsxs25("span", {
                    className: "hg-top__meta",
                    children: [
                      jsx30(Codicon7, { name: "star-full", className: "hg-top__star" }),
                      t("library.card_rating", { value: game.rating })
                    ]
                  })
                ]
              })
            ]
          },
          game.slug
        )
      )
    });
  }
}
function insightIcon(code) {
  if (code === "completed_more") return "check";
  if (code === "rating_up" || code === "backlog_grew") return "arrow-up";
  if (code === "rating_down" || code === "backlog_shrank") return "arrow-down";
  return "info";
}

// desktop/src/pages/Onboarding.js
import { Badge as Badge7, Button as Button15, Codicon as Codicon8, Input as Input3, Loader as Loader2 } from "@hermes/plugin-sdk";
import { useCallback as useCallback4, useEffect as useEffect9, useState as useState8 } from "react";
import { jsx as jsx31, jsxs as jsxs26 } from "react/jsx-runtime";
function Onboarding({ ctx, dir, onDone, step: initialStep, t, username }) {
  const api = getApi();
  const [step, setStep] = useState8(initialStep ?? "connect");
  const [value, setValue] = useState8("");
  const [profile, setProfile] = useState8(null);
  const [busy, setBusy] = useState8(false);
  const [error, setError] = useState8(null);
  const [syncing, setSyncing] = useState8(false);
  const [progress, setProgress] = useState8(null);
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
      setBusy(false);
    } catch (exc) {
      setError(errorText(t, exc));
      setBusy(false);
    }
  }, [api, profile, t, username]);
  useEffect9(() => {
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
    return jsx31("div", {
      className: "hg-onboard",
      dir,
      children: jsxs26("div", {
        className: "hg-onboard__card",
        children: [
          icon(),
          jsx31("h2", { className: "hg-onboard__title", children: t("onboarding.sync_title") }),
          jsx31("p", { className: "hg-onboard__body", children: t("onboarding.sync_body") }),
          jsxs26("div", {
            className: "hg-onboard__account",
            children: [
              profile?.avatar ? jsx31("img", { src: profile.avatar, alt: "", className: "hg-onboard__avatar" }) : null,
              jsxs26("div", {
                className: "hg-grow",
                children: [
                  jsx31("div", { children: profile?.display_name || name }),
                  jsx31("div", { className: "hg-note", children: `@${name}` })
                ]
              }),
              total ? jsx31(Badge7, { variant: "secondary", children: String(total) }) : null
            ]
          }),
          error ? jsx31("p", { role: "alert", className: "hg-error", children: error }) : null,
          syncing ? jsxs26("div", {
            role: "status",
            "aria-live": "polite",
            className: "hg-onboard__progress",
            children: [
              jsx31(Loader2, { className: "hg-onboard__spinner", "aria-hidden": "true" }),
              jsxs26("div", {
                children: [
                  jsx31("div", {
                    children: progress?.phase ? format(t("library.sync_progress"), { phase: progress.phase }) : t("library.sync_running")
                  }),
                  progress?.games ? jsx31("div", {
                    children: format(t("onboarding.sync_games"), {
                      count: progress.games
                    })
                  }) : null
                ]
              })
            ]
          }) : null,
          jsxs26("div", {
            className: "hg-row hg-row--wrap",
            children: [
              jsx31(Button15, {
                onClick: startSync,
                disabled: busy || syncing,
                children: syncing ? t("library.sync_running") : t("onboarding.start_sync")
              }),
              syncing ? jsx31(Button15, {
                variant: "ghost",
                onClick: () => api.cancelSync().catch(() => {
                }),
                disabled: busy,
                children: t("library.cancel_sync")
              }) : null,
              step === "sync" && profile ? jsx31(Button15, {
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
  return jsx31("div", {
    className: "hg-onboard",
    dir,
    children: jsxs26("div", {
      className: "hg-onboard__card",
      children: [
        icon(),
        jsx31("h2", { className: "hg-onboard__title", children: t("onboarding.title") }),
        jsx31("p", { className: "hg-onboard__body", children: t("onboarding.body") }),
        jsxs26("form", {
          className: "hg-onboard__form",
          onSubmit: (event) => {
            event.preventDefault();
            connect();
          },
          children: [
            jsx31(Input3, {
              value,
              placeholder: t("onboarding.placeholder"),
              "aria-label": t("onboarding.placeholder"),
              onChange: (event) => setValue(event.target.value),
              autoFocus: true
            }),
            jsx31(Button15, {
              type: "submit",
              disabled: !valid || busy,
              children: t("onboarding.connect")
            })
          ]
        }),
        error ? jsx31("p", { role: "alert", className: "hg-error", children: error }) : null,
        jsx31("p", { className: "hg-onboard__body", children: t("onboarding.hint") })
      ]
    })
  });
  function icon() {
    return jsx31("div", {
      className: "hg-onboard__icon",
      children: jsx31(Codicon8, { name: "game" })
    });
  }
}

// desktop/src/pages/App.js
var TABS2 = [
  { id: "library", labelKey: "app.tab_library" },
  { id: "stats", labelKey: "app.tab_stats" }
];
function App({ ctx, initialTab, initialPlaying = false }) {
  const t = makeT(usePluginI18n4(ID));
  const { locale } = useI18n3();
  const dir = isRtlLocale(locale) ? "rtl" : "ltr";
  const api = getApi();
  const [tab, setTab] = useState9(() => initialTab ?? loadTab(ctx?.storage));
  const [search, setSearch] = useState9("");
  const [debounced, setDebounced] = useState9("");
  const [forceConnect, setForceConnect] = useState9(false);
  const [openGame, setOpenGame] = useState9(null);
  const [playing, setPlaying] = useState9(Boolean(initialPlaying));
  const [playExcluded, setPlayExcluded] = useState9([]);
  const [sync, setSync] = useState9(null);
  const pendingFocus = useRef5("");
  const cancelFocus = useRef5(null);
  const finishedSync = useRef5("");
  const autoTried = useRef5(false);
  const health = useQuery6({
    queryKey: [ID, "health"],
    queryFn: () => api.health(),
    staleTime: 15e3
  });
  const config = useQuery6({ queryKey: [ID, "config"], queryFn: () => api.config() });
  useEffect10(() => {
    if (health.data) $health.set(health.data);
  }, [health.data]);
  useEffect10(() => {
    if (config.data) $config.set(config.data);
  }, [config.data]);
  useEffect10(() => {
    api.setClientLocale(locale).catch(() => {
    });
  }, [api, locale]);
  useEffect10(() => {
    saveTab(ctx?.storage, tab);
  }, [ctx, tab]);
  useEffect10(() => {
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
  useEffect10(() => () => cancelFocus.current?.(), []);
  const refresh = useCallback5(async () => {
    await Promise.all([health.refetch?.(), config.refetch?.()]);
    await queryClient4.invalidateQueries?.({ queryKey: [ID] });
  }, [health, config]);
  const suggestLimit = Number(config.data?.suggest?.limit ?? 5);
  const suggestions = useQuery6({
    queryKey: [ID, "play", playExcluded, suggestLimit],
    queryFn: () => api.suggest({ limit: suggestLimit, exclude: playExcluded.join(",") }),
    enabled: playing,
    staleTime: 0
  });
  const hasLibrary = Boolean(health.data?.has_library);
  const syncRunning = Boolean(sync?.running);
  useEffect10(() => {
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
    const stop = ctx.setInterval(tick, syncRunning ? 3e3 : 15e3);
    return () => {
      alive = false;
      stop?.();
    };
  }, [api, ctx, hasLibrary, syncRunning]);
  useEffect10(() => {
    const key = syncKey(sync);
    if (!key || key === finishedSync.current) return;
    finishedSync.current = key;
    refresh();
  }, [sync, refresh]);
  useEffect10(() => {
    if (autoTried.current || !health.data || !config.data) return;
    if (!autoSyncDue(config.data, health.data)) return;
    autoTried.current = true;
    api.sync().catch(() => {
    });
  }, [api, config.data, health.data]);
  if (health.isPending || config.isPending) {
    return jsx32(PageSkeleton, { dir, t });
  }
  if (health.error || config.error) {
    return jsx32("div", {
      className: "hg-page",
      dir,
      children: jsx32("div", {
        className: "hg-scroll hg-content",
        children: jsx32(ErrorState3, {
          title: t("app.error_title"),
          description: String((health.error || config.error)?.message ?? ""),
          children: jsx32(Button16, { onClick: refresh, children: t("app.retry") })
        })
      })
    });
  }
  const configured = Boolean(config.data?.account?.username);
  const step = nextOnboardingStep({ configured, hasLibrary });
  if (forceConnect || step !== "ready") {
    return jsx32(Onboarding, {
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
    } catch (err) {
      host5.notify?.({ kind: "error", message: String(err?.message ?? err) });
    } finally {
      refresh();
    }
  };
  return jsxs27("div", {
    className: "hg-page",
    dir,
    children: [
      openGame ? null : pageHeader(),
      jsx32(SyncBanner, {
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
      openGame ? null : jsx32(PendingWrites, { api, t, compact: true }),
      jsx32("div", {
        className: "hg-body",
        children: jsx32(ErrorBoundary, {
          t,
          key: openGame ? `game:${openGame.id ?? openGame.slug}` : tab,
          onBack: openGame ? closeGame : void 0,
          children: content()
        })
      }),
      playing ? jsx32(PlayDialog, {
        error: suggestions.error,
        items: suggestions.data?.items,
        loading: suggestions.isPending || suggestions.isFetching,
        onAnother: () => {
          const slugs = (suggestions.data?.items ?? []).map((item) => item.slug).filter(Boolean);
          if (slugs.length) setPlayExcluded((current) => [.../* @__PURE__ */ new Set([...current, ...slugs])]);
          else suggestions.refetch?.();
        },
        onClose: () => {
          setPlaying(false);
          setPlayExcluded([]);
        },
        onOpen: (item) => {
          setPlaying(false);
          openGameFrom(item);
        },
        t
      }) : null
    ]
  });
  function pageHeader() {
    return jsx32(PageHeader, {
      children: [
        jsx32("img", {
          alt: "",
          className: "hg-page-header__icon",
          height: 20,
          src: plugin_icon_default,
          width: 20
        }),
        jsx32("span", { className: "hg-page-header__title", children: t("app.title") }),
        config.data?.account?.username ? jsx32(Badge8, {
          className: "hg-page-header__account",
          variant: "secondary",
          children: config.data.account.username
        }) : null,
        jsx32(SegmentedControl, {
          value: tab,
          onChange: setTab,
          options: TABS2.map((item) => ({ id: item.id, label: t(item.labelKey) }))
        }),
        jsx32("div", { className: "hg-grow" }),
        jsx32(Tip2, {
          label: t("app.what_to_play"),
          children: jsx32(Button16, {
            variant: "secondary",
            size: "icon-xs",
            "aria-label": t("app.what_to_play"),
            onClick: () => {
              setPlayExcluded([]);
              setPlaying(true);
            },
            children: jsx32(Codicon9, { name: "play" })
          })
        }),
        jsxs27(DropdownMenu2, {
          children: [
            jsx32(DropdownMenuTrigger2, {
              asChild: true,
              children: jsx32(Button16, {
                variant: "ghost",
                size: "icon-xs",
                "aria-label": t("app.more"),
                children: jsx32(Codicon9, { name: "ellipsis" })
              })
            }),
            jsxs27(DropdownMenuContent2, {
              align: "end",
              children: [
                jsx32(DropdownMenuItem2, { onSelect: syncNow, children: t("app.menu_sync") }),
                jsx32(DropdownMenuItem2, { onSelect: refresh, children: t("app.menu_reload") }),
                jsx32(DropdownMenuSeparator, {}),
                jsx32(DropdownMenuItem2, {
                  onSelect: () => host5.navigate(pluginSettingsHref(ID)),
                  children: t("app.menu_settings")
                }),
                jsx32(DropdownMenuItem2, {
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
      return jsx32(GamePage, {
        config: config.data,
        ctx,
        game: openGame,
        locale,
        onBack: closeGame,
        onOpenGame: openGameFrom
      });
    }
    if (tab === "stats") {
      return jsx32(StatsPage, { config: config.data, onOpenGame: openGameFrom });
    }
    return jsx32(LibraryPage, {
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
import { usePluginI18n as usePluginI18n5, useI18n as useI18n5, useQuery as useQuery12, queryClient as queryClient10 } from "@hermes/plugin-sdk";
import { useCallback as useCallback6, useEffect as useEffect12, useRef as useRef8, useState as useState15 } from "react";
import { jsx as jsx45, jsxs as jsxs40 } from "react/jsx-runtime";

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
import { Button as Button18, ConfirmDialog as ConfirmDialog3, Input as Input5, ListRow as ListRow2, host as host6, queryClient as queryClient6 } from "@hermes/plugin-sdk";
import { useState as useState11 } from "react";
import { jsx as jsx34, jsxs as jsxs29 } from "react/jsx-runtime";

// desktop/src/components/ConnectionCard.js
import { Button as Button17, ConfirmDialog as ConfirmDialog2, Input as Input4, ListRow, queryClient as queryClient5, useQuery as useQuery7 } from "@hermes/plugin-sdk";
import { useState as useState10 } from "react";
import { jsx as jsx33, jsxs as jsxs28 } from "react/jsx-runtime";
function ConnectionCard({ api, config, save, t }) {
  const auth = useQuery7({
    queryKey: [ID, "auth"],
    queryFn: () => api.auth(),
    staleTime: 15e3
  });
  const [cookie, setCookie] = useState10("");
  const [addTitle, setAddTitle] = useState10("");
  const [addStatus, setAddStatus] = useState10("completed");
  const [addBusy, setAddBusy] = useState10(false);
  const [addError, setAddError] = useState10("");
  const [busy, setBusy] = useState10("");
  const [error, setError] = useState10("");
  const [confirmOpen, setConfirmOpen] = useState10(false);
  const data = auth.data;
  const connected = Boolean(data?.connected);
  const confirmBots = Boolean(config?.writes?.confirmBots);
  const refresh = async () => {
    await queryClient5.invalidateQueries?.({ queryKey: [ID] });
  };
  const run = async (kind, action) => {
    setBusy(kind);
    setError("");
    try {
      await action();
      await refresh();
      return true;
    } catch (err) {
      setError(errorText(t, err));
      await refresh();
      return false;
    } finally {
      setBusy("");
    }
  };
  const connectManual = async () => {
    if (!cookie.trim()) return;
    const ok = await run("manual", () => api.connectManual(cookie));
    if (ok) setCookie("");
  };
  const toggleConfirm = (checked) => {
    save?.({ writes: { confirmBots: Boolean(checked) } });
  };
  const addGame = async () => {
    const query = addTitle.trim();
    if (!query) return;
    setAddBusy(true);
    setAddError("");
    try {
      await api.write({ operation: "add", game: query, fields: { status: addStatus } });
      setAddTitle("");
      await refresh();
    } catch (err) {
      setAddError(errorText(t, err));
    } finally {
      setAddBusy(false);
    }
  };
  return jsxs28("div", {
    className: "hg-connection hg-stack hg-stack--sm",
    children: [
      jsx33(ListRow, {
        title: t("settings.connection_title"),
        description: connected ? `${t("settings.connection_connected")} ${data.username || ""} \xB7 ${data.source === "browser" ? t("settings.connection_source_browser") : t("settings.connection_source_manual")}` : t("settings.connection_disconnected"),
        ...connected && data?.last_validated_at ? [
          jsx33("span", {
            className: "hg-note",
            children: `${t("settings.connection_last_validated")}: ${data.last_validated_at}`
          })
        ] : [],
        action: jsxs28("div", {
          className: "hg-connection__actions hg-row hg-row--wrap",
          children: [
            jsx33(Button17, {
              type: "button",
              variant: "secondary",
              size: "xs",
              disabled: Boolean(busy) || data?.browserAvailable === false,
              onClick: () => run("browser", () => api.connectBrowser()),
              children: t("settings.connection_browser_button")
            }),
            connected ? jsx33(Button17, {
              type: "button",
              variant: "ghost",
              size: "xs",
              disabled: Boolean(busy),
              onClick: () => setConfirmOpen(true),
              children: t("settings.connection_disconnect")
            }) : null
          ]
        })
      }),
      jsxs28("div", {
        className: "hg-field",
        children: [
          jsx33("span", { className: "hg-label", children: t("settings.connection_manual_label") }),
          jsxs28("div", {
            className: "hg-connection__actions hg-row",
            children: [
              jsx33(Input4, {
                type: "password",
                autoComplete: "off",
                "aria-label": t("settings.connection_manual_label"),
                value: cookie,
                placeholder: t("settings.connection_manual_placeholder"),
                onChange: (event) => setCookie(event.target.value)
              }),
              jsx33(Button17, {
                type: "button",
                variant: "secondary",
                size: "xs",
                disabled: Boolean(busy) || !cookie.trim(),
                onClick: connectManual,
                children: t("settings.connection_manual_button")
              })
            ]
          })
        ]
      }),
      jsxs28("label", {
        className: "hg-field",
        children: [
          jsxs28("span", {
            className: "hg-check-row",
            children: [
              jsx33("input", {
                type: "checkbox",
                checked: confirmBots,
                onChange: (event) => toggleConfirm(event.target.checked)
              }),
              jsx33("span", { children: t("settings.connection_confirm_bots") })
            ]
          }),
          jsx33("span", {
            className: "hg-note",
            children: t("settings.connection_confirm_bots_body")
          })
        ]
      }),
      connected ? jsxs28("div", {
        className: "hg-field",
        children: [
          jsx33("span", { className: "hg-label", children: t("writes.op_add") }),
          jsxs28("div", {
            className: "hg-connection__actions hg-row hg-row--wrap",
            children: [
              jsx33(Input4, {
                value: addTitle,
                disabled: addBusy,
                placeholder: t("writes.add_game_placeholder"),
                "aria-label": t("writes.add_game_placeholder"),
                onChange: (event) => setAddTitle(event.target.value)
              }),
              jsx33("select", {
                className: "hg-select",
                value: addStatus,
                disabled: addBusy,
                "aria-label": t("writes.label_status"),
                onChange: (event) => setAddStatus(event.target.value),
                children: WRITE_STATUSES.map(
                  (status) => jsx33("option", { value: status, children: t(`status.${status}`) }, status)
                )
              }),
              jsx33(Button17, {
                type: "button",
                variant: "secondary",
                size: "xs",
                disabled: addBusy || !addTitle.trim(),
                onClick: addGame,
                children: t("writes.op_add")
              })
            ]
          }),
          addError ? jsx33("p", { className: "hg-error", role: "alert", children: addError }) : null
        ]
      }) : null,
      error ? jsx33("p", { className: "hg-error", role: "alert", children: error }) : null,
      jsx33(ConfirmDialog2, {
        open: confirmOpen,
        onClose: () => setConfirmOpen(false),
        onConfirm: async () => {
          await run("disconnect", () => api.disconnectAuth());
          setConfirmOpen(false);
        },
        title: t("settings.connection_disconnect"),
        description: t("settings.connection_disconnect_body"),
        confirmLabel: t("settings.connection_disconnect"),
        busyLabel: t("settings.saving"),
        destructive: true
      })
    ]
  });
}

// desktop/src/pages/settings/AccountSection.js
function AccountSection({ api, config, save, t }) {
  const [open, setOpen] = useState11(false);
  const [value, setValue] = useState11("");
  const [error, setError] = useState11(null);
  const account = config?.account ?? {};
  const confirm = async () => {
    const next = value.trim();
    if (!next) return;
    setError(null);
    try {
      await api.setAccount(next);
      await queryClient6.invalidateQueries?.({ queryKey: [ID] });
      await api.sync();
      await queryClient6.invalidateQueries?.({ queryKey: [ID] });
      setOpen(false);
      setValue("");
    } catch (exc) {
      setError(errorText(t, exc));
    }
  };
  return jsxs29("div", {
    className: "hg-stack",
    children: [
      jsx34(ConnectionCard, { api, config, save, t }),
      jsx34(PendingWrites, { api, t }),
      jsx34(ListRow2, {
        title: account.username || "\u2014",
        description: account.display_name || t("onboarding.title"),
        action: jsxs29("div", {
          className: "hg-row hg-row--wrap",
          children: [
            account.profile_url ? jsx34(Button18, {
              variant: "secondary",
              size: "xs",
              onClick: () => host6.openExternal(account.profile_url),
              children: t("settings.open_profile")
            }) : null,
            jsx34(Button18, {
              variant: "secondary",
              size: "xs",
              onClick: () => api.sync().catch(() => {
              }),
              children: t("settings.resync")
            }),
            jsx34(Button18, {
              variant: "ghost",
              size: "xs",
              onClick: () => setOpen(true),
              children: t("settings.change_account")
            })
          ]
        })
      }),
      jsx34(ConfirmDialog3, {
        open,
        onClose: () => setOpen(false),
        onConfirm: confirm,
        title: t("settings.change_account"),
        description: t("settings.change_account_body"),
        confirmLabel: t("settings.change_account"),
        busyLabel: t("settings.saving"),
        destructive: true,
        children: jsxs29("div", {
          className: "hg-stack hg-stack--xs",
          children: [
            jsx34(Input5, {
              value,
              autoFocus: true,
              placeholder: t("onboarding.placeholder"),
              onChange: (event) => setValue(event.target.value)
            }),
            error ? jsx34("p", {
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
import { Button as Button19, ListRow as ListRow3, host as host7, useQuery as useQuery8 } from "@hermes/plugin-sdk";
import { jsx as jsx35, jsxs as jsxs30 } from "react/jsx-runtime";
var REPO = "https://github.com/NemoKing1210/hermes-backloggd";
function AboutSection({ api, t }) {
  const diagnostics = useQuery8({
    queryKey: [ID, "diagnostics"],
    queryFn: () => api.diagnostics(),
    staleTime: 3e4
  });
  const data = diagnostics.data;
  return jsxs30("div", {
    className: "hg-settings-section",
    children: [
      jsx35(ListRow3, {
        title: t("settings.version", { version: data?.version ?? "\u2014" }),
        description: t("settings.license"),
        action: jsx35(Button19, {
          variant: "secondary",
          size: "xs",
          onClick: () => host7.openExternal(REPO),
          children: t("settings.repo")
        })
      }),
      jsx35(ListRow3, {
        title: t("settings.data_path", { path: data?.data_dir ?? "\u2014" })
      }),
      jsx35(ListRow3, {
        title: t("settings.diagnostics"),
        below: jsx35("pre", {
          className: "hg-pre",
          children: JSON.stringify(data ?? {}, null, 2)
        })
      })
    ]
  });
}

// desktop/src/pages/settings/DataSection.js
import { Button as Button20, ConfirmDialog as ConfirmDialog4, Input as Input7, ListRow as ListRow4, queryClient as queryClient7, useQuery as useQuery9 } from "@hermes/plugin-sdk";
import { useRef as useRef6, useState as useState12 } from "react";
import { jsx as jsx37, jsxs as jsxs32 } from "react/jsx-runtime";

// desktop/src/pages/settings/controls.js
import {
  Input as Input6,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@hermes/plugin-sdk";
import { jsx as jsx36, jsxs as jsxs31 } from "react/jsx-runtime";
function select(value, options, onChange) {
  return jsxs31(Select, {
    value,
    onValueChange: onChange,
    children: [
      jsx36(SelectTrigger, { className: "hg-select-trigger", children: jsx36(SelectValue, {}) }),
      jsx36(SelectContent, {
        children: options.map(([id, label]) => jsx36(SelectItem, { value: id, children: label }, id))
      })
    ]
  });
}
function numberInput({ value, min, max, onChange }) {
  return jsx36(Input6, {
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
  return jsxs31("section", {
    className: "hg-settings-group",
    children: [
      jsx36("h3", { className: "hg-label hg-settings-group__title", children: title }),
      jsx36("div", { className: "hg-settings-section", children })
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
  const [confirm, setConfirm] = useState12(null);
  const [mode, setMode] = useState12("merge");
  const [importText, setImportText] = useState12("");
  const [importFormat, setImportFormat] = useState12("auto");
  const [preview, setPreview] = useState12(null);
  const [importError, setImportError] = useState12("");
  const [busy, setBusy] = useState12("");
  const [actionError, setActionError] = useState12("");
  const [destructive, setDestructive] = useState12(null);
  const previewSeq = useRef6(0);
  const apiClient = api ?? getApi();
  const diagnostics = useQuery9({
    queryKey: [ID, "diagnostics"],
    queryFn: () => apiClient.diagnostics(),
    staleTime: 3e4
  });
  const backups = useQuery9({
    queryKey: [ID, "backups"],
    queryFn: () => apiClient.backups(),
    staleTime: 1e4
  });
  const trash = useQuery9({
    queryKey: [ID, "trash"],
    queryFn: () => apiClient.trash(),
    staleTime: 1e4
  });
  const patch = (values) => save({ data: { ...data, ...values } });
  const number = (key, lo, hi) => (event) => {
    const value = Number(event.target.value);
    if (!Number.isFinite(value)) return;
    patch({ [key]: Math.max(lo, Math.min(hi, Math.round(value))) });
  };
  const refresh = async () => {
    await queryClient7.invalidateQueries?.({ queryKey: [ID] });
  };
  const runPreview = async (text, nextMode, format2) => {
    const seq = ++previewSeq.current;
    setBusy("preview");
    setImportError("");
    setPreview(null);
    try {
      const result = await apiClient.importLibrary({
        data: text,
        mode: nextMode,
        preview: true,
        format: format2
      });
      if (seq === previewSeq.current) setPreview(result);
    } catch (err) {
      if (seq === previewSeq.current) setImportError(errorText(t, err));
    } finally {
      if (seq === previewSeq.current) setBusy("");
    }
  };
  const onFile = async (event) => {
    const input = event.target;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    const format2 = /\.csv$/i.test(file.name || "") ? "csv" : "json";
    try {
      const text = await file.text();
      setImportText(text);
      setImportFormat(format2);
      await runPreview(text, mode, format2);
    } catch (err) {
      setImportError(errorText(t, err));
    }
  };
  const changeMode = (value) => {
    setMode(value);
    if (importText) void runPreview(importText, value, importFormat);
    else setPreview(null);
  };
  const applyImport = async () => {
    if (!importText) return;
    setBusy("apply");
    setImportError("");
    try {
      const result = await apiClient.importLibrary({
        data: importText,
        mode,
        preview: false,
        format: importFormat
      });
      setPreview(result);
      if (result.applied) await refresh();
    } catch (err) {
      setImportError(errorText(t, err));
    } finally {
      setBusy("");
    }
  };
  const runAction = async (kind, action) => {
    setBusy(kind);
    setActionError("");
    try {
      await action();
      await refresh();
    } catch (err) {
      setActionError(errorText(t, err));
    } finally {
      setBusy("");
    }
  };
  const legacy = diagnostics.data?.legacy_plugin;
  const corrupt = diagnostics.data?.corrupt_files ?? [];
  const backupItems = backups.data?.items ?? [];
  const trashItems = trash.data?.items ?? [];
  const importErrors = preview?.errors ?? [];
  return jsxs32("div", {
    className: "hg-settings-section",
    children: [
      jsx37(ListRow4, {
        title: t("settings.auto_sync"),
        action: select(
          data.autoSync ?? "daily",
          AUTO_SYNC.map((id) => [id, t(`settings.auto_${id}`)]),
          (value) => patch({ autoSync: value })
        )
      }),
      jsx37(ListRow4, {
        title: t("settings.stale_hours"),
        action: jsx37(Input7, {
          type: "number",
          min: 1,
          max: 8760,
          value: data.staleAfterHours ?? 168,
          onChange: number("staleAfterHours", 1, 8760),
          className: "hg-input--num"
        })
      }),
      jsx37(ListRow4, {
        title: t("settings.meta_batch"),
        action: jsx37(Input7, {
          type: "number",
          min: 1,
          max: 48,
          value: data.metaBatch ?? 24,
          onChange: number("metaBatch", 1, 48),
          className: "hg-input--num"
        })
      }),
      jsx37(ListRow4, {
        title: t("settings.request_delay"),
        action: numberInput({
          value: data.requestDelayMs ?? 500,
          min: 0,
          max: 5e3,
          onChange: (value) => patch({ requestDelayMs: value })
        })
      }),
      jsx37(ListRow4, {
        title: t("settings.max_pages"),
        action: numberInput({
          value: data.maxPages ?? 20,
          min: 1,
          max: 100,
          onChange: (value) => patch({ maxPages: value })
        })
      }),
      jsxs32(ListRow4, {
        title: t("settings.cache"),
        action: jsxs32("div", {
          className: "hg-row hg-row--wrap",
          children: CACHE_KINDS.map(
            ([kind, labelKey]) => jsx37(
              Button20,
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
      jsx37(ListRow4, {
        title: t("settings.export_json"),
        action: jsxs32("div", {
          className: "hg-row hg-row--wrap",
          children: [
            jsx37(Button20, {
              variant: "secondary",
              size: "xs",
              onClick: () => window.open(apiClient.exportUrl("json"), "_blank", "noopener,noreferrer"),
              children: "JSON"
            }),
            jsx37(Button20, {
              variant: "secondary",
              size: "xs",
              onClick: () => window.open(apiClient.exportUrl("csv"), "_blank", "noopener,noreferrer"),
              children: "CSV"
            }),
            jsx37(Button20, {
              variant: "secondary",
              size: "xs",
              onClick: () => window.open(apiClient.wishlistIcsUrl(), "_blank", "noopener,noreferrer"),
              children: t("settings.export_ics")
            })
          ]
        })
      }),
      jsxs32("div", {
        className: "hg-stack hg-stack--sm",
        children: [
          jsx37("span", { className: "hg-label", children: t("settings.import_title") }),
          jsx37("p", { className: "hg-note", children: t("settings.import_hint") }),
          jsx37("textarea", {
            className: "hg-textarea",
            rows: 4,
            "aria-label": t("settings.import_title"),
            placeholder: t("settings.import_placeholder"),
            value: importText,
            onChange: (event) => {
              setImportText(event.target.value);
              setImportFormat("auto");
              setPreview(null);
            }
          }),
          jsxs32("div", {
            className: "hg-row hg-row--wrap",
            children: [
              jsx37("input", {
                type: "file",
                accept: ".json,.csv,application/json,text/csv",
                "aria-label": t("settings.import_title"),
                onChange: (event) => void onFile(event)
              }),
              select(
                mode,
                [
                  ["merge", t("settings.import_merge")],
                  ["replace", t("settings.import_replace")]
                ],
                changeMode
              ),
              jsx37(Button20, {
                variant: "secondary",
                size: "xs",
                disabled: busy !== "" || !importText.trim(),
                onClick: () => void runPreview(importText, mode, importFormat),
                children: t("settings.import_preview")
              }),
              jsx37(Button20, {
                size: "xs",
                disabled: busy !== "" || !importText.trim(),
                onClick: () => void applyImport(),
                children: t("settings.import_apply")
              }),
              jsx37(Button20, {
                variant: "ghost",
                size: "xs",
                onClick: () => {
                  setImportText("");
                  setPreview(null);
                  setImportError("");
                },
                children: t("settings.import_cancel")
              })
            ]
          }),
          busy === "preview" ? jsx37(ImportPreviewSkeleton, { t }) : preview ? jsxs32("div", {
            className: "hg-stack hg-stack--xs",
            children: [
              jsx37("p", {
                role: "status",
                className: "hg-note",
                children: preview.applied ? t("settings.import_done") : t("settings.import_summary", {
                  created: preview.created ?? 0,
                  updated: preview.updated ?? 0,
                  skipped: preview.skipped ?? 0
                })
              }),
              importErrors.length ? jsxs32("div", {
                className: "hg-stack hg-stack--xs",
                children: [
                  jsx37("span", {
                    className: "hg-label",
                    children: t("settings.import_errors")
                  }),
                  importErrors.map(
                    (item, index) => jsx37(
                      "p",
                      {
                        className: "hg-error",
                        children: `${item.title || "#"} \u2014 ${errorText(t, item.code)}`
                      },
                      `${item.index}-${index}`
                    )
                  )
                ]
              }) : null
            ]
          }) : null,
          importError ? jsx37("p", { role: "alert", className: "hg-error", children: importError }) : null
        ]
      }),
      jsxs32("div", {
        className: "hg-stack hg-stack--xs",
        children: [
          jsx37("span", { className: "hg-label", children: t("settings.backups") }),
          backupItems.length ? backupItems.map(
            (item) => jsx37(
              ListRow4,
              {
                title: item.name,
                description: new Date(item.modified_at).toLocaleString(),
                action: jsxs32("div", {
                  className: "hg-row",
                  children: [
                    jsx37(Button20, {
                      variant: "secondary",
                      size: "xs",
                      disabled: busy !== "",
                      onClick: () => setDestructive({
                        title: t("settings.backup_restore"),
                        body: t("settings.backup_restore_body"),
                        run: () => runAction("restore", () => apiClient.restoreBackup(item.name))
                      }),
                      children: t("settings.backup_restore")
                    }),
                    jsx37(Button20, {
                      variant: "ghost",
                      size: "xs",
                      disabled: busy !== "",
                      onClick: () => setDestructive({
                        title: t("settings.backup_delete"),
                        body: t("settings.backup_delete_body"),
                        run: () => runAction("delete", () => apiClient.deleteBackup(item.name))
                      }),
                      children: t("settings.backup_delete")
                    })
                  ]
                })
              },
              item.name
            )
          ) : jsx37("p", { className: "hg-note", children: t("settings.backups_empty") })
        ]
      }),
      jsxs32("div", {
        className: "hg-stack hg-stack--xs",
        children: [
          jsx37("span", { className: "hg-label", children: t("settings.trash") }),
          trashItems.length ? trashItems.map(
            (item) => jsx37(
              ListRow4,
              {
                title: item.title || item.slug,
                description: item.deleted_at,
                action: jsxs32("div", {
                  className: "hg-row",
                  children: [
                    jsx37(Button20, {
                      variant: "secondary",
                      size: "xs",
                      disabled: busy !== "",
                      onClick: () => setDestructive({
                        title: t("settings.trash_restore"),
                        body: t("settings.trash_restore_body"),
                        run: () => runAction("restore", () => apiClient.restoreTrash(item.id))
                      }),
                      children: t("settings.trash_restore")
                    }),
                    jsx37(Button20, {
                      variant: "ghost",
                      size: "xs",
                      disabled: busy !== "",
                      onClick: () => setDestructive({
                        title: t("settings.trash_delete"),
                        body: t("settings.trash_delete_body"),
                        run: () => runAction("delete", () => apiClient.deleteTrash(item.id))
                      }),
                      children: t("settings.trash_delete")
                    })
                  ]
                })
              },
              item.id
            )
          ) : jsx37("p", { className: "hg-note", children: t("settings.trash_empty") })
        ]
      }),
      jsxs32("div", {
        className: "hg-stack hg-stack--xs",
        children: [
          jsx37("span", { className: "hg-label", children: t("settings.corrupt_files") }),
          corrupt.length ? jsx37("p", { className: "hg-note", children: corrupt.join(", ") }) : jsx37("p", { className: "hg-note", children: "\u2014" })
        ]
      }),
      diagnostics.error ? jsx37("p", {
        role: "alert",
        className: "hg-error",
        children: errorText(t, diagnostics.error)
      }) : null,
      actionError ? jsx37("p", { role: "alert", className: "hg-error", children: actionError }) : null,
      legacy?.present ? jsx37("p", {
        role: "status",
        className: "hg-note",
        children: t("settings.legacy", { path: legacy.path })
      }) : null,
      jsx37(ConfirmDialog4, {
        open: destructive !== null,
        onClose: () => setDestructive(null),
        onConfirm: async () => {
          const action = destructive;
          setDestructive(null);
          if (action) await action.run();
        },
        title: destructive?.title ?? "",
        description: destructive?.body ?? "",
        confirmLabel: destructive?.title ?? "",
        busyLabel: t("settings.saving"),
        destructive: true
      }),
      jsx37(ConfirmDialog4, {
        open: confirm !== null,
        onClose: () => setConfirm(null),
        onConfirm: async () => {
          try {
            await apiClient.clearCache(confirm);
          } catch (err) {
            setActionError(errorText(t, err));
          } finally {
            setConfirm(null);
            await refresh();
          }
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
import { Input as Input8, ListRow as ListRow5, ToggleRow } from "@hermes/plugin-sdk";
import { jsx as jsx38, jsxs as jsxs33 } from "react/jsx-runtime";
var BLOCK_LABELS = {
  backloggd: "blocks.backloggd",
  hltb: "blocks.hltb",
  steam: "blocks.steam",
  screenshots: "blocks.screenshots",
  metacritic: "blocks.metacritic",
  similar: "blocks.similar",
  series: "blocks.series",
  personal: "blocks.personal",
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
  return jsxs33("div", {
    className: "hg-settings-section",
    children: [
      jsxs33(Group, {
        title: t("settings.blocks"),
        children: BLOCK_KEYS.filter((key) => BLOCK_LABELS[key]).map(
          (key) => jsx38(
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
      jsxs33(Group, {
        title: t("settings.group_block_details"),
        children: BLOCK_DETAIL_KEYS.map(
          (key) => jsx38(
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
      jsxs33(Group, {
        title: t("blocks.similar"),
        children: [
          jsx38(ListRow5, {
            title: t("settings.similar_limit"),
            action: jsx38(Input8, {
              type: "number",
              min: 1,
              max: 24,
              value: similar.limit ?? 8,
              onChange: (event) => setSimilar("limit", Number(event.target.value)),
              className: "hg-input--num"
            })
          }),
          jsx38(ListRow5, {
            title: t("settings.similar_min"),
            action: jsx38(Input8, {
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
      jsxs33(Group, {
        title: t("blocks.series"),
        children: jsx38(ListRow5, {
          title: t("settings.series_limit"),
          action: numberInput({
            value: series.limit ?? 0,
            min: 0,
            max: 50,
            onChange: setSeriesLimit
          })
        })
      }),
      jsxs33(Group, {
        title: t("app.what_to_play"),
        children: [
          jsx38(ListRow5, {
            title: t("settings.suggest_source"),
            action: select(
              suggest.source ?? "both",
              SUGGEST_SOURCES.map((id) => [id, t(`settings.source_${id}`)]),
              (value) => setSuggest({ source: value })
            )
          }),
          jsx38(ListRow5, {
            title: t("settings.suggest_limit"),
            action: jsx38(Input8, {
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
import { ListRow as ListRow7, SegmentedControl as SegmentedControl2, ToggleRow as ToggleRow2 } from "@hermes/plugin-sdk";
import { jsx as jsx40, jsxs as jsxs35 } from "react/jsx-runtime";

// desktop/src/pages/settings/OrderList.js
import { Button as Button21, Codicon as Codicon10, ListRow as ListRow6 } from "@hermes/plugin-sdk";
import { jsx as jsx39, jsxs as jsxs34 } from "react/jsx-runtime";
function OrderList({ items, onMove, onToggle, t }) {
  const last = items.length - 1;
  return jsxs34("div", {
    className: "hg-stack hg-stack--xs",
    children: items.map((item, index) => {
      const pinned = index === 0;
      const action = pinned ? null : jsxs34("div", {
        className: "hg-row",
        children: [
          jsx39(Button21, {
            type: "button",
            variant: "ghost",
            size: "icon-xs",
            "aria-label": t(item.visible ? "settings.hide_section" : "settings.show_section"),
            title: t(item.visible ? "settings.hide_section" : "settings.show_section"),
            onClick: () => onToggle(item.id),
            children: jsx39(Codicon10, { name: item.visible ? "eye" : "eye-closed" })
          }),
          jsx39(Button21, {
            type: "button",
            variant: "ghost",
            size: "icon-xs",
            "aria-label": t("settings.move_up"),
            title: t("settings.move_up"),
            disabled: index === 1,
            onClick: () => onMove(item.id, -1),
            children: jsx39(Codicon10, { name: "arrow-up" })
          }),
          jsx39(Button21, {
            type: "button",
            variant: "ghost",
            size: "icon-xs",
            "aria-label": t("settings.move_down"),
            title: t("settings.move_down"),
            disabled: index === last,
            onClick: () => onMove(item.id, 1),
            children: jsx39(Codicon10, { name: "arrow-down" })
          })
        ]
      });
      return jsx39(ListRow6, { title: item.label, action }, item.id);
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
  return jsxs35("div", {
    className: "hg-settings-section",
    children: [
      jsxs35(Group, {
        title: t("settings.group_layout"),
        children: [
          jsx40(ListRow7, {
            title: t("settings.preset"),
            action: jsx40(SegmentedControl2, {
              value: appearance.preset ?? "default",
              onChange: choosePreset,
              options: PRESET_IDS.map((id) => ({ id, label: t(`settings.preset_${id}`) }))
            })
          }),
          jsx40(ListRow7, {
            title: t("settings.card_width"),
            action: numberInput({
              value: appearance.cardWidth ?? 160,
              min: 120,
              max: 240,
              onChange: (value) => layout({ cardWidth: value })
            })
          }),
          jsx40(ListRow7, {
            title: t("settings.gap"),
            action: numberInput({
              value: appearance.gap ?? 12,
              min: 0,
              max: 32,
              onChange: (value) => layout({ gap: value })
            })
          }),
          jsx40(ListRow7, {
            title: t("settings.card_radius"),
            action: numberInput({
              value: appearance.cardRadius ?? 8,
              min: 0,
              max: 20,
              onChange: (value) => layout({ cardRadius: value })
            })
          }),
          jsx40(ListRow7, {
            title: t("settings.cover_radius"),
            action: numberInput({
              value: appearance.coverRadius ?? 4,
              min: 0,
              max: 20,
              onChange: (value) => layout({ coverRadius: value })
            })
          }),
          jsx40(ListRow7, {
            title: t("settings.cover_ratio"),
            action: jsx40(SegmentedControl2, {
              value: appearance.coverRatio ?? "poster",
              onChange: (value) => layout({ coverRatio: value }),
              options: COVER_RATIOS.map((id) => ({ id, label: t(`settings.cover_${id}`) }))
            })
          })
        ]
      }),
      jsxs35(Group, {
        title: t("settings.group_cards"),
        children: CARD_KEYS.map(
          (key) => jsx40(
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
      jsxs35(Group, {
        title: t("settings.group_sidebar"),
        children: [
          jsx40(ToggleRow2, {
            label: t("settings.show_counts"),
            checked: appearance.showSectionCounts !== false,
            onChange: (checked) => patchAppearance({ showSectionCounts: checked })
          }),
          jsx40(ToggleRow2, {
            label: t("settings.hide_empty"),
            checked: Boolean(appearance.hideEmptySections),
            onChange: (checked) => patchAppearance({ hideEmptySections: checked })
          }),
          jsx40("p", { className: "hg-note", children: t("settings.sections_hint") }),
          jsx40(OrderList, { items: orderItems, onMove: moveSection, onToggle: toggleSection, t })
        ]
      }),
      jsxs35(Group, {
        title: t("settings.group_defaults"),
        children: [
          jsx40(ListRow7, {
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
          jsx40(ListRow7, {
            title: t("settings.default_section"),
            action: select(
              defaultSection,
              defaultSectionOptions,
              (value) => patchAppearance({ defaultSection: value })
            )
          }),
          jsx40(ListRow7, {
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
          jsx40(ListRow7, {
            title: t("settings.default_view"),
            action: jsx40(SegmentedControl2, {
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
          jsx40("p", { className: "hg-note", children: t("settings.defaults_hint") })
        ]
      })
    ]
  });
}

// desktop/src/pages/settings/NotificationsSection.js
import {
  Badge as Badge9,
  Button as Button22,
  Input as Input9,
  ListRow as ListRow8,
  SegmentedControl as SegmentedControl3,
  ToggleRow as ToggleRow3,
  host as host8,
  queryClient as queryClient8,
  useI18n as useI18n4,
  useQuery as useQuery10
} from "@hermes/plugin-sdk";
import { useEffect as useEffect11, useRef as useRef7, useState as useState13 } from "react";
import { jsx as jsx41, jsxs as jsxs36 } from "react/jsx-runtime";
var TIME_RE = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
function weekdayName(locale, index) {
  try {
    return new Intl.DateTimeFormat(locale, { weekday: "long" }).format(new Date(2024, 0, 1 + index));
  } catch {
    return String(index);
  }
}
function NotificationsSection({ t }) {
  const api = getApi();
  const { locale } = useI18n4();
  const status = useQuery10({
    queryKey: [ID, "notifications"],
    queryFn: () => api.notificationsStatus(),
    staleTime: 5e3
  });
  const data = status.data;
  const [timeDraft, setTimeDraft] = useState13(data?.time ?? "09:00");
  const [testing, setTesting] = useState13(false);
  const [error, setError] = useState13("");
  const [notice, setNotice] = useState13("");
  const queue = useRef7(Promise.resolve());
  useEffect11(() => {
    if (data?.time) setTimeDraft(data.time);
  }, [data?.time]);
  const save = (patch) => {
    setError("");
    setNotice("");
    queryClient8.setQueryData?.([ID, "notifications"], (current) => ({
      ...current ?? {},
      ...patch
    }));
    queue.current = queue.current.then(async () => {
      const updated = await api.saveNotifications(patch);
      queryClient8.setQueryData?.([ID, "notifications"], updated);
      await queryClient8.invalidateQueries?.({ queryKey: [ID, "config"] });
    }).catch(async (err) => {
      setError(errorText(t, err));
      await queryClient8.invalidateQueries?.({ queryKey: [ID, "notifications"] });
    });
    return queue.current;
  };
  const commitTime = () => {
    const next = String(timeDraft || "").trim();
    if (!TIME_RE.test(next)) {
      setError(t("errors.validation_error", { field: "time" }));
      setTimeDraft(data?.time ?? "09:00");
      return;
    }
    if (next !== data?.time) void save({ time: next });
  };
  const sendTest = async () => {
    setError("");
    setNotice("");
    setTesting(true);
    try {
      await api.testNotifications(data?.target);
      const message = t("settings.notify_test_sent");
      setNotice(message);
      host8.notify?.({ kind: "info", message });
    } catch (err) {
      setError(errorText(t, err));
    } finally {
      setTesting(false);
    }
  };
  const targets = Array.isArray(data?.targets) ? data.targets : [];
  const currentTarget = data?.target ?? "telegram";
  const options = [["telegram", t("settings.notify_home")]];
  for (const target of targets) {
    if (target?.id && target.id !== "telegram") {
      options.push([target.id, target.name || target.id]);
    }
  }
  if (!options.some(([value]) => value === currentTarget)) {
    options.push([currentTarget, currentTarget]);
  }
  const job = data?.job;
  const active = Boolean(data?.enabled && job && job.enabled !== false);
  return jsxs36("div", {
    className: "hg-settings-section",
    children: [
      data?.available === false ? jsx41("p", {
        role: "status",
        className: "hg-note",
        children: data?.error ? errorText(t, data.error) : t("errors.notifications_unavailable")
      }) : null,
      status.error ? jsx41("p", { role: "alert", className: "hg-error", children: errorText(t, status.error) }) : null,
      jsxs36(ListRow8, {
        title: t("settings.notifications"),
        action: jsx41(Badge9, {
          variant: active ? "secondary" : "outline",
          children: active ? t("settings.notify_active") : t("settings.notify_off")
        })
      }),
      jsx41(ToggleRow3, {
        label: t("settings.notify_enabled"),
        checked: Boolean(data?.enabled),
        onChange: (value) => void save({ enabled: Boolean(value) })
      }),
      jsx41(ListRow8, {
        title: t("settings.notify_time"),
        action: jsx41(Input9, {
          type: "time",
          className: "hg-input--num",
          value: timeDraft,
          onChange: (event) => setTimeDraft(String(event.target.value || "")),
          onBlur: commitTime
        })
      }),
      jsx41(ListRow8, {
        title: t("settings.notify_schedule"),
        action: jsx41(SegmentedControl3, {
          onChange: (value) => void save({ schedule: value }),
          options: [
            { id: "daily", label: t("settings.notify_daily") },
            { id: "weekly", label: t("settings.notify_weekly") }
          ],
          value: data?.schedule || "weekly"
        })
      }),
      (data?.schedule || "weekly") === "weekly" ? jsx41(ListRow8, {
        title: t("settings.notify_weekday"),
        action: select(
          String(data?.weekday ?? 0),
          [0, 1, 2, 3, 4, 5, 6].map((index) => [String(index), weekdayName(locale, index)]),
          (value) => void save({ weekday: Number(value) })
        )
      }) : null,
      jsx41(ListRow8, {
        title: t("settings.notify_target"),
        action: select(currentTarget, options, (value) => void save({ target: value }))
      }),
      jsx41(ToggleRow3, {
        label: t("settings.notify_suggestions"),
        checked: data?.includeSuggestions !== false,
        onChange: (value) => void save({ includeSuggestions: Boolean(value) })
      }),
      jsx41(ToggleRow3, {
        label: t("settings.notify_stale"),
        checked: data?.includeStale !== false,
        onChange: (value) => void save({ includeStale: Boolean(value) })
      }),
      jsxs36("div", {
        className: "hg-stack hg-stack--xs",
        children: [
          jsx41("span", { className: "hg-label", children: t("settings.notify_preview") }),
          jsx41("div", {
            className: "hg-digest hg-note",
            children: data?.preview || t("settings.notify_preview_empty")
          })
        ]
      }),
      jsx41(ListRow8, {
        title: t("settings.notify_test"),
        action: jsx41(Button22, {
          variant: "secondary",
          size: "xs",
          disabled: testing || data?.available === false,
          onClick: () => void sendTest(),
          children: t("settings.notify_test")
        })
      }),
      error ? jsx41("p", { role: "alert", className: "hg-error", children: error }) : null,
      notice ? jsx41("p", {
        role: "status",
        "aria-live": "polite",
        className: "hg-note",
        children: notice
      }) : null
    ].filter(Boolean)
  });
}

// desktop/src/pages/settings/PricesSection.js
import { ListRow as ListRow9, ToggleRow as ToggleRow4 } from "@hermes/plugin-sdk";
import { jsx as jsx42, jsxs as jsxs37 } from "react/jsx-runtime";
var LANGUAGES = ["en", "ru", "es", "pt", "de", "fr", "it", "uk", "tr", "zh", "ja", "ko", "ar"];
function PricesSection({ config, save, t }) {
  const prices = config?.prices ?? {};
  const patch = (values) => save({ prices: { ...prices, ...values } });
  return jsxs37("div", {
    className: "hg-settings-section",
    children: [
      jsx42(ToggleRow4, {
        label: t("settings.show_native"),
        checked: prices.showNative !== false,
        onChange: (checked) => patch({ showNative: checked })
      }),
      jsx42(ListRow9, {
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
      jsx42(ListRow9, {
        title: t("settings.store_language"),
        action: select(
          prices.storeLanguage ?? "auto",
          [["auto", t("settings.language_auto")], ...LANGUAGES.map((id) => [id, id])],
          (value) => patch({ storeLanguage: value })
        )
      }),
      jsx42(ToggleRow4, {
        label: t("settings.convert"),
        checked: Boolean(prices.convert),
        onChange: (checked) => patch({ convert: checked })
      }),
      jsx42(ListRow9, {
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

// desktop/src/pages/settings/ProfileSection.js
import {
  Badge as Badge10,
  Button as Button23,
  ConfirmDialog as ConfirmDialog5,
  ListRow as ListRow10,
  ToggleRow as ToggleRow5,
  host as host9,
  queryClient as queryClient9,
  useQuery as useQuery11
} from "@hermes/plugin-sdk";
import { useState as useState14 } from "react";
import { jsx as jsx43, jsxs as jsxs38 } from "react/jsx-runtime";
function ProfileSection({ t }) {
  const api = getApi();
  const query = useQuery11({
    queryKey: [ID, "profiles"],
    queryFn: () => api.profiles(),
    staleTime: 5e3
  });
  const data = query.data;
  const profiles = Array.isArray(data?.profiles) ? data.profiles : [];
  const linkedId = typeof data?.linked === "string" ? data.linked : "";
  const linked = profiles.find((item) => item?.id === linkedId) || null;
  const targetId = typeof data?.target === "string" ? data.target : "backloggd";
  const selectedDefault = profiles.find((item) => item?.id !== data?.current) || profiles[0] || null;
  const [selected, setSelected] = useState14("");
  const [applyOnLink, setApplyOnLink] = useState14(false);
  const [busy, setBusy] = useState14("");
  const [error, setError] = useState14("");
  const [notice, setNotice] = useState14("");
  const [dialog, setDialog] = useState14(null);
  const selectedId = profiles.some((item) => item?.id === selected) ? selected : selectedDefault?.id || "";
  const createExists = profiles.some((item) => item?.id === targetId);
  const options = profiles.map((item) => {
    const label = item.title && item.title !== item.id ? `${item.title} (${item.id})` : item.id;
    const parts = [label];
    if (item.isCurrent) parts.push(t("settings.profile_current"));
    if (item.isDefault) parts.push(t("settings.profile_default"));
    return [item.id, parts.join(" \xB7 ")];
  });
  const warningsText = (warnings) => Array.isArray(warnings) && warnings.length ? ` ${t("settings.profile_warnings", { count: warnings.length })}` : "";
  const announce = (message) => {
    setNotice(message);
    host9.notify?.({ kind: "info", message });
  };
  const run = async (key, action) => {
    if (busy) return;
    setBusy(key);
    setError("");
    setNotice("");
    try {
      await action();
    } catch (err) {
      setError(errorText(t, err));
      await queryClient9.invalidateQueries?.({ queryKey: [ID, "profiles"] });
    } finally {
      setBusy("");
    }
  };
  const refresh = async () => {
    const updated = await api.profiles();
    queryClient9.setQueryData?.([ID, "profiles"], updated);
    return updated;
  };
  const create = () => run("create", async () => {
    const updated = await api.createProfile();
    queryClient9.setQueryData?.([ID, "profiles"], updated);
    announce(
      t("settings.profile_created", { profile: targetId }) + warningsText(updated?.result?.applied?.warnings)
    );
  });
  const link = () => {
    if (!selectedId) return;
    run("link", async () => {
      const updated = await api.linkProfile(selectedId, applyOnLink);
      queryClient9.setQueryData?.([ID, "profiles"], updated);
      announce(
        t("settings.profile_linked_notice", { profile: selectedId }) + warningsText(updated?.result?.applied?.warnings)
      );
    });
  };
  const apply = (name) => run("apply", async () => {
    const response = await api.applyProfile(name);
    await refresh();
    announce(t("settings.profile_applied_notice") + warningsText(response?.result?.warnings));
  });
  const unlink = () => run("unlink", async () => {
    const updated = await api.unlinkProfile();
    queryClient9.setQueryData?.([ID, "profiles"], updated);
    announce(t("settings.profile_unlinked"));
  });
  if (query.error) {
    return jsx43("p", {
      role: "alert",
      className: "hg-error",
      children: errorText(t, query.error)
    });
  }
  if (!data) {
    return jsx43(SettingsSkeleton, { t });
  }
  if (data.available === false) {
    return jsx43("p", {
      role: "status",
      className: "hg-note",
      children: errorText(t, data.error || { code: "profiles_unavailable" })
    });
  }
  const linkedName = linked?.title || linkedId;
  const linkedBody = jsxs38("div", {
    className: "hg-stack hg-stack--xs",
    children: [
      jsx43(ListRow10, {
        title: t("settings.profile_librarian"),
        action: jsx43(Badge10, {
          variant: "secondary",
          children: t("settings.profile_linked")
        })
      }),
      jsx43(ListRow10, {
        title: linkedName,
        description: [linkedId, linked?.description].filter(Boolean).join(" \u2014 "),
        action: jsx43(Badge10, {
          variant: linked?.personaApplied ? "secondary" : "outline",
          children: linked?.personaApplied ? t("settings.profile_persona_applied") : t("settings.profile_persona_missing")
        })
      }),
      linked && !linked.pluginInstalled ? jsx43("p", { className: "hg-note", children: t("settings.profile_plugin_missing") }) : null,
      jsxs38("div", {
        className: "hg-row hg-row--wrap",
        children: [
          jsx43(Button23, {
            variant: "secondary",
            size: "xs",
            disabled: Boolean(busy),
            onClick: () => setDialog({ kind: "apply", name: linkedId }),
            children: t("settings.profile_apply")
          }),
          jsx43(Button23, {
            variant: "ghost",
            size: "xs",
            disabled: Boolean(busy),
            onClick: () => setDialog({ kind: "unlink", name: linkedId }),
            children: t("settings.profile_unlink")
          })
        ]
      })
    ]
  });
  const unlinkedBody = jsxs38("div", {
    className: "hg-stack hg-stack--xs",
    children: [
      jsx43(ListRow10, {
        title: t("settings.profile_librarian"),
        action: jsx43(Badge10, {
          variant: "outline",
          children: t("settings.profile_not_linked")
        })
      }),
      jsx43("p", { className: "hg-note", children: t("settings.profile_none") }),
      jsx43(ListRow10, {
        title: t("settings.profile_create"),
        description: createExists ? t("settings.profile_create_exists") : t("settings.profile_create_hint"),
        action: createExists ? null : jsx43(Button23, {
          variant: "secondary",
          size: "xs",
          disabled: Boolean(busy),
          onClick: create,
          children: t("settings.profile_create")
        })
      }),
      jsx43(ListRow10, {
        title: t("settings.profile_select"),
        description: t("settings.profile_link_existing"),
        action: select(selectedId, options, setSelected)
      }),
      jsx43(ToggleRow5, {
        label: t("settings.profile_apply_on_link"),
        checked: applyOnLink,
        onChange: setApplyOnLink
      }),
      jsx43("p", { className: "hg-note", children: t("settings.profile_apply_hint") }),
      jsx43(Button23, {
        variant: "secondary",
        size: "xs",
        disabled: !selectedId || Boolean(busy),
        onClick: link,
        children: t("settings.profile_link")
      })
    ]
  });
  return jsxs38("div", {
    className: "hg-settings-section",
    children: [
      linkedId ? linkedBody : unlinkedBody,
      error ? jsx43("p", { role: "alert", className: "hg-error", children: error }) : null,
      notice ? jsx43("p", {
        role: "status",
        "aria-live": "polite",
        className: "hg-note",
        children: notice
      }) : null,
      jsx43(ConfirmDialog5, {
        open: dialog !== null,
        onClose: () => setDialog(null),
        onConfirm: async () => {
          const current = dialog;
          setDialog(null);
          if (!current) return;
          if (current.kind === "apply") await apply(current.name);
          else await unlink();
        },
        title: dialog?.kind === "unlink" ? t("settings.profile_confirm_unlink", { profile: dialog?.name || "" }) : t("settings.profile_confirm_apply", { profile: dialog?.name || "" }),
        description: dialog?.kind === "unlink" ? t("settings.profile_confirm_unlink_body") : t("settings.profile_confirm_apply_body"),
        confirmLabel: dialog?.kind === "unlink" ? t("settings.profile_unlink") : t("settings.profile_apply"),
        busyLabel: t("settings.saving"),
        destructive: true
      })
    ]
  });
}

// desktop/src/pages/settings/StatsSection.js
import { ListRow as ListRow11, ToggleRow as ToggleRow6 } from "@hermes/plugin-sdk";
import { jsx as jsx44, jsxs as jsxs39 } from "react/jsx-runtime";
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
  return jsxs39("div", {
    className: "hg-settings-section",
    children: [
      jsxs39(Group, {
        title: t("settings.group_cards"),
        children: STATS_CARD_IDS.map(
          (id) => jsx44(
            ToggleRow6,
            {
              label: t(id === "tiles" ? "settings.stats_tiles" : `stats.${id}`),
              checked: !hidden.has(id),
              onChange: (checked) => toggle(id, checked)
            },
            id
          )
        )
      }),
      jsxs39(Group, {
        title: t("settings.group_limits"),
        children: LIMITS.map(
          (limit) => jsx44(
            ListRow11,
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
  profile: "settings.profile",
  library: "settings.library",
  game: "settings.game",
  stats: "settings.stats",
  prices: "settings.prices",
  notifications: "settings.notifications",
  data: "settings.data",
  about: "settings.about"
};
function SettingsPage({ section = "account", ctx }) {
  const t = makeT(usePluginI18n5(ID));
  const { locale } = useI18n5();
  const api = getApi();
  const config = useQuery12({ queryKey: [ID, "config"], queryFn: () => api.config() });
  const pending = useRef8({});
  const timer = useRef8(null);
  const [status, setStatus] = useState15("idle");
  const flush = useCallback6(async () => {
    const patch = pending.current;
    pending.current = {};
    if (!Object.keys(patch).length) return;
    try {
      const updated = await api.saveConfig(patch);
      if (!Object.keys(pending.current).length) {
        queryClient10.setQueryData?.([ID, "config"], updated);
      }
      setStatus("saved");
    } catch {
      queryClient10.invalidateQueries?.({ queryKey: [ID, "config"] });
      setStatus("error");
    }
  }, [api]);
  const save = useCallback6(
    (patch) => {
      pending.current = mergeDeep(pending.current, patch);
      queryClient10.setQueryData?.([ID, "config"], (current) => mergeDeep(current ?? {}, patch));
      setStatus("saving");
      clearTimeout(timer.current);
      timer.current = setTimeout(flush, 400);
    },
    [flush]
  );
  useEffect12(() => {
    if (config.data) $config.set(config.data);
  }, [config.data]);
  useEffect12(() => {
    return () => {
      clearTimeout(timer.current);
      if (Object.keys(pending.current).length) flush();
    };
  }, [flush]);
  if (config.error) {
    return jsx45(ErrorView, { error: config.error, onRetry: () => config.refetch?.(), t });
  }
  return jsxs40("div", {
    className: "hg-settings",
    dir: isRtlLocale(locale) ? "rtl" : "ltr",
    children: [
      status !== "idle" ? jsx45("div", {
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
      return jsx45(SettingsSkeleton, { t });
    }
    const shared = { api, config: config.data, save, t, ctx };
    if (section === "profile") return jsx45(ProfileSection, shared);
    if (section === "library") return jsx45(LibrarySection, shared);
    if (section === "game") return jsx45(GamePageSection, shared);
    if (section === "stats") return jsx45(StatsSection, shared);
    if (section === "prices") return jsx45(PricesSection, shared);
    if (section === "notifications") return jsx45(NotificationsSection, shared);
    if (section === "data") return jsx45(DataSection, shared);
    if (section === "about") return jsx45(AboutSection, { api, t });
    return jsx45(AccountSection, shared);
  }
}
function settingsPage(ctx, pick) {
  return {
    id: "settings",
    title: pick("settings.title", "Backloggd"),
    icon: "game",
    order: 41,
    render: () => jsx45(SettingsPage, { section: "account", ctx }),
    children: SETTINGS_SECTIONS.map((id) => ({
      id,
      title: pick(TITLES[id], id),
      render: () => jsx45(SettingsPage, { section: id, ctx })
    }))
  };
}

// desktop/src/index.js
function ComposerButton({ label }) {
  const config = useValue($config);
  if (config?.blocks?.chatButton === false) return null;
  return jsx46(Button24, {
    variant: "ghost",
    size: "icon-sm",
    "aria-label": label,
    title: label,
    onClick: () => host10.navigate(PAGE_PATH),
    children: jsx46(Codicon11, { name: "game" })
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
      render: () => jsx46(App, { ctx })
    },
    {
      id: "nav",
      area: SIDEBAR_NAV_AREA,
      order: 61,
      data: { path: PAGE_PATH, label: pick("nav.games", "Backloggd"), codicon: "game" }
    },
    {
      id: "open",
      area: PALETTE_AREA,
      data: {
        id: "hermes-backloggd.open",
        label: pick("palette.open", "Games: open library"),
        keywords: ["games", "backloggd"],
        run: () => host10.navigate(PAGE_PATH)
      }
    },
    {
      id: "suggest",
      area: PALETTE_AREA,
      data: {
        id: "hermes-backloggd.suggest",
        label: pick("palette.suggest", "Games: what to play"),
        keywords: ["suggest", "play"],
        run: () => host10.navigate(PAGE_PATH)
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
        run: () => host10.navigate(pluginSettingsHref2("hermes-backloggd"))
      }
    },
    {
      id: "composer",
      area: COMPOSER_AREAS.actions,
      render: () => jsx46(ComposerButton, { label: pick("composer.games", "Games") })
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
    let disposeContributions = null;
    let disposeSettings = null;
    let disposeLocale = null;
    const contribute = () => {
      disposeContributions?.();
      disposeSettings?.();
      disposeContributions = ctx.registerMany(contributions(ctx));
      disposeSettings = ctx.registerSettingsPage?.(settingsPage(ctx, translate(ctx)));
    };
    contribute();
    disposeLocale = ctx.i18n?.onLocaleChange?.(contribute);
    ctx.onDispose?.(() => {
      disposeLocale?.();
      disposeContributions?.();
      disposeSettings?.();
      disposeStyles?.();
    });
    Promise.resolve(ctx.rest?.("/config")).then((config) => {
      if (config && typeof config === "object") $config.set(config);
    }).catch(() => {
    });
  }
};
export {
  index_default as default
};
