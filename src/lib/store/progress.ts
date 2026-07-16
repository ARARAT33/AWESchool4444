'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { getSubject } from '@/lib/data/subjects'

type ProgressState = {
  userName: string
  totalPoints: number
  achievements: string[]
  streak: number
  completedLessons: Record<string, number>
  passedStageExams: Record<string, boolean>
  avatar: string
  favoriteLessons: string[]
  bookmarks: string[]
  totalStudyTime: number
  lastVisitedSubject: string
  userId: string
  shareCode: string
  dailyGoal: number
  dailyProgress: number
  lastGoalDate: string
  recentlyViewed: string[]
  setUserName: (name: string) => void
  setTotalPoints: (points: number) => void
  setAvatar: (avatar: string) => void
  setUserId: (id: string) => void
  setShareCode: (code: string) => void
  setLastVisitedSubject: (id: string) => void
  setDailyGoal: (goal: number) => void
  markLessonComplete: (lessonId: string, points?: number) => void
  passStageExam: (examId: string, points?: number) => void
  addStudyTime: (minutes: number) => void
  toggleFavorite: (lessonId: string) => void
  toggleBookmark: (lessonId: string) => void
  addRecentlyViewed: (lessonId: string) => void
  resetDailyProgress: () => void
  isLessonUnlocked: (subjectId: string, lessonId: string, order: number) => boolean
  resetProgress: () => void
}

const initialState = {
  userName: '',
  totalPoints: 0,
  achievements: [] as string[],
  streak: 0,
  completedLessons: {} as Record<string, number>,
  passedStageExams: {} as Record<string, boolean>,
  avatar: '🦊',
  favoriteLessons: [] as string[],
  bookmarks: [] as string[],
  totalStudyTime: 0,
  lastVisitedSubject: '',
  userId: '',
  shareCode: '',
  dailyGoal: 2,
  dailyProgress: 0,
  lastGoalDate: '',
  recentlyViewed: [] as string[],
}

const today = () => new Date().toISOString().slice(0, 10)

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initialState,
      setUserName: (userName) => set({ userName }),
      setTotalPoints: (totalPoints) => set({ totalPoints }),
      setAvatar: (avatar) => set({ avatar }),
      setUserId: (userId) => set({ userId }),
      setShareCode: (shareCode) => set({ shareCode }),
      setLastVisitedSubject: (lastVisitedSubject) => set({ lastVisitedSubject }),
      setDailyGoal: (dailyGoal) => set({ dailyGoal: Math.max(1, Math.min(20, dailyGoal)) }),
      markLessonComplete: (lessonId, points = 20) => set((state) => {
        const firstCompletion = (state.completedLessons[lessonId] ?? 0) < 60
        const completedLessons = { ...state.completedLessons, [lessonId]: 100 }
        const nextPoints = firstCompletion ? state.totalPoints + points : state.totalPoints
        const nextAchievements = [...state.achievements]
        const count = Object.values(completedLessons).filter((value) => value >= 60).length
        const milestones: Record<number, string> = { 1: 'Առաջին քայլը', 5: 'Հաստատակամ սովորող', 10: 'Գիտելիքի հետազոտող', 20: 'AWESchool-ի աստղ' }
        if (firstCompletion && milestones[count] && !nextAchievements.includes(milestones[count])) nextAchievements.push(milestones[count])
        return {
          completedLessons,
          totalPoints: nextPoints,
          achievements: nextAchievements,
          dailyProgress: firstCompletion ? state.dailyProgress + 1 : state.dailyProgress,
          streak: firstCompletion ? Math.max(1, state.streak) : state.streak,
          lastGoalDate: today(),
        }
      }),
      passStageExam: (examId, points = 100) => set((state) => {
        if (state.passedStageExams[examId]) return state
        const achievements = [...state.achievements]
        if (!achievements.includes('Փուլի վարպետ')) achievements.push('Փուլի վարպետ')
        return { passedStageExams: { ...state.passedStageExams, [examId]: true }, totalPoints: state.totalPoints + points, achievements }
      }),
      addStudyTime: (minutes) => set((state) => ({ totalStudyTime: state.totalStudyTime + Math.max(0, minutes) })),
      toggleFavorite: (lessonId) => set((state) => ({
        favoriteLessons: state.favoriteLessons.includes(lessonId) ? state.favoriteLessons.filter((id) => id !== lessonId) : [...state.favoriteLessons, lessonId],
      })),
      toggleBookmark: (lessonId) => set((state) => ({
        bookmarks: state.bookmarks.includes(lessonId) ? state.bookmarks.filter((id) => id !== lessonId) : [...state.bookmarks, lessonId],
      })),
      addRecentlyViewed: (lessonId) => set((state) => ({ recentlyViewed: [lessonId, ...state.recentlyViewed.filter((id) => id !== lessonId)].slice(0, 12) })),
      resetDailyProgress: () => set((state) => state.lastGoalDate === today() ? state : { dailyProgress: 0, lastGoalDate: today() }),
      isLessonUnlocked: (subjectId, lessonId, order) => {
        const subject = getSubject(subjectId)
        const lesson = subject?.lessons.find((item) => item.id === lessonId)
        if (!lesson) return false
        if (lesson.stage > 1 && !get().passedStageExams[`${subjectId}-stage-${lesson.stage - 1}`]) return false
        if (order <= 1) return true
        const completed = get().completedLessons
        const previous = subject?.lessons.find((item) => item.order === order - 1)?.id
        return Boolean(previous && (completed[previous] ?? 0) >= 60)
      },
      resetProgress: () => set({ ...initialState }),
    }),
    { name: 'aweschool-progress', version: 1 },
  ),
)
