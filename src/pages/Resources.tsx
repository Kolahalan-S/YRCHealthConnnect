import React, { useState, useMemo } from 'react';
import {
  PhoneCall,
  ExternalLink,
  Search,
  ShieldCheck,
  BookOpen,
  Wrench,
  Globe,
  AlertTriangle,
} from 'lucide-react';
import { resources } from '../data/resources';
import type { Resource } from '../types';

const typeLabels: Record<Resource['type'], string> = {
  helpline: 'Helpline',
  official: 'Official Portal',
  educational: 'Educational',
  tool: 'Interactive Tool',
};

const typeIcons: Record<
  Resource['type'],
  React.ComponentType<{ className?: string }>
> = {
  helpline: PhoneCall,
  official: ShieldCheck,
  educational: BookOpen,
  tool: Wrench,
};

export default function Resources() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [countryFilter, setCountryFilter] = useState<string>('all');

  const helplines = useMemo(
    () => resources.filter((r) => r.type === 'helpline'),
    []
  );

  const filteredResources = useMemo(() => {
    const q = search.trim().toLowerCase();
    return resources.filter((r) => {
      if (typeFilter !== 'all' && r.type !== typeFilter) return false;
      if (countryFilter !== 'all' && r.country !== countryFilter) return false;
      if (
        q &&
        !r.title.toLowerCase().includes(q) &&
        !r.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [search, typeFilter, countryFilter]);

  return (
    <div className="animate-fade-in bg-surface min-h-screen pb-20">
      {/* Header */}
      <section className="bg-white border-b border-border py-12 md:py-16">
        <div className="container-site">
          <p className="section-label">Trusted Directory</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
            Verified Health Resources &amp; Helplines
          </h1>
          <p className="text-text-muted mt-2 max-w-2xl">
            Direct access to official Indian government health portals, global
            public-health authorities, confidential mental health helplines, and
            blood/organ donation registries.
          </p>
        </div>
      </section>

      <div className="container-site mt-10 space-y-12">
        {/* Urgent & Mental Health Helplines */}
        <section className="space-y-5">
          <div className="p-4 rounded-xl bg-accent-50 border border-accent/20 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <div className="text-sm text-text-primary">
              <strong>In an immediate medical or mental health emergency:</strong>{' '}
              Call India&apos;s national emergency number <strong>112</strong>{' '}
              or ambulance <strong>108</strong>, or go to the nearest hospital
              emergency department.
            </div>
          </div>

          <h2 className="font-display text-2xl font-bold text-text-primary">
            Confidential Helplines (India)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {helplines.map((item) => (
              <div
                key={item.id}
                className="card p-6 border-accent/20 bg-white flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="badge bg-accent-50 text-accent">
                      <PhoneCall className="w-3 h-3" />
                      Helpline
                    </span>
                    {item.country && (
                      <span className="text-xs font-medium text-text-muted">
                        {item.country}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-muted mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between gap-3">
                  {item.phone ? (
                    <a
                      href={`tel:${item.phone.replace(/[^+\d]/g, '')}`}
                      className="font-display font-bold text-accent hover:underline text-base"
                    >
                      {item.phone}
                    </a>
                  ) : (
                    <span className="text-xs text-text-muted">Online</span>
                  )}
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    Visit Portal <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Search & Filter All Resources */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-text-primary">
              All Health Portals &amp; Guides
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search resources..."
                  aria-label="Search health resources"
                  className="pl-9 pr-4 py-2 rounded-xl border border-border bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary w-56"
                />
              </div>

              <select
                aria-label="Filter by resource type"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-border bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Types</option>
                <option value="official">Official Portals</option>
                <option value="helpline">Helplines</option>
                <option value="educational">Educational</option>
                <option value="tool">Tools</option>
              </select>

              <select
                aria-label="Filter by region"
                value={countryFilter}
                onChange={(e) => setCountryFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-border bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Regions</option>
                <option value="India">India</option>
                <option value="Global">Global</option>
              </select>
            </div>
          </div>

          {filteredResources.length === 0 ? (
            <div className="card p-10 text-center text-text-muted">
              No resources match your current search or filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredResources.map((res) => {
                const Icon = typeIcons[res.type] || Globe;
                return (
                  <a
                    key={res.id}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-hover p-6 flex flex-col justify-between gap-4 group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="badge bg-primary-50 text-primary">
                          <Icon className="w-3 h-3" />
                          {typeLabels[res.type]}
                        </span>
                        {res.country && (
                          <span className="text-xs font-medium text-text-muted">
                            {res.country}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-bold text-text-primary group-hover:text-primary transition-colors">
                        {res.title}
                      </h3>
                      <p className="text-sm text-text-muted mt-1.5 leading-relaxed">
                        {res.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold text-primary pt-3 border-t border-border">
                      <span className="truncate max-w-[260px] text-text-muted font-normal">
                        {res.url}
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0">
                        Open <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
