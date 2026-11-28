import { Link } from 'react-router-dom';
import {
  Heart,
  ShieldCheck,
  Users,
  BookOpen,
  Lock,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

const principles = [
  'Humanity',
  'Impartiality',
  'Neutrality',
  'Independence',
  'Voluntary Service',
  'Unity',
  'Universality',
];

export default function About() {
  return (
    <div className="animate-fade-in bg-surface min-h-screen pb-20">
      {/* Header */}
      <section className="bg-white border-b border-border py-12 md:py-16">
        <div className="container-site max-w-4xl">
          <p className="section-label">About the Initiative</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
            About YRCHealthConnect
          </h1>
          <p className="text-lg text-text-muted mt-3 leading-relaxed">
            YRCHealthConnect is a Youth Red Cross (YRC) college health
            education platform designed to bridge the gap between complex
            medical guidelines and everyday preventive health decisions.
          </p>
        </div>
      </section>

      <div className="container-site max-w-4xl mt-10 space-y-8">
        {/* Mission & YRC Connection */}
        <div className="card p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-accent-50 text-accent flex items-center justify-center">
              <Heart className="w-6 h-6 fill-accent" />
            </div>
            <h2 className="font-display text-2xl font-bold text-text-primary">
              Our Youth Red Cross Mission
            </h2>
          </div>
          <p className="text-text-muted leading-relaxed">
            The Youth Red Cross (YRC) empowers students to serve their campuses
            and communities through three core pillars:{' '}
            <strong className="text-text-primary">
              Protection of Health &amp; Life
            </strong>
            ,{' '}
            <strong className="text-text-primary">
              Service to the Sick &amp; Suffering
            </strong>
            , and{' '}
            <strong className="text-text-primary">
              National &amp; International Friendship
            </strong>
            .
          </p>
          <p className="text-text-muted leading-relaxed">
            YRCHealthConnect translates these values into a modern digital
            resource — helping young adults understand mental wellbeing,
            voluntary blood and organ donation, chronic disease prevention,
            nutrition, and everyday hygiene without stigma or misinformation.
          </p>

          <div className="pt-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2.5">
              Guided by the 7 Fundamental Principles of the Red Cross
            </p>
            <div className="flex flex-wrap gap-2">
              {principles.map((p) => (
                <span key={p} className="badge bg-primary-50 text-primary px-3 py-1">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scientific Accuracy & Privacy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl font-bold text-text-primary">
              Evidence-Based Content
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Every statistic, symptom list, and preventive recommendation is
              cross-checked against authoritative public-health bodies:
            </p>
            <ul className="space-y-1.5 text-sm text-text-primary pt-1">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                World Health Organization (WHO)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                Ministry of Health &amp; Family Welfare (MoHFW India)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                NOTTO India &amp; National Blood Transfusion Council
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                CDC, NIH &amp; International Diabetes Federation
              </li>
            </ul>
          </div>

          <div className="card p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl font-bold text-text-primary">
              Privacy &amp; Safety First
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              YRCHealthConnect does not require accounts, does not collect
              personal or medical information, and does not track visitors
              across the web.
            </p>
            <p className="text-sm text-text-muted leading-relaxed">
              Your learning progress, quiz scores, and daily habit checklist are
              stored solely in your browser&apos;s{' '}
              <code className="text-xs bg-surface px-1.5 py-0.5 rounded border border-border">
                sessionStorage
              </code>{' '}
              and are cleared when you close your session or click Reset.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="card p-6 sm:p-8 bg-gradient-to-r from-primary-50 to-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Users className="w-6 h-6 text-primary shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display text-lg font-bold text-text-primary">
                Ready to Start Learning?
              </h3>
              <p className="text-sm text-text-muted">
                Explore all 7 health modules or test your knowledge with our
                interactive quiz.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link to="/topics" className="btn-primary">
              <BookOpen className="w-4 h-4" />
              Explore Topics
            </Link>
            <Link to="/learn" className="btn-secondary">
              Take Quiz
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
