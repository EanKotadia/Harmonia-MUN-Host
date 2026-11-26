import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  title: string;
  subtitle: string;
  announcement?: string;
  footerText?: string;
  schoolLogoUrl?: string;
  profile?: any;
}

export default function Layout({
  children,
  activeTab,
  setActiveTab,
  title,
  subtitle,
  announcement,
  footerText,
  schoolLogoUrl,
}: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', sectionId: 'top' },
    { id: 'events', label: 'Committees', sectionId: null },
    { id: 'schedule', label: 'Schedule', sectionId: 'schedule' },
    { id: 'spreadsheet', label: 'Matrix Sheet', sectionId: null },
    { id: 'notices', label: 'Notices', sectionId: null },
  ];

  const handleNavClick = (item: { id: string; sectionId: string | null }) => {
    setIsMenuOpen(false);
    if (item.id === 'schedule') {
      setActiveTab('home');
      setTimeout(() => {
        const el = document.getElementById('schedule');
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      return;
    }

    setActiveTab(item.id);
    if (item.sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg text-text selection:bg-accent selection:text-bg">
      <header className="fixed top-0 left-0 right-0 z-[110]">
        {announcement && (
          <div className="bg-accent text-bg py-1.5 px-6 text-center font-ui text-[11px] font-bold uppercase tracking-widest truncate">
            {announcement}
          </div>
        )}

        {/* Navigation: Clean 3-Zone Top Bar */}
        <nav className="flex items-center justify-between gap-8 px-6 md:px-10 h-[62px] bg-bg/92 backdrop-blur-xl border-b border-border">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            onClick={() => handleNavClick({ id: 'home', sectionId: 'top' })}
            className="flex items-center gap-3 whitespace-nowrap shrink-0 text-left cursor-pointer"
          >
            <img
              src={schoolLogoUrl || 'https://www.shalomhills.com/images/logo.png'}
              alt="Shalom Hills Logo"
              className="h-9 w-auto object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="nav-logo whitespace-nowrap shrink-0">Harmonia MUN</span>
          </button>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <ul className="hidden md:flex items-center gap-7 list-none">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item)}
                    className={cn(
                      'font-ui text-[13px] font-bold uppercase tracking-[1.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer hover:underline underline-offset-8 decoration-accent/60',
                      isActive ? 'text-accent underline decoration-accent' : 'text-muted hover:text-text'
                    )}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Zone 3: Single Primary Action + Mobile Menu */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                setIsMenuOpen(false);
                setActiveTab('admin');
              }}
              className={cn(
                'hidden md:inline-flex items-center px-4 py-2 rounded-xl font-ui text-[11px] font-bold uppercase tracking-[1.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer border',
                activeTab === 'admin'
                  ? 'bg-accent text-bg border-accent'
                  : 'border-border bg-white/5 text-text hover:border-accent/60 hover:text-accent'
              )}
            >
              Secretariat Admin
            </button>

            <button
              className="md:hidden p-2 text-text cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Nav */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-bg border-b border-border p-6 flex flex-col gap-5 z-[101] shadow-2xl">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={cn(
                    'font-display text-3xl text-left tracking-wider uppercase cursor-pointer',
                    activeTab === item.id ? 'text-accent' : 'text-muted hover:text-text'
                  )}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setActiveTab('admin');
                }}
                className={cn(
                  'font-display text-3xl text-left tracking-wider uppercase cursor-pointer pt-3 border-t border-border',
                  activeTab === 'admin' ? 'text-accent' : 'text-muted hover:text-text'
                )}
              >
                Secretariat Admin
              </button>
            </div>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <div className={cn(announcement ? 'h-[90px]' : 'h-[62px]')} />
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-bg-dark/60 border-t border-border py-14 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-border items-start">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={schoolLogoUrl || 'https://www.shalomhills.com/images/logo.png'}
                  alt="Shalom Hills International School"
                  className="h-12 w-auto object-contain opacity-90"
                  referrerPolicy="no-referrer"
                />
                <div className="font-display text-2xl tracking-[3px] uppercase text-white">
                  {title}
                </div>
              </div>
              <p className="font-sans text-sm text-muted leading-relaxed max-w-sm">
                {subtitle} — Hosted at Shalom Hills International School, Sushant Lok Phase I, Gurugram.
              </p>
            </div>

            <div className="space-y-3">
              <div className="font-ui text-[11px] font-bold uppercase tracking-[3px] text-accent">
                Conference Navigation
              </div>
              <div className="grid grid-cols-2 gap-2.5 text-sm">
                <button onClick={() => handleNavClick({ id: 'home', sectionId: 'top' })} className="text-left text-muted hover:text-white transition-colors cursor-pointer">
                  Conference Home
                </button>
                <button onClick={() => handleNavClick({ id: 'events', sectionId: null })} className="text-left text-muted hover:text-white transition-colors cursor-pointer">
                  Committees & Guides
                </button>
                <button onClick={() => handleNavClick({ id: 'schedule', sectionId: 'schedule' })} className="text-left text-muted hover:text-white transition-colors cursor-pointer">
                  2-Day Itinerary
                </button>
                <button onClick={() => handleNavClick({ id: 'spreadsheet', sectionId: null })} className="text-left text-muted hover:text-white transition-colors cursor-pointer">
                  Country Matrix
                </button>
                <button onClick={() => handleNavClick({ id: 'notices', sectionId: null })} className="text-left text-muted hover:text-white transition-colors cursor-pointer">
                  Official Notices
                </button>
                <button onClick={() => setActiveTab('admin')} className="text-left text-muted hover:text-white transition-colors cursor-pointer">
                  Admin Console
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="font-ui text-[11px] font-bold uppercase tracking-[3px] text-accent">
                Delegate Desk
              </div>
              <p className="font-sans text-sm text-muted leading-relaxed">
                Reporting Gate: Main Atrium, Block A · Gates open 08:00 AM on both conference days.
              </p>
              <p className="font-ui text-xs font-bold uppercase tracking-widest text-white/70">
                Western Business Formal / Traditional Attire Required
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4 font-sans text-[12px] text-subtle">
            <span>
              {footerText || '© 2026 Harmonia MUN · Shalom Hills International School. All rights reserved.'}
            </span>
            <span>Built by Ean Kotadia, Chetanya Singh & Tanush Kansal</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
