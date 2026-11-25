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
      {/* Hero Banner with Watercolour background */}
      <div
        className="relative rounded-2xl overflow-hidden min-h-[160px] sm:min-h-[200px] flex flex-col justify-end"
        style={{
          backgroundImage: `url('/Watercolour Young Drivers and City Road.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Gradient overlay so text is readable on the lighter top */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/30 to-white/5 pointer-events-none" />
        <div className="relative z-10 p-5 sm:p-7">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/70 backdrop-blur-sm text-charcoal-700 text-xs font-semibold mb-3">
            <Compass className="w-3.5 h-3.5 text-charcoal-900" />
            <span>Class B & EB Study Guide</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-charcoal-950 tracking-tight drop-shadow-sm">
            Theory Exam Roadmap
          </h1>
          <p className="text-sm sm:text-base text-charcoal-700 mt-1 max-w-xl leading-relaxed">
            Step-by-step preparation for the official Botswana DRTS theory exam.
          </p>
        </div>
      </div>

      {/* Stepper Card */}
      <div className="bg-charcoal-50/70 rounded-2xl p-4 sm:p-6">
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
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl bg-charcoal-100 text-charcoal-800 font-medium text-sm hover:bg-charcoal-200 transition-all"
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
            <div className="space-y-4 py-1">
              <div className="flex items-center space-x-2 text-charcoal-900 font-semibold text-base">
                <BookOpen className="w-5 h-5 text-charcoal-800" />
                <h3>The 14 DRTS Lessons</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-charcoal-50">
                  <span className="font-semibold text-charcoal-900 block mb-0.5">Lessons 1–4: Foundations</span>
                  <span className="text-charcoal-500 leading-normal">
                    Licences, road signs, traffic signals & lane selection.
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-charcoal-50">
                  <span className="font-semibold text-charcoal-900 block mb-0.5">Lessons 5–8: Driving Rules</span>
                  <span className="text-charcoal-500 leading-normal">
                    Speed limits, following distance & intersection priority.
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-charcoal-50">
                  <span className="font-semibold text-charcoal-900 block mb-0.5">Lessons 9–11: Operations</span>
                  <span className="text-charcoal-500 leading-normal">
                    Parking, hazards, breakdowns & towing.
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-charcoal-50">
                  <span className="font-semibold text-charcoal-900 block mb-0.5">Lessons 12–14: Vehicle Tech</span>
                  <span className="text-charcoal-500 leading-normal">
                    Tyres, brakes, trailer safety & eco-driving.
                  </span>
                </div>
              </div>

              {/* Road Sign Previews */}
              <div className="pt-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-400 block mb-2">
                  Sample Road Signs
                </span>
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                  <div className="flex items-center space-x-2 bg-charcoal-50 rounded-lg p-2 min-w-[150px]">
                    <img src="/book-images/sign-crossroads-danger.png" alt="Danger sign" className="w-9 h-9 object-contain" />
                    <span className="text-xs font-semibold text-charcoal-800">Danger Crossroads</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-charcoal-50 rounded-lg p-2 min-w-[150px]">
                    <img src="/book-images/sign-speed-limit-60-wet.png" alt="Speed limit sign" className="w-9 h-9 object-contain" />
                    <span className="text-xs font-semibold text-charcoal-800">Speed 60 (Wet)</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-charcoal-50 rounded-lg p-2 min-w-[150px]">
                    <img src="/book-images/sign-steep-hill.png" alt="Steep hill sign" className="w-9 h-9 object-contain" />
                    <span className="text-xs font-semibold text-charcoal-800">Steep Hill 10%</span>
                  </div>
                </div>
              </div>
            </div>
          </Step>

          {/* STEP 2: Exam Format & Pass Standard */}
          <Step title="2. Exam & 80% Rule">
            <div className="space-y-4 py-1">
              <div className="flex items-center space-x-2 text-charcoal-900 font-semibold text-base">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3>Passing Benchmark: 80%</h3>
              </div>
              <p className="text-sm text-charcoal-600 leading-relaxed">
                Minimum <strong>80%</strong> score required to pass the official examination.
              </p>

              {/* Stats Highlight Bar */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="bg-charcoal-50 rounded-xl p-3 text-center">
                  <div className="text-xl sm:text-2xl font-bold text-charcoal-950">75</div>
                  <div className="text-xs text-charcoal-500">Total Questions</div>
                </div>
                <div 
                  className="relative overflow-hidden rounded-xl p-3 text-center bg-cover bg-center"
                  style={{ backgroundImage: `url('/memphis-bg.webp')` }}
                  title="Passing Benchmark: 80% (Vector Memphis Background by Vecteezy)"
                >
                  <div className="absolute inset-0 bg-charcoal-950/25" />
                  <div className="relative z-10">
                    <div className="text-xl sm:text-2xl font-black text-white tracking-tight">80%</div>
                    <div className="text-xs text-white/95 font-semibold">Passing Score</div>
                  </div>
                </div>
                <div className="bg-charcoal-50 rounded-xl p-3 text-center">
                  <div className="text-xl sm:text-2xl font-bold text-charcoal-950">60</div>
                  <div className="text-xs text-charcoal-500">Min. Correct</div>
                </div>
              </div>

              {/* Rules Checklist */}
              <div className="space-y-2 text-xs text-charcoal-600 bg-charcoal-50 rounded-xl p-3.5">
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>3 or 4 answer options (A, B, C, D) with exactly one correct answer.</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Authentic illustrations for road signs, intersections, and traffic flow.</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Instant explanation upon submitting each answer.</span>
                </div>
              </div>
            </div>
          </Step>

          {/* STEP 3: Priority & Traps */}
          <Step title="3. Priority & Scenarios">
            <div className="space-y-4 py-1">
              <div className="flex items-center space-x-2 text-charcoal-900 font-semibold text-base">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <h3>Intersection Priority</h3>
              </div>
              <p className="text-sm text-charcoal-600 leading-relaxed">
                Junctions have the highest error rates. Practice cockpit viewpoints carefully:
              </p>

              {/* Illustration Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="rounded-xl overflow-hidden bg-charcoal-50">
                  <img 
                    src="/book-images/junction-q44.png" 
                    alt="Junction situation" 
                    className="w-full h-28 object-contain bg-white p-2" 
                  />
                  <div className="p-2.5 text-xs">
                    <span className="font-semibold text-charcoal-900 block mb-0.5">Junction Question 44</span>
                    <span className="text-charcoal-500 text-[11px]">
                      Turning across oncoming traffic.
                    </span>
                  </div>
                </div>

                <div className="rounded-xl overflow-hidden bg-charcoal-50">
                  <img 
                    src="/book-images/priority-cockpit-stop-line.png" 
                    alt="Cockpit stop line view" 
                    className="w-full h-28 object-contain bg-white p-2" 
                  />
                  <div className="p-2.5 text-xs">
                    <span className="font-semibold text-charcoal-900 block mb-0.5">Cockpit STOP Line</span>
                    <span className="text-charcoal-500 text-[11px]">
                      Position at transverse stop markings.
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-xs text-charcoal-600 bg-amber-50/70 rounded-xl p-3 flex items-start space-x-2">
                <Eye className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Tip:</strong> Always check road markings (STOP vs yield), turn signals, and priority signs.
                </span>
              </div>
            </div>
          </Step>

          {/* STEP 4: Strategy & Mistake Bank */}
          <Step title="4. Mistake Mastery">
            <div className="space-y-3 py-1">
              <div className="flex items-center space-x-2 text-charcoal-900 font-semibold text-base">
                <HelpCircle className="w-5 h-5 text-charcoal-800" />
                <h3>Mistake Bank Strategy</h3>
              </div>

              {/* Strategy Steps */}
              <div className="space-y-2 text-xs">
                <div className="flex items-center space-x-3 p-2.5 rounded-xl bg-charcoal-50">
                  <div className="w-5 h-5 rounded-full bg-charcoal-900 text-white flex items-center justify-center font-bold flex-shrink-0 text-[10px]">
                    1
                  </div>
                  <div>
                    <span className="font-semibold text-charcoal-900">Auto Error Capture: </span>
                    <span className="text-charcoal-500">Wrong answers save automatically.</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-2.5 rounded-xl bg-charcoal-50">
                  <div className="w-5 h-5 rounded-full bg-charcoal-900 text-white flex items-center justify-center font-bold flex-shrink-0 text-[10px]">
                    2
                  </div>
                  <div>
                    <span className="font-semibold text-charcoal-900">Book Explanations: </span>
                    <span className="text-charcoal-500">Read the official manual page references.</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-2.5 rounded-xl bg-charcoal-50">
                  <div className="w-5 h-5 rounded-full bg-charcoal-900 text-white flex items-center justify-center font-bold flex-shrink-0 text-[10px]">
                    3
                  </div>
                  <div>
                    <span className="font-semibold text-charcoal-900">Targeted Drills: </span>
                    <span className="text-charcoal-500">Retake mistakes until your bank reaches zero.</span>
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
          className="flex items-center justify-between p-4 rounded-2xl bg-charcoal-100 text-charcoal-900 hover:bg-charcoal-200/80 transition-all group"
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

