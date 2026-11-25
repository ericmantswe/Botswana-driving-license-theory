import { useState, useEffect } from 'react';
import { TOPICS } from '../data/topics';
import { QUESTIONS, Question } from '../data/questions';
import { QuizHistoryEntry, calculatePercentage } from '../utils/quizHelpers';

const PROGRESS_STORAGE_KEY = 'driving_theory_topic_progress_v1';
const HISTORY_STORAGE_KEY = 'driving_theory_quiz_history_v1';
const MISTAKES_STORAGE_KEY = 'driving_theory_mistakes_bank_v1';

export interface UserTopicStats {
  topicId: string;
  totalQuestions: number;
  completedQuestions: number;
  correctQuestions: number;
  accuracyPercentage: number;
  completionPercentage: number;
}

export function useProgress() {
  // Map of topicId -> { completedIds: string[], correctIds: string[] }
  const [topicProgress, setTopicProgress] = useState<Record<string, { completed: string[]; correct: string[] }>>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [quizHistory, setQuizHistory] = useState<QuizHistoryEntry[]>(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Array of mistake question IDs
  const [mistakeQuestionIds, setMistakeQuestionIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(MISTAKES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(topicProgress));
    } catch (e) {
      console.error('Failed to save progress to localStorage', e);
    }
  }, [topicProgress]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(quizHistory));
    } catch (e) {
      console.error('Failed to save quiz history', e);
    }
  }, [quizHistory]);

  useEffect(() => {
    try {
      localStorage.setItem(MISTAKES_STORAGE_KEY, JSON.stringify(mistakeQuestionIds));
    } catch (e) {
      console.error('Failed to save mistakes', e);
    }
  }, [mistakeQuestionIds]);

  // Record completed quiz
  const recordQuizResult = (entry: QuizHistoryEntry) => {
    setQuizHistory(prev => [entry, ...prev]);

    // Update topic progress
    setTopicProgress(prev => {
      const current = prev[entry.topicId] || { completed: [], correct: [] };
      const newCompleted = new Set(current.completed);
      const newCorrect = new Set(current.correct);

      // Find questions in this quiz
      const quizQuestions = QUESTIONS.filter(q => q.topicId === entry.topicId || entry.topicId === 'official-exam');
      quizQuestions.forEach(q => {
        // Was it in mistakes?
        const wasMistake = entry.mistakes.some(m => m.questionId === q.id);
        newCompleted.add(q.id);
        if (wasMistake) {
          newCorrect.delete(q.id);
        } else {
          newCorrect.add(q.id);
        }
      });

      return {
        ...prev,
        [entry.topicId]: {
          completed: Array.from(newCompleted),
          correct: Array.from(newCorrect),
        }
      };
    });

    // Update mistake bank
    setMistakeQuestionIds(prev => {
      const set = new Set(prev);
      // Add new mistakes
      entry.mistakes.forEach(m => set.add(m.questionId));
      return Array.from(set);
    });
  };

  // Remove a question from mistake bank when answered correctly during review
  const resolveMistake = (questionId: string) => {
    setMistakeQuestionIds(prev => prev.filter(id => id !== questionId));
  };

  // Get stats for a specific topic
  const getTopicStats = (topicId: string): UserTopicStats => {
    const topic = TOPICS.find(t => t.id === topicId);
    const totalQuestions = topic ? topic.questionCount : 0;
    const progress = topicProgress[topicId] || { completed: [], correct: [] };
    const completedCount = Math.min(progress.completed.length, totalQuestions);
    const correctCount = Math.min(progress.correct.length, totalQuestions);
    const accuracy = completedCount > 0 ? calculatePercentage(correctCount, completedCount) : 0;
    const completion = totalQuestions > 0 ? calculatePercentage(completedCount, totalQuestions) : 0;

    return {
      topicId,
      totalQuestions,
      completedQuestions: completedCount,
      correctQuestions: correctCount,
      accuracyPercentage: accuracy,
      completionPercentage: completion,
    };
  };

  // Calculate global summary stats
  const totalQuestionsInBank = QUESTIONS.length;
  const allCompletedIds = new Set(Object.values(topicProgress).flatMap(p => p.completed));
  const allCorrectIds = new Set(Object.values(topicProgress).flatMap(p => p.correct));
  
  const totalCompleted = allCompletedIds.size;
  const totalCorrect = allCorrectIds.size;
  const overallAccuracy = totalCompleted > 0 ? calculatePercentage(totalCorrect, totalCompleted) : 0;
  const overallProgress = totalQuestionsInBank > 0 ? calculatePercentage(totalCompleted, totalQuestionsInBank) : 0;
  
  const quizzesTaken = quizHistory.length;
  const quizzesPassed = quizHistory.filter(q => q.passed).length;
  const passRate = quizzesTaken > 0 ? calculatePercentage(quizzesPassed, quizzesTaken) : 0;

  // Mistake questions
  const mistakeQuestions: Question[] = mistakeQuestionIds
    .map(id => QUESTIONS.find(q => q.id === id))
    .filter((q): q is Question => q !== undefined);

  // Clear progress (reset)
  const resetAllProgress = () => {
    setTopicProgress({});
    setQuizHistory([]);
    setMistakeQuestionIds([]);
    localStorage.removeItem(PROGRESS_STORAGE_KEY);
    localStorage.removeItem(HISTORY_STORAGE_KEY);
    localStorage.removeItem(MISTAKES_STORAGE_KEY);
  };

  return {
    topicProgress,
    quizHistory,
    mistakeQuestionIds,
    mistakeQuestions,
    getTopicStats,
    recordQuizResult,
    resolveMistake,
    totalQuestionsInBank,
    totalCompleted,
    totalCorrect,
    overallAccuracy,
    overallProgress,
    quizzesTaken,
    quizzesPassed,
    passRate,
    resetAllProgress,
  };
}

