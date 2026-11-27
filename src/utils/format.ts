import type { DiagnosisHistory } from '../models/model'

const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
]

// The API order isn't guaranteed, so always sort oldest -> newest
export const sortHistory = (history: DiagnosisHistory[]) =>
    [...history].sort(
        (a, b) => a.year - b.year || MONTHS.indexOf(a.month) - MONTHS.indexOf(b.month)
    )

export const formatDob = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number)
    if (!y || !m || !d) return iso
    return new Date(y, m - 1, d).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    })
}

export const trend = (levels: string): 'up' | 'down' | 'none' => {
    const l = levels.toLowerCase()
    if (l.includes('higher')) return 'up'
    if (l.includes('lower')) return 'down'
    return 'none'
}