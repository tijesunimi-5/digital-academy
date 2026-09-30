import { StudentDashboardData, SystemProgress, Lesson } from '@/types/dashboard'

export const MOCK_DASHBOARD_DATA: StudentDashboardData = {
  student: {
    id: 'std_1092',
    firstName: 'Tijesunimi',
    lastName: 'Adeyemi',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    gradeOrCohort: 'Senior Secondary II • Physical Sciences',
    joinedDate: 'September 2025',
  },
  streak: {
    count: 12,
    unit: 'Day Learning Streak',
    isCompletedToday: true,
    lastActiveDate: new Date().toISOString(),
    weeklyHistory: [
      { day: 'Mon', active: true, date: '2026-09-22' },
      { day: 'Tue', active: true, date: '2026-09-23' },
      { day: 'Wed', active: true, date: '2026-09-24' },
      { day: 'Thu', active: true, date: '2026-09-25' },
      { day: 'Fri', active: true, date: '2026-09-26' },
      { day: 'Sat', active: true, date: '2026-09-27' },
      { day: 'Sun', active: true, date: '2026-09-28' },
    ],
  },
  progress: {
    overallPercentage: 64,
    headline: 'System Progress',
    supportingText: 'On track to complete mechanics curriculum this month',
    dimensions: [
      {
        id: 'video_watching',
        title: 'Video Watching',
        percentage: 78,
        completedItems: 42,
        totalItems: 54,
        unit: 'lessons watched',
        iconName: 'video',
      },
      {
        id: 'course_outline',
        title: 'Course Outline',
        percentage: 60,
        completedItems: 6,
        totalItems: 10,
        unit: 'modules completed',
        iconName: 'book-open',
      },
      {
        id: 'topic_outline',
        title: 'Topic Outline',
        percentage: 58,
        completedItems: 28,
        totalItems: 48,
        unit: 'topics mastered',
        iconName: 'layers',
      },
      {
        id: 'questions_practice',
        title: 'Question Practice',
        percentage: 65,
        completedItems: 340,
        totalItems: 520,
        unit: 'questions solved',
        iconName: 'help-circle',
      },
      {
        id: 'other_activities',
        title: 'Worksheets & Quizzes',
        percentage: 50,
        completedItems: 10,
        totalItems: 20,
        unit: 'activities done',
        iconName: 'file-text',
      },
    ],
  },
  todayLesson: {
    id: 'physics-projectile-motion',
    subject: 'PHYSICS',
    subjectBadgeColor: 'bg-blue-100 text-blue-900 border-blue-200',
    topic: 'Classical Mechanics & Kinematics',
    title: 'Understanding Projectile Motion',
    description: 'Learn how horizontal and vertical velocity vectors combine independently under gravitational acceleration.',
    durationMinutes: 18,
    thumbnailUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800',
    progressPercentage: 45,
    isWatched: false,
    instructorName: 'Dr. Evelyn Vance',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    highlights: [
      { id: 'h1', text: 'Understand horizontal and vertical velocity independence' },
      { id: 'h2', text: 'Calculate projectile range and trajectory equations' },
      { id: 'h3', text: 'Determine maximum height and time of flight' },
      { id: 'h4', text: 'Solve practical real-world physics examination problems' },
    ],
  },
  recommendedLessons: [
    {
      id: 'math-calculus-derivatives',
      subject: 'MATHEMATICS',
      subjectBadgeColor: 'bg-purple-100 text-purple-900 border-purple-200',
      topic: 'Differential Calculus',
      title: 'First Principles & Derivative Rules',
      description: 'Master rate of change and fundamental rules of differentiation with geometric interpretations.',
      durationMinutes: 22,
      thumbnailUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=500',
      progressPercentage: 15,
      isWatched: false,
      highlights: [
        { id: 'm1', text: 'Limits definition of slope' },
        { id: 'm2', text: 'Power rule & product rule applications' },
      ],
    },
    {
      id: 'chem-stoichiometry-moles',
      subject: 'CHEMISTRY',
      subjectBadgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-200',
      topic: 'Chemical Calculations',
      title: 'Molar Mass & Stoichiometry Equations',
      description: 'Step-by-step method to balance chemical equations and calculate reacting masses accurately.',
      durationMinutes: 16,
      thumbnailUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=500',
      progressPercentage: 80,
      isWatched: false,
      highlights: [
        { id: 'c1', text: 'Avogadro number conversions' },
        { id: 'c2', text: 'Limiting reagent calculations' },
      ],
    },
    {
      id: 'bio-cellular-respiration',
      subject: 'BIOLOGY',
      subjectBadgeColor: 'bg-amber-100 text-amber-900 border-amber-200',
      topic: 'Cell Biology & Energetics',
      title: 'ATP Synthesis & Glycolysis Pathway',
      description: 'Explore mitochondrial energy transformation pathways and aerobic vs anaerobic respiration.',
      durationMinutes: 20,
      thumbnailUrl: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=500',
      progressPercentage: 0,
      isWatched: false,
      highlights: [
        { id: 'b1', text: 'Mitochondria membrane structures' },
        { id: 'b2', text: 'Electron transport chain mechanics' },
      ],
    },
  ],
  practice: {
    availableQuestionsCount: 145,
    completedQuestionsCount: 92,
    currentSubject: 'Physics',
    currentTopic: 'Projectile Motion & Vectors',
    accuracyPercentage: 84,
    recommendedSetId: 'quiz-physics-projectile-1',
    estimatedTimeMinutes: 12,
  },
  areaOfFocus: {
    id: 'focus-kinematics-mechanics',
    title: 'Focus on Mechanics',
    subtitle: 'Kinematics & Vector Equations',
    subject: 'Physics',
    topic: 'Projectile Motion',
    reasoning: "You've been improving rapidly in general kinematics. Practicing 10 targeted projectile motion questions will consolidate your understanding before Friday's assessment.",
    actionLabel: 'Solve Projectile Motion Quiz',
    actionRoute: '/student/practice?topic=projectile-motion',
    priority: 'high',
    type: 'improvement',
  },
}

export const EMPTY_DASHBOARD_DATA: StudentDashboardData = {
  student: {
    id: 'std_new',
    firstName: 'Student',
    lastName: '',
    joinedDate: 'Today',
  },
  streak: {
    count: 0,
    unit: 'Day Learning Streak',
    isCompletedToday: false,
    lastActiveDate: '',
    weeklyHistory: [],
  },
  progress: {
    overallPercentage: 0,
    headline: 'System Progress',
    supportingText: 'Start watching your first lesson to activate progress tracking',
    dimensions: [],
  },
  todayLesson: {
    id: '',
    subject: '',
    topic: '',
    title: 'No lesson assigned today',
    description: 'Check back later or browse available courses.',
    durationMinutes: 0,
    thumbnailUrl: '',
    highlights: [],
  },
  recommendedLessons: [],
  practice: {
    availableQuestionsCount: 0,
    completedQuestionsCount: 0,
    currentSubject: 'None',
    currentTopic: 'None',
    accuracyPercentage: 0,
    recommendedSetId: '',
    estimatedTimeMinutes: 0,
  },
  areaOfFocus: {
    id: '',
    title: 'No focus alert yet',
    subtitle: 'Complete activities to generate focus insights',
    subject: '',
    topic: '',
    reasoning: 'As you watch videos and answer practice questions, personalized focus recommendations will appear here.',
    actionLabel: 'Browse Courses',
    actionRoute: '/student/learn',
    priority: 'low',
    type: 'practice_gap',
  },
}

export async function fetchStudentDashboardData(
  overrideState?: 'success' | 'empty' | 'error'
): Promise<StudentDashboardData> {
  // Simulate network latency (250ms)
  await new Promise((resolve) => setTimeout(resolve, 250))

  if (overrideState === 'error') {
    throw new Error('Failed to fetch student dashboard data from server. Please try again.')
  }

  if (overrideState === 'empty') {
    return EMPTY_DASHBOARD_DATA
  }

  return MOCK_DASHBOARD_DATA
}
