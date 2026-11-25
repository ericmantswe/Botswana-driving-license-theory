import React from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  RotateCcw, 
  AlertCircle, 
  Layers,
  Award,
  ShieldCheck,
  ShieldAlert
} from 'lucide-react';
import { QuizHistoryEntry, formatTime } from '../utils/quizHelpers';

interface ResultsCardProps {
  result: QuizHistoryEntry;
  onRetake: () => void;
  onReviewMistakes: () => void;
  onReturnToTopics: () => void;
}

export const ResultsCard: React.FC<ResultsCardProps> = ({
  result,
  onRetake,
  onReviewMistakes,
  onReturnToTopics,
}) => {
  const {
    topicTitle,
    totalQuestions,
    correctAnswers,
    incorrectAnswers,
    percentage,
    timeSpentSeconds,
    passed,
    mistakes,
  } = result;

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-charcoal-200 overflow-hidden p-6 sm:p-10 space-y-8">
      {/* Top Pass/Fail Status Banner */}
      <div className="text-center space-y-3">
        <div
          className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center ${
            passed
              ? 'bg-emerald-50 text-emerald-600 border border-emerald-200 ring-8 ring-emerald-50/50'
              : 'bg-rose-50 text-rose-600 border border-rose-200 ring-8 ring-rose-50/50'
          }`}
        >
          {passed ? (
            <ShieldCheck className="w-8 h-8" />
          ) : (
            <ShieldAlert className="w-8 h-8" />
          )}
        </div>

        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-charcoal-400">
            {topicTitle}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-charcoal-950 mt-1">
            {passed ? 'Quiz Passed!' : 'Need More Practice'}
          </h2>
          <p className="text-sm text-charcoal-500 mt-1">
            {passed
              ? 'Congratulations! You achieved the required passing score (80% or higher).'
              : 'The driving theory test requires at least 80% to pass. Review your mistakes below and try again.'}
          </p>
        </div>
      </div>

      {/* Main Score & Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 p-5 rounded-2xl bg-charcoal-50/80 border border-charcoal-200/80">
        {/* Score Percentage */}
        <div className="p-3 text-center rounded-xl bg-white border border-charcoal-100">
          <div className="flex items-center justify-center space-x-1 text-charcoal-400 mb-1">
            <Award className="w-3.5 h-3.5" />
            <span className="text-[11px] font-medium uppercase">Score</span>
          </div>
          <div
            className={`text-2xl font-bold tracking-tight ${
              passed ? 'text-emerald-600' : 'text-rose-600'
            }`}
          >
            {percentage}%
          </div>
        </div>

        {/* Correct Answers */}
        <div className="p-3 text-center rounded-xl bg-white border border-charcoal-100">
          <div className="flex items-center justify-center space-x-1 text-emerald-600 mb-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span className="text-[11px] font-medium uppercase text-charcoal-400">Correct</span>
          </div>
          <div className="text-2xl font-bold text-charcoal-900 tracking-tight">
            {correctAnswers}
            <span className="text-xs text-charcoal-400 font-normal"> / {totalQuestions}</span>
          </div>
        </div>

        {/* Incorrect Answers */}
        <div className="p-3 text-center rounded-xl bg-white border border-charcoal-100">
          <div className="flex items-center justify-center space-x-1 text-rose-500 mb-1">
            <XCircle className="w-3.5 h-3.5" />
            <span className="text-[11px] font-medium uppercase text-charcoal-400">Mistakes</span>
          </div>
          <div className="text-2xl font-bold text-charcoal-900 tracking-tight">
            {incorrectAnswers}
          </div>
        </div>

        {/* Time Spent */}
        <div className="p-3 text-center rounded-xl bg-white border border-charcoal-100">
          <div className="flex items-center justify-center space-x-1 text-blue-500 mb-1">
            <Clock className="w-3.5 h-3.5" />
            <span className="text-[11px] font-medium uppercase text-charcoal-400">Time</span>
          </div>
          <div className="text-2xl font-bold text-charcoal-900 tracking-tight">
            {formatTime(timeSpentSeconds)}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 pt-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onRetake}
            className="w-full py-3 px-4 rounded-xl bg-charcoal-900 text-white hover:bg-black font-medium text-sm flex items-center justify-center space-x-2 transition-all active:scale-[0.99]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Quiz</span>
          </button>

          {mistakes.length > 0 ? (
            <button
              type="button"
              onClick={onReviewMistakes}
              className="w-full py-3 px-4 rounded-xl bg-rose-50 text-rose-800 hover:bg-rose-100 border border-rose-200 font-medium text-sm flex items-center justify-center space-x-2 transition-all active:scale-[0.99]"
            >
              <AlertCircle className="w-4 h-4 text-rose-600" />
              <span>Review {mistakes.length} Mistakes</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onReturnToTopics}
              className="w-full py-3 px-4 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 font-medium text-sm flex items-center justify-center space-x-2 transition-all active:scale-[0.99]"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Perfect Score!</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onReturnToTopics}
          className="w-full py-2.5 px-4 rounded-xl text-charcoal-600 hover:text-charcoal-900 hover:bg-charcoal-100 font-medium text-sm flex items-center justify-center space-x-2 transition-colors"
        >
          <Layers className="w-4 h-4" />
          <span>Return to All Topics</span>
        </button>
      </div>
    </div>
  );
};

