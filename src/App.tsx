import React, { useState, useMemo } from 'react';
import AdminPanel from './components/AdminPanel';
import Layout from './components/Layout';
import ScheduleCard from './components/ScheduleCard';
import EventsSection from './components/EventsSection';
import { useHarmoniaMUNData } from './hooks/useHarmoniaMUNData';
import {
  Trophy,
  AlertCircle,
  ChevronRight,
  ExternalLink,
  Bell,
  ChevronDown,
  ChevronUp,
  Users,
  Calendar,
  Award,
  Search,
  Download,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from './lib/utils';
import {
  HERO_ASSEMBLY_IMAGE,
  DEFAULT_COMMITTEES,
  DEFAULT_SCHEDULE,
  DEFAULT_NOTICES,
  DEFAULT_MATRIX_ROWS,
  HARDCODED_CATEGORIES,
  COMMITTEE_FALLBACK_IMAGES,
  CONFERENCE_PILLARS,
  DELEGATE_FAQS,
  SECRETARIAT_DIRECTORY,
} from './constants/hardcodedData';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [scheduleDayFilter, setScheduleDayFilter] = useState<'all' | 'Day 1' | 'Day 2'>('all');
  const [teamFilter, setTeamFilter] = useState<'All' | 'Secretariat' | 'EB' | 'OC'>('All');
  const [noticePriority, setNoticePriority] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [expandedNoticeId, setExpandedNoticeId] = useState<number | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [matrixSearch, setMatrixSearch] = useState('');
  const [matrixCommitteeFilter, setMatrixCommitteeFilter] = useState<string>('all');

  const {
    sessions,
    schedule,
    settings,
    categories,
    gallery,
    notices,
    culturalResults,
    members,
    sponsors,
    profile,
    loading,
    error,
    refresh,
    addRecord,
    updateRecord,
    deleteRecord,
    upsertSetting,
    resetDemoData,
  } = useHarmoniaMUNData();

  const displayCommittees = useMemo(() => {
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
          'Specialized council deliberating on pressing international policy and multilateral resolutions.',
        image_url: cat.image_url || enrichment?.image_url || fallbackImg || null,
      };
    });
  }, [categories]);

  const displaySchedule = useMemo(
    () => (schedule.length > 0 ? schedule : DEFAULT_SCHEDULE),
    [schedule]
  );

  const displayNotices = useMemo(
    () => (notices.length > 0 ? notices : DEFAULT_NOTICES),
    [notices]
  );

  const filteredSchedule = useMemo(() => {
    if (scheduleDayFilter === 'all') return displaySchedule;
    return displaySchedule.filter((item) =>
      (item.day_label || '').toLowerCase().includes(scheduleDayFilter.toLowerCase())
    );
  }, [displaySchedule, scheduleDayFilter]);

  const filteredMembers = useMemo(() => {
    if (teamFilter === 'All') return members;
    return members.filter((m) => m.category === teamFilter);
  }, [members, teamFilter]);

  const filteredMatrixRows = useMemo(() => {
    const q = matrixSearch.trim().toLowerCase();
    return DEFAULT_MATRIX_ROWS.filter((row) => {
      const matchesCommittee =
        matrixCommitteeFilter === 'all' || row.committeeId === matrixCommitteeFilter;
      const matchesQuery =
        !q ||
        row.portfolio.toLowerCase().includes(q) ||
        row.delegateName.toLowerCase().includes(q) ||
        row.school.toLowerCase().includes(q) ||
        row.committeeName.toLowerCase().includes(q);
      return matchesCommittee && matchesQuery;
    });
  }, [matrixSearch, matrixCommitteeFilter]);

  const handleTabChange = (tab: string) => {
    if (tab !== 'events') {
      setSelectedCategory(null);
    }
    setActiveTab(tab);
  };

  const handleDownloadMatrixCsv = () => {
    const headers = [
      'Committee',
      'Country / Portfolio',
      'Delegate Name',
      'School',
      'Room',
      'Allocation Status',
      'Position Paper',
    ];
    const rows = filteredMatrixRows.map((r) => [
      r.committeeName,
      r.portfolio,
      r.delegateName,
      r.school,
      r.room,
      r.allocationStatus,
      r.positionPaperStatus,
    ]);
    const csvContent = [headers, ...rows]
      .map((line) => line.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'harmonia-mun-2026-matrix.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-bg-dark gap-6">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-accent/20 border-t-accent rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Trophy className="text-accent" size={24} />
          </div>
        </div>
        <p className="font-ui text-xs font-bold uppercase tracking-[0.4em] text-accent">
          Loading Conference Portal…
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-bg-dark p-6 text-center">
        <div className="w-20 h-20 bg-danger/10 text-danger rounded-3xl flex items-center justify-center mb-6 border border-danger/20">
          <AlertCircle size={40} />
        </div>
        <h2 className="text-3xl font-display text-white mb-4">Connection Error</h2>
        <p className="text-white/60 max-w-md mb-8 font-medium">{error}</p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button onClick={() => window.location.reload()} className="btn-primary">
            Retry Connection
          </button>
          <button
            onClick={() => refresh()}
            className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-ui text-xs font-bold uppercase tracking-widest text-white transition-all cursor-pointer"
          >
            Refresh Data
          </button>
        </div>
      </div>
    );
  }

  const festivalName = settings['festival_name'] || 'Harmonia MUN 2026';
  const festivalSubtitle =
    settings['festival_subtitle'] || 'Diplomacy in Action · Shaping Tomorrow’s Consensus';
  const festivalDates =
    settings['festival_dates'] || 'April 17–18, 2026 · Shalom Hills International School';
  const announcementText = settings['announcement_text'];
  const footerText = settings['footer_text'];
  const schoolLogoUrl = settings['school_logo_url'];

  const titleParts = festivalName.split(' ');
  const primaryWord = titleParts[0] || 'Harmonia';
  const secondaryWords = titleParts.slice(1).join(' ') || 'MUN 2026';

  const getEmbedUrl = (url: string) => {
    if (!url) return '';
    if (url.includes('docs.google.com/spreadsheets')) {
      if (url.includes('/edit')) {
        return url.split('/edit')[0] + '/preview';
      }
      if (!url.includes('/preview') && !url.includes('/pubhtml')) {
        return url + (url.includes('?') ? '&' : '?') + 'rm=minimal';
      }
    }
    return url;
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'admin':
        return (
          <AdminPanel
            sessions={sessions}
            schedule={schedule}
            categories={categories}
            notices={notices}
            gallery={gallery}
            culturalResults={culturalResults}
            members={members}
            sponsors={sponsors}
            profile={profile}
            settings={settings}
            onBack={() => setActiveTab('home')}
            addRecord={addRecord}
            updateRecord={updateRecord}
            deleteRecord={deleteRecord}
            upsertSetting={upsertSetting}
            resetDemoData={resetDemoData}
          />
        );

      case 'events':
        return (
          <EventsSection
            categories={categories}
            matches={sessions}
            setActiveTab={setActiveTab}
            initialCommitteeId={selectedCategory}
            onClearInitialCommittee={() => setSelectedCategory(null)}
          />
        );

      case 'home':
        return (
          <div className="space-y-0">
            {/* HERO */}
            <section className="relative py-24 md:py-36 overflow-hidden border-b border-border">
              <img
                src={HERO_ASSEMBLY_IMAGE}
                alt="Harmonia Model United Nations Assembly Chamber"
                className="absolute inset-0 w-full h-full object-cover opacity-30"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/85 via-bg/85 to-bg" />

              <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                <div className="mb-7 flex justify-center">
                  <img
                    src={schoolLogoUrl || 'https://www.shalomhills.com/images/logo.png'}
                    alt="Shalom Hills International School"
                    className="h-20 md:h-24 object-contain opacity-95"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <p className="font-ui text-xs md:text-sm font-bold tracking-[3px] uppercase text-accent mb-5">
                  {festivalDates}
                </p>

                <h1 className="hero-title mb-5 max-w-4xl mx-auto text-balance">
                  {primaryWord}
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-br from-accent via-[#f0cf85] to-white">
                    {secondaryWords}
                  </span>
                </h1>

                <p className="hero-sub max-w-2xl mx-auto">{festivalSubtitle}</p>

                <p className="text-sm md:text-base text-white/75 max-w-2xl mx-auto mt-5 leading-relaxed">
                  Two days of high-stakes multilateral debate, live crisis directives, and substantive resolution drafting hosted at Shalom Hills International School, Gurugram.
                </p>

                <div className="flex flex-wrap justify-center gap-4 mt-10">
                  <button
                    onClick={() => setActiveTab('events')}
                    className="btn-primary group flex items-center gap-2"
                  >
                    Explore Committees
                    <ChevronRight
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                  <button
                    onClick={() => {
                      const el = document.getElementById('schedule');
                      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="btn-ghost"
                  >
                    View 2-Day Itinerary
                  </button>
                </div>
              </div>
            </section>

            {/* ABOUT & CONFERENCE HALL */}
            <section className="py-24 bg-bg2/40 border-b border-border">
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 xl:gap-20 items-start">
                  <div>
                    <p className="sec-label">The Conference</p>
                    <h2 className="text-5xl md:text-6xl mb-7 text-white text-balance">
                      What Is Harmonia MUN?
                    </h2>
                    <p className="text-white/75 mb-5 leading-relaxed">
                      The <strong className="text-white">Harmonia Model United Nations</strong> is
                      the flagship inter-school diplomatic conference hosted by Shalom Hills
                      International School, bringing together emerging voices in policy, law, and
                      global governance.
                    </p>
                    <p className="text-white/65 mb-5 leading-relaxed">
                      Under the 2026 mandate—
                      <em className="text-white/90 not-italic font-medium">
                        “Multilateral Resilience in an Asymmetric World”
                      </em>
                      —delegates step into the shoes of sovereign states, cabinet ministers, and
                      international correspondents to seek practical, verifiable solutions to the
                      world’s most pressing geopolitical challenges.
                    </p>
                    <p className="text-white/65 mb-10 leading-relaxed">
                      Whether you are delivering your maiden opening speech or steering a Security
                      Council crisis directive, Harmonia MUN rewards rigorous preparation, bloc
                      consensus, and persuasive parliamentary diplomacy.
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { val: String(displayCommittees.length), label: 'Active Councils' },
                        { val: String(sessions.length || 12), label: 'Debate Sessions' },
                        { val: '250+', label: 'Expected Delegates' },
                        { val: '18+', label: 'Participating Schools' },
                      ].map((stat, i) => (
                        <div key={i} className="card-glass p-7 text-center">
                          <div className="font-display text-5xl text-accent leading-none mb-2 tabular-nums">
                            {stat.val}
                          </div>
                          <div className="font-ui text-[11px] font-bold uppercase tracking-widest text-white/55">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-end justify-between gap-4 mb-8">
                      <div>
                        <p className="sec-label">Live Updates</p>
                        <h2 className="text-5xl md:text-6xl text-white">Conference Hall</h2>
                      </div>
                      <button
                        onClick={() => {
                          const el = document.getElementById('schedule');
                          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                        className="font-ui text-xs font-bold uppercase tracking-widest text-accent hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Full Itinerary →
                      </button>
                    </div>

                    <div className="space-y-4">
                      {displaySchedule.slice(0, 5).map((item) => (
                        <div
                          key={item.id}
                          className="card-glass p-6 flex items-center justify-between gap-6 group hover:border-accent/35 transition-all"
                        >
                          <div className="min-w-0">
                            <div className="font-ui text-[10px] font-bold uppercase tracking-widest text-accent mb-1">
                              {item.day_label || 'Conference Day'}
                            </div>
                            <h4 className="font-display text-xl tracking-wide mb-1 text-white truncate">
                              {item.title}
                            </h4>
                            <p className="font-ui text-[11px] font-semibold uppercase tracking-widest text-white/50 truncate">
                              {item.venue || 'Main Campus'}
                            </p>
                          </div>
                          <div className="text-right shrink-0 tabular-nums">
                            <div className="font-ui text-xs font-bold text-accent mb-1">
                              {item.time_start}
                              {item.time_end ? ` – ${item.time_end}` : ''}
                            </div>
                            <div
                              className={cn(
                                'text-[10px] font-bold uppercase tracking-widest',
                                item.status === 'live'
                                  ? 'text-danger'
                                  : item.status === 'completed'
                                    ? 'text-success'
                                    : 'text-white/40'
                              )}
                            >
                              {item.status === 'live' ? 'Live Now' : item.status}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECRETARIAT LETTER & PILLARS */}
            <section className="py-24 bg-bg border-b border-border">
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-12 gap-14 items-start">
                  <div className="lg:col-span-5 space-y-6">
                    <p className="sec-label">Secretariat Address</p>
                    <h2 className="text-4xl md:text-5xl text-white text-balance">
                      A Call to Thoughtful Diplomacy
                    </h2>
                    <p className="text-white/75 leading-relaxed text-sm md:text-base">
                      Esteemed Faculty Advisors and Delegates,
                    </p>
                    <p className="text-muted leading-relaxed text-sm md:text-base">
                      It is our privilege to welcome you to the 2026 edition of Harmonia Model
                      United Nations at Shalom Hills International School. This year’s agenda suite
                      has been crafted to move beyond rehearsed talking points—demanding genuine
                      compromise, economic realism, and respect for human dignity.
                    </p>
                    <p className="text-muted leading-relaxed text-sm md:text-base">
                      Across six councils, our Executive Board and Organizing Committee are
                      committed to fostering an environment where first-time speakers find their
                      voice and veteran delegates test their finest statecraft.
                    </p>
                    <div className="pt-4 border-t border-border">
                      <div className="font-display text-2xl text-white tracking-wider">
                        The Secretariat
                      </div>
                      <div className="font-ui text-xs font-bold uppercase tracking-widest text-accent mt-1">
                        Harmonia MUN 2026 · Shalom Hills International School
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
                    {CONFERENCE_PILLARS.map((pillar) => (
                      <div key={pillar.num} className="card-glass p-7 space-y-3">
                        <div className="font-ui text-xs font-bold uppercase tracking-widest text-accent tabular-nums">
                          {pillar.num}.
                        </div>
                        <h3 className="text-2xl font-display text-white tracking-wide">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-muted leading-relaxed">{pillar.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* COMMITTEES SECTION */}
            <section className="py-24 bg-bg2/30 border-b border-border" id="committees">
              <div className="max-w-7xl mx-auto px-6">
                <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div>
                    <p className="sec-label">Committees & Councils</p>
                    <h2 className="text-5xl md:text-6xl mb-4 text-white">The Arena of Diplomacy</h2>
                    <p className="text-muted max-w-xl">
                      From security crises to human rights and fiscal reform, explore each council’s
                      mandate, agenda, and background briefing.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('events')}
                    className="btn-ghost whitespace-nowrap shrink-0 self-start md:self-auto"
                  >
                    All Councils & Rules
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                  {displayCommittees.map((committee) => (
                    <div
                      key={committee.id}
                      className="card-glass overflow-hidden group h-full flex flex-col hover:border-accent/40 transition-all duration-200"
                    >
                      <div className="aspect-[4/3] relative bg-bg-dark flex items-center justify-center overflow-hidden">
                        {committee.image_url ? (
                          <img
                            src={committee.image_url}
                            alt={committee.name}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="text-5xl relative z-10">{committee.icon || '🛡️'}</div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/45 to-transparent" />
                        <div className="absolute inset-0 flex flex-col justify-end p-6">
                          <span className="font-ui text-[10px] font-bold uppercase tracking-widest text-accent mb-1">
                            {committee.bg_guide_url ? 'Background Guide Ready' : '2026 Council'}
                          </span>
                          <h4 className="text-3xl font-display uppercase tracking-wider text-white">
                            {committee.name}
                          </h4>
                        </div>
                      </div>

                      <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                        <p className="text-sm text-muted leading-relaxed line-clamp-3">
                          {committee.description}
                        </p>
                        <button
                          onClick={() => {
                            setSelectedCategory(committee.id);
                            setActiveTab('events');
                          }}
                          className="w-full py-3 bg-white/5 hover:bg-accent hover:text-bg-dark border border-white/10 hover:border-accent transition-all font-ui text-[11px] font-bold uppercase tracking-widest rounded-xl cursor-pointer"
                        >
                          Explore Committee
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* FULL 2-DAY ITINERARY */}
            <section className="py-24 bg-bg border-b border-border" id="schedule">
              <div className="max-w-7xl mx-auto px-6">
                <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-8">
                  <div>
                    <p className="sec-label">Conference Timetable</p>
                    <h2 className="text-5xl md:text-6xl text-white">2-Day Itinerary</h2>
                    <p className="text-muted mt-3 max-w-xl">
                      Complete session timings from Day 1 delegate registration through Day 2
                      Valedictory & Awards.
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 bg-white/5 p-1 border border-border rounded-xl self-start md:self-auto">
                    {(
                      [
                        { key: 'all', label: 'All Days' },
                        { key: 'Day 1', label: 'Day 1 · Apr 17' },
                        { key: 'Day 2', label: 'Day 2 · Apr 18' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.key}
                        onClick={() => setScheduleDayFilter(tab.key)}
                        className={cn(
                          'px-4 py-2 font-ui text-[11px] font-bold uppercase tracking-widest rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                          scheduleDayFilter === tab.key
                            ? 'bg-accent text-bg'
                            : 'text-muted hover:text-white'
                        )}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="timeline max-w-4xl">
                  {filteredSchedule.map((item, idx) => (
                    <ScheduleCard key={item.id} item={item} index={idx} />
                  ))}
                  {filteredSchedule.length === 0 && (
                    <div className="card-glass p-12 text-center">
                      <Calendar size={36} className="mx-auto text-muted mb-3" />
                      <p className="text-sm text-muted">
                        No sessions found for the selected day filter.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* SECRETARIAT, EXECUTIVE BOARD & AWARDS */}
            <section className="py-24 bg-bg2/30 border-b border-border" id="team">
              <div className="max-w-7xl mx-auto px-6 space-y-20">
                <div>
                  <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                      <p className="sec-label">Conference Leadership</p>
                      <h2 className="text-5xl md:text-6xl text-white">
                        Secretariat & Executive Board
                      </h2>
                      <p className="text-muted mt-3 max-w-xl">
                        The student diplomats, chairs, and organizing leads steering Harmonia MUN
                        2026.
                      </p>
                    </div>

                    {members.length > 0 && (
                      <div className="flex items-center flex-wrap gap-1.5 bg-white/5 p-1 border border-border rounded-xl self-start md:self-auto">
                        {(['All', 'Secretariat', 'EB', 'OC'] as const).map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setTeamFilter(cat)}
                            className={cn(
                              'px-4 py-2 font-ui text-[11px] font-bold uppercase tracking-widest rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                              teamFilter === cat
                                ? 'bg-accent text-bg'
                                : 'text-muted hover:text-white'
                            )}
                          >
                            {cat === 'EB' ? 'Executive Board' : cat === 'OC' ? 'Organizing' : cat}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {members.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {filteredMembers.map((member) => (
                        <div key={member.id} className="card-glass p-6 flex items-center gap-4">
                          <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white/5 border border-border shrink-0 flex items-center justify-center">
                            {member.image_url ? (
                              <img
                                src={member.image_url}
                                alt={member.name}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <Users size={22} className="text-accent" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="font-ui text-[10px] font-bold uppercase tracking-widest text-accent truncate">
                              {member.category} · {member.role}
                            </div>
                            <h4 className="font-display text-2xl text-white tracking-wide truncate mt-0.5">
                              {member.name}
                            </h4>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {SECRETARIAT_DIRECTORY.map((office) => (
                        <div key={office.role} className="card-glass p-7 space-y-2.5">
                          <div className="font-ui text-[10px] font-bold uppercase tracking-widest text-accent">
                            {office.office}
                          </div>
                          <h3 className="text-2xl font-display text-white tracking-wide">
                            {office.role}
                          </h3>
                          <p className="text-sm text-muted leading-relaxed">
                            {office.responsibility}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Delegate Awards / Rankings */}
                {culturalResults.length > 0 && (
                  <div className="pt-12 border-t border-border">
                    <div className="mb-10">
                      <p className="sec-label">Honors & Recognition</p>
                      <h2 className="text-4xl md:text-5xl text-white flex items-center gap-3">
                        <Award className="text-accent" size={32} />
                        Delegate Awards & Rankings
                      </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {culturalResults.map((res) => {
                        const comm = displayCommittees.find((c) => c.id === res.committee_id);
                        return (
                          <div key={res.id} className="card-glass p-6 space-y-2">
                            <div className="font-ui text-[10px] font-bold uppercase tracking-widest text-accent">
                              {comm ? `${comm.name} · ` : ''}
                              {res.award}
                            </div>
                            <h4 className="font-display text-2xl text-white">{res.name}</h4>
                            <p className="text-xs text-muted">{res.school}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Sponsors */}
                {sponsors.length > 0 && (
                  <div className="pt-12 border-t border-border">
                    <p className="sec-label">Conference Partners</p>
                    <h3 className="text-3xl font-display text-white mb-8">Supported By</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                      {sponsors.map((sp) => (
                        <div
                          key={sp.id}
                          className="card-glass p-6 flex flex-col items-center justify-center text-center gap-3"
                        >
                          {sp.logo_url && (
                            <img
                              src={sp.logo_url}
                              alt={sp.name}
                              className="h-12 object-contain"
                              referrerPolicy="no-referrer"
                            />
                          )}
                          <div className="font-display text-xl text-white">{sp.name}</div>
                          {sp.tier && (
                            <div className="font-ui text-[10px] font-bold uppercase tracking-widest text-accent">
                              {sp.tier}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* NOTICES PREVIEW & DELEGATE FAQ */}
            <section className="py-24 bg-bg" id="faq">
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-12 gap-14 items-start">
                  {/* Notices Preview */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="sec-label">Secretariat Desk</p>
                        <h2 className="text-4xl md:text-5xl text-white">Latest Notices</h2>
                      </div>
                      <button
                        onClick={() => setActiveTab('notices')}
                        className="font-ui text-xs font-bold uppercase tracking-widest text-accent hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        All Notices →
                      </button>
                    </div>

                    <div className="space-y-4">
                      {displayNotices.slice(0, 3).map((notice) => (
                        <button
                          key={notice.id}
                          onClick={() => {
                            setExpandedNoticeId(notice.id);
                            setActiveTab('notices');
                          }}
                          className="w-full text-left card-glass p-6 hover:border-accent/40 transition-all cursor-pointer block"
                        >
                          <div className="flex items-center gap-2 text-[10px] font-ui font-bold uppercase tracking-widest mb-2">
                            <span
                              className={cn(
                                notice.priority === 'high'
                                  ? 'text-danger'
                                  : notice.priority === 'medium'
                                    ? 'text-accent'
                                    : 'text-muted'
                              )}
                            >
                              {notice.priority} priority
                            </span>
                            <span className="text-white/25" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-muted">
                              {new Date(notice.created_at).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                          <h4 className="font-display text-2xl text-white tracking-wide mb-2">
                            {notice.title}
                          </h4>
                          <p className="text-sm text-muted line-clamp-2 leading-relaxed">
                            {notice.content}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Delegate FAQ */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <p className="sec-label">Delegate Information</p>
                      <h2 className="text-4xl md:text-5xl text-white">
                        Frequently Asked Questions
                      </h2>
                    </div>

                    <div className="space-y-3">
                      {DELEGATE_FAQS.map((faq, idx) => {
                        const isOpen = openFaqIdx === idx;
                        return (
                          <div key={idx} className="card-glass overflow-hidden">
                            <button
                              onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                              className="w-full p-6 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-white/[0.02] transition-colors"
                            >
                              <span className="font-sans font-semibold text-base text-white">
                                {faq.q}
                              </span>
                              <span className="text-accent shrink-0">
                                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                              </span>
                            </button>
                            {isOpen && (
                              <div className="px-6 pb-6 pt-2 text-sm text-muted leading-relaxed border-t border-border">
                                {faq.a}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        );

      case 'notices': {
        const filteredNotices = displayNotices.filter(
          (n) => noticePriority === 'all' || n.priority === noticePriority
        );
        return (
          <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="mb-14 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
              <div>
                <p className="sec-label">Announcements</p>
                <h2 className="text-5xl md:text-7xl text-white">Official Notices</h2>
                <p className="text-muted mt-4 max-w-xl">
                  Official bulletins, country allotment updates, and Secretariat directives for
                  Harmonia MUN 2026.
                </p>
              </div>

              <div className="flex items-center flex-nowrap gap-1.5 bg-white/5 p-1 border border-border rounded-xl overflow-x-auto no-scrollbar">
                {(['all', 'high', 'medium', 'low'] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => setNoticePriority(p)}
                    className={cn(
                      'px-5 py-2 font-ui text-[11px] font-bold uppercase tracking-widest transition-all rounded-lg whitespace-nowrap shrink-0 cursor-pointer',
                      noticePriority === p
                        ? 'bg-accent text-bg shadow-lg'
                        : 'text-muted hover:text-text'
                    )}
                  >
                    {p === 'all' ? 'All' : p}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {filteredNotices.map((notice) => {
                const isExpanded = expandedNoticeId === notice.id;
                return (
                  <div
                    key={notice.id}
                    className={cn(
                      'card-glass p-8 group hover:border-accent/40 transition-all cursor-pointer',
                      isExpanded && 'border-accent/50'
                    )}
                    onClick={() => setExpandedNoticeId(isExpanded ? null : notice.id)}
                  >
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className="flex items-center gap-2.5 text-[11px] font-ui font-bold uppercase tracking-widest">
                        <span
                          className={cn(
                            notice.priority === 'high'
                              ? 'text-danger'
                              : notice.priority === 'medium'
                                ? 'text-accent'
                                : 'text-muted'
                          )}
                        >
                          {notice.priority} priority
                        </span>
                        <span className="text-white/25" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-muted">
                          {new Date(notice.created_at).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                      <div className="text-accent">
                        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </div>
                    </div>

                    <h3 className="text-3xl font-display tracking-wide uppercase text-white mb-3">
                      {notice.title}
                    </h3>

                    {isExpanded ? (
                      <div className="prose prose-invert max-w-none prose-p:text-muted prose-p:text-base prose-p:leading-relaxed prose-headings:text-white prose-headings:font-display prose-headings:uppercase prose-headings:tracking-widest prose-strong:text-accent prose-a:text-accent hover:prose-a:underline mt-5 pt-5 border-t border-white/10">
                        <ReactMarkdown>{notice.content}</ReactMarkdown>
                      </div>
                    ) : (
                      <p className="text-muted text-base leading-relaxed line-clamp-2">
                        {notice.content}
                      </p>
                    )}
                  </div>
                );
              })}

              {filteredNotices.length === 0 && (
                <div className="py-32 text-center card-glass">
                  <Bell size={44} className="mx-auto text-muted mb-4" />
                  <p className="font-ui text-sm font-bold text-muted uppercase tracking-widest">
                    No notices found for this priority level.
                  </p>
                </div>
              )}
            </div>
          </div>
        );
      }

      case 'spreadsheet': {
        const spreadsheetUrl = settings['spreadsheet_url'];
        const verifiedPapers = DEFAULT_MATRIX_ROWS.filter(
          (r) => r.positionPaperStatus === 'Verified'
        ).length;
        const confirmedAllotments = DEFAULT_MATRIX_ROWS.filter(
          (r) => r.allocationStatus === 'Confirmed'
        ).length;
        const uniqueSchools = new Set(DEFAULT_MATRIX_ROWS.map((r) => r.school)).size;

        return (
          <div className="max-w-7xl mx-auto px-6 py-20 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div>
                <p className="sec-label">Allotments & Records</p>
                <h2 className="text-5xl md:text-7xl text-white">Delegate Matrix & Sheet</h2>
                <p className="text-muted mt-4 max-w-xl">
                  Country matrices, portfolio allotments, council room assignments, and position
                  paper verification status.
                </p>
              </div>
              {spreadsheetUrl ? (
                <a
                  href={spreadsheetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex items-center gap-3 whitespace-nowrap shrink-0"
                >
                  <ExternalLink size={18} />
                  Open Full Sheet
                </a>
              ) : (
                <button
                  onClick={handleDownloadMatrixCsv}
                  className="btn-primary flex items-center gap-2.5 whitespace-nowrap shrink-0 self-start md:self-auto"
                >
                  <Download size={16} />
                  Export CSV Matrix
                </button>
              )}
            </div>

            {spreadsheetUrl ? (
              <div className="card-glass h-[760px] overflow-hidden shadow-2xl relative">
                <iframe
                  src={getEmbedUrl(spreadsheetUrl)}
                  className="w-full h-full border-none"
                  title="Delegate Country Matrix Spreadsheet"
                />
              </div>
            ) : (
              <>
                {/* Summary Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Listed Portfolios', value: String(DEFAULT_MATRIX_ROWS.length) },
                    { label: 'Confirmed Seats', value: String(confirmedAllotments) },
                    { label: 'Papers Verified', value: String(verifiedPapers) },
                    { label: 'Schools Represented', value: String(uniqueSchools) },
                  ].map((stat) => (
                    <div key={stat.label} className="card-glass p-6">
                      <div className="font-display text-4xl text-accent tabular-nums">
                        {stat.value}
                      </div>
                      <div className="font-ui text-[11px] font-bold uppercase tracking-widest text-muted mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Search & Committee Filters */}
                <div className="card-glass p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="relative flex-1 max-w-md">
                    <Search
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      type="text"
                      value={matrixSearch}
                      onChange={(e) => setMatrixSearch(e.target.value)}
                      placeholder="Search country, delegate, or school..."
                      className="form-input pl-10"
                    />
                  </div>

                  <div className="flex items-center flex-wrap gap-1.5">
                    <button
                      onClick={() => setMatrixCommitteeFilter('all')}
                      className={cn(
                        'px-3.5 py-2 rounded-lg font-ui text-[11px] font-bold uppercase tracking-widest transition-colors cursor-pointer',
                        matrixCommitteeFilter === 'all'
                          ? 'bg-accent text-bg'
                          : 'bg-white/5 text-muted hover:text-white'
                      )}
                    >
                      All Councils
                    </button>
                    {displayCommittees.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setMatrixCommitteeFilter(c.id)}
                        className={cn(
                          'px-3.5 py-2 rounded-lg font-ui text-[11px] font-bold uppercase tracking-widest transition-colors cursor-pointer',
                          matrixCommitteeFilter === c.id
                            ? 'bg-accent text-bg'
                            : 'bg-white/5 text-muted hover:text-white'
                        )}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Matrix Table */}
                <div className="card-glass overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-border bg-white/[0.03] font-ui text-[11px] font-bold uppercase tracking-widest text-accent">
                          <th className="py-4 px-6">Council</th>
                          <th className="py-4 px-6">Country / Portfolio</th>
                          <th className="py-4 px-6">Delegate</th>
                          <th className="py-4 px-6">School</th>
                          <th className="py-4 px-6">Chamber</th>
                          <th className="py-4 px-6">Position Paper</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border text-sm">
                        {filteredMatrixRows.map((row) => (
                          <tr
                            key={row.id}
                            className="hover:bg-white/[0.025] transition-colors"
                          >
                            <td className="py-4 px-6 font-ui text-xs font-bold uppercase tracking-wider text-accent whitespace-nowrap">
                              {row.committeeName}
                            </td>
                            <td className="py-4 px-6 font-semibold text-white">
                              {row.portfolio}
                            </td>
                            <td className="py-4 px-6 text-white/85">{row.delegateName}</td>
                            <td className="py-4 px-6 text-muted">{row.school}</td>
                            <td className="py-4 px-6 text-xs text-muted whitespace-nowrap">
                              {row.room}
                            </td>
                            <td className="py-4 px-6 whitespace-nowrap">
                              <span
                                className={cn(
                                  'inline-flex items-center gap-1.5 font-ui text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg',
                                  row.positionPaperStatus === 'Verified'
                                    ? 'bg-success/15 text-success'
                                    : row.positionPaperStatus === 'Submitted'
                                      ? 'bg-accent/15 text-accent'
                                      : 'bg-white/10 text-muted'
                                )}
                              >
                                {row.positionPaperStatus === 'Verified' ? (
                                  <CheckCircle2 size={12} />
                                ) : (
                                  <Clock size={12} />
                                )}
                                {row.positionPaperStatus}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {filteredMatrixRows.length === 0 && (
                    <div className="py-16 text-center text-muted text-sm">
                      No delegate allocations match your current filter.
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        );
      }

      default:
        return null;
    }
  };

  return (
    <Layout
      activeTab={activeTab}
      setActiveTab={handleTabChange}
      title={festivalName}
      subtitle={festivalSubtitle}
      announcement={announcementText}
      footerText={footerText}
      schoolLogoUrl={schoolLogoUrl}
      profile={profile}
    >
      {renderContent()}
    </Layout>
  );
}
