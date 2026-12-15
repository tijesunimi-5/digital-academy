export interface StudentProfile {
  id: string
  firstName: string
  lastName: string
  avatarUrl?: string
  gradeOrCohort?: string
  joinedDate: string
}

export interface LearningStreak {
  count: number
  unit: string // e.g. "Day Learning Streak"
  isCompletedToday: boolean
  lastActiveDate: string
  weeklyHistory: {
    day: string // "Mon", "Tue", etc.
    active: boolean
    date: string
  }[]
}

export interface ProgressDimension {
  id: string
  title: string
  percentage: number
  totalItems: number
  completedItems: number
  unit: string // e.g., "videos", "topics", "questions"
  iconName?: string
}

export interface SystemProgress {
  overallPercentage: number
  weeklyTrendText?: string
  headline: string
  supportingText: string
  dimensions: ProgressDimension[]
}

export interface LessonHighlight {
  id: string
  text: string
}

export interface Lesson {
  id: string
  title: string
  subject: string // "Physics", "Mathematics", "Chemistry", "Biology", etc.
  subjectBadgeColor?: string
  bannerTheme?: 'navy' | 'gold' | 'slate' | 'plum'
  topic: string
  description: string
  durationMinutes: number
  thumbnailUrl: string
  progressPercentage?: number
  resumeTimestamp?: string
  isWatched?: boolean
  highlights: LessonHighlight[]
  instructorName?: string
  videoUrl?: string
}

export interface PracticeAttempt {
  id: string
  subject: string
  topic: string
  questionsCount: number
  scorePercentage: number
  dateLabel: string
}

export interface QuestionPracticeSummary {
  availableQuestionsCount: number
  completedQuestionsCount: number
  currentSubject: string
  currentTopic: string
  accuracyPercentage: number
  accuracyTrendText?: string
  recommendedSetId: string
  estimatedTimeMinutes: number
  recentAttempts?: PracticeAttempt[]
}

export interface AreaOfFocus {
  id: string
  title: string
  subtitle: string
  subject: string
  topic: string
  reasoning: string
  actionLabel: string
  actionRoute: string
  priority: 'high' | 'medium' | 'low'
  type: 'improvement' | 'mastery' | 'practice_gap'
}

export interface StudentDashboardData {
  student: StudentProfile
  streak: LearningStreak
  progress: SystemProgress
  todayLesson: Lesson
  recommendedLessons: Lesson[]
  practice: QuestionPracticeSummary
  areaOfFocus: AreaOfFocus
}

export type DashboardViewState = 'success' | 'loading' | 'empty' | 'error'
