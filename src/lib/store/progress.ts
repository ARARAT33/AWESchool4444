import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface CompletedLesson {
  completedAt: number
  points: number
  attempts: number
}

interface ProgressState {
  userName: string
  totalPoints: number
  streak: number
  lastStreakDate: string
  completedLessons: Record<string, CompletedLesson>
  avatar: string
  favoriteLessons: string[]
  bookmarks: string[]
  totalStudyTime: number
  lastVisitedSubject: string | null
  userId: string
  shareCode: string
  telegramId: string
  telegramUsername: string
  telegramPhoto: string
  dailyGoal: number
  dailyProgress: number
  lastGoalDate: string
  recentlyViewed: string[]
  achievements: string[]
  lessonProgress: Record<string, number>

  setUserName: (name: string) => void
  setAvatar: (avatar: string) => void
  setLastVisitedSubject: (id: string) => void
  setUserId: (id: string) => void
  setShareCode: (code: string) => void
  setTelegram: (data: { id?: string; username?: string; photo?: string; name?: string }) => void
  addPoints: (points: number) => void
  completeLesson: (lessonId: string, points: number, attempts?: number) => void
  toggleFavorite: (lessonId: string) => void
  toggleBookmark: (lessonId: string) => void
  setLessonProgress: (lessonId: string, progress: number) => void
  addStudyTime: (seconds: number) => void
  addRecentlyViewed: (lessonId: string) => void
  addAchievement: (id: string) => void
  resetProgress: () => void
  resetDailyProgress: () => void
  isLessonCompleted: (lessonId: string) => boolean
  isLessonUnlocked: (lessonId: string, prerequisites: string[]) => boolean
  getCompletedCount: () => number
}

function todayStr() {
  return new Date().toDateString()
}

function daysBetween(a: string, b: string): number {
  const d1 = new Date(a).getTime()
  const d2 = new Date(b).getTime()
  return Math.floor((d2 - d1) / (1000 * 60 * 60 * 24))
}

const ACHIEVEMENTS: { id: string; title: string; desc: string; icon: string }[] = [
  { id: 'first-lesson', title: 'Առաջին քայլ', desc: 'Ավարտիր առաջին դասը', icon: '🌟' },
  { id: 'ten-lessons', title: 'Ուսանող', desc: 'Ավարտիր 10 դաս', icon: '📚' },
  { id: 'all-modules', title: 'Վարպետ', desc: 'Ավարտիր բոլոր մոդուլները', icon: '🏆' },
  { id: 'streak-3', title: 'Հետևողական', desc: '3 օր անընդմեջ', icon: '🔥' },
  { id: 'points-100', title: 'Հարյուրավոր', desc: 'Հավաքիր 100 միավոր', icon: '💯' },
]

export const ACHIEVEMENT_LIST = ACHIEVEMENTS

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      userName: '',
      totalPoints: 0,
      streak: 0,
      lastStreakDate: '',
      completedLessons: {},
      avatar: '🦊',
      favoriteLessons: [],
      bookmarks: [],
      totalStudyTime: 0,
      lastVisitedSubject: null,
      userId: '',
      shareCode: '',
      telegramId: '',
      telegramUsername: '',
      telegramPhoto: '',
      dailyGoal: 3,
      dailyProgress: 0,
      lastGoalDate: todayStr(),
      recentlyViewed: [],
      achievements: [],
      lessonProgress: {},

      setUserName: (userName) => set({ userName }),
      setAvatar: (avatar) => set({ avatar }),
      setLastVisitedSubject: (lastVisitedSubject) => set({ lastVisitedSubject }),
      setUserId: (userId) => set({ userId }),
      setShareCode: (shareCode) => set({ shareCode }),
      setTelegram: (data) => set((s) => ({
        telegramId: data.id ?? s.telegramId,
        telegramUsername: data.username ?? s.telegramUsername,
        telegramPhoto: data.photo ?? s.telegramPhoto,
        userName: data.name && !s.userName ? data.name : s.userName,
      })),

      addPoints: (points) => set((s) => ({ totalPoints: s.totalPoints + points })),

      completeLesson: (lessonId, points, attempts = 1) => set((s) => {
        const already = s.completedLessons[lessonId]
        const completedLessons = {
          ...s.completedLessons,
          [lessonId]: {
            completedAt: Date.now(),
            points: already ? already.points : points,
            attempts: (already?.attempts ?? 0) + attempts,
          },
        }
        const totalPoints = already ? s.totalPoints : s.totalPoints + points

        let streak = s.streak
        let lastStreakDate = s.lastStreakDate
        const t = todayStr()
        if (lastStreakDate !== t) {
          if (lastStreakDate && daysBetween(lastStreakDate, t) === 1) {
            streak += 1
          } else {
            streak = 1
          }
          lastStreakDate = t
        }

        const tGoal = todayStr()
        const dailyProgress = s.lastGoalDate === tGoal ? Math.min(s.dailyGoal, s.dailyProgress + 1) : 1
        const lastGoalDate = tGoal

        const completedCount = Object.keys(completedLessons).length
        let achievements = s.achievements
        const newOnes: string[] = []
        if (completedCount >= 1 && !achievements.includes('first-lesson')) newOnes.push('first-lesson')
        if (completedCount >= 10 && !achievements.includes('ten-lessons')) newOnes.push('ten-lessons')
        if (totalPoints >= 100 && !achievements.includes('points-100')) newOnes.push('points-100')
        if (streak >= 3 && !achievements.includes('streak-3')) newOnes.push('streak-3')
        if (newOnes.length) achievements = [...achievements, ...newOnes]

        return { completedLessons, totalPoints, streak, lastStreakDate, dailyProgress, lastGoalDate, achievements }
      }),

      toggleFavorite: (lessonId) => set((s) => ({
        favoriteLessons: s.favoriteLessons.includes(lessonId)
          ? s.favoriteLessons.filter((id) => id !== lessonId)
          : [...s.favoriteLessons, lessonId],
      })),

      toggleBookmark: (lessonId) => set((s) => ({
        bookmarks: s.bookmarks.includes(lessonId)
          ? s.bookmarks.filter((id) => id !== lessonId)
          : [...s.bookmarks, lessonId],
      })),

      setLessonProgress: (lessonId, progress) => set((s) => ({
        lessonProgress: { ...s.lessonProgress, [lessonId]: progress },
      })),

      addStudyTime: (seconds) => set((s) => ({ totalStudyTime: s.totalStudyTime + seconds })),

      addRecentlyViewed: (lessonId) => set((s) => ({
        recentlyViewed: [lessonId, ...s.recentlyViewed.filter((id) => id !== lessonId)].slice(0, 10),
      })),

      addAchievement: (id) => set((s) => ({
        achievements: s.achievements.includes(id) ? s.achievements : [...s.achievements, id],
      })),

      resetProgress: () => set({
        totalPoints: 0,
        streak: 0,
        lastStreakDate: '',
        completedLessons: {},
        favoriteLessons: [],
        bookmarks: [],
        totalStudyTime: 0,
        achievements: [],
        lessonProgress: {},
        dailyProgress: 0,
        lastGoalDate: todayStr(),
      }),

      resetDailyProgress: () => set({
        dailyProgress: 0,
        lastGoalDate: todayStr(),
      }),

      isLessonCompleted: (lessonId) => !!get().completedLessons[lessonId],

      isLessonUnlocked: (lessonId, prerequisites) => {
        if (!prerequisites || prerequisites.length === 0) return true
        return prerequisites.every((p) => !!get().completedLessons[p])
      },

      getCompletedCount: () => Object.keys(get().completedLessons).length,
    }),
    { name: 'aweschool-progress' }
  )
)
