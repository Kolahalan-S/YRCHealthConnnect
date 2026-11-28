import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Brain,
  Droplets,
  Activity,
  Heart,
  Zap,
  Shield,
  Gift,
  Search,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Sparkles,
  Award,
  X,
  Compass,
  Check,
  RotateCcw,
} from 'lucide-react';
import { healthTopics } from '../data/topics';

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

// Theme configurations tailored for each health topic
const topicThemes: Record<
  string,
  {
    iconBg: string;
    iconColor: string;
    badgeBg: string;
    badgeText: string;
    borderHover: string;
    gradientAccent: string;
    glow: string;
  }
> = {
  'mental-health': {
    iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    iconColor: 'text-indigo-600',
    badgeBg: 'bg-indigo-100 text-indigo-800',
    badgeText: 'text-indigo-700',
    borderHover: 'hover:border-indigo-300',
    gradientAccent: 'from-indigo-500/10 to-purple-500/10',
    glow: 'group-hover:shadow-indigo-100',
  },
  'blood-donation': {
    iconBg: 'bg-rose-50 text-rose-600 border-rose-100',
    iconColor: 'text-rose-600',
    badgeBg: 'bg-rose-100 text-rose-800',
    badgeText: 'text-rose-700',
    borderHover: 'hover:border-rose-300',
    gradientAccent: 'from-rose-500/10 to-red-500/10',
    glow: 'group-hover:shadow-rose-100',
  },
  'diabetes-awareness': {
    iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    iconColor: 'text-emerald-600',
    badgeBg: 'bg-emerald-100 text-emerald-800',
    badgeText: 'text-emerald-700',
    borderHover: 'hover:border-emerald-300',
    gradientAccent: 'from-emerald-500/10 to-teal-500/10',
    glow: 'group-hover:shadow-emerald-100',
  },
  'anemia-awareness': {
    iconBg: 'bg-amber-50 text-amber-700 border-amber-100',
    iconColor: 'text-amber-700',
    badgeBg: 'bg-amber-100 text-amber-800',
    badgeText: 'text-amber-800',
    borderHover: 'hover:border-amber-300',
    gradientAccent: 'from-amber-500/10 to-yellow-500/10',
    glow: 'group-hover:shadow-amber-100',
  },
  'nutrition-lifestyle': {
    iconBg: 'bg-blue-50 text-blue-600 border-blue-100',
    iconColor: 'text-blue-600',
    badgeBg: 'bg-blue-100 text-blue-800',
    badgeText: 'text-blue-700',
    borderHover: 'hover:border-blue-300',
    gradientAccent: 'from-blue-500/10 to-sky-500/10',
    glow: 'group-hover:shadow-blue-100',
  },
  'hygiene-prevention': {
    iconBg: 'bg-teal-50 text-teal-600 border-teal-100',
    iconColor: 'text-teal-600',
    badgeBg: 'bg-teal-100 text-teal-800',
    badgeText: 'text-teal-700',
    borderHover: 'hover:border-teal-300',
    gradientAccent: 'from-teal-500/10 to-cyan-500/10',
    glow: 'group-hover:shadow-teal-100',
  },
  'organ-donation': {
    iconBg: 'bg-purple-50 text-purple-600 border-purple-100',
    iconColor: 'text-purple-600',
    badgeBg: 'bg-purple-100 text-purple-800',
    badgeText: 'text-purple-700',
    borderHover: 'hover:border-purple-300',
    gradientAccent: 'from-purple-500/10 to-violet-500/10',
    glow: 'group-hover:shadow-purple-100',
  },
};

export default function Topics() {
  const [searchQuery, setSearchQuery] = useState('');
  const [visitedTopics, setVisitedTopics] = useState<string[]>([]);
  const [activeFilter, setActiveFilter] = useState<'all' | 'visited' | 'unvisited'>('all');

  // Read progress from sessionStorage on mount
  useEffect(() => {
    const loadProgress = () => {
      try {
        const stored = sessionStorage.getItem('yrc_progress');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed?.visitedTopics)) {
            setVisitedTopics(parsed.visitedTopics);
          }
        }
      } catch {
        // sessionStorage unavailable or invalid
      }
    };

    loadProgress();

    // Listen for custom or storage updates
    window.addEventListener('yrc_progress_updated', loadProgress);
    window.addEventListener('storage', loadProgress);

    return () => {
      window.removeEventListener('yrc_progress_updated', loadProgress);
      window.removeEventListener('storage', loadProgress);
    };
  }, []);

  // Filter topics based on search query and visit status
  const filteredTopics = useMemo(() => {
    return healthTopics.filter((topic) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.subtitle.toLowerCase().includes(q) ||
        topic.description.toLowerCase().includes(q) ||
        topic.keyFacts.some((fact) => fact.toLowerCase().includes(q));

      const isVisited = visitedTopics.includes(topic.id);

      if (!matchesSearch) return false;
      if (activeFilter === 'visited') return isVisited;
      if (activeFilter === 'unvisited') return !isVisited;
      return true;
    });
  }, [searchQuery, visitedTopics, activeFilter]);

  const totalTopics = healthTopics.length;
  const visitedCount = visitedTopics.filter((id) =>
    healthTopics.some((t) => t.id === id)
  ).length;
  const progressPercent = Math.round((visitedCount / totalTopics) * 100);

  return (
    <div className="min-h-screen bg-surface">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50/70 via-white to-surface py-16 md:py-20 border-b border-border/60">
        {/* Subtle decorative background elements */}
        <div className="absolute top-0 right-1/4 -translate-y-12 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 translate-y-12 w-80 h-80 bg-accent-100/30 rounded-full blur-3xl pointer-events-none" />

        <div className="container-site relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-primary/20 shadow-sm text-xs font-semibold uppercase tracking-wider text-primary mb-4">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              Youth Red Cross Health Initiative
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-text-primary tracking-tight leading-tight">
              Explore <span className="gradient-text">Health Topics</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl mx-auto">
              Clear, evidence-based educational guides curated by Youth Red Cross.
              Learn verified medical facts, debunk common health myths, and build
              lifelong preventive habits.
            </p>

            {/* Quick highlight badges */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 mt-6 text-xs text-text-muted">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-border shadow-xs">
                <BookOpen className="w-3.5 h-3.5 text-primary" />
                7 Core Health Domains
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-border shadow-xs">
                <Shield className="w-3.5 h-3.5 text-primary" />
                WHO & CDC Sourced
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-border shadow-xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                Interactive Myth vs Fact
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container-site py-10 md:py-14 space-y-10">
        {/* 'Your Learning Progress' Mini Section */}
        <section
          aria-labelledby="progress-heading"
          className="bg-white rounded-3xl p-6 md:p-8 border border-border shadow-card relative overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <Award className="w-4 h-4 text-primary" />
                Learning Journey
              </div>
              <h2
                id="progress-heading"
                className="font-display text-2xl font-bold text-text-primary flex items-center gap-2.5"
              >
                Your Learning Progress
                {visitedCount === totalTopics && (
                  <span className="badge bg-emerald-100 text-emerald-800 text-xs font-semibold py-1 px-2.5">
                    All Explored!
                  </span>
                )}
              </h2>
              <p className="text-sm text-text-muted max-w-2xl">
                {visitedCount === 0
                  ? 'You haven’t explored any topics yet. Click on any health topic card below to begin your learning journey.'
                  : visitedCount === totalTopics
                  ? 'Congratulations! You have visited all 7 health topics. Test your understanding with the interactive quiz.'
                  : `You have explored ${visitedCount} of ${totalTopics} topics (${progressPercent}%). Keep going to complete the full health curriculum!`}
              </p>
            </div>

            {/* Progress Counter & CTA */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 lg:gap-6 bg-surface p-4 sm:p-5 rounded-2xl border border-border shrink-0">
              <div className="text-left sm:text-right">
                <div className="text-2xl font-display font-extrabold text-primary">
                  {visitedCount} <span className="text-base font-normal text-text-muted">/ {totalTopics}</span>
                </div>
                <div className="text-xs font-medium text-text-muted">Topics Explored</div>
              </div>

              <div className="w-full sm:w-36">
                <div className="flex justify-between text-xs font-semibold text-text-primary mb-1.5">
                  <span>Progress</span>
                  <span className="text-primary">{progressPercent}%</span>
                </div>
                <div className="h-2.5 w-full bg-border/60 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-700 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {visitedCount > 0 && (
                <Link
                  to="/learn"
                  className="btn-primary btn-sm whitespace-nowrap self-stretch sm:self-auto justify-center"
                >
                  Start Quiz
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* Quick Topic Status Pills */}
          <div className="mt-6 pt-6 border-t border-border flex flex-wrap gap-2 items-center">
            <span className="text-xs font-semibold text-text-muted mr-1">Topic Checklist:</span>
            {healthTopics.map((topic) => {
              const isVisited = visitedTopics.includes(topic.id);
              return (
                <Link
                  key={topic.id}
                  to={`/topics/${topic.id}`}
                  className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full transition-all ${
                    isVisited
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 font-medium'
                      : 'bg-surface text-text-muted border border-border hover:border-primary/40 hover:text-text-primary'
                  }`}
                  title={isVisited ? `${topic.title} (Explored)` : `${topic.title} (Unexplored)`}
                >
                  {isVisited ? (
                    <Check className="w-3 h-3 text-emerald-600" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-text-muted/40" />
                  )}
                  {topic.title}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Search, Filter & Controls Bar */}
        <section aria-label="Search and filters" className="space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search topics, symptoms, conditions..."
                className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 shadow-xs transition-all"
                aria-label="Search topics by name or keyword"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface"
                  aria-label="Clear search query"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filter Toggle Buttons */}
            <div className="flex items-center gap-1.5 bg-white p-1 rounded-2xl border border-border self-start md:self-auto shadow-xs">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === 'all'
                    ? 'bg-primary text-white shadow-xs'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                All Topics ({totalTopics})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('visited')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === 'visited'
                    ? 'bg-primary text-white shadow-xs'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                Visited ({visitedCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('unvisited')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === 'unvisited'
                    ? 'bg-primary text-white shadow-xs'
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                To Explore ({totalTopics - visitedCount})
              </button>
            </div>
          </div>

          {/* Results summary / active filters info */}
          <div className="flex items-center justify-between text-xs text-text-muted px-1">
            <span>
              Showing {filteredTopics.length} of {totalTopics} health topics
              {searchQuery && (
                <span className="font-medium text-text-primary">
                  {' '}matching &quot;{searchQuery}&quot;
                </span>
              )}
            </span>
            {(searchQuery || activeFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                className="text-primary hover:underline font-medium flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Reset filters
              </button>
            )}
          </div>
        </section>

        {/* 7 Topic Cards in Responsive Grid */}
        {filteredTopics.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredTopics.map((topic) => {
              const IconComponent = iconMap[topic.icon] || Heart;
              const theme = topicThemes[topic.id] || {
                iconBg: 'bg-primary-50 text-primary border-primary-100',
                iconColor: 'text-primary',
                badgeBg: 'bg-primary-100 text-primary-800',
                badgeText: 'text-primary-700',
                borderHover: 'hover:border-primary-300',
                gradientAccent: 'from-primary-500/10 to-emerald-500/10',
                glow: 'group-hover:shadow-primary-100',
              };
              const isVisited = visitedTopics.includes(topic.id);

              return (
                <article
                  key={topic.id}
                  className={`group bg-white rounded-3xl border border-border ${theme.borderHover} shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col overflow-hidden relative`}
                >
                  {/* Decorative gradient banner accent */}
                  <div
                    className={`h-2.5 w-full bg-gradient-to-r ${theme.gradientAccent}`}
                    style={{ backgroundColor: `${topic.color}15` }}
                  />

                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    {/* Top row: Icon and Visited Badge */}
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div
                        className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-xs ${theme.iconBg}`}
                        style={{ borderColor: `${topic.color}30` }}
                      >
                        <IconComponent className={`w-7 h-7 ${theme.iconColor}`} />
                      </div>

                      {isVisited ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          Explored
                        </span>
                      ) : (
                        <span className="text-xs text-text-muted px-2.5 py-1 rounded-full bg-surface border border-border">
                          New Topic
                        </span>
                      )}
                    </div>

                    {/* Topic Title & Subtitle */}
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary tracking-tight group-hover:text-primary transition-colors">
                      {topic.title}
                    </h3>

                    <p
                      className="text-xs font-semibold tracking-wide uppercase mt-1 mb-3"
                      style={{ color: topic.color }}
                    >
                      {topic.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-text-muted leading-relaxed line-clamp-3 mb-6 flex-1">
                      {topic.description}
                    </p>

                    {/* Content highlights pills */}
                    <div className="flex flex-wrap items-center gap-2 mb-6 pt-4 border-t border-border/70 text-[11px] text-text-muted">
                      <span className="px-2.5 py-1 rounded-lg bg-surface border border-border">
                        {topic.keyFacts.length} Key Facts
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-surface border border-border">
                        {topic.mythsVsFacts.length} Myths Debunked
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-surface border border-border">
                        {topic.sources.length} Sources
                      </span>
                    </div>

                    {/* Explore Topic Button */}
                    <Link
                      to={`/topics/${topic.id}`}
                      className="btn-primary w-full justify-between group-hover:bg-primary-600 shadow-sm"
                      aria-label={`Explore topic: ${topic.title}`}
                    >
                      <span>Explore Topic</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Empty Search State */
          <div className="bg-white rounded-3xl p-12 text-center border border-border shadow-card max-w-lg mx-auto">
            <div className="w-16 h-16 bg-surface rounded-2xl flex items-center justify-center mx-auto mb-4 text-text-muted">
              <Compass className="w-8 h-8" />
            </div>
            <h3 className="font-display text-xl font-bold text-text-primary mb-2">
              No matching health topics found
            </h3>
            <p className="text-sm text-text-muted mb-6">
              We couldn’t find any topics matching &quot;{searchQuery}&quot;. Try adjusting your keywords or browse all health topics.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('all');
              }}
              className="btn-primary"
            >
              Reset Search & Filters
            </button>
          </div>
        )}

        {/* Bottom Banner to Health Quiz */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-primary-600 to-primary-700 text-white p-8 md:p-12 shadow-card">
          <div className="relative z-10 max-w-2xl">
            <span className="badge bg-white/20 text-white text-xs font-semibold mb-3">
              Reinforce Your Learning
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-3">
              Put Your Health Knowledge to the Test
            </h2>
            <p className="text-primary-100 text-sm md:text-base leading-relaxed mb-6">
              Every topic you explore prepares you for our interactive Health Literacy Quiz.
              Complete all questions, debunk common misconceptions, and download your knowledge certificate.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/learn" className="btn bg-white text-primary hover:bg-gray-100 font-semibold">
                Take the Health Quiz
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/lifestyle"
                className="btn bg-primary-700/60 hover:bg-primary-700 text-white border border-white/20 text-sm font-medium"
              >
                Explore Lifestyle Habits
              </Link>
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        </section>
      </div>
    </div>
  );
}
