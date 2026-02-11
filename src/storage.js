const STORAGE_KEY = 'deleteMySocials_progress'

/**
 * Load progress from localStorage. Returns {} if unavailable or invalid.
 */
export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw == null) return {}
    const parsed = JSON.parse(raw)
    return typeof parsed === 'object' && parsed !== null ? parsed : {}
  } catch {
    return {}
  }
}

/**
 * Save progress to localStorage. No-op if localStorage is disabled.
 */
export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // quota exceeded or private mode
  }
}
