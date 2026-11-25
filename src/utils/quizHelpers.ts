import type { Question } from '../data/questions';

export interface SavedQuestionAttempt {
  questionId: string;
  selectedAnswer: "A" | "B" | "C" | "D";
  isCorrect: boolean;
  timestamp: number;
}

export interface TopicProgress {
  topicId: string;
  completedQuestionIds: string[];
  correctQuestionIds: string[];
  lastPracticed?: number;
}

export interface QuizHistoryEntry {
  id: string;
  topicId: string;
  topicTitle: string;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  percentage: number;
  timeSpentSeconds: number;
  passed: boolean;
  completedAt: number;
  mistakes: {
    questionId: string;
    selectedAnswer: "A" | "B" | "C" | "D";
    correctAnswer: "A" | "B" | "C" | "D";
  }[];
}

export const PASS_THRESHOLD_PERCENT = 80;

/** Fisher-Yates shuffle — returns a new shuffled array, does not mutate. */
export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Shuffles the options of a question and remaps A/B/C/D IDs so the correctAnswer stays synchronized. */
export function shuffleQuestionWithOptions(question: Question): Question {
  const correctOption = question.options.find(o => o.id === question.correctAnswer);
  const correctText = correctOption ? correctOption.text : '';

  const shuffledRaw = shuffleArray(question.options);
  const letters: ("A" | "B" | "C" | "D")[] = ["A", "B", "C", "D"];

  let newCorrectAnswer: "A" | "B" | "C" | "D" = question.correctAnswer;
  const newOptions = shuffledRaw.map((opt, idx) => {
    const letter = letters[idx];
    if (opt.text === correctText) {
      newCorrectAnswer = letter;
    }
    return {
      id: letter,
      text: opt.text,
    };
  });

  return {
    ...question,
    options: newOptions,
    correctAnswer: newCorrectAnswer,
  };
}

/** Randomizes both question sequence AND each question's option positions. */
export function randomizeQuizQuestions(questions: Question[]): Question[] {
  const shuffledQuestions = shuffleArray(questions);
  return shuffledQuestions.map(q => shuffleQuestionWithOptions(q));
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function calculatePercentage(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

export function isPass(percentage: number, threshold = PASS_THRESHOLD_PERCENT): boolean {
  return percentage >= threshold;
}

