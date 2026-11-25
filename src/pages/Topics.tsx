import React, { useState, useMemo } from 'react';
import { Search, Filter, BookOpen } from 'lucide-react';
import { TOPICS, Topic } from '../data/topics';
import { UserTopicStats } from '../hooks/useProgress';
import { TopicCard } from '../components/TopicCard';

interface TopicsProps {
  onStartQuiz: (topicId: string) => void;
  getTopicStats: (topicId: string) => UserTopicStats;
}

export const Topics: React.FC<TopicsProps> = ({
  onStartQuiz,
  getTopicStats,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'unstarted' | 'in-progress' | 'completed'>('all');

  const filteredTopics = useMemo(() => {
    return TOPICS.filter(topic => {
      const stats = getTopicStats(topic.id);
      const matchesSearch = 
        topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        topic.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(topic.lessonNumber).toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (filterType === 'unstarted') {
        return stats.completedQuestions === 0;
      }
      if (filterType === 'in-progress') {
        return stats.completedQuestions > 0 && stats.completedQuestions < stats.totalQuestions;
      }
      if (filterType === 'completed') {
        return stats.completedQuestions > 0 && stats.completedQuestions >= stats.totalQuestions;
      }
      return true;
    });
  }, [searchQuery, filterType, getTopicStats]);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-charcoal-950 tracking-tight">
            Topics & Lesson Modules
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-500 mt-1">
            Browse all 14 official syllabus lessons and examination papers from the theory manual.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lessons or topics..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-charcoal-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-charcoal-900/10 focus:border-charcoal-900 transition-all placeholder:text-charcoal-400"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs sm:text-sm font-medium">
        <button
          onClick={() => setFilterType('all')}
          className={`px-3.5 py-1.5 rounded-xl transition-colors ${
            filterType === 'all'
              ? 'bg-charcoal-900 text-white font-semibold'
              : 'bg-charcoal-100 text-charcoal-600 hover:bg-charcoal-200/70'
          }`}
        >
          All ({TOPICS.length})
        </button>
        <button
          onClick={() => setFilterType('in-progress')}
          className={`px-3.5 py-1.5 rounded-xl transition-colors ${
            filterType === 'in-progress'
              ? 'bg-charcoal-900 text-white font-semibold'
              : 'bg-charcoal-100 text-charcoal-600 hover:bg-charcoal-200/70'
          }`}
        >
          In Progress
        </button>
        <button
          onClick={() => setFilterType('completed')}
          className={`px-3.5 py-1.5 rounded-xl transition-colors ${
            filterType === 'completed'
              ? 'bg-charcoal-900 text-white font-semibold'
              : 'bg-charcoal-100 text-charcoal-600 hover:bg-charcoal-200/70'
          }`}
        >
          Completed
        </button>
        <button
          onClick={() => setFilterType('unstarted')}
          className={`px-3.5 py-1.5 rounded-xl transition-colors ${
            filterType === 'unstarted'
              ? 'bg-charcoal-900 text-white font-semibold'
              : 'bg-charcoal-100 text-charcoal-600 hover:bg-charcoal-200/70'
          }`}
        >
          Not Started
        </button>
      </div>

      {/* Topics Grid */}
      {filteredTopics.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTopics.map((topic) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              stats={getTopicStats(topic.id)}
              onStartQuiz={onStartQuiz}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-charcoal-200 p-8 space-y-3">
          <BookOpen className="w-10 h-10 text-charcoal-300 mx-auto" />
          <h3 className="text-base font-semibold text-charcoal-900">No matching topics found</h3>
          <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
            Try adjusting your search terms or clearing the current filter tab.
          </p>
          <button
            onClick={() => { setSearchQuery(''); setFilterType('all'); }}
            className="px-4 py-2 rounded-xl bg-charcoal-100 text-charcoal-800 text-xs font-semibold hover:bg-charcoal-200 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

