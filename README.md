# Driving Theory Quiz App

A minimalistic, client-side driving licence theory quiz application built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.

All questions, options, answers, explanations, and diagrams are directly extracted from the official driving theory curriculum book (*"Let's drive safely - Official Question Catalogue for Driving Licence Class 'B' and 'EB'"*, Department of Road Transport and Safety).

---

## Features

- **Strictly Local & Offline**:
  - No database, no backend, no Supabase, no external APIs.
  - 100% browser `localStorage` persistence for completed questions, accuracy, mistake tracking, and quiz history.
  - Complete offline functionality after build.
- **Authentic Official Curriculum**:
  - Exact question wording, options, official solutions, and original page references.
  - Real high-resolution road sign diagrams and traffic junction illustrations extracted directly from the book.
  - Covers all 14 official syllabus modules plus the comprehensive 75-question **Official Final Examination Testsheet**.
- **Interactive Quizzing**:
  - Single-question focus with immediate feedback (emerald for correct, rose for incorrect).
  - Official explanations and solutions revealed on submission.
  - Answer locking upon submission.
  - Question jump navigator drawer and previous/next navigation.
- **Mistake Bank**:
  - Automatically records every incorrectly answered question.
  - Dedicated "Review Mistakes" drill mode where questions can be practiced until mastered.
- **Analytics & History**:
  - Pass/Fail grading based on the official 80% passing benchmark.
  - Time tracking, percentage scoring, and detailed answer breakdown.
- **Apple-Inspired Minimalist Interface**:
  - White backgrounds, charcoal typography (`#18181b`), subtle borders (`#e4e4e7`), Inter font, and uncluttered layout.

---

## Project Structure

```
src/
├── assets/
│   └── road-signs/       # Extracted book assets
├── components/
│   ├── AnswerOption.tsx   # Multiple choice option card with green/red states
│   ├── Navbar.tsx         # Header with progress stats & reset
│   ├── ProgressBar.tsx    # Clean animated progress bar
│   ├── QuestionCard.tsx   # Core question viewer with book diagrams & solutions
│   ├── ResultsCard.tsx    # Score summary, pass/fail badge & actions
│   ├── Sidebar.tsx        # Minimal navigation drawer
│   └── TopicCard.tsx      # Subject module cards with progress indicators
├── data/
│   ├── questions.ts       # Authentic verified question catalogue with images & pages
│   └── topics.ts          # 14 official curriculum topics + Final Exam
├── hooks/
│   ├── useProgress.ts     # localStorage manager (answers, accuracy, mistakes, history)
│   └── useQuiz.ts         # Active quiz lifecycle and timer state
├── pages/
│   ├── Dashboard.tsx      # High-level overview, quick practice launchpad & stats
│   ├── Quiz.tsx           # Full quiz interface with timer & navigator
│   ├── Results.tsx        # Post-quiz review with question-by-question breakdown
│   ├── ReviewMistakes.tsx # Targeted practice for incorrect questions
│   └── Topics.tsx         # Filterable directory of all curriculum lessons
├── utils/
│   └── quizHelpers.ts     # Types, scoring, time formatting & 80% pass rule
├── App.tsx                # Main view router & state wiring
├── main.tsx               # React root entrypoint
└── index.css              # Tailwind CSS directives & typography
public/
└── book-images/           # High-resolution illustrations & road signs
```

---

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Installation
```bash
npm install
```

### Development
Start the local development server:
```bash
npm run dev
```

### Production Build
Compile the client application for production:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```
