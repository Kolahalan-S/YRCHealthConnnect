// TypeScript types for YRCHealthConnect

export interface MythFact {
  myth: string;
  fact: string;
  source?: string;
}

export interface HealthTopic {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  bgGradient: string;
  description: string;
  keyFacts: string[];
  riskFactors?: string[];
  symptoms?: string[];
  prevention: string[];
  mythsVsFacts: MythFact[];
  actionSteps: string[];
  emergencyNote?: string;
  sources: string[];
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source?: string;
}

export interface HabitItem {
  id: string;
  category: string;
  text: string;
  icon: string;
  tip?: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  type: 'official' | 'helpline' | 'educational' | 'tool';
  topicId?: string;
  country?: string;
  phone?: string;
}

export interface QuizState {
  currentQuestion: number;
  answers: (number | null)[];
  submitted: boolean[];
  completed: boolean;
  score: number;
  topicFilter: string | null;
}

export interface ProgressState {
  visitedTopics: string[];
  completedQuiz: boolean;
  quizScore: number;
  totalQuestions: number;
  habitChecked: string[];
  lastUpdated: string;
}
