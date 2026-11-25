import React from 'react';
import { Check, X } from 'lucide-react';
import { QuestionOption } from '../data/questions';

interface AnswerOptionProps {
  option: QuestionOption;
  isSelected: boolean;
  isSubmitted: boolean;
  isCorrectOption: boolean;
  onSelect: () => void;
  disabled?: boolean;
}

export const AnswerOption: React.FC<AnswerOptionProps> = ({
  option,
  isSelected,
  isSubmitted,
  isCorrectOption,
  onSelect,
  disabled = false,
}) => {
  // Determine visual state
  let containerStyles = 'border-charcoal-200 bg-white hover:border-charcoal-300 hover:bg-charcoal-50/50 text-charcoal-800';
  let badgeStyles = 'bg-charcoal-100 text-charcoal-700 border-charcoal-200';
  let icon = null;

  if (isSubmitted) {
    if (isCorrectOption) {
      // Highlight correct answer in green
      containerStyles = 'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-medium ring-1 ring-emerald-500/20';
      badgeStyles = 'bg-emerald-600 text-white border-emerald-600';
      icon = <Check className="w-4 h-4 text-emerald-600 ml-auto shrink-0" />;
    } else if (isSelected && !isCorrectOption) {
      // Highlight selected wrong answer in red
      containerStyles = 'border-rose-400 bg-rose-50/70 text-rose-950 ring-1 ring-rose-400/20';
      badgeStyles = 'bg-rose-600 text-white border-rose-600';
      icon = <X className="w-4 h-4 text-rose-600 ml-auto shrink-0" />;
    } else {
      // Other unselected neutral options after submit
      containerStyles = 'border-charcoal-200/60 bg-white/50 text-charcoal-400 opacity-60';
      badgeStyles = 'bg-charcoal-50 text-charcoal-400 border-charcoal-200';
    }
  } else if (isSelected) {
    // Selected before submit
    containerStyles = 'border-charcoal-900 bg-charcoal-50/80 text-charcoal-950 ring-1 ring-charcoal-900';
    badgeStyles = 'bg-charcoal-900 text-white border-charcoal-900';
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled || isSubmitted}
      className={`w-full text-left p-4 rounded-xl border transition-all duration-150 flex items-start gap-3.5 ${containerStyles} ${
        disabled || isSubmitted ? 'cursor-default' : 'cursor-pointer active:scale-[0.995]'
      }`}
    >
      {/* Option Identifier Badge (A, B, C, D) */}
      <span
        className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-semibold shrink-0 border transition-colors ${badgeStyles}`}
      >
        {option.id}
      </span>

      {/* Option Text */}
      <span className="text-sm sm:text-base leading-relaxed pt-0.5 flex-1">
        {option.text}
      </span>

      {/* Status Icon Indicator (Check / X) */}
      {icon}
    </button>
  );
};

