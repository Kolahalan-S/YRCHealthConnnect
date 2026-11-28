import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  HelpCircle,
  BookOpen,
  CheckSquare,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Award,
  Sparkles,
  Lightbulb,
  RotateCw,
  Trash2,
} from 'lucide-react';
import { healthTopics } from '../data/topics';
import { quizQuestions } from '../data/quiz';
import { habitItems } from '../data/habits';
import { useProgress } from '../hooks/useProgress';

type TabId = 'quiz' | 'myths' | 'habits';

export default function Learn() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as TabId) || 'quiz';
  const [activeTab, setActiveTab] = useState<TabId>(
    ['quiz', 'myths', 'habits'].includes(initialTab) ? initialTab : 'quiz'
  );

  const {
    progress,
    saveQuizResult,
    toggleHabit,
    resetProgress,
    topicsCompleted,
    totalTopics,
    completionPercent,
    habitsCompleted,
  } = useProgress();

  useEffect(() => {
    const paramTab = searchParams.get('tab') as TabId;
    if (paramTab && ['quiz', 'myths', 'habits'].includes(paramTab)) {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  // ── QUIZ STATE ──────────────────────────────────────────────────────────────
  const [quizTopicFilter, setQuizTopicFilter] = useState<string>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const filteredQuestions = useMemo(() => {
    const pool =
      quizTopicFilter === 'all'
        ? quizQuestions
        : quizQuestions.filter((q) => q.topicId === quizTopicFilter);
    return pool.slice(0, 10);
  }, [quizTopicFilter]);

  const resetQuiz = (newFilter?: string) => {
    if (newFilter !== undefined) setQuizTopicFilter(newFilter);
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  const currentQuestion = filteredQuestions[currentIdx];

  const handleSubmitAnswer = () => {
    if (selectedOption === null || !currentQuestion) return;
    setSubmitted(true);
    if (selectedOption === currentQuestion.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < filteredQuestions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
      setSubmitted(false);
    } else {
      setQuizFinished(true);
      saveQuizResult(score, filteredQuestions.length);
    }
  };

  // ── MYTH VS FACT STATE ──────────────────────────────────────────────────────
  const [mythTopicFilter, setMythTopicFilter] = useState<string>('all');
  const [revealedMyths, setRevealedMyths] = useState<Record<string, boolean>>({});

  const allMyths = useMemo(() => {
    const items: Array<{
      key: string;
      topicId: string;
      topicTitle: string;
      myth: string;
      fact: string;
      source?: string;
    }> = [];
    healthTopics.forEach((topic) => {
      if (mythTopicFilter === 'all' || mythTopicFilter === topic.id) {
        topic.mythsVsFacts.forEach((mf, idx) => {
          items.push({
            key: `${topic.id}-${idx}`,
            topicId: topic.id,
            topicTitle: topic.title,
            myth: mf.myth,
            fact: mf.fact,
            source: mf.source,
          });
        });
      }
    });
    return items;
  }, [mythTopicFilter]);

  const toggleMyth = (key: string) => {
    setRevealedMyths((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // ── HABITS GROUPED BY CATEGORY ──────────────────────────────────────────────
  const habitCategories = useMemo(() => {
    const map = new Map<string, typeof habitItems>();
    habitItems.forEach((item) => {
      const list = map.get(item.category) || [];
      list.push(item);
      map.set(item.category, list);
    });
    return Array.from(map.entries());
  }, []);

  return (
    <div className="animate-fade-in bg-surface min-h-screen pb-20">
      {/* Header */}
      <section className="bg-white border-b border-border py-12 md:py-16">
        <div className="container-site">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="section-label">Interactive Learning Hub</p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
                Learn, Test &amp; Build Healthy Habits
              </h1>
              <p className="text-text-muted mt-2 max-w-2xl">
                Reinforce your health literacy through evidence-based quizzes,
                myth-busting cards, and a daily habit checklist. All progress
                stays privately in your browser session.
              </p>
            </div>

            {/* Session Progress Card */}
            <div className="card p-4 sm:p-5 bg-primary-50/60 border-primary/20 flex flex-wrap items-center gap-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  Topics Explored
                </p>
                <p className="font-display text-xl font-bold text-text-primary">
                  {topicsCompleted}/{totalTopics}{' '}
                  <span className="text-xs font-normal text-text-muted">
                    ({completionPercent}%)
                  </span>
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  Best Quiz Score
                </p>
                <p className="font-display text-xl font-bold text-text-primary">
                  {progress.completedQuiz
                    ? `${progress.quizScore}/${progress.totalQuestions}`
                    : '—'}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  Habits Checked
                </p>
                <p className="font-display text-xl font-bold text-text-primary">
                  {habitsCompleted}/{habitItems.length}
                </p>
              </div>
              <button
                type="button"
                onClick={resetProgress}
                className="btn-ghost btn-sm text-text-muted hover:text-accent"
                title="Reset session progress"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div
            className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-border"
            role="tablist"
            aria-label="Interactive learning tools"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'quiz'}
              onClick={() => handleTabChange('quiz')}
              className={`btn ${
                activeTab === 'quiz'
                  ? 'btn-primary'
                  : 'bg-surface text-text-primary hover:bg-primary-50'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              Health Quiz
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'myths'}
              onClick={() => handleTabChange('myths')}
              className={`btn ${
                activeTab === 'myths'
                  ? 'btn-primary'
                  : 'bg-surface text-text-primary hover:bg-primary-50'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Myth vs. Fact ({allMyths.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'habits'}
              onClick={() => handleTabChange('habits')}
              className={`btn ${
                activeTab === 'habits'
                  ? 'btn-primary'
                  : 'bg-surface text-text-primary hover:bg-primary-50'
              }`}
            >
              <CheckSquare className="w-4 h-4" />
              Daily Habit Checklist ({habitsCompleted}/{habitItems.length})
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="container-site mt-10" role="tabpanel" aria-label={`${activeTab} content`}>
        {/* ── TAB 1: QUIZ ──────────────────────────────────────────────────── */}
        {activeTab === 'quiz' && (
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Topic Filter */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                  Topic:
                </span>
                <select
                  aria-label="Filter quiz by health topic"
                  value={quizTopicFilter}
                  onChange={(e) => resetQuiz(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-border bg-white text-sm font-medium text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="all">All Health Topics (10 Questions)</option>
                  {healthTopics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>
              {!quizFinished && currentQuestion && (
                <span className="text-sm font-medium text-text-muted">
                  Question {currentIdx + 1} of {filteredQuestions.length}
                </span>
              )}
            </div>

            {quizFinished ? (
              <div className="card p-8 sm:p-10 text-center space-y-6 animate-scale-in">
                <div className="w-16 h-16 rounded-2xl bg-primary-50 text-primary flex items-center justify-center mx-auto">
                  <Award className="w-9 h-9" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Quiz Complete
                  </p>
                  <h2 className="font-display text-3xl font-bold text-text-primary mt-1">
                    You scored {score} out of {filteredQuestions.length}
                  </h2>
                  <p className="text-text-muted mt-2 max-w-md mx-auto">
                    {score / filteredQuestions.length >= 0.8
                      ? 'Excellent work! You have a strong grasp of evidence-based health facts.'
                      : score / filteredQuestions.length >= 0.5
                      ? 'Good effort! Exploring the topic modules will help reinforce key preventive practices.'
                      : 'Great start! Review the topic modules and try again to strengthen your health literacy.'}
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => resetQuiz()}
                    className="btn-primary"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Replay Quiz
                  </button>
                  <Link to="/topics" className="btn-secondary">
                    Explore Health Topics
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ) : currentQuestion ? (
              <div className="card p-6 sm:p-8 space-y-6">
                {/* Progress Bar */}
                <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{
                      width: `${
                        ((currentIdx + (submitted ? 1 : 0)) /
                          filteredQuestions.length) *
                        100
                      }%`,
                    }}
                  />
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-bold text-text-primary leading-snug">
                  {currentQuestion.question}
                </h2>

                <div className="space-y-3">
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;

                    let optionStyle =
                      'border-border bg-white hover:border-primary/40 hover:bg-primary-50/30';
                    if (submitted) {
                      if (isCorrect) {
                        optionStyle =
                          'border-primary bg-primary-50 text-primary-900 font-medium';
                      } else if (isSelected && !isCorrect) {
                        optionStyle =
                          'border-accent bg-accent-50 text-accent-900';
                      } else {
                        optionStyle = 'border-border bg-surface opacity-60';
                      }
                    } else if (isSelected) {
                      optionStyle =
                        'border-primary bg-primary-50/70 ring-2 ring-primary/20 font-medium';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setSelectedOption(idx)}
                        className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${optionStyle}`}
                      >
                        <span className="text-sm sm:text-base">{option}</span>
                        {submitted && isCorrect && (
                          <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                        )}
                        {submitted && isSelected && !isCorrect && (
                          <XCircle className="w-5 h-5 text-accent shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation */}
                {submitted && (
                  <div className="p-4 rounded-xl bg-primary-50/60 border border-primary/20 space-y-1.5 animate-slide-down">
                    <p className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      {selectedOption === currentQuestion.correctIndex
                        ? 'Correct!'
                        : 'Explanation'}
                    </p>
                    <p className="text-sm text-text-primary leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                    {currentQuestion.source && (
                      <p className="text-xs text-text-muted">
                        Source: {currentQuestion.source}
                      </p>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-text-muted">
                    Current Score: <strong>{score}</strong>
                  </span>
                  {!submitted ? (
                    <button
                      type="button"
                      disabled={selectedOption === null}
                      onClick={handleSubmitAnswer}
                      className="btn-primary"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="btn-primary"
                    >
                      {currentIdx + 1 < filteredQuestions.length
                        ? 'Next Question'
                        : 'View Results'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        )}

        {/* ── TAB 2: MYTH VS FACT ──────────────────────────────────────────── */}
        {activeTab === 'myths' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                  Filter by Topic:
                </span>
                <select
                  aria-label="Filter myths by topic"
                  value={mythTopicFilter}
                  onChange={(e) => setMythTopicFilter(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-border bg-white text-sm font-medium text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="all">All Topics</option>
                  {healthTopics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>
              <p className="text-xs text-text-muted">
                Click any card to reveal the verified medical fact
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {allMyths.map((item) => {
                const isRevealed = !!revealedMyths[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleMyth(item.key)}
                    aria-expanded={isRevealed}
                    className={`card text-left p-6 transition-all duration-200 hover:shadow-card-hover ${
                      isRevealed
                        ? 'border-primary/40 bg-primary-50/30'
                        : 'hover:border-accent/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`badge ${
                          isRevealed
                            ? 'bg-primary text-white'
                            : 'bg-accent-50 text-accent'
                        }`}
                      >
                        {isRevealed ? 'Verified Fact' : 'Common Myth'}
                      </span>
                      <span className="text-xs font-medium text-text-muted inline-flex items-center gap-1">
                        {item.topicTitle}
                        <RotateCw className="w-3.5 h-3.5 ml-1" />
                      </span>
                    </div>

                    {!isRevealed ? (
                      <div className="space-y-3">
                        <p className="font-display text-lg font-bold text-text-primary leading-snug">
                          &ldquo;{item.myth}&rdquo;
                        </p>
                        <p className="text-xs font-semibold text-primary">
                          Tap to reveal the fact &rarr;
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2 animate-fade-in">
                        <p className="text-xs text-text-muted line-through">
                          Myth: {item.myth}
                        </p>
                        <p className="text-sm sm:text-base font-medium text-text-primary leading-relaxed">
                          {item.fact}
                        </p>
                        {item.source && (
                          <p className="text-xs text-primary font-medium pt-1">
                            Source: {item.source}
                          </p>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ── TAB 3: DAILY HABIT CHECKLIST ─────────────────────────────────── */}
        {activeTab === 'habits' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="card p-6 bg-gradient-to-r from-primary-50 to-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-text-primary">
                  Today&apos;s Preventive Health Checklist
                </h2>
                <p className="text-sm text-text-muted mt-0.5">
                  Small daily actions compound into lifelong health. Check off
                  what you have practiced today.
                </p>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <span className="font-display text-2xl font-bold text-primary">
                  {habitsCompleted} / {habitItems.length}
                </span>
                <p className="text-xs text-text-muted">Completed today</p>
              </div>
            </div>

            {habitCategories.map(([category, items]) => (
              <div key={category} className="space-y-3">
                <h3 className="font-display text-lg font-bold text-text-primary px-1">
                  {category}
                </h3>
                <div className="space-y-3">
                  {items.map((habit) => {
                    const checked = progress.habitChecked.includes(habit.id);
                    return (
                      <label
                        key={habit.id}
                        className={`card p-4 sm:p-5 flex items-start gap-4 cursor-pointer transition-all ${
                          checked
                            ? 'bg-primary-50/40 border-primary/30'
                            : 'hover:border-primary/30'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleHabit(habit.id)}
                          className="mt-1 w-5 h-5 rounded border-border text-primary focus:ring-primary cursor-pointer"
                        />
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-sm sm:text-base font-medium ${
                              checked
                                ? 'line-through text-text-muted'
                                : 'text-text-primary'
                            }`}
                          >
                            {habit.text}
                          </p>
                          {habit.tip && (
                            <p className="text-xs text-text-muted mt-1.5 flex items-start gap-1.5 leading-relaxed">
                              <Lightbulb className="w-3.5 h-3.5 text-warm-600 shrink-0 mt-0.5" />
                              <span>{habit.tip}</span>
                            </p>
                          )}
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
