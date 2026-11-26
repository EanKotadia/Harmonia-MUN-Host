import React, { useState, useEffect } from 'react';
import { Committee, Session } from '../types';
import {
  Info,
  X,
  ArrowRight,
  FileText,
  BookOpen,
  Scale,
  Clock,
  MapPin,
  Trophy,
  CheckCircle2,
  UserCheck,
} from 'lucide-react';
import { cn } from '../lib/utils';
import {
  DEFAULT_COMMITTEES,
  HARDCODED_CATEGORIES,
  COMMITTEE_FALLBACK_IMAGES,
  COMMITTEE_BRIEFS,
  RULES_OF_PROCEDURE,
} from '../constants/hardcodedData';

interface EventsSectionProps {
  categories: Committee[];
  matches: Session[];
  setActiveTab: (tab: string) => void;
  initialCommitteeId?: string | null;
  onClearInitialCommittee?: () => void;
}

export default function EventsSection({
  categories,
  matches,
  setActiveTab,
  initialCommitteeId = null,
  onClearInitialCommittee,
}: EventsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(initialCommitteeId);

  useEffect(() => {
    if (initialCommitteeId) {
      setExpandedId(initialCommitteeId);
    }
  }, [initialCommitteeId]);

  const displayCommittees = React.useMemo(() => {
    const base = categories.length > 0 ? categories : DEFAULT_COMMITTEES;
    return base.map((cat) => {
      const slugKey = (cat.slug || cat.id || '').toLowerCase();
      const enrichment = HARDCODED_CATEGORIES[slugKey];
      const fallbackImg = COMMITTEE_FALLBACK_IMAGES[slugKey];
      return {
        ...cat,
        description:
          cat.description ||
          enrichment?.description ||
          'Detailed council mandate and agenda briefing for Harmonia MUN 2026.',
        image_url: cat.image_url || enrichment?.image_url || fallbackImg || null,
      };
    });
  }, [categories]);

  const expandedCategory = displayCommittees.find((c) => c.id === expandedId);
  const expandedSessions = expandedId ? matches.filter((m) => m.committee_id === expandedId) : [];
  const expandedSlug = (expandedCategory?.slug || expandedCategory?.id || '').toLowerCase();
  const expandedBrief = COMMITTEE_BRIEFS[expandedSlug];

  const closeModal = () => {
    setExpandedId(null);
    onClearInitialCommittee?.();
  };

  const generalGuidelines = [
    'Western Business Formal or Traditional National Attire is mandatory across all conference days and committee sessions.',
    'Delegates must uphold diplomatic decorum and strictly observe the Harmonia MUN Code of Conduct inside and outside council chambers.',
    'Position Papers must be submitted at least 48 hours prior to Committee Session I to qualify for Best Delegate and Commendation awards.',
    'Laptops and tablets are permitted during unmoderated caucuses and resolution drafting at the discretion of the Executive Board.',
    'All working papers, draft resolutions, and amendments must be verified by the Dais before formal circulation on the floor.',
    'Delegates should thoroughly study their committee Background Guide and country foreign policy stance before Day 1 roll call.',
  ];

  const renderEventCard = (cat: Committee) => {
    const catSessions = matches.filter((m) => m.committee_id === cat.id);
    const brief = COMMITTEE_BRIEFS[(cat.slug || cat.id || '').toLowerCase()];

    return (
      <div
        key={cat.id}
        onClick={() => setExpandedId(cat.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setExpandedId(cat.id);
          }
        }}
        className="bg-white/[0.04] border border-border rounded-[28px] overflow-hidden flex flex-col h-full hover:border-accent/40 transition-all duration-200 group cursor-pointer"
      >
        <div className="relative h-48 w-full bg-bg-dark overflow-hidden">
          {cat.image_url ? (
            <img
              src={cat.image_url}
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-bg2 to-bg-dark text-4xl">
              {cat.icon || '🏛️'}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/35 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-[11px] font-ui font-bold uppercase tracking-widest text-white/80">
            <span className="text-accent">{brief ? brief.difficulty : 'Council'}</span>
            <span className="tabular-nums">
              {catSessions.length > 0 ? `${catSessions.length} Sessions` : '2-Day Mandate'}
            </span>
          </div>
        </div>

        <div className="p-7 flex flex-col flex-1">
          <h3 className="text-3xl font-display uppercase tracking-wider mb-3 text-white group-hover:text-accent transition-colors">
            {cat.name}
          </h3>

          <p className="text-muted text-sm leading-relaxed line-clamp-3 mb-6">
            {cat.description}
          </p>

          <div className="mt-auto pt-4 border-t border-border flex items-center justify-between text-accent font-ui text-[11px] font-bold uppercase tracking-widest">
            <span className="flex items-center gap-2">
              {cat.bg_guide_url ? 'View Mandate & Guide' : 'View Council Brief'}
            </span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div id="events" className="max-w-7xl mx-auto px-6 py-20 space-y-24">
      {/* Committee Detail Modal */}
      {expandedId && expandedCategory && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-8">
          <div
            onClick={closeModal}
            className="absolute inset-0 bg-bg-dark/90 backdrop-blur-lg"
          />

          <div className="relative w-full max-w-4xl max-h-[90vh] bg-bg2 border border-border rounded-[32px] overflow-hidden flex flex-col shadow-2xl">
            <button
              onClick={closeModal}
              aria-label="Close committee details"
              className="absolute top-6 right-6 w-11 h-11 bg-bg-dark/70 hover:bg-accent hover:text-bg border border-white/10 rounded-full flex items-center justify-center text-white transition-all z-20 cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="overflow-y-auto custom-scrollbar">
              {expandedCategory.image_url && (
                <div className="relative h-56 md:h-64 w-full overflow-hidden">
                  <img
                    src={expandedCategory.image_url}
                    alt={expandedCategory.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg2 via-bg2/60 to-transparent" />
                </div>
              )}

              <div className="p-8 md:p-12 -mt-12 relative z-10 space-y-8">
                <div>
                  <span className="font-ui text-xs font-bold uppercase tracking-[0.25em] text-accent mb-2 block">
                    Harmonia MUN 2026 · Official Council
                  </span>
                  <h2 className="text-5xl md:text-6xl font-display uppercase tracking-tight text-white">
                    {expandedCategory.name}
                  </h2>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xl font-display uppercase tracking-widest flex items-center gap-2.5 text-white">
                    <Info size={18} className="text-accent" />
                    Mandate & Agenda Overview
                  </h4>
                  <div className="bg-white/[0.04] border border-border rounded-2xl p-6 md:p-8 space-y-4">
                    <p className="text-base text-text/85 leading-relaxed whitespace-pre-line">
                      {expandedCategory.description}
                    </p>
                    {expandedBrief && (
                      <div className="pt-4 border-t border-border grid sm:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2.5 text-white/80">
                          <UserCheck size={16} className="text-accent shrink-0" />
                          <span>{expandedBrief.chair}</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-white/80">
                          <Scale size={16} className="text-accent shrink-0" />
                          <span>
                            {expandedBrief.portfolioCount} Portfolios · {expandedBrief.difficulty}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {expandedBrief && (
                  <div className="space-y-4">
                    <h4 className="text-xl font-display uppercase tracking-widest flex items-center gap-2.5 text-white">
                      <BookOpen size={18} className="text-accent" />
                      Study Brief & Core Sub-Topics
                    </h4>
                    <div className="bg-white/[0.03] border border-border rounded-2xl p-6 space-y-4">
                      <ul className="space-y-2.5">
                        {expandedBrief.keyTopics.map((topic, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm text-white/85">
                            <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-muted leading-relaxed pt-3 border-t border-border">
                        <strong className="text-accent uppercase tracking-wider font-ui mr-2">
                          Dais Note:
                        </strong>
                        {expandedBrief.daisNote}
                      </p>
                    </div>
                  </div>
                )}

                {expandedSessions.length > 0 && (
                  <div className="space-y-4">
                    <h4 className="text-xl font-display uppercase tracking-widest flex items-center gap-2.5 text-white">
                      <Clock size={18} className="text-accent" />
                      Council Sessions
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {expandedSessions.map((sess) => (
                        <div
                          key={sess.id}
                          className="bg-white/[0.03] border border-border rounded-2xl p-5 space-y-3"
                        >
                          <div className="flex items-center justify-between gap-4">
                            <div>
                              <div className="font-display text-xl text-white">
                                Session {sess.session_no}
                              </div>
                              {sess.session_time && (
                                <div className="font-ui text-[10px] font-bold uppercase tracking-widest text-muted mt-0.5">
                                  {sess.session_time}
                                </div>
                              )}
                            </div>
                            <span
                              className={cn(
                                'font-ui text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg',
                                sess.status === 'live'
                                  ? 'bg-danger/20 text-danger'
                                  : sess.status === 'completed'
                                    ? 'bg-success/15 text-success'
                                    : 'bg-white/10 text-accent'
                              )}
                            >
                              {sess.status === 'live' ? 'Live Now' : sess.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted">
                            <MapPin size={13} className="text-accent shrink-0" />
                            <span>{sess.venue || 'Council Chamber'}</span>
                          </div>
                          {sess.outstanding_delegate && (
                            <div className="flex items-center gap-2 text-xs text-accent pt-2 border-t border-border">
                              <Trophy size={13} className="shrink-0" />
                              <span>Session Commendation: {sess.outstanding_delegate}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row gap-4">
                  {expandedCategory.bg_guide_url ? (
                    <a
                      href={expandedCategory.bg_guide_url}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-4 px-6 bg-accent text-bg font-ui text-xs font-bold uppercase tracking-[0.2em] rounded-xl flex items-center justify-center gap-3 hover:bg-[#ffd84d] transition-all"
                    >
                      <FileText size={18} />
                      Download Background Guide
                    </a>
                  ) : (
                    <button
                      onClick={() => {
                        closeModal();
                        setActiveTab('notices');
                      }}
                      className="flex-1 py-4 px-6 bg-white/5 hover:bg-white/10 border border-border text-text font-ui text-xs font-bold uppercase tracking-[0.18em] rounded-xl flex items-center justify-center gap-3 transition-all cursor-pointer"
                    >
                      <BookOpen size={17} className="text-accent" />
                      Check Notices for Background Guide Release
                    </button>
                  )}

                  <button
                    onClick={() => {
                      closeModal();
                      setActiveTab('spreadsheet');
                    }}
                    className="py-4 px-6 border border-border hover:border-accent/50 text-white font-ui text-xs font-bold uppercase tracking-[0.18em] rounded-xl transition-all cursor-pointer whitespace-nowrap"
                  >
                    View Matrix Sheet
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Committees Grid */}
      <section>
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="sec-label">Committee Hall</p>
            <h2 className="text-5xl md:text-7xl tracking-tight text-white">The Councils</h2>
            <p className="text-muted mt-4 text-base md:text-lg max-w-2xl">
              Explore the six specialized organs convening at Harmonia MUN 2026. Select any council to review its agenda, session status, and background briefing.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('spreadsheet')}
            className="btn-ghost whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            Open Country Matrix
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {displayCommittees.map(renderEventCard)}
        </div>
      </section>

      {/* General Guidelines */}
      <section className="pt-8 border-t border-border">
        <div className="mb-12">
          <p className="sec-label">Delegate Conduct</p>
          <h2 className="text-5xl md:text-6xl text-white">General Guidelines</h2>
          <p className="text-muted mt-3 text-base max-w-2xl">
            Essential protocol, attire standards, and submission rules for all participating schools and delegates.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <div className="card-glass p-8 md:p-10">
            <ul className="space-y-5">
              {generalGuidelines.slice(0, 3).map((item, i) => (
                <li key={i} className="flex gap-4 text-text/85 text-sm md:text-base leading-relaxed">
                  <span className="font-ui text-xs font-bold text-accent mt-1 tabular-nums shrink-0">
                    0{i + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-glass p-8 md:p-10">
            <ul className="space-y-5">
              {generalGuidelines.slice(3).map((item, i) => (
                <li key={i} className="flex gap-4 text-text/85 text-sm md:text-base leading-relaxed">
                  <span className="font-ui text-xs font-bold text-accent mt-1 tabular-nums shrink-0">
                    0{i + 4}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Rules of Procedure Quick Reference */}
      <section className="pt-8 border-t border-border">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="sec-label">Parliamentary Primer</p>
            <h2 className="text-5xl md:text-6xl text-white flex items-center gap-4">
              Rules of Procedure
            </h2>
            <p className="text-muted mt-3 text-base max-w-2xl">
              Quick-reference handbook covering core floor motions, yields, and resolution drafting mechanics.
            </p>
          </div>
          <div className="flex items-center gap-2 font-ui text-xs font-bold uppercase tracking-widest text-accent">
            <Scale size={16} />
            UNA-USA & Indian Parliamentary Format
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RULES_OF_PROCEDURE.map((item) => (
            <div key={item.code} className="card-glass p-7 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-ui text-xs font-bold text-accent tracking-widest tabular-nums">
                    {item.code}.
                  </span>
                  <span className="font-ui text-[11px] font-semibold text-muted uppercase tracking-wider">
                    {item.rule}
                  </span>
                </div>
                <h3 className="text-2xl font-display uppercase tracking-wide text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
