export const STORAGE_KEY = 'milo_asl_learned'

/** Minimal slice of Storage we need, so tests can inject a fake. */
export type StorageLike = Pick<Storage, 'getItem' | 'setItem'>

/** Parses a persisted learned-sign list, tolerating any malformed value. */
export function parseLearned(raw: string | null): Set<string> {
  if (!raw) return new Set()
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return new Set()
    return new Set(parsed.filter((value): value is string => typeof value === 'string'))
  } catch {
    return new Set()
  }
}

/** Returns localStorage when it is usable, otherwise undefined. */
export function getLocalStorage(): StorageLike | undefined {
  try {
    return typeof localStorage === 'undefined' ? undefined : localStorage
  } catch {
    return undefined
  }
}

export function loadLearned(storage: StorageLike | undefined = getLocalStorage()): Set<string> {
  if (!storage) return new Set()
  try {
    return parseLearned(storage.getItem(STORAGE_KEY))
  } catch {
    return new Set()
  }
}

export function saveLearned(learned: ReadonlySet<string>, storage: StorageLike | undefined = getLocalStorage()): void {
  if (!storage) return
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify([...learned]))
  } catch {
    // Persistence is best-effort: the app still works when storage is blocked.
  }
}
