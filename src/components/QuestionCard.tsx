import React from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle, 
  AlertTriangle, 
  BookMarked,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import { Question } from '../data/questions';
import { AnswerOption } from './AnswerOption';
import { ProgressBar } from './ProgressBar';
import { AnswerState } from '../hooks/useQuiz';

interface QuestionCardProps {
  question: Question;
  topicTitle: string;
  currentIndex: number;
  totalQuestions: number;
  answerState: AnswerState;
  onSelectOption: (optionId: "A" | "B" | "C" | "D") => void;
  onSubmitAnswer: () => void;
  onNext: () => void;
  onPrevious: () => void;
  isLastQuestion: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  topicTitle,
  currentIndex,
  totalQuestions,
  answerState,
  onSelectOption,
  onSubmitAnswer,
  onNext,
  onPrevious,
  isLastQuestion,
}) => {
  const { selectedOptionId, isSubmitted, isCorrect } = answerState;

  return (
    <div className="bg-white rounded-2xl border border-charcoal-200 overflow-hidden">
      {/* Top Header & Progress */}
      <div className="px-6 py-4 border-b border-charcoal-100 bg-charcoal-50/50">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-charcoal-100 text-charcoal-800">
              {topicTitle}
            </span>
            <span className="text-xs text-charcoal-500 flex items-center gap-1 font-medium">
              <BookMarked className="w-3.5 h-3.5" />
              Book Page {question.page}
            </span>
          </div>

          <span className="text-xs font-medium text-charcoal-500">
            Question <strong className="text-charcoal-900">{currentIndex + 1}</strong> of {totalQuestions}
          </span>
        </div>

        <ProgressBar current={currentIndex + 1} total={totalQuestions} />
      </div>

      {/* Main Question Content */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* Question Text */}
        <h2 className="text-lg sm:text-xl font-semibold text-charcoal-950 leading-snug tracking-tight">
          {question.question}
        </h2>

        {/* Original Book Illustration / Road Sign (if present) */}
        {question.image && (
          <div className="flex justify-center p-4 bg-charcoal-50 rounded-xl border border-charcoal-200">
            <img
              src={question.image}
              alt="Illustration from Driving Licence Theory manual"
              className="max-h-56 sm:max-h-64 object-contain rounded-lg"
              loading="lazy"
            />
          </div>
        )}

        {/* Options List */}
        <div className="space-y-3">
          {question.options.map((option) => (
            <AnswerOption
              key={option.id}
              option={option}
              isSelected={selectedOptionId === option.id}
              isSubmitted={isSubmitted}
              isCorrectOption={option.id === question.correctAnswer}
              onSelect={() => onSelectOption(option.id)}
            />
          ))}
        </div>

        {/* Submit Button (Before Submission) */}
        {!isSubmitted && (
          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onSubmitAnswer}
              disabled={!selectedOptionId}
              className={`px-6 py-2.5 rounded-xl font-medium text-sm transition-all flex items-center space-x-2 ${
                selectedOptionId
                  ? 'bg-charcoal-900 text-white hover:bg-black active:scale-[0.98]'
                  : 'bg-charcoal-100 text-charcoal-400 cursor-not-allowed'
              }`}
            >
              <span>Submit Answer</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Explanation & Solution Banner (After Submission) */}
        {isSubmitted && (
          <div
            className={`p-5 rounded-xl border text-sm transition-all duration-200 ${
              isCorrect
                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                : 'bg-rose-50/70 border-rose-300 text-rose-950'
            }`}
          >
            <div className="flex items-start space-x-3">
              {isCorrect ? (
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-sm">
                    {isCorrect ? 'Correct Answer' : `Incorrect Answer — Correct: Option ${question.correctAnswer}`}
                  </h4>
                  <span className="text-[11px] font-medium opacity-75">
                    Official Solution
                  </span>
                </div>
                <p className="leading-relaxed text-xs sm:text-sm opacity-90">
                  {question.explanation}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Navigation Bar */}
      <div className="px-6 py-4 bg-charcoal-50/70 border-t border-charcoal-200 flex items-center justify-between">
        <button
          type="button"
          onClick={onPrevious}
          disabled={currentIndex === 0}
          className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
            currentIndex === 0
              ? 'text-charcoal-300 cursor-not-allowed'
              : 'text-charcoal-700 hover:text-charcoal-950 hover:bg-charcoal-200/50'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        <div className="flex items-center space-x-2">
          {isSubmitted ? (
            <button
              type="button"
              onClick={onNext}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-charcoal-900 text-white hover:bg-black font-medium text-xs sm:text-sm transition-all active:scale-[0.98]"
            >
              <span>{isLastQuestion ? 'Finish & See Results' : 'Next Question'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <span className="text-xs text-charcoal-400 italic flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5" />
              Select an option to submit
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

