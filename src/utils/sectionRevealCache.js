const STORAGE_KEY = 'mz-section-reveal-v1'
const HOUR_MS = 60 * 60 * 1000

function getPageKey() {
    const base = String(import.meta.env.BASE_URL || '/').replace(/\/$/, '')
    let path = window.location.pathname
    if (base && base !== '/' && path.startsWith(base)) {
        path = path.slice(base.length)
    }
    path = path.replace(/^\/+|\/+$/g, '')
    return path || 'home'
}

function readStore() {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
        if (!raw) return {}
        const parsed = JSON.parse(raw)
        return parsed && typeof parsed === 'object' ? parsed : {}
    } catch {
        return {}
    }
}

function writeStore(store) {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
    } catch {
        /* quota / private mode */
    }
}

function cacheKey(pageKey, sectionId) {
    return `${pageKey}:${sectionId}`
}

export function shouldSkipSectionReveal(sectionId) {
    if (!sectionId || typeof window === 'undefined') return false

    const key = cacheKey(getPageKey(), sectionId)
    const store = readStore()
    const ts = store[key]
    if (typeof ts !== 'number') return false
    return Date.now() - ts < HOUR_MS
}

export function markSectionRevealed(sectionId) {
    if (!sectionId || typeof window === 'undefined') return

    const now = Date.now()
    const store = readStore()

    for (const entry of Object.keys(store)) {
        if (now - store[entry] >= HOUR_MS) delete store[entry]
    }

    store[cacheKey(getPageKey(), sectionId)] = now
    writeStore(store)
}