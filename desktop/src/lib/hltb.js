export const HLTB_ROWS = [
  ['main', 'hltb.main'],
  ['main_extra', 'hltb.main_extra'],
  ['completionist', 'hltb.completionist'],
]

/** The playtime values How Long To Beat actually returned, in display order. */
export function hltbCells(data) {
  if (!data) return []
  return HLTB_ROWS.filter(([key]) => Number(data[key]) > 0).map(([key, labelKey]) => ({
    key,
    labelKey,
    hours: Number(data[key]),
  }))
}
