import React, { useState, useMemo } from 'react';
import {
  Plus,
  Trash2,
  Trophy,
  Activity,
  Calendar,
  Layers,
  Users,
  Bell,
  Image as ImageIcon,
  Settings,
  ChevronRight,
  Shield,
  Layout,
  Heart,
  RotateCcw,
  Check,
} from 'lucide-react';
import {
  Session,
  ScheduleItem,
  Committee,
  Notice,
  Profile,
  Ranking,
  Member,
  Sponsor,
  GalleryItem,
} from '../types';
import { DemoTableName } from '../hooks/useHarmoniaMUNData';
import { cn } from '../lib/utils';

interface CategoryEditorProps {
  cat: Committee;
  culturalResults: Ranking[];
  addRecord: (table: DemoTableName, record: Record<string, any>) => void;
  updateRecord: (table: DemoTableName, id: string | number, updates: Record<string, any>) => void;
  deleteRecord: (table: DemoTableName, id: string | number) => void;
}

const CategoryEditor = ({
  cat,
  culturalResults,
  addRecord,
  updateRecord,
  deleteRecord,
}: CategoryEditorProps) => {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const catResults = culturalResults.filter((r) => r.committee_id === cat.id);

  return (
    <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 space-y-8 relative overflow-hidden group transition-all">
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-6 flex-1 min-w-0">
          <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center text-accent text-3xl border border-white/10 shrink-0">
            {cat.icon || '🏛️'}
          </div>
          <div className="min-w-0 flex-1">
            <input
              type="text"
              value={cat.name}
              onChange={(e) => updateRecord('committees', cat.id, { name: e.target.value })}
              className="bg-transparent border-none text-2xl font-display text-white outline-none focus:ring-0 w-full"
            />
            <div className="flex items-center gap-3 mt-1">
              <span className="font-ui text-[10px] font-bold uppercase tracking-widest text-accent/70">
                ID: {cat.id}
              </span>
              <span className="w-1 h-1 rounded-full bg-white/15" />
              <input
                type="text"
                value={cat.slug}
                onChange={(e) => updateRecord('committees', cat.id, { slug: e.target.value })}
                className="bg-transparent border-none text-[10px] font-bold text-muted outline-none focus:ring-0 uppercase tracking-widest"
              />
            </div>
          </div>
        </div>

        {confirmDelete ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => deleteRecord('committees', cat.id)}
              className="px-3 py-2 bg-danger text-white rounded-xl font-ui text-[10px] font-bold uppercase tracking-widest cursor-pointer"
            >
              Confirm
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="px-3 py-2 bg-white/5 text-muted rounded-xl font-ui text-[10px] font-bold uppercase tracking-widest cursor-pointer"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirmDelete(true)}
            aria-label={`Delete ${cat.name}`}
            className="w-11 h-11 bg-white/5 hover:bg-danger/15 hover:text-danger rounded-2xl flex items-center justify-center text-muted transition-all cursor-pointer"
          >
            <Trash2 size={18} />
          </button>
        )}
      </div>

      <div className="space-y-3">
        <span className="font-ui text-[10px] font-bold uppercase tracking-[0.2em] text-muted flex items-center gap-3">
          Description
          <div className="h-[1px] flex-1 bg-white/10" />
        </span>
        <textarea
          value={cat.description || ''}
          onChange={(e) => updateRecord('committees', cat.id, { description: e.target.value })}
          className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-xs text-white/85 font-medium outline-none focus:border-accent/50 transition-all min-h-[90px] resize-none"
        />
      </div>

      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <span className="font-ui text-[10px] font-bold uppercase tracking-[0.2em] text-accent flex items-center gap-3 w-full">
            Awards & Rankings
            <div className="h-[1px] flex-1 bg-accent/15" />
          </span>
          <button
            onClick={() =>
              addRecord('rankings', {
                committee_id: cat.id,
                name: 'New Delegate',
                school: 'Participating School',
                award: 'High Commendation',
              })
            }
            className="ml-4 flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-bg transition-all cursor-pointer shrink-0"
          >
            <Plus size={14} /> Add
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {catResults.map((res) => (
            <div
              key={res.id}
              className="bg-white/5 border border-white/10 rounded-2xl p-4 flex gap-4 items-start transition-all hover:border-white/20"
            >
              <div className="flex-1 space-y-2.5">
                <input
                  type="text"
                  value={res.award}
                  onChange={(e) => updateRecord('rankings', res.id, { award: e.target.value })}
                  placeholder="Award Title"
                  className="w-full bg-transparent border-none text-[10px] font-bold uppercase tracking-widest text-accent outline-none"
                />
                <input
                  type="text"
                  value={res.name}
                  onChange={(e) => updateRecord('rankings', res.id, { name: e.target.value })}
                  placeholder="Winner Name"
                  className="w-full bg-transparent border-none text-xs font-semibold text-white outline-none"
                />
                <input
                  type="text"
                  value={res.school}
                  onChange={(e) => updateRecord('rankings', res.id, { school: e.target.value })}
                  placeholder="School Name"
                  className="w-full bg-transparent border-none text-[10px] font-medium text-muted outline-none"
                />
              </div>
              <button
                onClick={() => deleteRecord('rankings', res.id)}
                aria-label={`Delete award for ${res.name}`}
                className="p-2 text-muted hover:text-danger transition-all cursor-pointer"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

type AdminTab =
  | 'sessions'
  | 'schedule'
  | 'categories'
  | 'members'
  | 'sponsors'
  | 'notices'
  | 'gallery'
  | 'settings';

interface AdminPanelProps {
  sessions: Session[];
  schedule: ScheduleItem[];
  categories: Committee[];
  notices: Notice[];
  gallery: GalleryItem[];
  culturalResults: Ranking[];
  members: Member[];
  sponsors: Sponsor[];
  profile: Profile | null;
  settings: Record<string, string>;
  onBack: () => void;
  addRecord: (table: DemoTableName, record: Record<string, any>) => void;
  updateRecord: (table: DemoTableName, id: string | number, updates: Record<string, any>) => void;
  deleteRecord: (table: DemoTableName, id: string | number) => void;
  upsertSetting: (keyName: string, val: string) => void;
  resetDemoData: () => void;
}

export default function AdminPanel({
  sessions,
  schedule,
  categories,
  notices,
  gallery,
  culturalResults,
  members,
  sponsors,
  profile,
  settings,
  onBack,
  addRecord,
  updateRecord,
  deleteRecord,
  upsertSetting,
  resetDemoData,
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('sessions');
  const [searchQuery, setSearchQuery] = useState('');
  const [resetConfirmed, setResetConfirmed] = useState(false);

  const q = searchQuery.trim().toLowerCase();

  const filteredSessions = useMemo(
    () =>
      sessions.filter((s) => {
        if (!q) return true;
        const commName = categories.find((c) => c.id === s.committee_id)?.name || '';
        return (
          commName.toLowerCase().includes(q) ||
          (s.venue || '').toLowerCase().includes(q) ||
          (s.outstanding_delegate || '').toLowerCase().includes(q)
        );
      }),
    [sessions, categories, q]
  );

  const filteredSchedule = useMemo(
    () =>
      schedule.filter((si) => {
        if (!q) return true;
        return (
          si.title.toLowerCase().includes(q) ||
          (si.day_label || '').toLowerCase().includes(q) ||
          (si.venue || '').toLowerCase().includes(q)
        );
      }),
    [schedule, q]
  );

  const filteredCategories = useMemo(
    () =>
      categories.filter((c) => {
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          (c.description || '').toLowerCase().includes(q)
        );
      }),
    [categories, q]
  );

  const filteredMembers = useMemo(
    () =>
      members.filter((m) => {
        if (!q) return true;
        return (
          m.name.toLowerCase().includes(q) ||
          m.role.toLowerCase().includes(q) ||
          m.category.toLowerCase().includes(q)
        );
      }),
    [members, q]
  );

  const filteredSponsors = useMemo(
    () =>
      sponsors.filter((s) => {
        if (!q) return true;
        return s.name.toLowerCase().includes(q) || (s.tier || '').toLowerCase().includes(q);
      }),
    [sponsors, q]
  );

  const filteredNotices = useMemo(
    () =>
      notices.filter((n) => {
        if (!q) return true;
        return n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q);
      }),
    [notices, q]
  );

  const filteredGallery = useMemo(
    () =>
      gallery.filter((g) => {
        if (!q) return true;
        return g.title.toLowerCase().includes(q);
      }),
    [gallery, q]
  );

  const handleResetDemo = () => {
    resetDemoData();
    setResetConfirmed(true);
    setTimeout(() => setResetConfirmed(false), 2500);
  };

  return (
    <div className="min-h-screen bg-bg-dark flex flex-col lg:flex-row relative">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-72 bg-[#071124] border-r border-white/10 flex flex-col flex-shrink-0 z-50">
        <div className="p-8 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-bg shadow-lg shadow-accent/20">
              <Shield size={20} />
            </div>
            <div>
              <h1 className="text-base font-display text-white tracking-widest uppercase">
                Secretariat Console
              </h1>
              <p className="text-[10px] font-bold text-accent uppercase tracking-widest">
                {profile?.email?.split('@')[0] || 'Demo Mode'}
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
          {[
            { id: 'sessions', label: 'Sessions', icon: Activity },
            { id: 'schedule', label: 'Timeline', icon: Calendar },
            { id: 'categories', label: 'Committees & Awards', icon: Layers },
            { id: 'members', label: 'Conference Team', icon: Users },
            { id: 'sponsors', label: 'Partners', icon: Heart },
            { id: 'notices', label: 'Notices', icon: Bell },
            { id: 'gallery', label: 'Media', icon: ImageIcon },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as AdminTab)}
              className={cn(
                'w-full flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all font-ui text-[11px] font-bold uppercase tracking-widest cursor-pointer',
                activeTab === item.id
                  ? 'bg-accent text-bg shadow-lg shadow-accent/10'
                  : 'text-muted hover:bg-white/5 hover:text-white'
              )}
            >
              <item.icon size={16} />
              {item.label}
              {activeTab === item.id && <ChevronRight className="ml-auto" size={14} />}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-white/10 space-y-2">
          <button
            onClick={handleResetDemo}
            className="w-full flex items-center gap-3 px-5 py-3 rounded-2xl text-accent font-ui text-[10px] font-bold uppercase tracking-widest hover:bg-accent/10 transition-all cursor-pointer"
          >
            {resetConfirmed ? <Check size={15} /> : <RotateCcw size={15} />}
            {resetConfirmed ? 'Demo Data Restored' : 'Reset Demo Data'}
          </button>
          <button
            onClick={onBack}
            className="w-full flex items-center gap-3 px-5 py-3 rounded-2xl text-muted font-ui text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 hover:text-white transition-all cursor-pointer"
          >
            <Layout size={15} /> Back to Portal
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto lg:min-h-screen custom-scrollbar relative bg-bg-dark">
        <header className="sticky top-0 z-40 bg-bg-dark/90 backdrop-blur-xl border-b border-white/10 py-5 px-6 lg:px-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 bg-white/5 rounded-2xl flex items-center justify-center text-accent border border-white/10">
              {activeTab === 'sessions' && <Activity size={20} />}
              {activeTab === 'schedule' && <Calendar size={20} />}
              {activeTab === 'categories' && <Layers size={20} />}
              {activeTab === 'members' && <Users size={20} />}
              {activeTab === 'notices' && <Bell size={20} />}
              {activeTab === 'gallery' && <ImageIcon size={20} />}
              {activeTab === 'sponsors' && <Heart size={20} />}
              {activeTab === 'settings' && <Settings size={20} />}
            </div>
            <div>
              <h2 className="text-2xl font-display text-white">
                {activeTab === 'categories'
                  ? 'Committees & Awards'
                  : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </h2>
              <p className="text-[10px] font-bold text-muted uppercase tracking-widest">
                Interactive Demo Conference Editor · Changes Persist Locally
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {activeTab !== 'settings' && (
              <input
                type="text"
                placeholder="Search entries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-44 lg:w-64 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-accent/50"
              />
            )}
            {activeTab !== 'settings' && activeTab !== 'categories' && (
              <button
                onClick={() => {
                  if (activeTab === 'sessions')
                    addRecord('matches', {
                      committee_id: categories[0]?.id || 'unsc',
                      session_no: sessions.length + 1,
                      status: 'upcoming',
                      venue: 'Council Hall',
                      session_time: 'Day 2 · 11:30 AM',
                    });
                  if (activeTab === 'schedule')
                    addRecord('schedule', {
                      title: 'New Conference Session',
                      subtitle: 'Session details and room allocation.',
                      day_label: 'Day 2',
                      time_start: '12:00',
                      time_end: '13:30',
                      venue: 'Main Campus',
                      status: 'upcoming',
                      sort_order: schedule.length + 1,
                    });
                  if (activeTab === 'members')
                    addRecord('members', {
                      name: 'New Team Member',
                      role: 'Role Title',
                      category: 'Secretariat',
                      sort_order: members.length + 1,
                    });
                  if (activeTab === 'notices')
                    addRecord('notices', {
                      title: 'New Secretariat Bulletin',
                      content: 'Enter official conference notice details here...',
                      priority: 'medium',
                    });
                  if (activeTab === 'gallery')
                    addRecord('gallery', {
                      title: 'New Conference Photo',
                      url: '',
                      type: 'image',
                      year: 2026,
                    });
                  if (activeTab === 'sponsors')
                    addRecord('sponsors', {
                      name: 'New Conference Partner',
                      tier: 'Partner',
                      sort_order: sponsors.length + 1,
                    });
                }}
                className="bg-accent px-5 py-2.5 rounded-xl text-bg font-ui text-[11px] font-bold uppercase tracking-widest hover:brightness-110 transition-all cursor-pointer flex items-center gap-2"
              >
                <Plus size={14} /> Add Entry
              </button>
            )}
            {activeTab === 'categories' && (
              <button
                onClick={() =>
                  addRecord('committees', {
                    name: 'New Council',
                    slug: `council-${categories.length + 1}`,
                    description: 'Mandate and agenda summary for this council.',
                    icon: '🏛️',
                    sort_order: categories.length + 1,
                  })
                }
                className="bg-accent px-5 py-2.5 rounded-xl text-bg font-ui text-[11px] font-bold uppercase tracking-widest hover:brightness-110 transition-all cursor-pointer flex items-center gap-2"
              >
                <Plus size={14} /> Create Committee
              </button>
            )}
          </div>
        </header>

        <div className="p-6 lg:p-10 pb-24">
          {activeTab === 'categories' && (
            <div className="space-y-6">
              {filteredCategories.map((cat) => (
                <CategoryEditor
                  key={cat.id}
                  cat={cat}
                  culturalResults={culturalResults}
                  addRecord={addRecord}
                  updateRecord={updateRecord}
                  deleteRecord={deleteRecord}
                />
              ))}
            </div>
          )}

          {activeTab === 'sessions' && (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {filteredSessions.map((s) => (
                <div
                  key={s.id}
                  className="bg-white/5 border border-white/10 rounded-[1.75rem] p-6 space-y-5 group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-4">
                      <div className="flex flex-wrap items-center gap-4">
                        <select
                          value={s.committee_id}
                          onChange={(e) =>
                            updateRecord('matches', s.id, { committee_id: e.target.value })
                          }
                          className="bg-bg2 border border-white/10 rounded-xl px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-accent outline-none"
                        >
                          {categories.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                        <div className="flex items-center gap-2">
                          <span className="font-ui text-[10px] font-bold text-muted uppercase tracking-widest">
                            Session #
                          </span>
                          <input
                            type="number"
                            value={s.session_no}
                            onChange={(e) =>
                              updateRecord('matches', s.id, {
                                session_no: parseInt(e.target.value, 10) || 1,
                              })
                            }
                            className="bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-sm font-bold text-white outline-none w-16"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <select
                          value={s.status}
                          onChange={(e) =>
                            updateRecord('matches', s.id, { status: e.target.value })
                          }
                          className="bg-bg2 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-white outline-none"
                        >
                          <option value="upcoming">Upcoming</option>
                          <option value="live">Live Now</option>
                          <option value="completed">Completed</option>
                        </select>
                        <input
                          type="text"
                          value={s.venue || ''}
                          placeholder="Venue"
                          onChange={(e) =>
                            updateRecord('matches', s.id, { venue: e.target.value })
                          }
                          className="flex-1 min-w-[140px] bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white outline-none"
                        />
                        <input
                          type="text"
                          value={s.session_time || ''}
                          placeholder="Time"
                          onChange={(e) =>
                            updateRecord('matches', s.id, { session_time: e.target.value })
                          }
                          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-muted outline-none"
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => deleteRecord('matches', s.id)}
                      aria-label="Delete session"
                      className="p-2.5 text-muted hover:text-danger transition-all cursor-pointer"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <div className="flex items-center gap-3 bg-accent/5 p-3 rounded-xl border border-accent/15">
                      <Trophy className="text-accent shrink-0" size={14} />
                      <input
                        type="text"
                        value={s.outstanding_delegate || ''}
                        placeholder="Outstanding Delegate / Session Commendation"
                        onChange={(e) =>
                          updateRecord('matches', s.id, {
                            outstanding_delegate: e.target.value,
                          })
                        }
                        className="bg-transparent border-none text-xs font-medium text-accent outline-none w-full"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="space-y-4">
              {filteredSchedule.map((si) => (
                <div
                  key={si.id}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center gap-4"
                >
                  <div className="flex items-center gap-3 shrink-0">
                    <input
                      type="text"
                      value={si.day_label || ''}
                      onChange={(e) =>
                        updateRecord('schedule', si.id, { day_label: e.target.value })
                      }
                      className="w-20 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-[11px] font-bold uppercase text-accent outline-none"
                    />
                    <select
                      value={si.status}
                      onChange={(e) =>
                        updateRecord('schedule', si.id, { status: e.target.value })
                      }
                      className="bg-bg2 border border-white/10 rounded-lg px-3 py-1.5 text-[10px] font-bold uppercase text-white outline-none"
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="live">Live</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-3">
                    <input
                      type="text"
                      value={si.title}
                      onChange={(e) => updateRecord('schedule', si.id, { title: e.target.value })}
                      className="md:col-span-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm font-semibold text-white outline-none"
                    />
                    <input
                      type="text"
                      value={si.time_start || ''}
                      placeholder="Start"
                      onChange={(e) =>
                        updateRecord('schedule', si.id, { time_start: e.target.value })
                      }
                      className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-muted outline-none"
                    />
                    <input
                      type="text"
                      value={si.venue || ''}
                      placeholder="Location"
                      onChange={(e) => updateRecord('schedule', si.id, { venue: e.target.value })}
                      className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-muted outline-none"
                    />
                  </div>

                  <button
                    onClick={() => deleteRecord('schedule', si.id)}
                    aria-label={`Delete ${si.title}`}
                    className="p-2 text-muted hover:text-danger transition-all self-end lg:self-center cursor-pointer"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'members' && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredMembers.map((m) => (
                <div
                  key={m.id}
                  className="bg-white/5 border border-white/10 rounded-[1.75rem] p-6 space-y-5"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden bg-white/10 border border-white/10 flex items-center justify-center text-accent">
                      {m.image_url ? (
                        <img
                          src={m.image_url}
                          alt={m.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Users size={22} />
                      )}
                    </div>
                    <button
                      onClick={() => deleteRecord('members', m.id)}
                      aria-label={`Delete ${m.name}`}
                      className="p-2 text-muted hover:text-danger transition-all cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={m.name}
                      onChange={(e) => updateRecord('members', m.id, { name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm font-bold text-white outline-none"
                      placeholder="Name"
                    />
                    <input
                      type="text"
                      value={m.role}
                      onChange={(e) => updateRecord('members', m.id, { role: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-accent outline-none"
                      placeholder="Role"
                    />
                    <select
                      value={m.category}
                      onChange={(e) => updateRecord('members', m.id, { category: e.target.value })}
                      className="w-full bg-bg2 border border-white/10 rounded-xl px-3.5 py-2 text-xs font-bold text-white outline-none"
                    >
                      <option value="Secretariat">Secretariat</option>
                      <option value="EB">Executive Board</option>
                      <option value="OC">Organizing Committee</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'sponsors' && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {filteredSponsors.map((s) => (
                <div
                  key={s.id}
                  className="bg-white/5 border border-white/10 rounded-[1.75rem] p-6 space-y-5"
                >
                  <div className="w-full h-20 rounded-2xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center p-4">
                    {s.logo_url ? (
                      <img src={s.logo_url} alt={s.name} className="max-w-full max-h-full object-contain" />
                    ) : (
                      <Heart size={24} className="text-accent" />
                    )}
                  </div>
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={s.name}
                      onChange={(e) => updateRecord('sponsors', s.id, { name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm font-bold text-white outline-none text-center"
                    />
                    <input
                      type="text"
                      placeholder="Partner Tier"
                      value={s.tier || ''}
                      onChange={(e) => updateRecord('sponsors', s.id, { tier: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-accent outline-none text-center"
                    />
                    <button
                      onClick={() => deleteRecord('sponsors', s.id)}
                      className="w-full py-2 bg-danger/10 hover:bg-danger/20 text-danger rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'notices' && (
            <div className="space-y-5 max-w-4xl">
              {filteredNotices.map((n) => (
                <div
                  key={n.id}
                  className="bg-white/5 border border-white/10 rounded-[1.75rem] p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3 flex-1 min-w-[220px]">
                      <select
                        value={n.priority}
                        onChange={(e) =>
                          updateRecord('notices', n.id, { priority: e.target.value })
                        }
                        className="bg-bg2 border border-white/10 rounded-xl px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-accent outline-none"
                      >
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                      </select>
                      <input
                        type="text"
                        value={n.title}
                        onChange={(e) => updateRecord('notices', n.id, { title: e.target.value })}
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm font-bold text-white outline-none"
                      />
                    </div>
                    <button
                      onClick={() => deleteRecord('notices', n.id)}
                      aria-label={`Delete notice ${n.title}`}
                      className="p-2 text-muted hover:text-danger transition-all cursor-pointer"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                  <textarea
                    value={n.content}
                    onChange={(e) => updateRecord('notices', n.id, { content: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-xs text-white/85 leading-relaxed outline-none min-h-[100px]"
                    placeholder="Markdown supported..."
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'gallery' && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredGallery.map((g) => (
                <div
                  key={g.id}
                  className="bg-white/5 border border-white/10 rounded-[1.75rem] overflow-hidden flex flex-col"
                >
                  <div className="h-44 bg-bg2 flex items-center justify-center overflow-hidden">
                    {g.url ? (
                      <img
                        src={g.url}
                        alt={g.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <ImageIcon size={32} className="text-muted" />
                    )}
                  </div>
                  <div className="p-5 space-y-3">
                    <input
                      type="text"
                      value={g.title}
                      onChange={(e) => updateRecord('gallery', g.id, { title: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-sm font-bold text-white outline-none"
                      placeholder="Caption"
                    />
                    <input
                      type="text"
                      value={g.url}
                      onChange={(e) => updateRecord('gallery', g.id, { url: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-muted outline-none"
                      placeholder="Image URL"
                    />
                    <button
                      onClick={() => deleteRecord('gallery', g.id)}
                      className="w-full py-2 bg-danger/10 hover:bg-danger/20 text-danger rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer"
                    >
                      Delete Media
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-3xl space-y-8">
              <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 space-y-6">
                {[
                  {
                    key: 'festival_name',
                    label: 'Conference Name',
                    desc: 'The main title displayed on the hero',
                  },
                  {
                    key: 'festival_subtitle',
                    label: 'Subtitle',
                    desc: 'Supporting tagline for the MUN',
                  },
                  {
                    key: 'festival_dates',
                    label: 'Dates & Venue',
                    desc: 'Conference dates and location',
                  },
                  {
                    key: 'announcement_text',
                    label: 'Banner Announcement',
                    desc: 'Text shown in the top ticker bar',
                  },
                  {
                    key: 'spreadsheet_url',
                    label: 'External Google Sheets Matrix URL (Optional)',
                    desc: 'Leave blank to use the built-in interactive demo Matrix Sheet',
                  },
                  {
                    key: 'footer_text',
                    label: 'Footer Note',
                    desc: 'Credits or contact info in the footer',
                  },
                ].map((s) => (
                  <div key={s.key} className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="font-ui text-[10px] font-bold uppercase tracking-widest text-accent">
                        {s.label}
                      </label>
                      <span className="text-[11px] text-muted">{s.desc}</span>
                    </div>
                    <input
                      type="text"
                      value={settings[s.key] || ''}
                      onChange={(e) => upsertSetting(s.key, e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-xs text-white font-medium outline-none focus:border-accent/50 transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
