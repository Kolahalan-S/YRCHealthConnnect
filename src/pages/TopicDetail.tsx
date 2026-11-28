import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Brain,
  Droplets,
  Activity,
  Heart,
  Zap,
  Shield,
  Gift,
  Check,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  BookOpen,
  ChevronDown,
  ChevronUp,
  RotateCw,
  PhoneCall,
  BookmarkCheck,
} from 'lucide-react';
import { getTopicById, healthTopics } from '../data/topics';
import type { HealthTopic } from '../types';

// Map icon names from data to Lucide icon components
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain,
  Droplets,
  Activity,
  Heart,
  Zap,
  Shield,
  Gift,
};

// Known external source URLs for official health organizations
const sourceUrls: Record<string, string> = {
  WHO: 'https://www.who.int',
  CDC: 'https://www.cdc.gov',
  NIH: 'https://www.nih.gov',
  'American Red Cross': 'https://www.redcrossblood.org',
  'eRaktKosh India': 'https://eraktkosh.mohfw.gov.in',
  'IDF (International Diabetes Federation)': 'https://idf.org',
  'iCall India': 'https://icallhelpline.org',
  'Vandrevala Foundation': 'https://www.vandrevalafoundation.com',
  UNICEF: 'https://www.unicef.org',
  'National Sleep Foundation': 'https://www.thensf.org',
  PAHO: 'https://www.paho.org',
  FDA: 'https://www.fda.gov',
  'NOTTO India': 'https://notto.mohfw.gov.in',
  'Ministry of Health India': 'https://www.mohfw.gov.in',
  'GODT (Global Observatory on Donation and Transplantation)':
    'http://www.transplant-observatory.org',
};

export default function TopicDetail() {
  const { topicId } = useParams<{ topicId: string }>();
  const topic: HealthTopic | undefined = topicId ? getTopicById(topicId) : undefined;

  // Flip cards state: array of booleans tracking flip status for each myth card
  const [flipped, setFlipped] = useState<boolean[]>([]);

  // Accordion state for Risk Factors section: tracks open/closed items
  const [openRisks, setOpenRisks] = useState<Record<number, boolean>>({});

  // Reset states and initialize flipped array when topic changes
  useEffect(() => {
    if (topic) {
      setFlipped(new Array(topic.mythsVsFacts.length).fill(false));
      // By default open the first 2 risk factors for discovery
      const initialOpen: Record<number, boolean> = {};
      if (topic.riskFactors) {
        topic.riskFactors.forEach((_, idx) => {
          initialOpen[idx] = idx < 3;
        });
      }
      setOpenRisks(initialOpen);
    }
  }, [topic]);

  // On mount: mark topic visited in sessionStorage under 'yrc_progress'
  useEffect(() => {
    if (!topicId || !topic) return;

    try {
      const raw = sessionStorage.getItem('yrc_progress');
      const progress = raw
        ? JSON.parse(raw)
        : {
            visitedTopics: [],
            completedQuiz: false,
            quizScore: 0,
            totalQuestions: 0,
            habitChecked: [],
            lastUpdated: new Date().toISOString(),
          };

      if (!Array.isArray(progress.visitedTopics)) {
        progress.visitedTopics = [];
      }

      if (!progress.visitedTopics.includes(topicId)) {
        progress.visitedTopics.push(topicId);
        progress.lastUpdated = new Date().toISOString();
        sessionStorage.setItem('yrc_progress', JSON.stringify(progress));

        // Dispatch custom event to notify same-window listeners
        window.dispatchEvent(new Event('yrc_progress_updated'));
      }
    } catch (err) {
      console.error('Error updating progress in sessionStorage:', err);
    }
  }, [topicId, topic]);

  // Flip card toggle handler
  const handleFlip = (index: number) => {
    setFlipped((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  // Flip all cards helper
  const handleFlipAll = (flipTo: boolean) => {
    if (!topic) return;
    setFlipped(new Array(topic.mythsVsFacts.length).fill(flipTo));
  };

  // Toggle risk factor accordion item
  const toggleRisk = (index: number) => {
    setOpenRisks((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // Calculate Next & Previous topics for bottom navigation
  const { prevTopic, nextTopic } = useMemo(() => {
    if (!topic) return { prevTopic: null, nextTopic: null };
    const currentIndex = healthTopics.findIndex((t) => t.id === topic.id);
    const prev = currentIndex > 0 ? healthTopics[currentIndex - 1] : null;
    const next =
      currentIndex >= 0 && currentIndex < healthTopics.length - 1
        ? healthTopics[currentIndex + 1]
        : null;
    return { prevTopic: prev, nextTopic: next };
  }, [topic]);

  // 404 View if topic is not found
  if (!topic) {
    return (
      <div className="min-h-screen bg-surface py-20">
        <div className="container-site max-w-xl mx-auto text-center">
          <div className="bg-white rounded-3xl p-10 md:p-12 border border-border shadow-card">
            <div className="w-16 h-16 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-extrabold text-text-primary mb-3">
              Health Topic Not Found
            </h1>
            <p className="text-text-muted text-sm md:text-base leading-relaxed mb-8">
              The topic you requested (&quot;{topicId}&quot;) could not be found. It may have been renamed or moved.
            </p>
            <Link to="/topics" className="btn-primary w-full sm:w-auto">
              <ArrowLeft className="w-4 h-4" />
              Browse All Health Topics
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const IconComponent = iconMap[topic.icon] || Heart;

  // Split symptoms if the first entry is a category note/context
  const symptomContextNote =
    topic.symptoms && topic.symptoms.length > 0 && topic.symptoms[0].includes(':')
      ? topic.symptoms[0]
      : null;
  const displaySymptoms =
    topic.symptoms && symptomContextNote
      ? topic.symptoms.slice(1)
      : topic.symptoms || [];

  return (
    <div className="min-h-screen bg-surface pb-20">
      {/* SECTION 1: HERO SECTION */}
      <section
        className="relative overflow-hidden pt-8 pb-14 md:pb-18 border-b border-border/70"
        style={{
          background: `linear-gradient(180deg, ${topic.color}0D 0%, rgba(255, 255, 255, 0.9) 100%)`,
        }}
      >
        <div className="container-site">
          {/* Breadcrumbs Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-text-muted mb-6"
          >
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link to="/topics" className="hover:text-primary transition-colors">
              Health Topics
            </Link>
            <span>/</span>
            <span className="font-semibold text-text-primary truncate">
              {topic.title}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              {/* Badges Row */}
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white border border-primary/20 text-primary shadow-xs">
                  <BookOpen className="w-3.5 h-3.5" />
                  Educational Content
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white border shadow-xs"
                  style={{ color: topic.color, borderColor: `${topic.color}30` }}
                >
                  <Shield className="w-3.5 h-3.5" />
                  Verified by {topic.sources.slice(0, 2).join(' & ')}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <BookmarkCheck className="w-3.5 h-3.5" />
                  Marked as Explored
                </span>
              </div>

              {/* Topic Title */}
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-primary tracking-tight leading-tight">
                {topic.title}
              </h1>

              {/* Subtitle */}
              <p
                className="mt-2 text-base sm:text-lg font-semibold tracking-wide"
                style={{ color: topic.color }}
              >
                {topic.subtitle}
              </p>

              {/* Description */}
              <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed">
                {topic.description}
              </p>
            </div>

            {/* Topic Hero Visual Card */}
            <div className="lg:w-72 shrink-0">
              <div
                className="p-6 rounded-3xl bg-white border border-border shadow-card flex flex-col items-center text-center relative overflow-hidden"
                style={{ borderTop: `4px solid ${topic.color}` }}
              >
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4 shadow-sm"
                  style={{
                    backgroundColor: `${topic.color}15`,
                    color: topic.color,
                  }}
                >
                  <IconComponent className="w-10 h-10" />
                </div>
                <div className="font-display font-bold text-lg text-text-primary">
                  {topic.title}
                </div>
                <div className="text-xs text-text-muted mt-1">
                  Youth Red Cross Curriculum
                </div>
                <div className="mt-4 pt-4 border-t border-border w-full grid grid-cols-2 gap-2 text-center text-xs">
                  <div className="bg-surface p-2 rounded-xl">
                    <span className="font-bold text-text-primary block">
                      {topic.keyFacts.length}
                    </span>
                    <span className="text-text-muted text-[11px]">Key Facts</span>
                  </div>
                  <div className="bg-surface p-2 rounded-xl">
                    <span className="font-bold text-text-primary block">
                      {topic.mythsVsFacts.length}
                    </span>
                    <span className="text-text-muted text-[11px]">Myths Debunked</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Note Alert (if topic contains an urgent medical notice) */}
          {topic.emergencyNote && (
            <div className="mt-8 p-5 rounded-2xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3.5 shadow-xs">
              <PhoneCall className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div className="text-sm">
                <strong className="font-semibold block mb-0.5">
                  Urgent Helpline & Emergency Notice:
                </strong>
                <p className="leading-relaxed">{topic.emergencyNote}</p>
              </div>
            </div>
          )}

          {/* Quick Jump In-Page Navigation Bar */}
          <div className="mt-8 pt-6 border-t border-border/80 flex flex-wrap gap-2 text-xs">
            <span className="text-text-muted py-1.5 font-medium self-center mr-1">
              Jump to:
            </span>
            <a
              href="#key-facts"
              className="px-3 py-1.5 rounded-xl bg-white border border-border hover:border-primary/40 text-text-primary transition-colors font-medium shadow-2xs"
            >
              Key Facts
            </a>
            {topic.riskFactors && topic.riskFactors.length > 0 && (
              <a
                href="#risk-factors"
                className="px-3 py-1.5 rounded-xl bg-white border border-border hover:border-primary/40 text-text-primary transition-colors font-medium shadow-2xs"
              >
                Risk Factors
              </a>
            )}
            {topic.symptoms && topic.symptoms.length > 0 && (
              <a
                href="#symptoms"
                className="px-3 py-1.5 rounded-xl bg-white border border-border hover:border-primary/40 text-text-primary transition-colors font-medium shadow-2xs"
              >
                Symptoms
              </a>
            )}
            <a
              href="#prevention"
              className="px-3 py-1.5 rounded-xl bg-white border border-border hover:border-primary/40 text-text-primary transition-colors font-medium shadow-2xs"
            >
              Prevention Strategies
            </a>
            <a
              href="#myths-vs-facts"
              className="px-3 py-1.5 rounded-xl bg-white border border-border hover:border-primary/40 text-text-primary transition-colors font-medium shadow-2xs"
            >
              Myth vs Fact ({topic.mythsVsFacts.length})
            </a>
            <a
              href="#action-steps"
              className="px-3 py-1.5 rounded-xl bg-white border border-border hover:border-primary/40 text-text-primary transition-colors font-medium shadow-2xs"
            >
              Action Steps
            </a>
            <a
              href="#sources"
              className="px-3 py-1.5 rounded-xl bg-white border border-border hover:border-primary/40 text-text-primary transition-colors font-medium shadow-2xs"
            >
              Sources
            </a>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER */}
      <div className="container-site py-12 md:py-16 space-y-16">
        {/* SECTION 2: KEY FACTS */}
        <section id="key-facts" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: topic.color }}
            />
            <span className="section-label mb-0">Evidence-Based Insights</span>
          </div>
          <h2 className="section-title text-2xl md:text-3xl mb-3">
            Key Facts & Statistics
          </h2>
          <p className="text-text-muted text-sm md:text-base max-w-3xl mb-8 leading-relaxed">
            Essential data points and verified medical statistics published by leading
            global healthcare organizations.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
            {topic.keyFacts.map((fact, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-border shadow-card hover:shadow-card-hover transition-all flex items-start gap-4"
              >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                  style={{
                    backgroundColor: `${topic.color}15`,
                    color: topic.color,
                  }}
                >
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm md:text-base text-text-primary leading-relaxed font-normal">
                    {fact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: RISK FACTORS (IF EXISTS) */}
        {topic.riskFactors && topic.riskFactors.length > 0 && (
          <section id="risk-factors" className="scroll-mt-24">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: topic.color }}
                />
                <span className="section-label mb-0">Awareness & Vulnerability</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const allCurrentlyOpen = topic.riskFactors!.every(
                    (_, idx) => openRisks[idx]
                  );
                  const newOpen: Record<number, boolean> = {};
                  topic.riskFactors!.forEach((_, idx) => {
                    newOpen[idx] = !allCurrentlyOpen;
                  });
                  setOpenRisks(newOpen);
                }}
                className="text-xs font-semibold text-primary hover:underline"
              >
                Toggle All
              </button>
            </div>

            <h2 className="section-title text-2xl md:text-3xl mb-3">
              Risk Factors & Contributing Influences
            </h2>
            <p className="text-text-muted text-sm md:text-base max-w-3xl mb-8 leading-relaxed">
              Understanding common factors that increase susceptibility helps in early
              identification and tailored prevention.
            </p>

            <div className="space-y-3">
              {topic.riskFactors.map((factor, idx) => {
                const isOpen = !!openRisks[idx];
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-border shadow-card overflow-hidden transition-all duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => toggleRisk(idx)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left gap-4 hover:bg-surface/60 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="w-7 h-7 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 font-bold text-xs">
                          {idx + 1}
                        </span>
                        <span className="font-semibold text-sm md:text-base text-text-primary">
                          {factor}
                        </span>
                      </div>
                      <div className="text-text-muted p-1">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-xs md:text-sm text-text-muted border-t border-border/50 bg-surface/30">
                        <p className="leading-relaxed">
                          Recognizing this risk factor allows individuals and families to take
                          early clinical or lifestyle interventions. Consult qualified medical
                          practitioners if multiple factors apply.
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* SECTION 4: SYMPTOMS / WARNING SIGNS (IF EXISTS) */}
        {topic.symptoms && topic.symptoms.length > 0 && (
          <section id="symptoms" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span className="section-label mb-0 text-amber-700">
                Recognize the Signs
              </span>
            </div>
            <h2 className="section-title text-2xl md:text-3xl mb-3">
              Symptoms & Warning Signs
            </h2>
            <p className="text-text-muted text-sm md:text-base max-w-3xl mb-6 leading-relaxed">
              Early recognition of symptoms enables timely intervention. Always seek qualified
              medical evaluation for diagnostic accuracy.
            </p>

            {/* Context Note banner if present */}
            {symptomContextNote && (
              <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-sm flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="font-medium leading-relaxed">{symptomContextNote}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {displaySymptoms.map((symptom, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl p-5 bg-amber-50/40 border border-amber-200/80 shadow-xs flex items-start gap-3.5 hover:bg-amber-50/70 transition-colors"
                >
                  <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm md:text-base text-amber-950 leading-relaxed">
                      {symptom}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 5: PREVENTION STRATEGIES */}
        <section id="prevention" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
            <span className="section-label mb-0 text-emerald-700">Proactive Care</span>
          </div>
          <h2 className="section-title text-2xl md:text-3xl mb-3">
            Prevention Strategies & Guidelines
          </h2>
          <p className="text-text-muted text-sm md:text-base max-w-3xl mb-8 leading-relaxed">
            Proven lifestyle adjustments, hygiene habits, and clinical preventative measures
            recommended by global authorities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
            {topic.prevention.map((strategy, idx) => (
              <div
                key={idx}
                className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-200/80 shadow-xs hover:border-emerald-300 transition-all flex items-start gap-4"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                </div>
                <div className="flex-1">
                  <span className="text-xs font-semibold text-emerald-800 block mb-1">
                    Guideline #{idx + 1}
                  </span>
                  <p className="text-sm md:text-base text-text-primary leading-relaxed">
                    {strategy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 6: MYTH VS FACT (INTERACTIVE FLIP CARDS) */}
        <section id="myths-vs-facts" className="scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                <span className="section-label mb-0 text-accent">
                  Debunking Misinformation
                </span>
              </div>
              <h2 className="section-title text-2xl md:text-3xl">
                Myth vs. Fact
              </h2>
            </div>

            {/* Flip All Controls */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => handleFlipAll(true)}
                className="btn-secondary btn-sm"
              >
                Reveal All Facts
              </button>
              <button
                type="button"
                onClick={() => handleFlipAll(false)}
                className="btn-ghost btn-sm text-text-muted"
              >
                Show All Myths
              </button>
            </div>
          </div>

          <p className="text-text-muted text-sm md:text-base max-w-3xl mb-8 leading-relaxed">
            Click any card below to flip between the widespread misconception and the
            verified medical reality.
          </p>

          {/* Interactive Flip Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {topic.mythsVsFacts.map((item, index) => {
              const isFlipped = !!flipped[index];

              return (
                <div
                  key={index}
                  className="flip-card cursor-pointer group focus:outline-none focus:ring-2 focus:ring-primary/40 rounded-3xl"
                  style={{ perspective: '1000px', minHeight: '270px' }}
                  onClick={() => handleFlip(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleFlip(index);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Myth vs Fact card ${index + 1}. Currently showing ${
                    isFlipped ? 'Fact' : 'Myth'
                  }. Click to flip.`}
                  aria-pressed={isFlipped}
                >
                  <div
                    className="flip-card-inner relative w-full h-full"
                    style={{
                      transformStyle: 'preserve-3d',
                      transition: 'transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1)',
                      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                      minHeight: '270px',
                    }}
                  >
                    {/* FRONT SIDE: MYTH */}
                    <div
                      className="flip-card-front absolute inset-0 w-full h-full bg-white rounded-3xl p-6 md:p-7 border border-red-200/90 shadow-card hover:shadow-card-hover flex flex-col justify-between"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-red-100 text-red-700">
                            <AlertCircle className="w-3.5 h-3.5 text-red-600" />
                            Myth #{index + 1}
                          </span>
                          <span className="text-[11px] text-text-muted font-medium">
                            Tap to reveal
                          </span>
                        </div>
                        <h4 className="font-display text-lg md:text-xl font-bold text-text-primary leading-snug">
                          &ldquo;{item.myth}&rdquo;
                        </h4>
                      </div>

                      <div className="pt-4 mt-4 border-t border-red-100 flex items-center justify-between text-xs text-red-600 font-semibold">
                        <span className="flex items-center gap-1.5">
                          <RotateCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
                          Click to reveal the fact
                        </span>
                        <span className="text-text-muted font-normal text-[11px]">
                          Card {index + 1} of {topic.mythsVsFacts.length}
                        </span>
                      </div>
                    </div>

                    {/* BACK SIDE: FACT */}
                    <div
                      className="flip-card-back absolute inset-0 w-full h-full bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-6 md:p-7 border border-emerald-300 shadow-card flex flex-col justify-between"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-200/80 text-emerald-900">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-800" />
                            FACT
                          </span>
                          {item.source && (
                            <span className="text-[11px] font-semibold text-emerald-800 bg-white/90 px-2.5 py-0.5 rounded-full border border-emerald-200">
                              Source: {item.source}
                            </span>
                          )}
                        </div>
                        <p className="text-sm md:text-base text-emerald-950 font-medium leading-relaxed">
                          {item.fact}
                        </p>
                      </div>

                      <div className="pt-4 mt-4 border-t border-emerald-200/70 flex items-center justify-between text-xs text-emerald-800 font-semibold">
                        <span className="flex items-center gap-1.5">
                          <RotateCw className="w-3.5 h-3.5" />
                          Click to flip back to myth
                        </span>
                        <span className="text-emerald-700/80 font-normal text-[11px]">
                          Evidence-based
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 7: ACTION STEPS */}
        <section id="action-steps" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: topic.color }}
            />
            <span className="section-label mb-0">Practical Execution</span>
          </div>
          <h2 className="section-title text-2xl md:text-3xl mb-3">
            Recommended Action Steps
          </h2>
          <p className="text-text-muted text-sm md:text-base max-w-3xl mb-8 leading-relaxed">
            Concrete actions you can take today to protect your well-being and advocate for
            healthier communities.
          </p>

          <div className="space-y-4">
            {topic.actionSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 md:p-6 border border-border shadow-card hover:shadow-card-hover transition-all flex items-start gap-4 md:gap-5"
              >
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 font-display font-extrabold text-base shadow-xs"
                  style={{
                    backgroundColor: `${topic.color}15`,
                    color: topic.color,
                  }}
                >
                  {idx + 1}
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-sm md:text-base text-text-primary font-medium leading-relaxed">
                    {step}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 8: SOURCES & REFERENCES */}
        <section id="sources" className="scroll-mt-24">
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-border shadow-card">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-5 h-5 text-primary" />
              <h3 className="font-display text-xl font-bold text-text-primary">
                Sources & Verified Medical References
              </h3>
            </div>
            <p className="text-text-muted text-xs md:text-sm mb-6 leading-relaxed max-w-2xl">
              This curriculum is synthesised directly from official guidelines published by
              national and international healthcare bodies.
            </p>

            <div className="flex flex-wrap gap-3">
              {topic.sources.map((src, idx) => {
                const targetUrl =
                  sourceUrls[src] ||
                  `https://www.google.com/search?q=${encodeURIComponent(
                    src + ' health facts'
                  )}`;

                return (
                  <a
                    key={idx}
                    href={targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-border hover:border-primary/40 hover:text-primary transition-all text-xs md:text-sm font-semibold text-text-primary group shadow-2xs"
                  >
                    <span>{src}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-text-muted group-hover:text-primary transition-colors" />
                  </a>
                );
              })}
            </div>

            <p className="text-[11px] text-text-muted mt-6 pt-4 border-t border-border">
              <strong>Disclaimer:</strong> This content is developed strictly for educational
              and awareness purposes as part of the Youth Red Cross initiative. It does not
              constitute formal medical advice. Consult qualified healthcare professionals
              for diagnosis or treatment.
            </p>
          </div>
        </section>

        {/* SECTION 9: QUIZ CTA BANNER */}
        <section className="rounded-3xl bg-gradient-to-br from-primary via-primary-600 to-primary-700 text-white p-8 md:p-12 shadow-card relative overflow-hidden">
          <div className="relative z-10 max-w-2xl">
            <span className="badge bg-white/20 text-white text-xs font-semibold mb-3">
              Knowledge Check
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-3">
              Test Your Knowledge on {topic.title}
            </h2>
            <p className="text-primary-100 text-sm md:text-base leading-relaxed mb-6">
              Ready to verify your understanding? Take the YRC Health Literacy Quiz to assess
              your grasp of {topic.title} and earn your progress certificate!
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/learn"
                className="btn bg-white text-primary hover:bg-gray-100 font-semibold btn-lg shadow-sm"
              >
                Test Your Knowledge
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/topics"
                className="btn bg-primary-700/60 hover:bg-primary-700 text-white border border-white/20 font-medium btn-lg"
              >
                Explore More Topics
              </Link>
            </div>
          </div>
          {/* Decorative ambient bubble */}
          <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        </section>

        {/* SECTION 10: BOTTOM PREVIOUS & NEXT TOPIC NAVIGATION */}
        <nav
          aria-label="Previous and next topic navigation"
          className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {prevTopic ? (
            <Link
              to={`/topics/${prevTopic.id}`}
              className="flex items-center gap-3 p-3 rounded-2xl border border-border hover:border-primary/40 bg-white transition-all w-full sm:w-auto group shadow-xs"
            >
              <ArrowLeft className="w-4 h-4 text-text-muted group-hover:text-primary group-hover:-translate-x-0.5 transition-all" />
              <div className="text-left">
                <span className="text-[11px] text-text-muted uppercase tracking-wider block font-medium">
                  Previous Topic
                </span>
                <span className="text-sm font-bold text-text-primary group-hover:text-primary transition-colors">
                  {prevTopic.title}
                </span>
              </div>
            </Link>
          ) : (
            <div />
          )}

          <Link
            to="/topics"
            className="text-xs font-semibold text-text-muted hover:text-primary py-2 px-4 rounded-xl hover:bg-surface transition-colors"
          >
            View All 7 Topics
          </Link>

          {nextTopic ? (
            <Link
              to={`/topics/${nextTopic.id}`}
              className="flex items-center justify-end gap-3 p-3 rounded-2xl border border-border hover:border-primary/40 bg-white transition-all w-full sm:w-auto group shadow-xs text-right"
            >
              <div>
                <span className="text-[11px] text-text-muted uppercase tracking-wider block font-medium">
                  Next Topic
                </span>
                <span className="text-sm font-bold text-text-primary group-hover:text-primary transition-colors">
                  {nextTopic.title}
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </div>
  );
}
