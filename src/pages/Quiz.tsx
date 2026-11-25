import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, 
  Clock, 
  CheckCircle2, 
  Layers, 
  RotateCcw,
  AlertTriangle,
  Shuffle
} from 'lucide-react';
import { Question } from '../data/questions';
import { useQuiz } from '../hooks/useQuiz';
import { QuestionCard } from '../components/QuestionCard';
import { Results } from './Results';
import { QuizHistoryEntry, formatTime, randomizeQuizQuestions } from '../utils/quizHelpers';

interface QuizProps {
  topicId: string;
  topicTitle: string;
  questions: Question[];
  onExit: () => void;
  onRecordResult: (result: QuizHistoryEntry) => void;
  onRetake: () => void;
}

export const Quiz: React.FC<QuizProps> = ({
  topicId,
  topicTitle,
  questions,
  onExit,
  onRecordResult,
  onRetake,
}) => {
  const [retakeCount, setRetakeCount] = useState(0);

  // Randomize question sequence AND each question's option positions every time the section opens or retakes
  const randomizedQuestions = useMemo(() => {
    return randomizeQuizQuestions(questions);
  }, [questions, retakeCount]);

  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const {
    currentIndex,
    currentQuestion,
    currentAnswer,
    answers,
    totalQuestions,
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
  } = useQuiz(topicId, topicTitle, randomizedQuestions, onRecordResult);

  // If quiz is finished, render Results view
  if (isFinished && finalResult) {
    return (
      <Results
        result={finalResult}
        questions={randomizedQuestions}
        userAnswers={answers}
        onRetake={() => {
          setRetakeCount(prev => prev + 1);
          restartQuiz();
          onRetake();
        }}
        onReturnToTopics={onExit}
      />
    );
  }

  if (!currentQuestion) {
    return (
      <div className="text-center py-20 space-y-4">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
        <h2 className="text-xl font-bold text-charcoal-900">No questions available in this module</h2>
        <button
          onClick={onExit}
          className="px-5 py-2.5 rounded-xl bg-charcoal-900 text-white text-sm font-medium hover:bg-black"
        >
          Return to Topics
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between bg-white px-4 py-3 rounded-2xl border border-charcoal-200">
        <button
          onClick={() => setShowExitConfirm(true)}
          className="flex items-center space-x-1.5 text-xs sm:text-sm font-medium text-charcoal-600 hover:text-charcoal-950 px-2.5 py-1.5 rounded-lg hover:bg-charcoal-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Quiz</span>
        </button>

        {/* Live Elapsed Time & Random Badge */}
        <div className="flex items-center space-x-2">
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-charcoal-600 bg-charcoal-100 px-2 py-1 rounded-lg">
            <Shuffle className="w-3 h-3 text-charcoal-500" />
            <span>Randomized</span>
          </span>
          <div className="flex items-center space-x-2 text-xs sm:text-sm font-semibold text-charcoal-800 bg-charcoal-50 px-3 py-1.5 rounded-xl border border-charcoal-200">
            <Clock className="w-4 h-4 text-charcoal-500" />
            <span>{formatTime(timeSpentSeconds)}</span>
          </div>
        </div>

        {/* Answered progress tracker */}
        <div className="flex items-center space-x-1 text-xs text-charcoal-500 font-medium">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{totalAnswered} of {totalQuestions} answered</span>
        </div>
      </div>

      {/* Main Question Card */}
      <QuestionCard
        question={currentQuestion}
        topicTitle={topicTitle}
        currentIndex={currentIndex}
        totalQuestions={totalQuestions}
        answerState={currentAnswer}
        onSelectOption={selectOption}
        onSubmitAnswer={submitAnswer}
        onNext={nextQuestion}
        onPrevious={previousQuestion}
        isLastQuestion={currentIndex === totalQuestions - 1}
      />

      {/* Question Quick Jump Grid Navigator */}
      <div className="bg-white rounded-2xl border border-charcoal-200 p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3 text-xs text-charcoal-500 font-medium">
          <span>Question Navigator</span>
          <div className="flex items-center space-x-3 text-[11px]">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Correct
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> Incorrect
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-charcoal-900 inline-block" /> Current
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-1">
          {randomizedQuestions.map((_, idx) => {
            const ans = answers[idx];
            const isCurrent = idx === currentIndex;

            let btnStyle = 'bg-charcoal-50 text-charcoal-600 border-charcoal-200 hover:bg-charcoal-100';
            if (isCurrent) {
              btnStyle = 'bg-charcoal-900 text-white font-bold ring-2 ring-charcoal-900 ring-offset-1 border-charcoal-900';
            } else if (ans?.isSubmitted) {
              btnStyle = ans.isCorrect
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300 font-semibold'
                : 'bg-rose-50 text-rose-700 border-rose-300 font-semibold';
            } else if (ans?.selectedOptionId) {
              btnStyle = 'bg-charcoal-200 text-charcoal-900 font-medium';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => goToQuestion(idx)}
                className={`w-8 h-8 rounded-lg text-xs border flex items-center justify-center transition-all ${btnStyle}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full space-y-4 border border-charcoal-200">
            <h3 className="text-lg font-bold text-charcoal-950">Exit Current Quiz?</h3>
            <p className="text-xs sm:text-sm text-charcoal-500 leading-relaxed">
              Your progress in this specific session will be discarded. Are you sure you want to return to the topics?
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="flex-1 py-2.5 rounded-xl border border-charcoal-200 text-charcoal-700 font-medium text-xs sm:text-sm hover:bg-charcoal-50"
              >
                Continue Quiz
              </button>
              <button
                type="button"
                onClick={onExit}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 text-white font-medium text-xs sm:text-sm hover:bg-rose-700"
              >
                Exit Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

