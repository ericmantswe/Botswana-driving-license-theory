import React, { useState } from 'react';
import { 
  AlertCircle, 
  CheckCircle2, 
  Play, 
  BookMarked, 
  Trash2, 
  Check, 
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { Question } from '../data/questions';

interface ReviewMistakesProps {
  mistakeQuestions: Question[];
  onStartMistakeQuiz: () => void;
  onResolveMistake: (questionId: string) => void;
  onReturnToDashboard: () => void;
}

export const ReviewMistakes: React.FC<ReviewMistakesProps> = ({
  mistakeQuestions,
  onStartMistakeQuiz,
  onResolveMistake,
  onReturnToDashboard,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (mistakeQuestions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16 px-4 space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-charcoal-950">Mistake Bank Clear!</h2>
        <p className="text-sm text-charcoal-500 max-w-md mx-auto leading-relaxed">
          You currently have zero recorded mistakes. As you take topic quizzes and examinations, any incorrect answers will automatically appear here for review.
        </p>
        <button
          onClick={onReturnToDashboard}
          className="mt-4 px-6 py-2.5 rounded-xl bg-charcoal-900 text-white font-medium text-sm hover:bg-black transition-colors"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white p-6 rounded-2xl border border-charcoal-200 gap-4">
        <div>
          <div className="flex items-center space-x-2 text-rose-600 text-xs font-semibold uppercase tracking-wider mb-1">
            <AlertCircle className="w-4 h-4" />
            <span>Targeted Learning</span>
          </div>
          <h1 className="text-2xl font-bold text-charcoal-950 tracking-tight">
            Review Mistakes ({mistakeQuestions.length})
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-500 mt-1">
            Re-practice questions you answered incorrectly to achieve a 100% pass rate.
          </p>
        </div>

        <button
          onClick={onStartMistakeQuiz}
          className="px-5 py-3 rounded-xl bg-rose-600 text-white font-semibold text-sm hover:bg-rose-700 transition-all flex items-center justify-center space-x-2 active:scale-[0.98]"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>Practise All {mistakeQuestions.length} Mistakes</span>
        </button>
      </div>

      {/* Mistake Questions List */}
      <div className="space-y-4">
        {mistakeQuestions.map((q, idx) => {
          const isExpanded = expandedId === q.id;

          return (
            <div
              key={q.id}
              className="bg-white rounded-2xl border border-charcoal-200 p-5 sm:p-6 transition-all space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center space-x-2">
                  <span className="w-7 h-7 rounded-lg bg-rose-50 text-rose-700 text-xs font-bold flex items-center justify-center shrink-0 border border-rose-200">
                    {idx + 1}
                  </span>
                  <span className="text-xs text-charcoal-500 font-medium flex items-center gap-1">
                    <BookMarked className="w-3.5 h-3.5" />
                    Book Page {q.page}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onResolveMistake(q.id)}
                  title="Mark as mastered (remove from mistakes)"
                  className="text-xs text-charcoal-400 hover:text-emerald-700 hover:bg-emerald-50 px-2.5 py-1 rounded-lg border border-charcoal-200 hover:border-emerald-200 transition-colors flex items-center space-x-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Mastered</span>
                </button>
              </div>

              {/* Question Text */}
              <h3 className="font-semibold text-charcoal-950 text-sm sm:text-base leading-snug">
                {q.question}
              </h3>

              {/* Image if present */}
              {q.image && (
                <div className="p-3 bg-charcoal-50 rounded-xl border border-charcoal-200 inline-block max-w-xs">
                  <img
                    src={q.image}
                    alt="Question visual"
                    className="max-h-36 object-contain rounded"
                  />
                </div>
              )}

              {/* Correct Answer Highlight */}
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs sm:text-sm text-emerald-950 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>Correct Answer ({q.correctAnswer}):</strong>{' '}
                  {q.options.find(o => o.id === q.correctAnswer)?.text}
                </span>
              </div>

              {/* Solution from the book */}
              <div className="p-3.5 rounded-xl bg-charcoal-50 border border-charcoal-200 text-xs text-charcoal-600 leading-relaxed">
                <strong className="text-charcoal-900 block mb-0.5">
                  Book Explanation:
                </strong>
                {q.explanation}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

