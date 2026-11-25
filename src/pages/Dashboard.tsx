import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { 
  GraduationCap, 
  AlertTriangle, 
  CheckCircle2, 
  Award, 
  TrendingUp, 
  Clock, 
  ArrowRight, 
  Compass, 
  BookOpen, 
  ShieldCheck, 
  Zap
} from 'lucide-react';
import { TOPICS } from '../data/topics';
import { UserTopicStats } from '../hooks/useProgress';
import { TopicCard } from '../components/TopicCard';
import { QuizHistoryEntry, formatTime } from '../utils/quizHelpers';
import Plasma from '../components/Plasma';

interface DashboardProps {
  onStartQuiz: (topicId: string) => void;
  onOpenTopics: () => void;
  onOpenMistakes: () => void;
  onOpenRoadmap?: () => void;
  getTopicStats: (topicId: string) => UserTopicStats;
  totalCompleted: number;
  totalQuestionsInBank: number;
  overallAccuracy: number;
  quizzesTaken: number;
  quizzesPassed: number;
  passRate: number;
  mistakesCount: number;
  recentQuizzes: QuizHistoryEntry[];
}

export const Dashboard: React.FC<DashboardProps> = ({
  onStartQuiz,
  onOpenTopics,
  onOpenMistakes,
  onOpenRoadmap,
  getTopicStats,
  totalCompleted,
  totalQuestionsInBank,
  overallAccuracy,
  quizzesTaken,
  quizzesPassed,
  passRate,
  mistakesCount,
  recentQuizzes,
}) => {
  // Calculate overall exam readiness score (0 - 100%)
  const completionRatio = totalQuestionsInBank > 0 ? (totalCompleted / totalQuestionsInBank) : 0;
  const readinessScore = Math.round((completionRatio * 50) + ((overallAccuracy / 100) * 50));

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* =========================================================================
          HERO BANNER (Optimized 2-Column Responsive Layout)
      ========================================================================= */}
      <div className="relative pt-3 sm:pt-4">
        {/* Floating Botswana Flag over top-left corner */}
        <div className="absolute top-0 left-4 sm:left-6 md:left-8 z-30 pointer-events-none select-none">
          <img
            src="/vecteezy_botswana-flag-banner_58128797.png"
            alt="Botswana Flag"
            className="w-14 sm:w-16 md:w-20 h-auto object-contain bg-transparent border-0"
          />
        </div>

        <div className="relative rounded-3xl bg-[#2b2e36] text-white overflow-hidden border border-[#383d48]">
          {/* Interactive Plasma Background */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <Plasma
              color="#64748b"
              speed={0.7}
              direction="forward"
              scale={1.1}
              twist={0.7}
              wave={0.8}
              softness={0.6}
              shine={0.3}
              brightness={0.75}
              grain={0.02}
              quality={0.6}
              mouseInteractive={true}
              opacity={0.35}
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 p-6 sm:p-8 lg:p-10 pt-10 sm:pt-10">
            
            {/* Left Column: Headline & Action Buttons */}
            <div className="lg:col-span-7 space-y-6 text-center sm:text-left">
              {/* Title */}
              <h1 className="text-2xl sm:text-3xl xl:text-4xl font-bold tracking-tight text-white leading-tight">
                Master the Official Driving Licence Theory Test
              </h1>

              {/* Main Action Buttons - Centered on Mobile */}
              <div className="pt-1 flex flex-col sm:flex-row items-center sm:items-center justify-center sm:justify-start gap-3 w-full">
                <button
                  type="button"
                  onClick={() => onStartQuiz('official-exam')}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white text-charcoal-950 font-semibold text-sm hover:bg-charcoal-100 transition-all flex items-center justify-center space-x-2 active:scale-[0.98] cursor-pointer"
                >
                  <GraduationCap className="w-4 h-4 text-charcoal-900" />
                  <span>Take Official 75-Q Exam</span>
                </button>

                {onOpenRoadmap && (
                  <button
                    type="button"
                    onClick={onOpenRoadmap}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-all flex items-center justify-center space-x-2 border border-white/15 active:scale-[0.98] cursor-pointer"
                  >
                    <Compass className="w-4 h-4 text-emerald-300" />
                    <span>4-Step Study Roadmap</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: Lottie Animation */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-[280px] sm:max-w-[320px] aspect-square flex items-center justify-center">
              {/* Lottie Animation — Inverted to crisp pure white */}
              <div 
                className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none select-none"
                style={{ filter: 'brightness(0) invert(1)' }}
              >
                <DotLottieReact
                  src="https://lottie.host/f1970172-cd75-45d8-81d8-2b436ea597d9/SPyjgwpLH6.lottie"
                  loop
                  autoplay
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'contain',
                    filter: 'brightness(0) invert(1)' 
                  }}
                />
              </div>
            </div>
          </div>

        </div>

        {/* Decorative corner accent */}
        <div className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full bg-white/[0.02] pointer-events-none" />
      </div>
      </div>

      {/* =========================================================================
          GLOBAL PROGRESS METRICS (4 Clean Cards)
      ========================================================================= */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Completed Questions */}
        <div className="bg-white p-5 rounded-2xl border border-charcoal-200 hover:border-charcoal-300 transition-all">
          <div className="flex items-center justify-between text-charcoal-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">Completed</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-charcoal-950 tracking-tight">
            {totalCompleted}
            <span className="text-xs text-charcoal-400 font-normal ml-1.5">/ {totalQuestionsInBank}</span>
          </div>
          <div className="mt-2.5">
            <div className="w-full bg-charcoal-100 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${totalQuestionsInBank > 0 ? (totalCompleted / totalQuestionsInBank) * 100 : 0}%` }}
              />
            </div>
            <p className="text-[11px] text-charcoal-500 mt-1.5">Unique questions answered</p>
          </div>
        </div>

        {/* Card 2: Overall Accuracy */}
        <div className="bg-white p-5 rounded-2xl border border-charcoal-200 hover:border-charcoal-300 transition-all">
          <div className="flex items-center justify-between text-charcoal-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">Accuracy</span>
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-charcoal-950 tracking-tight">
            {overallAccuracy}%
          </div>
          <div className="mt-2.5">
            <div className="w-full bg-charcoal-100 h-1.5 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  overallAccuracy >= 80 ? 'bg-emerald-600' : overallAccuracy > 0 ? 'bg-blue-600' : 'bg-charcoal-300'
                }`}
                style={{ width: `${Math.min(overallAccuracy, 100)}%` }}
              />
            </div>
            <p className="text-[11px] text-charcoal-500 mt-1.5">Passing benchmark is 80%</p>
          </div>
        </div>

        {/* Card 3: Pass Rate */}
        <div className="bg-white p-5 rounded-2xl border border-charcoal-200 hover:border-charcoal-300 transition-all">
          <div className="flex items-center justify-between text-charcoal-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">Pass Rate</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-charcoal-950 tracking-tight">
            {quizzesTaken > 0 ? `${passRate}%` : "—"}
          </div>
          <div className="mt-2.5">
            <p className="text-[11px] text-charcoal-500">
              {quizzesTaken > 0 ? `${quizzesPassed} of ${quizzesTaken} tests passed` : 'No mock tests completed yet'}
            </p>
            <p className="text-[10px] text-charcoal-400 mt-0.5">80% or 60/75 correct to pass</p>
          </div>
        </div>

        {/* Card 4: Mistake Bank */}
        <div
          onClick={mistakesCount > 0 ? onOpenMistakes : undefined}
          className={`p-5 rounded-2xl border transition-all ${
            mistakesCount > 0
              ? 'bg-rose-50/50 border-rose-200 hover:border-rose-300 cursor-pointer'
              : 'bg-white border-charcoal-200'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">Mistake Bank</span>
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
              mistakesCount > 0 ? 'bg-rose-100 text-rose-600' : 'bg-charcoal-100 text-charcoal-500'
            }`}>
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className={`text-2xl sm:text-3xl font-bold tracking-tight ${
            mistakesCount > 0 ? 'text-rose-600' : 'text-charcoal-950'
          }`}>
            {mistakesCount}
          </div>
          <div className="mt-2.5">
            <p className={`text-[11px] ${mistakesCount > 0 ? 'text-rose-600 font-medium' : 'text-charcoal-500'}`}>
              {mistakesCount > 0 ? 'Click to review & retake' : 'No unresolved mistakes'}
            </p>
            <p className="text-[10px] text-charcoal-400 mt-0.5">Auto-saved to browser</p>
          </div>
        </div>

      </div>

      {/* =========================================================================
          EXAM READINESS SCORE METER
      ========================================================================= */}
      <div className="bg-white rounded-2xl border border-charcoal-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Zap className="w-4 h-4 text-amber-500" />
            <h3 className="text-sm font-bold text-charcoal-950">Official Theory Exam Readiness</h3>
          </div>
          <p className="text-xs text-charcoal-500">
            Calculated from completed question volume and overall scoring accuracy.
          </p>
        </div>

        <div className="flex items-center space-x-4 sm:min-w-[240px]">
          <div className="flex-1">
            <div className="flex justify-between text-xs font-semibold text-charcoal-800 mb-1">
              <span>{readinessScore >= 80 ? 'Exam Ready' : readinessScore >= 40 ? 'In Progress' : 'Getting Started'}</span>
              <span>{readinessScore}%</span>
            </div>
            <div className="w-full bg-charcoal-100 h-2 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  readinessScore >= 80 ? 'bg-emerald-600' : readinessScore >= 40 ? 'bg-amber-500' : 'bg-charcoal-400'
                }`}
                style={{ width: `${Math.min(readinessScore, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          FEATURED STUDY MODULES
      ========================================================================= */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-charcoal-950">
              Featured Study Modules
            </h2>
            <p className="text-xs text-charcoal-500">
              Start with key road signs, priority scenarios, or the official final examination.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenTopics}
            className="text-xs sm:text-sm font-semibold text-charcoal-800 hover:text-black flex items-center space-x-1 cursor-pointer"
          >
            <span>View All 14 Topics</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOPICS.filter(t => t.id === 'official-exam' || t.id === 'road-signs' || t.id === 'priority-right-of-way').map(topic => (
            <TopicCard
              key={topic.id}
              topic={topic}
              stats={getTopicStats(topic.id)}
              onStartQuiz={onStartQuiz}
            />
          ))}
        </div>
      </div>

      {/* =========================================================================
          RECENT QUIZ ACTIVITY HISTORY
      ========================================================================= */}
      {recentQuizzes.length > 0 && (
        <div className="bg-white rounded-2xl border border-charcoal-200 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-charcoal-950 text-base">
              Recent Quiz History
            </h3>
            <span className="text-xs text-charcoal-400">
              Saved automatically to browser
            </span>
          </div>

          <div className="divide-y divide-charcoal-100">
            {recentQuizzes.slice(0, 5).map(quiz => (
              <div key={quiz.id} className="py-3 flex items-center justify-between text-sm">
                <div>
                  <h4 className="font-medium text-charcoal-900">{quiz.topicTitle}</h4>
                  <div className="flex items-center space-x-3 text-xs text-charcoal-400 mt-0.5">
                    <span>{new Date(quiz.completedAt).toLocaleDateString()}</span>
                    <span>{"\u2022"}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatTime(quiz.timeSpentSeconds)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${
                      quiz.passed
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}
                  >
                    {quiz.percentage}% {quiz.passed ? 'PASS' : 'FAIL'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
