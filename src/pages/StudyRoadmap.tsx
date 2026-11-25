import React from 'react';
import Stepper, { Step } from '../components/Stepper';
import { 
  BookOpen, 
  CheckCircle2, 
  HelpCircle, 
  ShieldCheck, 
  AlertTriangle, 
  GraduationCap, 
  Layers, 
  Compass, 
  ArrowRight,
  Eye
} from 'lucide-react';

interface StudyRoadmapProps {
  onStartExam: () => void;
  onOpenTopics: () => void;
}

export const StudyRoadmap: React.FC<StudyRoadmapProps> = ({
  onStartExam,
  onOpenTopics
}) => {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-charcoal-100 text-charcoal-700 text-xs font-semibold mb-3">
          <Compass className="w-3.5 h-3.5 text-charcoal-900" />
          <span>Class B & EB Interactive Study Guide</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-charcoal-950 tracking-tight">
          Theory Exam Preparation Roadmap
        </h1>
        <p className="text-sm sm:text-base text-charcoal-500 mt-1 max-w-2xl leading-relaxed">
          Master the official Botswana DRTS driving licence theory curriculum step-by-step using our interactive roadmap.
        </p>
      </div>

      {/* Stepper Card */}
      <div className="bg-white rounded-2xl border border-charcoal-200 p-4 sm:p-6">
        <Stepper
          theme="light"
          accentColor="#18181b"
          indicator="numbers"
          orientation="horizontal"
          width="100%"
          radius={16}
          frame={false}
          backButtonText="Previous Step"
          nextButtonText="Next Step"
          completeButtonText="Finish Guide"
          completedContent={
            <div className="text-center py-8 px-4 max-w-lg mx-auto space-y-5">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-charcoal-950">You're Ready to Begin!</h3>
                <p className="text-sm text-charcoal-500 mt-1 leading-relaxed">
                  You now understand the curriculum, the 80% passing benchmark, priority rules, and the mistake bank strategy. Choose where to start:
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={onStartExam}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-charcoal-950 text-white font-medium text-sm hover:bg-charcoal-800 transition-all"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Start Official Mock Exam (75 Qs)</span>
                </button>
                <button
                  onClick={onOpenTopics}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl border border-charcoal-300 text-charcoal-700 font-medium text-sm hover:bg-charcoal-100 transition-all"
                >
                  <Layers className="w-4 h-4" />
                  <span>Explore All 14 Lessons</span>
                </button>
              </div>
            </div>
          }
        >
          {/* STEP 1: Syllabus Structure */}
          <Step title="1. Official Syllabus">
            <div className="space-y-4 py-2">
              <div className="flex items-center space-x-2 text-charcoal-900 font-semibold text-base">
                <BookOpen className="w-5 h-5 text-charcoal-800" />
                <h3>The 14 DRTS Curriculum Lessons</h3>
              </div>
              <p className="text-sm text-charcoal-600 leading-relaxed">
                The Department of Road Transport and Safety (DRTS) official manual <em>"Let's drive safely"</em> divides all driving theory into 14 distinct lessons:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                <div className="p-3 rounded-xl bg-charcoal-50 border border-charcoal-200">
                  <span className="font-semibold text-charcoal-900 block mb-1">Lessons 1–4: Foundations</span>
                  <span className="text-charcoal-500 leading-normal">
                    Driver capabilities, licence regulations, road signs & signals, and roadway track selection.
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-charcoal-50 border border-charcoal-200">
                  <span className="font-semibold text-charcoal-900 block mb-1">Lessons 5–8: Core Driving</span>
                  <span className="text-charcoal-500 leading-normal">
                    Speed limits, following distances, scanning techniques, intersection right of way, and special situations.
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-charcoal-50 border border-charcoal-200">
                  <span className="font-semibold text-charcoal-900 block mb-1">Lessons 9–11: Operations</span>
                  <span className="text-charcoal-500 leading-normal">
                    Parking, stationary traffic, hazards, breakdowns, towing, and cargo loading.
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-charcoal-50 border border-charcoal-200">
                  <span className="font-semibold text-charcoal-900 block mb-1">Lessons 12–14: Vehicle Tech</span>
                  <span className="text-charcoal-500 leading-normal">
                    Operational safety, tyre condition, brake checks, trailer combinations, and eco-friendly driving.
                  </span>
                </div>
              </div>

              {/* Road Sign Previews */}
              <div className="pt-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-400 block mb-2">
                  Official Road Sign Samples (Lesson 3)
                </span>
                <div className="flex items-center gap-3 overflow-x-auto pb-1">
                  <div className="flex items-center space-x-2 bg-charcoal-50 border border-charcoal-200 rounded-lg p-2 min-w-[170px]">
                    <img src="/book-images/sign-crossroads-danger.png" alt="Danger sign" className="w-10 h-10 object-contain" />
                    <div>
                      <div className="text-[11px] font-semibold text-charcoal-800">Danger Crossroads</div>
                      <div className="text-[10px] text-charcoal-500">Page 43, Sign 1</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 bg-charcoal-50 border border-charcoal-200 rounded-lg p-2 min-w-[170px]">
                    <img src="/book-images/sign-speed-limit-60-wet.png" alt="Speed limit sign" className="w-10 h-10 object-contain" />
                    <div>
                      <div className="text-[11px] font-semibold text-charcoal-800">Speed 60 in Wet</div>
                      <div className="text-[10px] text-charcoal-500">Page 43, Sign 4</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 bg-charcoal-50 border border-charcoal-200 rounded-lg p-2 min-w-[170px]">
                    <img src="/book-images/sign-steep-hill.png" alt="Steep hill sign" className="w-10 h-10 object-contain" />
                    <div>
                      <div className="text-[11px] font-semibold text-charcoal-800">Steep Hill 10%</div>
                      <div className="text-[10px] text-charcoal-500">Page 43, Sign 2</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Step>

          {/* STEP 2: Exam Format & Pass Standard */}
          <Step title="2. Exam & 80% Rule">
            <div className="space-y-4 py-2">
              <div className="flex items-center space-x-2 text-charcoal-900 font-semibold text-base">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3>Official Passing Benchmark: 80%</h3>
              </div>
              <p className="text-sm text-charcoal-600 leading-relaxed">
                The theoretical driving test in Botswana requires a minimum score of <strong>80%</strong> to receive a passing grade.
              </p>

              {/* Stats Highlight Bar */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-charcoal-50 border border-charcoal-200 rounded-xl p-3 text-center">
                  <div className="text-xl sm:text-2xl font-bold text-charcoal-950">75</div>
                  <div className="text-xs text-charcoal-500">Total Questions</div>
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
                  <div className="text-xl sm:text-2xl font-bold text-emerald-700">80%</div>
                  <div className="text-xs text-emerald-600 font-medium">Passing Score</div>
                </div>
                <div className="bg-charcoal-50 border border-charcoal-200 rounded-xl p-3 text-center">
                  <div className="text-xl sm:text-2xl font-bold text-charcoal-950">60</div>
                  <div className="text-xs text-charcoal-500">Min. Correct Qs</div>
                </div>
              </div>

              {/* Rules Checklist */}
              <div className="space-y-2 text-xs text-charcoal-600 bg-charcoal-50 border border-charcoal-200 rounded-xl p-3.5">
                <div className="font-semibold text-charcoal-900 mb-1">Key Examination Principles:</div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Each question provides 3 or 4 answer options (A, B, C, D). Only one option is correct.</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Illustrations depict authentic road situations, intersection priorities, and traffic signage.</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Answers lock upon submission so you can evaluate the official explanation immediately.</span>
                </div>
              </div>
            </div>
          </Step>

          {/* STEP 3: Priority & Traps */}
          <Step title="3. Priority & Scenarios">
            <div className="space-y-4 py-2">
              <div className="flex items-center space-x-2 text-charcoal-900 font-semibold text-base">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <h3>Intersection Priority & Cockpit Views</h3>
              </div>
              <p className="text-sm text-charcoal-600 leading-relaxed">
                Junction questions (Lessons 7 and 8) have the highest error rates. The book features authentic driver's perspective drawings that test your situational awareness:
              </p>

              {/* Interactive Illustration Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="border border-charcoal-200 rounded-xl overflow-hidden bg-charcoal-50">
                  <img 
                    src="/book-images/junction-q44.png" 
                    alt="Junction situation" 
                    className="w-full h-32 object-contain bg-white border-b border-charcoal-200 p-2" 
                  />
                  <div className="p-3 text-xs">
                    <span className="font-semibold text-charcoal-900 block mb-0.5">Junction Question 44</span>
                    <span className="text-charcoal-500 text-[11px]">
                      Analyzing right-of-way when turning across oncoming traffic lanes.
                    </span>
                  </div>
                </div>

                <div className="border border-charcoal-200 rounded-xl overflow-hidden bg-charcoal-50">
                  <img 
                    src="/book-images/priority-cockpit-stop-line.png" 
                    alt="Cockpit stop line view" 
                    className="w-full h-32 object-contain bg-white border-b border-charcoal-200 p-2" 
                  />
                  <div className="p-3 text-xs">
                    <span className="font-semibold text-charcoal-900 block mb-0.5">Cockpit STOP Line View</span>
                    <span className="text-charcoal-500 text-[11px]">
                      Vehicle position and clear sightlines at transverse stop markings.
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-xs text-charcoal-600 bg-amber-50/70 border border-amber-200/80 rounded-xl p-3 flex items-start space-x-2.5">
                <Eye className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <strong>Examiner's Tip:</strong> Always look at three things before choosing an answer: (1) road surface markings (solid white STOP vs broken yield line), (2) other vehicles' indicator lights, and (3) priority signs overhead or on posts.
                </span>
              </div>
            </div>
          </Step>

          {/* STEP 4: Strategy & Mistake Bank */}
          <Step title="4. Mistake Mastery">
            <div className="space-y-4 py-2">
              <div className="flex items-center space-x-2 text-charcoal-900 font-semibold text-base">
                <HelpCircle className="w-5 h-5 text-charcoal-800" />
                <h3>The Mistake Bank Strategy</h3>
              </div>
              <p className="text-sm text-charcoal-600 leading-relaxed">
                Rather than memorizing without understanding, use the app's integrated <strong>Mistake Bank</strong> to systematically eliminate errors:
              </p>

              {/* Strategy Steps */}
              <div className="space-y-2.5">
                <div className="flex items-start space-x-3 p-3 rounded-xl bg-charcoal-50 border border-charcoal-200 text-xs">
                  <div className="w-6 h-6 rounded-full bg-charcoal-900 text-white flex items-center justify-center font-bold flex-shrink-0 text-[11px]">
                    1
                  </div>
                  <div>
                    <span className="font-semibold text-charcoal-900 block">Automatic Error Capture</span>
                    <span className="text-charcoal-500">Every question answered incorrectly is instantly saved to your local browser storage.</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 rounded-xl bg-charcoal-50 border border-charcoal-200 text-xs">
                  <div className="w-6 h-6 rounded-full bg-charcoal-900 text-white flex items-center justify-center font-bold flex-shrink-0 text-[11px]">
                    2
                  </div>
                  <div>
                    <span className="font-semibold text-charcoal-900 block">Read Official Book Explanations</span>
                    <span className="text-charcoal-500">Study why the book's solution is correct, referencing the exact original page numbers.</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 rounded-xl bg-charcoal-50 border border-charcoal-200 text-xs">
                  <div className="w-6 h-6 rounded-full bg-charcoal-900 text-white flex items-center justify-center font-bold flex-shrink-0 text-[11px]">
                    3
                  </div>
                  <div>
                    <span className="font-semibold text-charcoal-900 block">Targeted Re-Drilling</span>
                    <span className="text-charcoal-500">Launch a dedicated Mistake Quiz to test only your previously missed questions until your Mistake Bank reaches zero.</span>
                  </div>
                </div>
              </div>
            </div>
          </Step>
        </Stepper>
      </div>

      {/* Quick Launchpad below Stepper */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={onStartExam}
          className="flex items-center justify-between p-4 rounded-2xl bg-charcoal-900 text-white hover:bg-charcoal-800 transition-all group"
        >
          <div className="flex items-center space-x-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm font-semibold">Official Mock Exam</div>
              <div className="text-xs text-charcoal-400">75 questions from DRTS testsheets</div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-charcoal-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
        </button>

        <button
          onClick={onOpenTopics}
          className="flex items-center justify-between p-4 rounded-2xl bg-white border border-charcoal-200 text-charcoal-900 hover:border-charcoal-300 hover:bg-charcoal-50 transition-all group"
        >
          <div className="flex items-center space-x-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-charcoal-100 flex items-center justify-center">
              <Layers className="w-5 h-5 text-charcoal-700" />
            </div>
            <div>
              <div className="text-sm font-semibold">Study by Lessons</div>
              <div className="text-xs text-charcoal-500">Browse 14 official curriculum topics</div>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-charcoal-400 group-hover:text-charcoal-900 group-hover:translate-x-0.5 transition-all" />
        </button>
      </div>
    </div>
  );
};

