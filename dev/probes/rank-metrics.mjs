// Pure metric helpers for the ranking probes. Kept separate so the arithmetic
// can be tested without a model call or a personal corpus.

/**
 * Mean number of distinct picks per graded row.
 *
 * One number per row, then average across rows. Deduplicating the per-row counts
 * first (the old bug) turns rows of 1, 1 and 3 into 2 instead of 1.67.
 */
export function averageDistinctPerCase(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return null
  const total = rows.reduce((sum, row) => sum + new Set(Object.values(row?.picks ?? {})).size, 0)
  return Number((total / rows.length).toFixed(2))
}
