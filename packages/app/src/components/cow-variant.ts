const ORIGINAL_COW_TYPE_COUNT = 10
export const COW_TYPE_COUNT = ORIGINAL_COW_TYPE_COUNT + 1

/** Stable random-looking assignment so a thread keeps its cow across renders. */
export function cowTypeForSeed(seed: string) {
  let hash = 2166136261
  for (let index = 0; index < seed.length; index++) {
    hash ^= seed.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  const unsigned = hash >>> 0
  // Give Casper a bucket without reshuffling the remaining threads.
  if (unsigned % COW_TYPE_COUNT === ORIGINAL_COW_TYPE_COUNT) return ORIGINAL_COW_TYPE_COUNT
  return unsigned % ORIGINAL_COW_TYPE_COUNT
}
