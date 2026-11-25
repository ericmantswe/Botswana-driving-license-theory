import { useState } from 'react';
import { Sidebar, type ActiveTab } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Topics } from './pages/Topics';
import { Quiz } from './pages/Quiz';
import { ReviewMistakes } from './pages/ReviewMistakes';
import { StudyRoadmap } from './pages/StudyRoadmap';
import { TOPICS } from './data/topics';
import { QUESTIONS, type Question } from './data/questions';
import { useProgress } from './hooks/useProgress';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [activeQuizSession, setActiveQuizSession] = useState<{
    topicId: string;
    topicTitle: string;
    questions: Question[];
  } | null>(null);

  const {
    getTopicStats,
    recordQuizResult,
    resolveMistake,
    totalQuestionsInBank,
    totalCompleted,
    overallAccuracy,
    quizzesTaken,
    quizzesPassed,
    passRate,
    mistakeQuestionIds,
    mistakeQuestions,
    quizHistory,
    resetAllProgress,
  } = useProgress();

  // Handler to start a quiz for a specific topic
  const handleStartQuiz = (topicId: string) => {
    let quizQuestions: Question[] = [];
    let title = '';

    if (topicId === 'official-exam') {
      quizQuestions = QUESTIONS.filter(q => q.topicId === 'official-exam');
      title = 'Official Final Theory Examination (75 Qs)';
    } else {
      const topic = TOPICS.find(t => t.id === topicId);
      title = topic ? topic.title : 'Quiz';
      quizQuestions = QUESTIONS.filter(q => q.topicId === topicId);
    }

    if (quizQuestions.length === 0) {
      alert('No questions found for this topic yet.');
      return;
    }

    setActiveQuizSession({
      topicId,
      topicTitle: title,
      questions: quizQuestions,
    });
  };

  // Handler to start a quiz composed of user's mistakes
  const handleStartMistakeQuiz = () => {
    if (mistakeQuestions.length === 0) return;

    setActiveQuizSession({
      topicId: 'mistakes-drill',
      topicTitle: 'Mistake Drill Practice',
      questions: mistakeQuestions,
    });
  };

  const handleExitQuiz = () => {
    setActiveQuizSession(null);
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#353942] text-charcoal-900 font-sans">
      {/* Top Navbar with nothing - high z-index */}
      <header
        className="w-full h-12 flex-shrink-0 sticky top-0 z-50 select-none"
        style={{
          background: '#353942',
        }}
        aria-hidden="true"
      />

      {/* Main App Body with Sidebar & Content */}
      <div className="flex-1 w-full flex flex-col md:flex-row min-h-[calc(100vh-3rem)] bg-[#353942]">
        {/* Full-height lighter charcoal sidebar */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={(tab) => {
            if (tab === 'exam') {
              handleStartQuiz('official-exam');
            } else {
              setActiveTab(tab);
              if (activeQuizSession) {
                setActiveQuizSession(null);
              }
            }
          }}
          mistakesCount={mistakeQuestionIds.length}
          onReset={resetAllProgress}
        />

        {/* Main Content Area - Rounded inner corners against the lighter charcoal frame */}
        <div className="flex-1 min-w-0 flex flex-col bg-white rounded-t-[24px] md:rounded-t-none md:rounded-tl-[32px] md:rounded-bl-[32px] overflow-hidden">
          <main className="flex-1 p-4 sm:p-6 lg:p-8 xl:p-10 overflow-y-auto">
            {activeQuizSession ? (
              <Quiz
                topicId={activeQuizSession.topicId}
                topicTitle={activeQuizSession.topicTitle}
                questions={activeQuizSession.questions}
                onExit={handleExitQuiz}
                onRecordResult={recordQuizResult}
                onRetake={() => {
                  // Restarting handled in useQuiz
                }}
              />
            ) : (
              <>
                {activeTab === 'dashboard' && (
                  <Dashboard
                    onStartQuiz={handleStartQuiz}
                    onOpenTopics={() => setActiveTab('topics')}
                    onOpenMistakes={() => setActiveTab('mistakes')}
                    onOpenRoadmap={() => setActiveTab('roadmap')}
                    getTopicStats={getTopicStats}
                    totalCompleted={totalCompleted}
                    totalQuestionsInBank={totalQuestionsInBank}
                    overallAccuracy={overallAccuracy}
                    quizzesTaken={quizzesTaken}
                    quizzesPassed={quizzesPassed}
                    passRate={passRate}
                    mistakesCount={mistakeQuestionIds.length}
                    recentQuizzes={quizHistory}
                  />
                )}

                {activeTab === 'roadmap' && (
                  <StudyRoadmap
                    onStartExam={() => handleStartQuiz('official-exam')}
                    onOpenTopics={() => setActiveTab('topics')}
                  />
                )}

                {activeTab === 'topics' && (
                  <Topics
                    onStartQuiz={handleStartQuiz}
                    getTopicStats={getTopicStats}
                  />
                )}

                {activeTab === 'mistakes' && (
                  <ReviewMistakes
                    mistakeQuestions={mistakeQuestions}
                    onStartMistakeQuiz={handleStartMistakeQuiz}
                    onResolveMistake={resolveMistake}
                    onReturnToDashboard={() => setActiveTab('dashboard')}
                  />
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
