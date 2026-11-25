import React, { useState } from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  BookMarked, 
  Eye, 
  ArrowLeft, 
  Check, 
  X,
  Filter
} from 'lucide-react';
import { Question } from '../data/questions';
import { QuizHistoryEntry } from '../utils/quizHelpers';
import { ResultsCard } from '../components/ResultsCard';
import { AnswerState } from '../hooks/useQuiz';

interface ResultsProps {
  result: QuizHistoryEntry;
  questions: Question[];
  userAnswers: Record<number, AnswerState>;
  onRetake: () => void;
  onReturnToTopics: () => void;
}

export const Results: React.FC<ResultsProps> = ({
  result,
  questions,
  userAnswers,
  onRetake,
  onReturnToTopics,
}) => {
  const [filterMode, setFilterMode] = useState<'all' | 'mistakes' | 'correct'>('all');
  const [showDetailedBreakdown, setShowDetailedBreakdown] = useState(true);

  const displayedQuestions = questions.map((q, idx) => ({
    question: q,
    answer: userAnswers[idx],
    index: idx
  })).filter(item => {
    if (filterMode === 'mistakes') return !item.answer?.isCorrect;
    if (filterMode === 'correct') return item.answer?.isCorrect;
    return true;
  });

  return (
    <div className="space-y-10 max-w-4xl mx-auto pb-12">
      {/* Top Results Card */}
      <ResultsCard
        result={result}
        onRetake={onRetake}
        onReviewMistakes={() => {
          setFilterMode('mistakes');
          setShowDetailedBreakdown(true);
        }}
        onReturnToTopics={onReturnToTopics}
      />

      {/* Question by Question Detailed Breakdown */}
      {showDetailedBreakdown && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold text-charcoal-950">
                Detailed Answer Review
              </h3>
              <p className="text-xs text-charcoal-500">
                Review each question alongside official book solutions and page citations.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center space-x-2 text-xs font-medium">
              <button
                onClick={() => setFilterMode('all')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  filterMode === 'all'
                    ? 'bg-charcoal-900 text-white font-semibold'
                    : 'bg-charcoal-100 text-charcoal-600 hover:bg-charcoal-200'
                }`}
              >
                All ({questions.length})
              </button>
              <button
                onClick={() => setFilterMode('mistakes')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  filterMode === 'mistakes'
                    ? 'bg-rose-600 text-white font-semibold'
                    : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                }`}
              >
                Mistakes ({result.incorrectAnswers})
              </button>
              <button
                onClick={() => setFilterMode('correct')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  filterMode === 'correct'
                    ? 'bg-emerald-600 text-white font-semibold'
                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                }`}
              >
                Correct ({result.correctAnswers})
              </button>
            </div>
          </div>

          {/* Questions review list */}
          <div className="space-y-4">
            {displayedQuestions.map(({ question, answer, index }) => {
              const isCorrect = answer?.isCorrect;

              return (
                <div
                  key={question.id}
                  className={`p-6 rounded-2xl bg-white border transition-all ${
                    isCorrect
                      ? 'border-charcoal-200'
                      : 'border-rose-300 ring-1 ring-rose-200/50 bg-rose-50/20'
                  }`}
                >
                  {/* Question header */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="w-6 h-6 rounded-lg bg-charcoal-100 text-charcoal-800 text-xs font-bold flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-xs text-charcoal-500 font-medium flex items-center gap-1">
                        <BookMarked className="w-3.5 h-3.5" />
                        Book Page {question.page}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span>Correct</span>
                        </>
                      ) : (
                        <>
                          <X className="w-3 h-3 text-rose-600" />
                          <span>Mistake</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Question text */}
                  <h4 className="font-semibold text-charcoal-900 text-sm sm:text-base mb-3 leading-snug">
                    {question.question}
                  </h4>

                  {/* Image if present */}
                  {question.image && (
                    <div className="my-3 p-3 bg-charcoal-50 rounded-xl border border-charcoal-200 inline-block max-w-sm">
                      <img
                        src={question.image}
                        alt="Question illustration"
                        className="max-h-36 object-contain rounded"
                      />
                    </div>
                  )}

                  {/* Options review */}
                  <div className="space-y-2 mt-4">
                    {question.options.map(opt => {
                      const isUserSelected = answer?.selectedOptionId === opt.id;
                      const isCorrectAnswer = opt.id === question.correctAnswer;

                      let optStyle = 'border-charcoal-100 bg-charcoal-50/50 text-charcoal-600';
                      let badgeStyle = 'bg-charcoal-200 text-charcoal-700';

                      if (isCorrectAnswer) {
                        optStyle = 'border-emerald-300 bg-emerald-50/80 text-emerald-950 font-medium';
                        badgeStyle = 'bg-emerald-600 text-white';
                      } else if (isUserSelected && !isCorrectAnswer) {
                        optStyle = 'border-rose-300 bg-rose-50/80 text-rose-950';
                        badgeStyle = 'bg-rose-600 text-white';
                      }

                      return (
                        <div
                          key={opt.id}
                          className={`p-3 rounded-xl border flex items-center justify-between text-xs sm:text-sm ${optStyle}`}
                        >
                          <div className="flex items-center space-x-2.5">
                            <span className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold shrink-0 ${badgeStyle}`}>
                              {opt.id}
                            </span>
                            <span>{opt.text}</span>
                          </div>

                          <div className="shrink-0 text-xs font-medium ml-2">
                            {isCorrectAnswer && (
                              <span className="text-emerald-700 font-semibold">✓ Correct Option</span>
                            )}
                            {isUserSelected && !isCorrectAnswer && (
                              <span className="text-rose-600 font-semibold">✗ Your Choice</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Solution Explanation */}
                  <div className="mt-4 p-3.5 rounded-xl bg-charcoal-50 border border-charcoal-200/80 text-xs text-charcoal-700 leading-relaxed">
                    <strong className="font-semibold text-charcoal-900 block mb-0.5">
                      Book Explanation:
                    </strong>
                    {question.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

