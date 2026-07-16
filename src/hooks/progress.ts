import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ProgressState {
  userName: string
  totalPoints: number
  streak: number
  completedLessons: Record<string, number>
  avatar: string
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
  achievements: string[]
  
  setUserName: (name: string) => void
  setAvatar: (avatar: string) => void
  setLastVisitedSubject: (id: string) => void
  setUserId: (id: string) => void
  setShareCode: (code: string) => void
  resetProgress: () => void
  resetDailyProgress: () => void
  isLessonUnlocked: (subjectId: string, lessonId: string, order: number) => boolean
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      userName: '',
      totalPoints: 0,
      streak: 0,
      completedLessons: {},
      avatar: '🦊',
      favoriteLessons: [],
      bookmarks: [],
      totalStudyTime: 0,
      lastVisitedSubject: null,
      userId: '',
      shareCode: '',
      dailyGoal: 3,
      dailyProgress: 0,
      lastGoalDate: new Date().toDateString(),
      recentlyViewed: [],
      achievements: [],

      setUserName: (userName) => set({ userName }),
      setAvatar: (avatar) => set({ avatar }),
      setLastVisitedSubject: (lastVisitedSubject) => set({ lastVisitedSubject }),
      setUserId: (userId) => set({ userId }),
      setShareCode: (shareCode) => set({ shareCode }),
      
      resetProgress: () => set({
        totalPoints: 0,
        streak: 0,
        completedLessons: {},
        favoriteLessons: [],
        bookmarks: [],
        totalStudyTime: 0,
        achievements: []
      }),

      resetDailyProgress: () => set({ 
        dailyProgress: 0, 
        lastGoalDate: new Date().toDateString() 
      }),

      isLessonUnlocked: (subjectId, lessonId, order) => {
        if (order === 1) return true
        return !!get().completedLessons[String(order - 1)]
      }
    }),
    { name: 'aweschool-progress' }
  )
)