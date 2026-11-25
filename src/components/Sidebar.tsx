import React from 'react';
import {
  LayoutDashboard,
  Layers,
  GraduationCap,
  AlertCircle,
  Compass,
  RotateCcw,
} from 'lucide-react';

export type ActiveTab = 'dashboard' | 'roadmap' | 'topics' | 'exam' | 'mistakes';

interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  mistakesCount: number;
  onReset?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  mistakesCount,
  onReset,
}) => {
  const navItems = [
    { id: 'dashboard' as ActiveTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'roadmap' as ActiveTab, label: 'Study Roadmap', icon: Compass },
    { id: 'topics' as ActiveTab, label: 'Topics & Lessons', icon: Layers },
    { id: 'exam' as ActiveTab, label: 'Official Exam', icon: GraduationCap },
    { id: 'mistakes' as ActiveTab, label: 'Review Mistakes', icon: AlertCircle },
  ];

  return (
    <>
      {/* Desktop & Tablet Vertical Sidebar - High z-index */}
      <aside
        className="hidden md:flex flex-col items-center justify-between py-5 px-3 flex-shrink-0 w-16 lg:w-[72px] h-[calc(100vh-3rem)] sticky top-12 z-50 select-none"
        style={{
          background: '#353942',
        }}
      >
        {/* Top: App Brand Logo */}
        <div className="flex flex-col items-center gap-5 w-full">
          <div
            className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95"
            onClick={() => onSelectTab('dashboard')}
            title="BW Driving Theory"
          >
            <div className="w-5 h-5 flex items-center justify-center text-[#24272f] font-black tracking-tighter text-base">
              BW
            </div>
          </div>

          {/* Nav Items */}
          <nav className="flex flex-col items-center gap-2.5 w-full">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <div key={item.id} className="relative group w-full flex justify-center">
                  <button
                    onClick={() => onSelectTab(item.id)}
                    title={item.label}
                    className={`relative w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-200 ${
                      isActive
                        ? 'bg-[#4a505c] text-white'
                        : 'text-zinc-300 hover:text-white hover:bg-[#3f444f]'
                    }`}
                  >
                    <Icon className="w-5 h-5 stroke-[1.8]" />

                    {/* Active side indicator pill on right edge */}
                    {isActive && (
                      <span className="absolute -right-3 top-1/2 -translate-y-1/2 w-1.5 h-5 bg-white rounded-l-full" />
                    )}

                    {/* Mistakes Badge */}
                    {item.id === 'mistakes' && mistakesCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-[#353942]">
                        {mistakesCount > 9 ? '9+' : mistakesCount}
                      </span>
                    )}
                  </button>

                  {/* Hover Tooltip */}
                  <span className="pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap bg-[#26282e] text-zinc-100 text-xs font-medium px-2.5 py-1.5 rounded-lg z-50 border border-zinc-600/50">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: Controls & Avatar */}
        <div className="flex flex-col items-center gap-3 w-full pt-3">
          {/* Reset / Settings Action */}
          {onReset && (
            <div className="relative group w-full flex justify-center">
              <button
                onClick={() => {
                  if (confirm('Reset all test history and practice progress?')) {
                    onReset();
                  }
                }}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-zinc-300 hover:text-rose-400 hover:bg-[#3f444f] transition-colors"
                title="Reset Progress"
              >
                <RotateCcw className="w-4 h-4 stroke-[1.8]" />
              </button>
              <span className="pointer-events-none absolute left-14 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap bg-[#26282e] text-zinc-100 text-xs font-medium px-2.5 py-1.5 rounded-lg z-50 border border-zinc-600/50">
                Reset Progress
              </span>
            </div>
          )}

          {/* Profile badge */}
          <div
            className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#414652] to-[#515766] border border-white/15 flex items-center justify-center text-zinc-100 text-xs font-medium"
            title="Driver Student Profile"
          >
            <span className="font-semibold text-[13px]">DR</span>
          </div>
        </div>
      </aside>

      {/* Mobile Top Navigation - High z-index */}
      <div
        className="md:hidden flex items-center justify-between px-4 py-3 border-b border-zinc-700/50 z-50 sticky top-12"
        style={{ background: '#353942' }}
      >
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-[#24272f] font-black text-xs">
            BW
          </div>
          <span className="text-white font-semibold text-sm">Theory Prep</span>
        </div>

        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`relative p-2 rounded-xl transition-colors ${
                  isActive ? 'bg-[#4a505c] text-white' : 'text-zinc-300 hover:text-white'
                }`}
                title={item.label}
              >
                <Icon className="w-5 h-5" />
                {item.id === 'mistakes' && mistakesCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-rose-500 text-white text-[8px] font-bold flex items-center justify-center">
                    {mistakesCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};
