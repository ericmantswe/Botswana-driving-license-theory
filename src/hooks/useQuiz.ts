import { useState, useEffect, useRef } from 'react';
import { Question } from '../data/questions';
import { QuizHistoryEntry, calculatePercentage, isPass } from '../utils/quizHelpers';

export interface AnswerState {
  selectedOptionId: "A" | "B" | "C" | "D" | null;
  isSubmitted: boolean;
  isCorrect: boolean;
}

export function useQuiz(
  topicId: string,
  topicTitle: string,
  quizQuestions: Question[],
  onCompleteQuiz?: (result: QuizHistoryEntry) => void
) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, AnswerState>>({});
  const [timeSpentSeconds, setTimeSpentSeconds] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [finalResult, setFinalResult] = useState<QuizHistoryEntry | null>(null);

  // Timer
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isFinished && quizQuestions.length > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeSpentSeconds(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isFinished, quizQuestions.length]);

  const currentQuestion: Question | undefined = quizQuestions[currentIndex];
  const currentAnswer: AnswerState = answers[currentIndex] || {
    selectedOptionId: null,
    isSubmitted: false,
    isCorrect: false,
  };

  const selectOption = (optionId: "A" | "B" | "C" | "D") => {
    if (currentAnswer.isSubmitted) return; // Locked after submission
    setAnswers(prev => ({
      ...prev,
      [currentIndex]: {
        selectedOptionId: optionId,
        isSubmitted: false,
        isCorrect: false,
      }
    }));
  };

  const submitAnswer = () => {
    if (!currentQuestion || !currentAnswer.selectedOptionId || currentAnswer.isSubmitted) return;
    
    const isCorrect = currentAnswer.selectedOptionId === currentQuestion.correctAnswer;
    setAnswers(prev => ({
      ...prev,
      [currentIndex]: {
        ...prev[currentIndex],
        isSubmitted: true,
        isCorrect,
      }
    }));
  };

  const nextQuestion = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const previousQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const goToQuestion = (index: number) => {
    if (index >= 0 && index < quizQuestions.length) {
      setCurrentIndex(index);
    }
  };

  const finishQuiz = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsFinished(true);

    let correctCount = 0;
    const mistakes: {
      questionId: string;
      selectedAnswer: "A" | "B" | "C" | "D";
      correctAnswer: "A" | "B" | "C" | "D";
    }[] = [];

    quizQuestions.forEach((q, idx) => {
      const ans = answers[idx];
      if (ans && ans.isSubmitted && ans.isCorrect) {
        correctCount++;
      } else {
        mistakes.push({
          questionId: q.id,
          selectedAnswer: ans?.selectedOptionId || ("A" as const),
          correctAnswer: q.correctAnswer,
        });
      }
    });

    const total = quizQuestions.length;
    const percentage = calculatePercentage(correctCount, total);
    const passed = isPass(percentage);

    const result: QuizHistoryEntry = {
      id: `quiz_${Date.now()}`,
      topicId,
      topicTitle,
      totalQuestions: total,
      correctAnswers: correctCount,
      incorrectAnswers: total - correctCount,
      percentage,
      timeSpentSeconds,
      passed,
      completedAt: Date.now(),
      mistakes,
    };

    setFinalResult(result);
    if (onCompleteQuiz) {
      onCompleteQuiz(result);
    }
  };

  const restartQuiz = () => {
    setCurrentIndex(0);
    setAnswers({});
    setTimeSpentSeconds(0);
    setIsFinished(false);
    setFinalResult(null);
  };

  const totalAnswered = Object.values(answers).filter(a => a.isSubmitted).length;

  return {
    currentIndex,
    currentQuestion,
    currentAnswer,
    answers,
    totalQuestions: quizQuestions.length,
    totalAnswered,
    timeSpentSeconds,
    isFinished,
    finalResult,
    selectOption,
    submitAnswer,
    nextQuestion,
    previousQuestion,
    goToQuestion,
    finishQuiz,
    restartQuiz,
  };
}

