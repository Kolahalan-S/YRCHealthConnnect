import { useState, useEffect, useCallback } from 'react';
import type { ProgressState } from '../types';

const STORAGE_KEY = 'yrc_progress';

const defaultProgress: ProgressState = {
  visitedTopics: [],
  completedQuiz: false,
  quizScore: 0,
  totalQuestions: 0,
  habitChecked: [],
  lastUpdated: new Date().toISOString(),
};

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultProgress;
    } catch {
      return defaultProgress;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // sessionStorage unavailable — degrade gracefully
    }
  }, [progress]);

  const markTopicVisited = useCallback((topicId: string) => {
    setProgress((prev) => ({
      ...prev,
      visitedTopics: prev.visitedTopics.includes(topicId)
        ? prev.visitedTopics
        : [...prev.visitedTopics, topicId],
      lastUpdated: new Date().toISOString(),
    }));
  }, []);

  const saveQuizResult = useCallback((score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      completedQuiz: true,
      quizScore: Math.max(prev.quizScore, score),
      totalQuestions: total,
      lastUpdated: new Date().toISOString(),
    }));
  }, []);

  const toggleHabit = useCallback((habitId: string) => {
    setProgress((prev) => ({
      ...prev,
      habitChecked: prev.habitChecked.includes(habitId)
        ? prev.habitChecked.filter((id) => id !== habitId)
        : [...prev.habitChecked, habitId],
      lastUpdated: new Date().toISOString(),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress({ ...defaultProgress, lastUpdated: new Date().toISOString() });
  }, []);

  const topicsCompleted = progress.visitedTopics.length;
  const totalTopics = 7;
  const completionPercent = Math.round((topicsCompleted / totalTopics) * 100);
  const habitsCompleted = progress.habitChecked.length;

  return {
    progress,
    markTopicVisited,
    saveQuizResult,
    toggleHabit,
    resetProgress,
    topicsCompleted,
    totalTopics,
    completionPercent,
    habitsCompleted,
  };
}
