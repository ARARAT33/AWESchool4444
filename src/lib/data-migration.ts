import { useProgressStore } from '@/lib/store/progress'

const SECRET = 'aweschool-local-v1'
const encode = (value: string) => typeof window === 'undefined' ? Buffer.from(value).toString('base64') : btoa(unescape(encodeURIComponent(value)))
const decode = (value: string) => typeof window === 'undefined' ? Buffer.from(value, 'base64').toString() : decodeURIComponent(escape(atob(value)))
const signature = (payload: string) => Array.from(payload + SECRET).reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7).toString(16)

export function exportSignedData() {
  const state = useProgressStore.getState()
  const data = {
    userName: state.userName, totalPoints: state.totalPoints, achievements: state.achievements, streak: state.streak,
    completedLessons: state.completedLessons, passedStageExams: state.passedStageExams, avatar: state.avatar, favoriteLessons: state.favoriteLessons, bookmarks: state.bookmarks,
    totalStudyTime: state.totalStudyTime, lastVisitedSubject: state.lastVisitedSubject, userId: state.userId, shareCode: state.shareCode,
    dailyGoal: state.dailyGoal, dailyProgress: state.dailyProgress, lastGoalDate: state.lastGoalDate, recentlyViewed: state.recentlyViewed,
  }
  const payload = JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), data })
  return JSON.stringify({ payload: encode(payload), signature: signature(payload) })
}

export function importSignedData(raw: string): { success: boolean; error?: string } {
  try {
    const envelope = JSON.parse(raw) as { payload?: string; signature?: string }
    if (!envelope.payload || envelope.signature !== signature(decode(envelope.payload))) return { success: false, error: 'Ստորագրությունը չի հաստատվել։' }
    const parsed = JSON.parse(decode(envelope.payload)) as { data?: Record<string, unknown> }
    if (!parsed.data || typeof parsed.data !== 'object') return { success: false, error: 'Տվյալները բացակայում են։' }
    useProgressStore.setState(parsed.data)
    return { success: true }
  } catch {
    return { success: false, error: 'Ֆայլի ձևաչափը սխալ է։' }
  }
}

export function generateUserId() {
  return `user-${crypto.randomUUID?.() || Math.random().toString(36).slice(2)}`
}

export function generateShareCode() {
  return Math.random().toString(36).slice(2, 8).toUpperCase()
}
