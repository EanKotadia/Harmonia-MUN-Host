import React, { useState, useEffect, useMemo } from 'react';
import { supabase } from '../lib/supabase';
import {
  X,
  Plus,
  Trash2,
  Save,
  LogOut,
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
  Loader2,
  AlertCircle,
  Database,
  CheckCircle2,
  Clock,
  Layout,
  Upload,
  Heart
} from 'lucide-react';
import { Session, ScheduleItem, Committee, Notice, Profile, Ranking, Member, Sponsor, GalleryItem } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface CategoryEditorProps {
  cat: Committee;
  onRefresh: () => void;
  handleSupabaseError: (err: any, context: string) => void;
  culturalResults: Ranking[];
}

const CategoryEditor = ({
  cat,
  onRefresh,
  handleSupabaseError,
  culturalResults,
}: CategoryEditorProps) => {
  const [loading, setLoading] = useState(false);
  const catResults = culturalResults.filter(r => r.committee_id === cat.id);

  const updateCategory = async (updates: Partial<Committee>) => {
    setLoading(true);
    try {
      const { error } = await supabase.from('committees').update(updates).eq('id', cat.id);
      if (error) throw error;
      onRefresh();
    } catch (err) {
      handleSupabaseError(err, 'Updating committee');
    } finally {
      setLoading(false);
    }
  };

  const deleteCategory = async () => {
    if (!confirm('Permanently delete this committee and all its data?')) return;
    setLoading(true);
    try {
      const { error } = await supabase.from('committees').delete().eq('id', cat.id);
      if (error) throw error;
      onRefresh();
    } catch (err) {
      handleSupabaseError(err, 'Deleting committee');
    } finally {
      setLoading(false);
    }
  };

  const addRanking = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.from('rankings').insert([{
        committee_id: cat.id,
        name: 'New Delegate',
        school: 'School Name',
        award: 'Award Title'
      }]);
      if (error) throw error;
      onRefresh();
    } catch (err) {
      handleSupabaseError(err, 'Adding award');
    } finally {
      setLoading(false);
    }
  };

  const updateRanking = async (id: number, updates: Partial<Ranking>) => {
    try {
      const { error } = await supabase.from('rankings').update(updates).eq('id', id);
      if (error) throw error;
      onRefresh();
    } catch (err) {
      handleSupabaseError(err, 'Updating award');
    }
  };

  const deleteRanking = async (id: number) => {
    try {
      const { error } = await supabase.from('rankings').delete().eq('id', id);
      if (error) throw error;
      onRefresh();
    } catch (err) {
      handleSupabaseError(err, 'Deleting award');
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8 space-y-8 relative overflow-hidden group"
    >
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center text-accent text-3xl border border-white/5 group-hover:scale-105 transition-transform">
            {cat.icon || '🏛️'}
          </div>
          <div>
            <input
              type="text"
              value={cat.name}
              onChange={(e) => updateCategory({ name: e.target.value })}
              className="bg-transparent border-none text-2xl font-display text-white outline-none focus:ring-0 w-full"
            />
            <div className="flex items-center gap-3 mt-1">
              <span className="font-ui text-[9px] font-bold uppercase tracking-widest text-accent/60">ID: {cat.id}</span>
              <span className="w-1 h-1 rounded-full bg-white/10" />
              <input
                type="text"
                value={cat.slug}
                onChange={(e) => updateCategory({ slug: e.target.value })}
                className="bg-transparent border-none text-[10px] font-bold text-muted outline-none focus:ring-0 uppercase tracking-widest"
              />
            </div>
          </div>
        </div>
        <button
          onClick={deleteCategory}
          className="w-12 h-12 bg-white/5 hover:bg-danger/10 hover:text-danger rounded-2xl flex items-center justify-center text-muted transition-all opacity-0 group-hover:opacity-100"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="space-y-4">
        <span className="font-ui text-[10px] font-bold uppercase tracking-[0.2em] text-muted flex items-center gap-3">
          Description
          <div className="h-[1px] flex-1 bg-white/5" />
        </span>
        <textarea
          value={cat.description || ''}
          onChange={(e) => updateCategory({ description: e.target.value })}
          className="w-full bg-white/5 border border-white/5 rounded-[1.5rem] p-5 text-xs text-muted font-medium outline-none focus:border-accent/50 transition-all min-h-[100px] resize-none"
        />
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <span className="font-ui text-[10px] font-bold uppercase tracking-[0.2em] text-accent flex items-center gap-3 w-full">
            Awards & Rankings
            <div className="h-[1px] flex-1 bg-accent/10" />
          </span>
          <button
            onClick={addRanking}
            className="ml-4 flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-black transition-all"
          >
            <Plus size={14} /> Add
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {catResults.map(res => (
            <div key={res.id} className="bg-white/5 border border-white/5 rounded-2xl p-4 flex gap-4 items-start group/res transition-all hover:border-white/10">
              <div className="flex-1 space-y-3">
                <input
                  type="text"
                  value={res.award}
                  onChange={(e) => updateRanking(res.id, { award: e.target.value })}
                  placeholder="Award Title"
                  className="w-full bg-transparent border-none text-[10px] font-bold uppercase tracking-widest text-accent outline-none"
                />
                <input
                  type="text"
                  value={res.name}
                  onChange={(e) => updateRanking(res.id, { name: e.target.value })}
                  placeholder="Winner Name"
                  className="w-full bg-transparent border-none text-xs font-semibold text-white outline-none"
                />
                <input
                  type="text"
                  value={res.school}
                  onChange={(e) => updateRanking(res.id, { school: e.target.value })}
                  placeholder="School Name"
                  className="w-full bg-transparent border-none text-[10px] font-medium text-muted outline-none"
                />
              </div>
              <button
                onClick={() => deleteRanking(res.id)}
                className="p-2 text-muted hover:text-danger opacity-0 group-hover/res:opacity-100 transition-all"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

type AdminTab = 'sessions' | 'schedule' | 'categories' | 'members' | 'sponsors' | 'notices' | 'gallery' | 'settings';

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
  refresh: () => void;
  onBack: () => void;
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
  refresh,
  onBack
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('sessions');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSupabaseError = (err: any, context: string) => {
    console.error(`Error ${context}:`, err);
    setErrorMsg(`${context}: ${err.message || 'Unexpected error'}`);
    setTimeout(() => setErrorMsg(null), 5000);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    onBack();
  };

  // Generic direct database modifiers
  const addItem = async (table: string, data: any) => {
    setLoading(true);
    try {
      const { error } = await supabase.from(table).insert([data]);
      if (error) throw error;
      refresh();
    } catch (err) {
      handleSupabaseError(err, `Adding to ${table}`);
    } finally {
      setLoading(false);
    }
  };

  const updateItem = async (table: string, id: any, updates: any) => {
    try {
      const { error } = await supabase.from(table).update(updates).eq('id', id);
      if (error) throw error;
      refresh();
    } catch (err) {
      handleSupabaseError(err, `Updating in ${table}`);
    }
  };

  const deleteItem = async (table: string, id: any) => {
    if (!confirm('Are you sure you want to delete this record?')) return;
    setLoading(true);
    try {
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) throw error;
      refresh();
    } catch (err) {
      handleSupabaseError(err, `Deleting from ${table}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-dark flex flex-col lg:flex-row relative">
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-72 bg-[#0a0a0a] border-r border-white/5 flex flex-col flex-shrink-0 z-50">
        <div className="p-8 border-b border-white/5">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 bg-accent rounded-1.5xl flex items-center justify-center text-black shadow-lg shadow-accent/20">
              <Shield size={20} />
            </div>
            <div>
              <h1 className="text-sm font-display text-white tracking-widest uppercase">Console</h1>
              <p className="text-[10px] font-bold text-accent uppercase tracking-widest">{profile?.email?.split('@')[0] || 'Admin'}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
          {[
            { id: 'sessions', label: 'Sessions', icon: Activity },
            { id: 'schedule', label: 'Timeline', icon: Calendar },
            { id: 'categories', label: 'Committees', icon: Layers },
            { id: 'members', label: 'Conference Team', icon: Users },
            { id: 'sponsors', label: 'Sponsors', icon: Heart },
            { id: 'notices', label: 'Notices', icon: Bell },
            { id: 'gallery', label: 'Media', icon: ImageIcon },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as AdminTab)}
              className={cn(
                "w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all font-ui text-[10px] font-bold uppercase tracking-widest",
                activeTab === item.id 
                  ? "bg-accent text-black shadow-lg shadow-accent/10" 
                  : "text-muted hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon size={16} />
              {item.label}
              {activeTab === item.id && <ChevronRight className="ml-auto" size={14} />}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-white/5">
          <button
            onClick={onBack}
            className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-muted font-ui text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 hover:text-white transition-all"
          >
            <Layout size={16} /> Close Terminal
          </button>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-danger/60 font-ui text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 hover:text-danger transition-all mt-1"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto lg:h-screen custom-scrollbar relative bg-[#0d0d0d]">
        <header className="sticky top-0 z-40 bg-[#0d0d0d]/80 backdrop-blur-xl border-b border-white/5 h-24 flex items-center px-8 lg:px-12 justify-between">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-accent border border-white/5">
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
              <h2 className="text-xl font-display text-white">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
              <p className="text-[10px] font-bold text-muted uppercase tracking-widest mt-1">Direct Database Management</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 lg:w-64 bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-white outline-none focus:border-accent/40"
              />
            </div>
            {activeTab !== 'settings' && activeTab !== 'categories' && (
              <button
                onClick={() => {
                  if (activeTab === 'sessions') addItem('matches', { committee_id: categories[0]?.id, session_no: sessions.length + 1, status: 'upcoming', venue: 'New Venue' });
                  if (activeTab === 'schedule') addItem('schedule', { title: 'New Schedule Item', day_label: 'Day 1', status: 'upcoming', sort_order: schedule.length + 1 });
                  if (activeTab === 'members') addItem('members', { name: 'New Team Member', role: 'Role Name', category: 'Secretariat', sort_order: members.length + 1 });
                  if (activeTab === 'notices') addItem('notices', { title: 'New Announcement', content: 'Detailed content here...', priority: 'medium' });
                  if (activeTab === 'gallery') addItem('gallery', { title: 'New Media', url: '', type: 'image', year: 2026 });
                  if (activeTab === 'sponsors') addItem('sponsors', { name: 'New Sponsor', tier: 'Partner', sort_order: sponsors.length + 1 });
                }}
                className="bg-accent px-5 py-3 rounded-xl text-black font-ui text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-accent/10"
              >
                Add Entry
              </button>
            )}
            {activeTab === 'categories' && (
              <button
                onClick={() => addItem('committees', { name: 'New Committee', slug: 'new-committee', icon: '🏛️', sort_order: categories.length + 1 })}
                className="bg-accent px-5 py-3 rounded-xl text-black font-ui text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-accent/10"
              >
                Create Committee
              </button>
            )}
          </div>
        </header>

        <div className="p-8 lg:p-12 pb-32">
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-4 bg-danger/10 border border-danger/20 rounded-2xl flex items-center gap-4 text-danger text-[10px] font-bold uppercase tracking-widest"
            >
              <AlertCircle size={16} /> {errorMsg}
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            {activeTab === 'categories' && (
              <motion.div key="categories" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                {categories.map(cat => (
                  <CategoryEditor
                    key={cat.id}
                    cat={cat}
                    culturalResults={culturalResults}
                    onRefresh={refresh}
                    handleSupabaseError={handleSupabaseError}
                  />
                ))}
              </motion.div>
            )}

            {activeTab === 'sessions' && (
              <motion.div key="sessions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {sessions.map(s => (
                  <div key={s.id} className="bg-white/5 border border-white/5 rounded-[2rem] p-6 space-y-6 group">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center gap-4">
                          <select
                            value={s.committee_id}
                            onChange={(e) => updateItem('matches', s.id, { committee_id: e.target.value })}
                            className="bg-white/5 border border-white/5 rounded-xl px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-accent outline-none"
                          >
                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                          </select>
                          <div className="flex flex-col">
                            <span className="font-ui text-[8px] font-bold text-muted uppercase tracking-widest">Session #</span>
                            <input
                              type="number"
                              value={s.session_no}
                              onChange={(e) => updateItem('matches', s.id, { session_no: parseInt(e.target.value) })}
                              className="bg-transparent border-none text-xl font-bold text-white outline-none w-16"
                            />
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <select
                            value={s.status}
                            onChange={(e) => updateItem('matches', s.id, { status: e.target.value })}
                            className="bg-white/5 border border-white/5 rounded-xl px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-white outline-none"
                          >
                            <option value="upcoming">Upcoming</option>
                            <option value="live">Live Now</option>
                            <option value="completed">Completed</option>
                          </select>
                          <input
                            type="text"
                            value={s.venue || ''}
                            placeholder="Venue"
                            onChange={(e) => updateItem('matches', s.id, { venue: e.target.value })}
                            className="bg-white/5 border border-white/5 rounded-xl px-4 py-1.5 text-[10px] font-bold text-muted outline-none"
                          />
                        </div>
                      </div>
                      <button onClick={() => deleteItem('matches', s.id)} className="p-3 text-muted hover:text-danger opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <div className="pt-4 border-t border-white/5 flex flex-col gap-4">
                      <div className="flex items-center gap-3 bg-accent/5 p-3 rounded-xl border border-accent/10">
                        <Trophy className="text-accent" size={14} />
                        <input
                          type="text"
                          value={s.outstanding_delegate || ''}
                          placeholder="Best Delegate / Awards"
                          onChange={(e) => updateItem('matches', s.id, { outstanding_delegate: e.target.value })}
                          className="bg-transparent border-none text-[10px] font-bold uppercase tracking-widest text-accent outline-none w-full"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'schedule' && (
              <motion.div key="schedule" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {schedule.map(si => (
                  <div key={si.id} className="bg-white/5 border border-white/5 rounded-2xl p-6 flex items-center gap-8 group">
                    <div className="w-24 flex flex-col">
                      <input
                        type="text"
                        value={si.day_label || ''}
                        onChange={(e) => updateItem('schedule', si.id, { day_label: e.target.value })}
                        className="bg-transparent border-none text-[10px] font-bold uppercase text-accent outline-none"
                      />
                    </div>
                    <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="col-span-2">
                        <input
                          type="text"
                          value={si.title}
                          onChange={(e) => updateItem('schedule', si.id, { title: e.target.value })}
                          className="bg-transparent border-none text-sm font-bold text-white outline-none w-full"
                        />
                      </div>
                      <input
                        type="text"
                        value={si.time_start || ''}
                        placeholder="Start"
                        onChange={(e) => updateItem('schedule', si.id, { time_start: e.target.value })}
                        className="bg-transparent border-none text-[10px] font-bold text-muted outline-none"
                      />
                      <input
                        type="text"
                        value={si.venue || ''}
                        placeholder="Location"
                        onChange={(e) => updateItem('schedule', si.id, { venue: e.target.value })}
                        className="bg-transparent border-none text-[10px] font-bold text-muted outline-none"
                      />
                    </div>
                    <button onClick={() => deleteItem('schedule', si.id)} className="p-2 text-muted hover:text-danger opacity-0 group-hover:opacity-100 transition-all">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'members' && (
              <motion.div key="members" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {members.map(m => (
                  <div key={m.id} className="bg-white/5 border border-white/5 rounded-[2rem] p-6 space-y-6 group">
                    <div className="flex justify-between items-start">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white/10 border border-white/5">
                        {m.image_url ? (
                          <img src={m.image_url} alt={m.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted"><Users size={20} /></div>
                        )}
                      </div>
                      <button onClick={() => deleteItem('members', m.id)} className="p-2 text-muted hover:text-danger opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="space-y-4">
                      <input
                        type="text"
                        value={m.name}
                        onChange={(e) => updateItem('members', m.id, { name: e.target.value })}
                        className="bg-transparent border-none text-sm font-bold text-white outline-none w-full"
                        placeholder="Name"
                      />
                      <input
                        type="text"
                        value={m.role}
                        onChange={(e) => updateItem('members', m.id, { role: e.target.value })}
                        className="bg-transparent border-none text-[10px] font-bold uppercase tracking-widest text-accent outline-none w-full"
                        placeholder="Role"
                      />
                      <select
                        value={m.category}
                        onChange={(e) => updateItem('members', m.id, { category: e.target.value })}
                        className="bg-white/5 border border-white/5 rounded-xl px-4 py-2 text-[10px] font-bold text-muted outline-none"
                      >
                        <option value="Secretariat">Secretariat</option>
                        <option value="EB">Executive Board</option>
                        <option value="OC">Organizing Committee</option>
                      </select>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'sponsors' && (
              <motion.div key="sponsors" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {sponsors.map(s => (
                  <div key={s.id} className="bg-white/5 border border-white/5 rounded-[2rem] p-6 space-y-6 group">
                     <div className="flex justify-between items-start">
                      <div className="w-full h-24 rounded-2xl overflow-hidden bg-white/10 border border-white/5 flex items-center justify-center p-4">
                        {s.logo_url ? <img src={s.logo_url} className="max-w-full max-h-full object-contain" /> : <Heart size={24} className="text-muted" />}
                      </div>
                    </div>
                    <div className="space-y-4">
                      <input
                        type="text"
                        value={s.name}
                        onChange={(e) => updateItem('sponsors', s.id, { name: e.target.value })}
                        className="bg-transparent border-none text-sm font-bold text-white outline-none w-full text-center"
                      />
                      <input
                        type="text"
                        placeholder="Platinum / Gold / etc"
                        value={s.tier || ''}
                        onChange={(e) => updateItem('sponsors', s.id, { tier: e.target.value })}
                        className="bg-transparent border-none text-[9px] font-bold uppercase tracking-[0.2em] text-accent outline-none w-full text-center"
                      />
                      <button onClick={() => deleteItem('sponsors', s.id)} className="w-full py-2 bg-danger/10 text-danger rounded-xl text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div key="settings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl space-y-8">
                <div className="bg-white/5 border border-white/5 rounded-[2.5rem] p-8 space-y-8">
                  {[
                    { key: 'festival_name', label: 'Conference Name', desc: 'The main title displayed on the hero' },
                    { key: 'festival_subtitle', label: 'Subtitle', desc: 'Supporting tagline for the MUN' },
                    { key: 'festival_dates', label: 'Dates & Venue', desc: 'Conference dates and location' },
                    { key: 'announcement_text', label: 'Banner Announcement', desc: 'Text shown in the top scrolling bar' },
                    { key: 'footer_text', label: 'Footer Note', desc: 'Credits or contact info in the footer' },
                  ].map(s => (
                     <div key={s.key} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <label className="font-ui text-[10px] font-bold uppercase tracking-widest text-accent">{s.label}</label>
                          <span className="text-[10px] text-muted font-medium italic">{s.desc}</span>
                        </div>
                        <input
                          type="text"
                          value={settings[s.key] || ''}
                          onChange={async (e) => {
                            const val = e.target.value;
                            await supabase.from('settings').upsert({ key_name: s.key, val }, { onConflict: 'key_name' });
                            refresh();
                          }}
                          className="w-full bg-white/5 border border-white/5 rounded-2xl p-5 text-xs text-white font-medium outline-none focus:border-accent/50 transition-all"
                        />
                     </div>
                  ))}
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {loading && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg-dark/40 backdrop-blur-sm pointer-events-none">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="text-accent animate-spin" size={40} />
              <p className="font-ui text-[10px] font-bold uppercase tracking-[0.3em] text-accent">Syncing with DB...</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
