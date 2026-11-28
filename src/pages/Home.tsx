import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Brain,
  Droplets,
  Activity,
  Zap,
  Shield,
  Gift,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Sparkles,
  PhoneCall,
  HelpCircle,
  Award,
  AlertCircle,
  Compass,
} from 'lucide-react';
import { healthTopics } from '../data/topics';
import { useProgress } from '../hooks/useProgress';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain,
  Droplets,
  Activity,
  Heart,
  Zap,
  Shield,
  Gift,
};

const keyStats = [
  {
    value: '1 in 7',
    label: 'People globally live with a mental health condition',
    source: 'WHO',
    color: 'text-violet-600',
    bg: 'bg-violet-50',
  },
  {
    value: '3 Lives',
    label: 'Can be saved by a single whole-blood donation',
    source: 'Red Cross / NBTC',
    color: 'text-accent',
    bg: 'bg-accent-50',
  },
  {
    value: '80%',
    label: 'Of premature heart disease & type 2 diabetes is preventable',
    source: 'WHO',
    color: 'text-primary',
    bg: 'bg-primary-50',
  },
  {
    value: '8 Donors',
    label: 'Lives can be saved by one deceased organ donor',
    source: 'NOTTO India',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
  },
];

export default function Home() {
  const { topicsCompleted, totalTopics, completionPercent, progress, habitsCompleted } =
    useProgress();

  const hasStarted =
    topicsCompleted > 0 || progress.completedQuiz || habitsCompleted > 0;

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-surface to-white border-b border-border py-16 md:py-24">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-primary/20 shadow-xs text-primary text-xs font-semibold tracking-wide uppercase">
                <Heart className="w-3.5 h-3.5 text-accent fill-accent" />
                Youth Red Cross Health Education Initiative
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary leading-[1.1] tracking-tight">
                Empowering Youth Through{' '}
                <span className="text-primary">Evidence-Based</span> Health
                Literacy
              </h1>

              <p className="text-lg text-text-muted leading-relaxed max-w-2xl">
                YRCHealthConnect makes scientifically accurate preventive
                healthcare, mental wellness, blood and organ donation awareness,
                and everyday healthy habits accessible for college students and
                the community.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link to="/topics" className="btn-primary btn-lg">
                  Explore Health Topics
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/learn" className="btn-secondary btn-lg">
                  <Sparkles className="w-5 h-5" />
                  Take Health Quiz
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Grounded in WHO, CDC &amp; MoHFW India
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  7 Core Educational Modules
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Zero Personal Data Collected
                </span>
              </div>
            </div>

            {/* Right Column: Mission & Quick Facts Card */}
            <div className="lg:col-span-5">
              <div className="card p-6 sm:p-8 bg-white/95 backdrop-blur-sm space-y-6">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Public Health Impact
                    </p>
                    <h2 className="font-display text-xl font-bold text-text-primary mt-0.5">
                      Why Health Literacy Matters
                    </h2>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-accent-50 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-accent" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                  {keyStats.map((stat) => (
                    <div
                      key={stat.value}
                      className={`p-3.5 rounded-xl ${stat.bg} flex items-start gap-3.5`}
                    >
                      <span
                        className={`font-display font-bold text-xl shrink-0 ${stat.color}`}
                      >
                        {stat.value}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm text-text-primary font-medium leading-snug">
                          {stat.label}
                        </p>
                        <p className="text-[11px] text-text-muted mt-0.5">
                          Source: {stat.source}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-700 transition-colors"
                >
                  Learn about our Youth Red Cross mission
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Session Progress Banner (shown when user has started learning) */}
      {hasStarted && (
        <section className="bg-primary text-white py-4 border-b border-primary-700">
          <div className="container-site flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-warm-300 shrink-0" />
              <p className="text-sm font-medium">
                Your session progress:{' '}
                <span className="font-bold">
                  {topicsCompleted}/{totalTopics} topics
                </span>{' '}
                explored ({completionPercent}%)
                {progress.completedQuiz && (
                  <>
                    {' '}
                    &bull; Best quiz score:{' '}
                    <span className="font-bold">
                      {progress.quizScore}/{progress.totalQuestions}
                    </span>
                  </>
                )}
                {habitsCompleted > 0 && (
                  <>
                    {' '}
                    &bull;{' '}
                    <span className="font-bold">{habitsCompleted} habits</span>{' '}
                    checked
                  </>
                )}
              </p>
            </div>
            <Link
              to="/learn"
              className="text-xs font-semibold bg-white/15 hover:bg-white/25 px-3.5 py-1.5 rounded-lg transition-colors shrink-0"
            >
              Continue Learning &rarr;
            </Link>
          </div>
        </section>
      )}

      {/* Featured Health Topics */}
      <section className="section bg-surface">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="section-label">Core Curriculum</p>
              <h2 className="section-title">7 Essential Health Modules</h2>
              <p className="text-text-muted mt-2 max-w-2xl">
                Explore structured, jargon-free guides covering causes, warning
                signs, prevention, myths vs. facts, and practical next steps.
              </p>
            </div>
            <Link to="/topics" className="btn-secondary shrink-0 self-start">
              View All Topics
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {healthTopics.map((topic) => {
              const Icon = iconMap[topic.icon] || Heart;
              const isVisited = progress.visitedTopics.includes(topic.id);
              return (
                <Link
                  key={topic.id}
                  to={`/topics/${topic.id}`}
                  className="card-hover p-6 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${topic.bgGradient} flex items-center justify-center border border-border`}
                      >
                        <span style={{ color: topic.color }}>
                          <Icon className="w-6 h-6" />
                        </span>
                      </div>
                      {isVisited && (
                        <span className="badge bg-primary-50 text-primary">
                          <CheckCircle2 className="w-3 h-3" />
                          Explored
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-primary transition-colors">
                      {topic.title}
                    </h3>
                    <p className="text-xs font-medium text-text-muted mt-0.5 mb-3">
                      {topic.subtitle}
                    </p>
                    <p className="text-sm text-text-muted leading-relaxed line-clamp-3">
                      {topic.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border flex items-center justify-between text-xs font-semibold text-primary">
                    <span>{topic.mythsVsFacts.length} Myths Debunked</span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read Module <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Learning & Action Pathways */}
      <section className="section bg-white border-y border-border">
        <div className="container-site">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="section-label">Learn By Doing</p>
            <h2 className="section-title">Interactive Health Tools</h2>
            <p className="text-text-muted mt-3">
              Test your knowledge, bust common health myths, and build
              sustainable daily habits — all privately in your browser session.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to="/learn?tab=quiz"
              className="card-hover p-7 flex flex-col justify-between bg-gradient-to-br from-primary-50/70 to-white"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center mb-5">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-text-primary mb-2">
                  Health Knowledge Quiz
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  Challenge yourself with evidence-based questions across all 7
                  topics, with instant explanations and source citations.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                Start Quiz <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              to="/learn?tab=myths"
              className="card-hover p-7 flex flex-col justify-between bg-gradient-to-br from-accent-50/60 to-white"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-accent text-white flex items-center justify-center mb-5">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-text-primary mb-2">
                  Myth vs. Fact Cards
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  Flip interactive cards to separate common campus and community
                  misconceptions from verified medical facts.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                Explore Myths <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              to="/learn?tab=habits"
              className="card-hover p-7 flex flex-col justify-between bg-gradient-to-br from-warm-50/70 to-white"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-warm-500 text-white flex items-center justify-center mb-5">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-text-primary mb-2">
                  Daily Habit Checklist
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  Track simple, high-impact daily practices for nutrition,
                  hydration, sleep, movement, and mental wellbeing.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-warm-700">
                Open Checklist <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency & Helpline Callout + Medical Disclaimer */}
      <section className="section bg-surface">
        <div className="container-site space-y-6">
          <div className="card p-6 sm:p-8 bg-gradient-to-r from-accent-50 via-white to-primary-50 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-accent text-white flex items-center justify-center shrink-0">
                <PhoneCall className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-text-primary">
                  Need Immediate Support or Verified Helplines?
                </h2>
                <p className="text-sm text-text-muted mt-1 max-w-2xl">
                  Access India-specific mental health helplines (iCall,
                  Vandrevala Foundation, KIRAN), national blood bank portals,
                  and official WHO/CDC/MoHFW resources.
                </p>
              </div>
            </div>
            <Link to="/resources" className="btn-accent shrink-0">
              View Helplines &amp; Resources
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-white border border-border flex items-start gap-3 text-xs text-text-muted">
            <AlertCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-text-primary">Educational Disclaimer:</strong>{' '}
              YRCHealthConnect is a student-led Youth Red Cross public-health
              education platform. Content is for general awareness only and does
              not constitute medical advice, diagnosis, or treatment. Always
              consult a qualified healthcare professional for personal medical
              concerns, and dial <strong>112</strong> (India) or local
              emergency services in an urgent medical or mental health crisis.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
