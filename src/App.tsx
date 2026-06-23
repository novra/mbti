/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  Briefcase,
  Users,
  CheckCircle2,
  XCircle,
  Sparkles,
  Share2,
  RotateCcw,
  BookOpen,
  Calendar,
  Smile,
  Heart,
  HelpCircle,
  Award,
  BookMarked
} from 'lucide-react';

import { QUESTIONS, PROFILES } from './data';
import { QuizAttempt, MBTIType, MBTIResult } from './types';
import { calculateMBTI, saveQuizAttempt, getQuizHistory, clearQuizHistory } from './utils';
import DichotomyBar from './components/DichotomyBar';
import HistoryList from './components/HistoryList';

const LIKERT_OPTIONS = [
  { value: -2, label: "Agree strongly", shortLabel: "Strong Agree", ring: "ring-indigo-600", dotClass: "bg-indigo-600 scale-110 md:w-14 md:h-14 w-11 h-11" },
  { value: -1, label: "Agree slightly", shortLabel: "Agree", ring: "ring-indigo-400", dotClass: "bg-indigo-500 md:w-10 md:h-10 w-8.5 h-8.5" },
  { value: 0, label: "Neutral", shortLabel: "Neutral", ring: "ring-slate-350", dotClass: "bg-slate-300 md:w-7 md:h-7 w-6 h-6" },
  { value: 1, label: "Disagree slightly", shortLabel: "Disagree", ring: "ring-rose-400", dotClass: "bg-rose-500 md:w-10 md:h-10 w-8.5 h-8.5" },
  { value: 2, label: "Disagree strongly", shortLabel: "Strong Disagree", ring: "ring-rose-600", dotClass: "bg-rose-600 scale-110 md:w-14 md:h-14 w-11 h-11" }
];

export default function App() {
  const [currentStep, setCurrentStep] = useState<'welcome' | 'quiz' | 'results'>('welcome');
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [history, setHistory] = useState<QuizAttempt[]>([]);
  const [result, setResult] = useState<MBTIResult | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [selectedSubTab, setSelectedSubTab] = useState<'portrait' | 'strengths' | 'careers' | 'social'>('portrait');
  const [showCognitiveExpander, setShowCognitiveExpander] = useState<boolean>(false);

  // Load history on mount
  useEffect(() => {
    setHistory(getQuizHistory());
  }, []);

  const startQuiz = () => {
    setAnswers({});
    setCurrentIdx(0);
    setResult(null);
    setCurrentStep('quiz');
  };

  const handleSelectOption = (value: number) => {
    const q = QUESTIONS[currentIdx];
    setAnswers(prev => ({ ...prev, [q.id]: value }));

    // Auto-advance with small delay for a delightful tactile sensation
    if (currentIdx < QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentIdx(prev => prev + 1);
      }, 250);
    }
  };

  const jumpToQuestion = (idx: number) => {
    setCurrentIdx(idx);
  };

  const navigatePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
    }
  };

  const navigateNext = () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
    }
  };

  const handleSkip = () => {
    const q = QUESTIONS[currentIdx];
    // Record as neutral
    setAnswers(prev => ({ ...prev, [q.id]: 0 }));
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
    }
  };

  const countAnswered = () => {
    return Object.keys(answers).length;
  };

  const progressPercent = Math.round((currentIdx / QUESTIONS.length) * 100);

  const calculateAndShowResults = () => {
    // Fill remaining questions with Neutral (0) if any were skipped or missed
    const completedAnswers = { ...answers };
    QUESTIONS.forEach(q => {
      if (completedAnswers[q.id] === undefined) {
        completedAnswers[q.id] = 0;
      }
    });

    const mbtiOutput = calculateMBTI(completedAnswers);
    setResult(mbtiOutput);

    // Save and update history block
    const scoresToSave = {
      EI: mbtiOutput.dimensions.EI.percentageA, // Percentage of E
      SN: mbtiOutput.dimensions.SN.percentageA, // Percentage of S
      TF: mbtiOutput.dimensions.TF.percentageA, // Percentage of T
      JP: mbtiOutput.dimensions.JP.percentageA, // Percentage of J
    };

    saveQuizAttempt(mbtiOutput.type, scoresToSave);
    setHistory(getQuizHistory());
    setCurrentStep('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const loadPastResult = (attempt: QuizAttempt) => {
    // Reconstruct the result structure from stored attempt
    const buildBreakdown = (percentageA: number, charA: string, charB: string) => {
      const percentageB = 100 - percentageA;
      return {
        scoreA: percentageA,
        scoreB: percentageB,
        percentageA,
        percentageB,
        dominant: percentageA >= 50 ? charA : charB,
      };
    };

    const simulatedResult: MBTIResult = {
      type: attempt.type,
      dimensions: {
        EI: buildBreakdown(attempt.scores.EI, 'E', 'I'),
        SN: buildBreakdown(attempt.scores.SN, 'S', 'N'),
        TF: buildBreakdown(attempt.scores.TF, 'T', 'F'),
        JP: buildBreakdown(attempt.scores.JP, 'J', 'P'),
      }
    };

    setResult(simulatedResult);
    setCurrentStep('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearHistory = () => {
    if (confirm("Are you sure you want to clear your local assessment history?")) {
      clearQuizHistory();
      setHistory([]);
    }
  };

  const copyResultToClipboard = () => {
    if (!result) return;
    const profile = PROFILES[result.type];
    const text = `🧠 MBTI Personality Assessment Results:
------------------------------------------
My Type: ${result.type} — ${profile?.title || ''}
👉 ${profile?.shortDesc || ''}

📊 My Dichotomies Match:
• Extraversion (E) ${result.dimensions.EI.percentageA}% vs Introversion (I) ${result.dimensions.EI.percentageB}%
• Sensing (S) ${result.dimensions.SN.percentageA}% vs Intuition (N) ${result.dimensions.SN.percentageB}%
• Thinking (T) ${result.dimensions.TF.percentageA}% vs Feeling (F) ${result.dimensions.TF.percentageB}%
• Judging (J) ${result.dimensions.JP.percentageA}% vs Perceiving (P) ${result.dimensions.JP.percentageB}%

Take the test yours at: ${window.location.href}`;

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  // Render variables
  const activeQ = QUESTIONS[currentIdx];
  const totalQuestions = QUESTIONS.length;
  const currentProfile = result ? PROFILES[result.type] : null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between selection:bg-indigo-100">
      {/* Header Bar */}
      <header className="border-b border-slate-150 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setCurrentStep('welcome')}>
            <span className="p-1 px-3 bg-indigo-600 text-white rounded-lg font-mono font-bold text-xs tracking-widest uppercase">
              MBTI
            </span>
            <span className="text-sm font-bold tracking-tight text-slate-900 font-mono text-[13px] uppercase tracking-widest">
              Personality Lab
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            {currentStep === 'quiz' && (
              <span className="text-xs bg-indigo-50 font-mono text-indigo-700 px-3 py-1 rounded-full border border-indigo-100 font-bold">
                {countAnswered()} / {totalQuestions} answered
              </span>
            )}
            
            {(currentStep === 'quiz' || currentStep === 'results') && (
              <button
                onClick={() => {
                  if (confirm("Abandon active progress and return to home?")) {
                    setCurrentStep('welcome');
                  }
                }}
                className="text-slate-500 hover:text-indigo-600 leading-none transition-all text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                Exit to Home
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 md:py-12">
        <AnimatePresence mode="wait">
          
          {/* WELCOME HOME SCREEN */}
          {currentStep === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="text-center flex flex-col items-center max-w-xl mx-auto py-4"
            >
              {/* Artistic geometric icon */}
              <div className="w-16 h-16 bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200/60 transform rotate-3 mb-6">
                <Compass className="w-8 h-8 animate-spin-slow text-indigo-50" />
              </div>

              <h1 className="text-4xl md:text-5xl font-serif tracking-tight text-slate-900 mb-4 select-none font-bold">
                Discover Who You Truly Are
              </h1>
              
              <p className="text-slate-500 text-sm md:text-base mb-8 leading-relaxed font-normal">
                An elegant, user-friendly Myers-Briggs Type Indicator (MBTI) assessment. 
                Explore how you recharge your energy, absorb information, draw rational conclusions, and manage your daily lifestyle. Takes only 5 minutes.
              </p>

              <button
                id="btn-start-mbti"
                onClick={startQuiz}
                className="group inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold tracking-wide shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-200 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer text-xs uppercase"
              >
                <span>Begin Assessment</span>
                <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="w-full border-t border-slate-200/60 my-10" />

              {/* Local History Section */}
              <div className="w-full">
                <HistoryList
                  history={history}
                  onSelectAttempt={loadPastResult}
                  onClearHistory={handleClearHistory}
                />
              </div>

              {/* Philosopher Quote Footer */}
              <div className="mt-14 max-w-md italic font-serif text-sm text-slate-500 border-l border-indigo-300 pl-4 text-left select-none leading-relaxed">
                "Knowing yourself is the beginning of all wisdom. To think clearly is to know how to live."
                <span className="block not-italic text-[10px] uppercase tracking-widest text-slate-400 font-mono mt-1 font-bold">
                  — Aristotle
                </span>
              </div>
            </motion.div>
          )}

          {/* QUIZ WORKFLOW SCREEN */}
          {currentStep === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-2xl mx-auto flex flex-col gap-6"
            >
              {/* Question Header Card */}
              <div className="bg-white border border-slate-150 rounded-2xl p-6 md:p-8 shadow-md flex flex-col gap-6 relative overflow-hidden">
                
                {/* Horizontal animated progress line */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-slate-100">
                  <div
                    className="h-full bg-indigo-600 transition-all duration-300 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                {/* Subtitle / Category Label */}
                <div className="flex justify-between items-center text-xs text-slate-400 font-mono tracking-wider font-semibold uppercase">
                  <span>Dimension: {activeQ.dimension}</span>
                  <span className="bg-indigo-50 text-indigo-700 font-bold px-2.5 py-0.5 rounded-lg border border-indigo-100">
                    {activeQ.category}
                  </span>
                </div>

                {/* Question Statement */}
                <div className="min-h-24 flex items-center justify-center">
                  <p className="text-xl md:text-2xl font-serif font-semibold text-slate-900 leading-relaxed text-center">
                    {activeQ.text}
                  </p>
                </div>

                {/* Dynamic Left/Right preference indicators (User-friendly feature) */}
                <div className="px-3 py-2 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center text-[10px] md:text-xs">
                  <span className="text-indigo-600 font-bold flex items-center gap-1">
                    <span className="font-mono text-[9px] bg-indigo-50 text-indigo-700 px-1.5 py-0.2 rounded font-bold border border-indigo-100">AGREE</span>
                    {activeQ.leftLabel}
                  </span>
                  <span className="text-slate-200">|</span>
                  <span className="text-rose-600 font-bold text-right flex items-center gap-1 flex-row-reverse">
                    <span className="font-mono text-[9px] bg-rose-50 text-rose-700 px-1.5 py-0.2 rounded font-bold border border-rose-100">DISAGREE</span>
                    {activeQ.rightLabel}
                  </span>
                </div>

                {/* 5 Points Likert Interactive Slider Options */}
                <div className="flex flex-col gap-2 mt-2">
                  <div className="flex justify-between items-center px-2 py-2 md:py-4">
                    {LIKERT_OPTIONS.map((opt) => {
                      const isSelected = answers[activeQ.id] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          onClick={() => handleSelectOption(opt.value)}
                          className="flex flex-col items-center group cursor-pointer"
                        >
                          <div
                            className={`rounded-full transition-all duration-200 relative flex items-center justify-center ${opt.dotClass} ${
                              isSelected
                                ? `ring-4 ring-offset-3 font-semibold dark:ring-offset-white ${opt.ring} scale-125 shadow-md`
                                : "hover:scale-115 opacity-80"
                            }`}
                          >
                            {/* Inner selection dot bullet */}
                            {isSelected && (
                              <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-white animate-pulse" />
                            )}
                          </div>
                          
                          <span className={`text-[9px] md:text-[10px] uppercase font-mono tracking-wider mt-2.5 max-w-[55px] md:max-w-[80px] text-center select-none ${
                            isSelected ? "text-slate-900 font-extrabold" : "text-slate-400 group-hover:text-slate-600"
                          }`}>
                            {opt.shortLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  
                  {/* Option helper text */}
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1 select-none font-semibold uppercase tracking-wider">
                    <span className="text-indigo-600">Strongly Agree</span>
                    <span className="text-slate-400">Neutral</span>
                    <span className="text-rose-600">Strongly Disagree</span>
                  </div>
                </div>

                {/* Progress Controls */}
                <div className="flex justify-between items-center border-t border-slate-100 pt-5 mt-4">
                  <button
                    onClick={navigatePrev}
                    disabled={currentIdx === 0}
                    className="flex items-center gap-1 text-slate-500 hover:text-slate-900 disabled:opacity-30 disabled:hover:text-slate-500 transition-colors text-xs font-bold select-none cursor-pointer uppercase tracking-wider"
                  >
                    <ArrowLeft size={14} />
                    <span>Previous</span>
                  </button>

                  <button
                    onClick={handleSkip}
                    className="flex items-center gap-1 text-slate-400 hover:text-indigo-600 transition-colors text-xs font-semibold select-none cursor-pointer"
                    title="Mark as Neutral and go to next"
                  >
                    <span>Skip to Neutral</span>
                    <HelpCircle size={12} />
                  </button>

                  <button
                    onClick={navigateNext}
                    disabled={currentIdx === totalQuestions - 1}
                    className="flex items-center gap-1 text-slate-500 hover:text-slate-900 disabled:opacity-30 disabled:hover:text-slate-500 transition-colors text-xs font-bold select-none cursor-pointer uppercase tracking-wider"
                  >
                    <span>Next</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* Pagination Dots Indicators / Question Quick Jumper map */}
              <div className="bg-white border border-slate-150 rounded-2xl p-5 shadow-xs">
                <div className="flex flex-wrap gap-2.5 justify-center">
                  {QUESTIONS.map((q, idx) => {
                    const ansValue = answers[q.id];
                    const isAnswered = ansValue !== undefined;
                    const isActive = idx === currentIdx;

                    let dotBg = "bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-500";
                    if (isActive) dotBg = "bg-indigo-600 text-white border-2 border-indigo-400 ring-4 ring-indigo-100";
                    else if (isAnswered) {
                      dotBg = ansValue === 0
                        ? "bg-slate-350 text-white border border-slate-400" 
                        : ansValue < 0 
                          ? "bg-indigo-500 text-white border border-indigo-650" 
                          : "bg-rose-500 text-white border border-rose-650";
                    }

                    return (
                      <button
                        key={q.id}
                        onClick={() => jumpToQuestion(idx)}
                        className={`w-7.5 h-7.5 rounded-xl text-[10px] font-mono font-bold transition-all duration-150 cursor-pointer flex items-center justify-center ${dotBg} ${
                          isActive ? "scale-110 shadow-sm" : ""
                        }`}
                        title={`Go to Question ${q.id} (Category: ${q.category})`}
                      >
                        {q.id}
                      </button>
                    );
                  })}
                </div>
                
                {/* Score mapping guides description */}
                <div className="mt-4 flex text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 justify-center gap-4 select-none">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-slate-100 border border-slate-200"></span> Unanswered</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-indigo-500"></span> Agree</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-rose-500"></span> Disagree</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-slate-350"></span> Neutral</span>
                </div>
              </div>

              {/* Submit Results Block */}
              <div className="flex justify-end mt-2">
                <button
                  onClick={calculateAndShowResults}
                  className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold tracking-wider shadow-lg shadow-indigo-150 hover:bg-indigo-700 transition-all cursor-pointer text-xs uppercase hover:shadow-xl hover:shadow-indigo-200"
                >
                  {countAnswered() === totalQuestions 
                    ? "See Results & Detailed Profile" 
                    : `Submit Early with ${countAnswered()} Answered Questions`}
                </button>
              </div>

            </motion.div>
          )}

          {/* RESULTS DISPLAY SCREEN */}
          {currentStep === 'results' && result && currentProfile && (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-6"
            >
              {/* Profile Card Header Banner (Tons of character/personality) */}
              <div className={`p-8 rounded-3xl border border-dashed border-indigo-200/60 shadow-md ${currentProfile.color} text-left flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden backdrop-blur-md`}>
                
                <div className="flex flex-col gap-2 relative z-10 max-w-xl">
                  {/* Custom personality badge */}
                  <span className="inline-flex max-w-fit items-center gap-1.5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full bg-white/80 border border-indigo-100 shadow-3xs text-indigo-700">
                    {currentProfile.badge}
                  </span>

                  <h2 className="text-4xl md:text-5xl font-serif tracking-tight font-extrabold leading-tight mt-1 text-slate-950">
                    {result.type} — <span className="font-medium italic text-indigo-850">{currentProfile.title}</span>
                  </h2>

                  <p className="text-slate-700 text-sm md:text-base italic font-normal font-serif max-w-lg mt-1 mb-1 leading-relaxed">
                    "{currentProfile.shortDesc}"
                  </p>
                </div>

                <div className="relative z-10 flex flex-col sm:flex-row gap-3.5 w-full md:w-auto mt-2">
                  <button
                    onClick={copyResultToClipboard}
                    className="flex items-center justify-center gap-1.5 bg-indigo-600 border border-indigo-700 text-white font-bold px-5 py-3 rounded-2xl text-xs hover:bg-indigo-700 transition-all cursor-pointer shadow-md hover:shadow-lg hover:shadow-indigo-100 active:scale-95 flex-1 sm:flex-none uppercase tracking-wider"
                  >
                    <Share2 size={13} />
                    <span>{copied ? 'Copied Link!' : 'Share Profile'}</span>
                  </button>

                  <button
                    onClick={startQuiz}
                    className="flex items-center justify-center gap-1.5 bg-white border border-slate-250 text-slate-800 font-bold px-5 py-3 rounded-2xl text-xs hover:bg-slate-50 transition-all cursor-pointer shadow-sm active:scale-95 flex-1 sm:flex-none uppercase tracking-wider"
                  >
                    <RotateCcw size={13} className="text-indigo-600" />
                    <span>Retake Test</span>
                  </button>
                </div>

                {/* Aesthetic decorative backdrop text */}
                <span className="absolute right-0 bottom-[-40px] text-[160px] font-mono leading-none font-bold opacity-3 select-none pointer-events-none tracking-tighter text-slate-500">
                  {result.type}
                </span>
              </div>

              {/* BENTO GRID OF DETAIL MODULES */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-left">
                
                {/* Column 7: Detailed Personality Portrait narrative & Tabs */}
                <div className="lg:col-span-7 bg-white border border-slate-150 rounded-2xl p-6 shadow-md flex flex-col gap-4">
                  
                  {/* Category Selection Tabs */}
                  <div className="flex border-b border-slate-100 pb-1 gap-4 overflow-x-auto">
                    <button
                      onClick={() => setSelectedSubTab('portrait')}
                      className={`pb-2.5 font-bold text-xs transition-all relative cursor-pointer select-none border-b-2 leading-none flex items-center gap-1 shrink-0 uppercase tracking-wider ${
                        selectedSubTab === 'portrait' ? 'text-indigo-650 border-indigo-600' : 'text-slate-400 border-transparent hover:text-indigo-500'
                      }`}
                    >
                      <Smile size={12} />
                      <span>About You</span>
                    </button>
                    <button
                      onClick={() => setSelectedSubTab('strengths')}
                      className={`pb-2.5 font-bold text-xs transition-all relative cursor-pointer select-none border-b-2 leading-none flex items-center gap-1 shrink-0 uppercase tracking-wider ${
                        selectedSubTab === 'strengths' ? 'text-indigo-650 border-indigo-600' : 'text-slate-400 border-transparent hover:text-indigo-500'
                      }`}
                    >
                      <Award size={12} />
                      <span>Superpowers & Blindspots</span>
                    </button>
                    <button
                      onClick={() => setSelectedSubTab('careers')}
                      className={`pb-2.5 font-bold text-xs transition-all relative cursor-pointer select-none border-b-2 leading-none flex items-center gap-1 shrink-0 uppercase tracking-wider ${
                        selectedSubTab === 'careers' ? 'text-indigo-650 border-indigo-600' : 'text-slate-400 border-transparent hover:text-indigo-500'
                      }`}
                    >
                      <Briefcase size={12} />
                      <span>Careers</span>
                    </button>
                    <button
                      onClick={() => setSelectedSubTab('social')}
                      className={`pb-2.5 font-bold text-xs transition-all relative cursor-pointer select-none border-b-2 leading-none flex items-center gap-1 shrink-0 uppercase tracking-wider ${
                        selectedSubTab === 'social' ? 'text-indigo-650 border-indigo-600' : 'text-slate-400 border-transparent hover:text-indigo-500'
                      }`}
                    >
                      <Heart size={12} />
                      <span>Chemistry</span>
                    </button>
                  </div>

                  {/* Tab Contents */}
                  <div className="mt-1 flex-1">
                    <AnimatePresence mode="wait">
                      
                      {selectedSubTab === 'portrait' && (
                        <motion.div
                          key="portrait"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="flex flex-col gap-3"
                        >
                          <h4 className="font-serif text-lg font-bold text-slate-900 flex items-center gap-2">
                            The Portrait of an {result.type}
                          </h4>
                          <p className="text-slate-600 text-xs md:text-sm leading-relaxed whitespace-pre-line font-normal">
                            {currentProfile.longDesc}
                          </p>
                          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 mt-2">
                            <h5 className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 mb-2.5 flex items-center gap-1 font-mono">
                              <BookOpen size={11} />
                              Cognitive Energy Focus
                            </h5>
                            <ul className="grid grid-cols-2 gap-2 text-xs text-slate-600 font-semibold">
                              <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> Intuitive Visionary</li>
                              <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> Goal Architecture</li>
                              <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> Value Driven</li>
                              <li className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> Strategic Idealism</li>
                            </ul>
                          </div>
                        </motion.div>
                      )}

                      {selectedSubTab === 'strengths' && (
                        <motion.div
                          key="strengths"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="grid grid-cols-1 md:grid-cols-2 gap-5"
                        >
                          {/* Strengths card */}
                          <div className="flex flex-col gap-2">
                            <h4 className="text-[10px] font-bold text-indigo-800 uppercase tracking-widest flex items-center gap-1 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-lg w-fit font-mono">
                              <CheckCircle2 size={11} className="text-indigo-650" />
                              Superpowers
                            </h4>
                            <ul className="flex flex-col gap-2 mt-1.5">
                              {currentProfile.strengths.map((str, i) => (
                                <li key={i} className="text-slate-600 text-xs flex items-start gap-2 leading-snug font-medium">
                                  <span className="text-indigo-600 font-bold">✓</span>
                                  {str}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Blindspots card */}
                          <div className="flex flex-col gap-2">
                            <h4 className="text-[10px] font-bold text-rose-800 uppercase tracking-widest flex items-center gap-1 bg-rose-50 border border-rose-100 px-2.5 py-1 rounded-lg w-fit font-mono">
                              <XCircle size={11} className="text-rose-600" />
                              Blindspots
                            </h4>
                            <ul className="flex flex-col gap-2 mt-1.5">
                              {currentProfile.weaknesses.map((weak, i) => (
                                <li key={i} className="text-slate-600 text-xs flex items-start gap-2 leading-snug font-medium">
                                  <span className="text-rose-400 font-bold">•</span>
                                  {weak}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}

                      {selectedSubTab === 'careers' && (
                        <motion.div
                          key="careers"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="flex flex-col gap-3"
                        >
                          <h4 className="font-serif text-lg font-bold text-slate-900">Ideal Professional Ecosystems</h4>
                          <p className="text-slate-500 text-xs leading-relaxed mb-1 font-medium">
                            {result.type}s excel in career lanes that award conceptual creativity, structured analytical approaches, task leadership, or creative writing parameters.
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mt-1">
                            {currentProfile.careers.map((car, i) => (
                              <div key={i} className="p-3 bg-slate-50 border border-slate-100 px-3.5 py-3 rounded-xl flex items-center gap-2.5 hover:bg-indigo-50/40 hover:border-indigo-100 transition-colors">
                                <span className="font-mono text-indigo-500 font-bold text-xs">0{i + 1}</span>
                                <span className="text-xs font-semibold text-slate-850">{car}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {selectedSubTab === 'social' && (
                        <motion.div
                          key="social"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -5 }}
                          className="flex flex-col gap-3"
                        >
                          <h4 className="font-serif text-lg font-bold text-slate-900">Connection & Partnership Chemistry</h4>
                          <p className="text-slate-600 text-xs md:text-sm leading-relaxed whitespace-pre-line font-normal">
                            {currentProfile.relationships}
                          </p>
                          <div className="border border-slate-150 rounded-xl p-3.5 bg-slate-50/50 mt-1 flex items-start gap-3">
                            <span className="text-lg">🕯️</span>
                            <div className="flex flex-col gap-0.5">
                              <span className="text-[9px] uppercase font-bold text-indigo-500 tracking-wider font-mono">Relationship Philosophy</span>
                              <span className="text-xs text-slate-700 italic font-medium">"Pure mutual comprehension, intellectual growth loops, and authentic structural bonding."</span>
                            </div>
                          </div>
                        </motion.div>
                      )}

                    </AnimatePresence>
                  </div>
                </div>

                {/* Column 5: Dichotomies break down graph */}
                <div className="lg:col-span-5 bg-white border border-slate-150 rounded-2xl p-6 shadow-md flex flex-col gap-4">
                  <div>
                    <h3 className="text-xs font-bold tracking-wider uppercase text-slate-400 font-mono">
                      Measurement Dimensions
                    </h3>
                    <h4 className="font-serif text-lg font-bold text-slate-900">
                      Dichotomy Score Weights
                    </h4>
                  </div>

                  <div className="flex flex-col gap-4">
                    <DichotomyBar
                      labelLeft="Extraversion"
                      charLeft="E"
                      descLeft="Energized by outer actions & groups"
                      labelRight="Introversion"
                      charRight="I"
                      descRight="Energized by quiet focus & solitude"
                      footerLeft="Social Energy"
                      footerRight="Recharging Solitude"
                      breakdown={result.dimensions.EI}
                    />

                    <DichotomyBar
                      labelLeft="Sensing"
                      charLeft="S"
                      descLeft="Observes physical details & facts"
                      labelRight="Intuition"
                      charRight="N"
                      descRight="Seeks meta theories & ideas"
                      footerLeft="Concrete Evidence"
                      footerRight="Possibility Seekers"
                      breakdown={result.dimensions.SN}
                    />

                    <DichotomyBar
                      labelLeft="Thinking"
                      charLeft="T"
                      descLeft="Governed by objective rules"
                      labelRight="Feeling"
                      charRight="F"
                      descRight="Governed by values & empathy"
                      footerLeft="Truth Analysis"
                      footerRight="Harmony Builders"
                      breakdown={result.dimensions.TF}
                    />

                    <DichotomyBar
                      labelLeft="Judging"
                      charLeft="J"
                      descLeft="Schedules, plans, & structures"
                      labelRight="Perceiving"
                      charRight="P"
                      descRight="Adaptable & spontaneous options"
                      footerLeft="Milestone Planning"
                      footerRight="Organic Experience"
                      breakdown={result.dimensions.JP}
                    />
                  </div>
                </div>

              </div>

              {/* BENTO GRID ROW 2: Famous Figures & Educational Cognitive Expander */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
                
                {/* Famous Figures module */}
                <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-md flex flex-col gap-3">
                  <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                    <h4 className="text-[10px] font-bold tracking-wider uppercase text-slate-400 font-mono">
                      Iconic Kinships
                    </h4>
                    <span className="text-[10px] text-indigo-600 font-mono font-bold tracking-wider uppercase">SHARED ARCHETYPE</span>
                  </div>
                  
                  <h3 className="font-serif text-lg font-bold text-slate-900 mb-2">
                    Famous {result.type}s to Inspire Your Goals
                  </h3>

                  <div className="grid grid-cols-2 gap-2.5">
                    {currentProfile.famousPeople.map((person, i) => (
                      <div key={i} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex flex-col gap-0.5 hover:bg-slate-100/40 hover:border-indigo-100 transition-colors">
                        <span className="text-xs font-bold text-slate-800">{person}</span>
                        <span className="text-[9px] uppercase tracking-wider text-slate-400 font-mono">Category Match</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Educational Cognitive functions info toggle */}
                <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-md flex flex-col gap-3 justify-between">
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-baseline border-b border-slate-100 pb-2">
                      <h4 className="text-[10px] font-bold tracking-wider uppercase text-slate-400 font-mono">
                        Educational Catalyst
                      </h4>
                      <span className="text-[9px] font-mono font-bold bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded text-indigo-700">COGNITIVE INDEX</span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-slate-900">
                      Understand Cognitive Functions
                    </h3>
                    
                    <p className="text-slate-500 text-xs leading-relaxed font-normal">
                      The four-letter standard code is a shorthand representer for a sequence of 4 cognitive functions (Dominant, Aux, Tertiary, Inferior) directing how your brain computes.
                    </p>
                  </div>

                  {/* Interactive toggle block */}
                  <div className="mt-3">
                    <button
                      onClick={() => setShowCognitiveExpander(!showCognitiveExpander)}
                      className="w-full text-left bg-slate-50 hover:bg-indigo-50/20 border border-slate-150 hover:border-indigo-200 px-4 py-3 rounded-xl flex justify-between items-center text-xs font-bold text-slate-700 tracking-tight cursor-pointer transition-colors"
                    >
                      <span className="uppercase text-[10px] tracking-wider font-mono">
                        {showCognitiveExpander ? 'Collapse Cognitive Table' : 'Expand Cognitive Map'}
                      </span>
                      <span className="text-indigo-600 font-bold">{showCognitiveExpander ? '–' : '+'}</span>
                    </button>

                    <AnimatePresence>
                      {showCognitiveExpander && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden mt-3"
                        >
                          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex flex-col gap-2 text-[11px] text-slate-600 bg-white">
                            <div className="flex justify-between border-b border-slate-100 pb-1.5">
                              <span className="font-bold text-slate-800">Dominant Function</span>
                              <span className="font-mono text-slate-500">Filters all values (Primary)</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 pb-1.5">
                              <span className="font-bold text-slate-800">Auxiliary Function</span>
                              <span className="font-mono text-slate-500">Supports decisions (Secondary)</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 pb-1.5">
                              <span className="font-bold text-slate-800">Tertiary Function</span>
                              <span className="font-mono text-slate-500">Creative playground (Internal)</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="font-bold text-slate-800">Inferior Function</span>
                              <span className="font-mono text-slate-500">Stress reaction (Hidden potential)</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

              </div>

              {/* History list inside outcome panel to look complete */}
              <div className="mt-4 border-t border-slate-200/50 pt-8">
                <HistoryList
                  history={history}
                  onSelectAttempt={loadPastResult}
                  onClearHistory={handleClearHistory}
                />
              </div>

              {/* Back button wrapper */}
              <div className="flex justify-center mt-6">
                <button
                  onClick={() => {
                    setCurrentStep('welcome');
                    setResult(null);
                  }}
                  className="px-6 py-3 bg-slate-100 border border-slate-200 rounded-xl font-bold text-xs uppercase tracking-wider text-slate-600 hover:text-slate-900 transition-colors cursor-pointer select-none"
                >
                  Return to Home Lounge
                </button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer copyright */}
      <footer className="border-t border-slate-100 py-6 bg-white/50 text-center select-none">
        <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2">
          <p className="text-[11px] text-slate-400 font-medium">
            © 2026 MBTI Personality Lab. Crafted with pristine aesthetics and responsive design. This tool serves educational exploration and should not substitute medical evaluation.
          </p>
          <p className="text-[10px] text-slate-400 tracking-wider uppercase font-mono font-bold">
            V1.0.0 Stable
          </p>
        </div>
      </footer>

    </div>
  );
}
