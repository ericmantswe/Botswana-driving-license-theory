import React from 'react';
import { 
  ArrowRight, 
  Award,
  Layers,
  GraduationCap,
  AlertTriangle,
  GitMerge,
  UserCheck,
  Shield,
  FileText,
  MapPin,
  Gauge,
  Users,
  Compass,
  Car,
  LifeBuoy,
  Wrench,
  Leaf
} from 'lucide-react';
import { Topic } from '../data/topics';
import { UserTopicStats } from '../hooks/useProgress';
import { ProgressBar } from './ProgressBar';

// Icon mapper
const ICON_MAP: Record<string, React.ElementType> = {
  GraduationCap,
  AlertTriangle,
  GitMerge,
  UserCheck,
  Shield,
  FileText,
  MapPin,
  Gauge,
  Users,
  Compass,
  Car,
  LifeBuoy,
  Wrench,
  Leaf,
  Layers
};

interface TopicCardProps {
  topic: Topic;
  stats: UserTopicStats;
  onStartQuiz: (topicId: string) => void;
}

export const TopicCard: React.FC<TopicCardProps> = ({
  topic,
  stats,
  onStartQuiz,
}) => {
  const IconComponent = ICON_MAP[topic.iconName] || Layers;
  const isExam = topic.id === 'official-exam';

  return (
    <div
      className={`group relative bg-white rounded-2xl border transition-all duration-200 p-5 sm:p-6 flex flex-col justify-between hover:border-charcoal-400 ${
        isExam ? 'border-charcoal-400 bg-gradient-to-b from-charcoal-50/40 to-white' : 'border-charcoal-200'
      }`}
    >
      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <div className="flex items-center space-x-2.5">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                isExam
                  ? 'bg-charcoal-900 text-white'
                  : 'bg-charcoal-100 text-charcoal-800 group-hover:bg-charcoal-900 group-hover:text-white'
              }`}
            >
              <IconComponent className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-400">
                {typeof topic.lessonNumber === 'number' ? `Lesson ${topic.lessonNumber}` : topic.lessonNumber}
              </span>
            </div>
          </div>

          {/* Accuracy Badge */}
          {stats.completedQuestions > 0 && (
            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-lg ${
                stats.accuracyPercentage >= 80
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border border-amber-200'
              }`}
            >
              <Award className="w-3 h-3" />
              {stats.accuracyPercentage}%
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-semibold text-charcoal-950 text-base mb-3 group-hover:text-black leading-snug">
          {topic.title}
        </h3>
      </div>

      {/* Progress & Action */}
      <div className="space-y-3 pt-3 border-t border-charcoal-100">
        <ProgressBar
          current={stats.completedQuestions}
          total={stats.totalQuestions}
          label="Progress"
        />

        <button
          type="button"
          onClick={() => onStartQuiz(topic.id)}
          className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center space-x-2 transition-all ${
            isExam
              ? 'bg-charcoal-900 text-white hover:bg-black'
              : 'bg-charcoal-100 text-charcoal-800 hover:bg-charcoal-900 hover:text-white'
          }`}
        >
          <span>{stats.completedQuestions > 0 ? 'Continue Practising' : 'Start Practising'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

