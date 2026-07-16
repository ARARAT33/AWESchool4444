import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ProgressState {
  userName: string
  avatar: string
  totalPoints: number
  achievements: string[]
  streak: number
  completedLessons: Record<string, number>
  favoriteLessons: string[]
  bookmarks: string[]
  totalStudyTime: number
  lastVisitedSubject: string | null
  userId: string
  shareCode: string
  dailyGoal: number
  dailyProgress: number
  lastGoalDate: string
  recentlyViewed: string[]
  
  setUserName: (name: string) => void
  setAvatar: (avatar: string) => void
  setUserId: (id: string) => void
  setShareCode: (code: string) => void
  setLastVisitedSubject: (id: string) => void
  resetProgress: () => void
  resetDailyProgress: () => void
  isLessonUnlocked: (subjectId: string, lessonId: string, order: number) => boolean
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      userName: '',
      avatar: '🦊',
      totalPoints: 0,
      achievements: [],
      streak: 0,
      completedLessons: {},
      favoriteLessons: [],
      bookmarks: [],
      totalStudyTime: 0,
      lastVisitedSubject: null,
      userId: '',
      shareCode: '',
      dailyGoal: 5,
      dailyProgress: 0,
      lastGoalDate: new Date().toDateString(),
      recentlyViewed: [],

      setUserName: (userName) => set({ userName }),
      setAvatar: (avatar) => set({ avatar }),
      setUserId: (userId) => set({ userId }),
      setShareCode: (shareCode) => set({ shareCode }),
      setLastVisitedSubject: (lastVisitedSubject) => set({ lastVisitedSubject }),
      
      resetProgress: () => set({
        userName: '',
        totalPoints: 0,
        achievements: [],
        streak: 0,
        completedLessons: {},
        favoriteLessons: [],
        bookmarks: [],
        totalStudyTime: 0,
      }),

      resetDailyProgress: () => set({ dailyProgress: 0, lastGoalDate: new Date().toDateString() }),

      isLessonUnlocked: (subjectId, lessonId, order) => {
        if (order === 1) return true
        return true 
      }
    }),
    {
      name: 'aweschool-progress',
    }
  )
)