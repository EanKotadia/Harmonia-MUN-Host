import {
  Committee,
  GalleryItem,
  Member,
  Notice,
  Ranking,
  ScheduleItem,
  Session,
  Sponsor,
} from '../types';
import heroAssemblyImg from '../assets/images/hero_mun_assembly_1795673967927.jpg';
import unscImg from '../assets/images/committee_security_council_1795673968400.jpg';
import unhrcImg from '../assets/images/committee_human_rights_1795673969483.jpg';
import ecofinImg from '../assets/images/committee_economic_forum_1795673969320.jpg';

export const HERO_ASSEMBLY_IMAGE = heroAssemblyImg;

export const COMMITTEE_FALLBACK_IMAGES: Record<string, string> = {
  unsc: unscImg,
  unhrc: unhrcImg,
  ecofin: ecofinImg,
  disec: unscImg,
  aippm: ecofinImg,
  ip: unhrcImg,
};

export const HARDCODED_CATEGORIES: Record<string, Partial<Committee>> = {
  unsc: {
    description:
      'United Nations Security Council: Maintaining international peace and security through binding resolutions, crisis response, and rapid peacekeeping mandates.',
    image_url: unscImg,
  },
  unhrc: {
    description:
      'United Nations Human Rights Council: Strengthening the promotion and protection of fundamental human rights, humanitarian corridors, and civil liberties worldwide.',
    image_url: unhrcImg,
  },
  ecofin: {
    description:
      'Economic and Financial Committee (GA2): Addressing sovereign debt restructuring, resilient supply chains, and equitable global development financing.',
    image_url: ecofinImg,
  },
  disec: {
    description:
      'Disarmament and International Security Committee (GA1): Deliberating on autonomous weapons systems, outer-space militarization, and nuclear non-proliferation.',
    image_url: unscImg,
  },
  aippm: {
    description:
      'All India Political Parties Meet: High-intensity national policy forum examining constitutional reforms, federal governance, and domestic economic strategy.',
    image_url: ecofinImg,
  },
  ip: {
    description:
      'International Press Corps: Investigative journalism, press briefings, and photojournalism holding every council accountable in real time.',
    image_url: unhrcImg,
  },
};

export interface CommitteeBrief {
  chair: string;
  portfolioCount: number;
  difficulty: string;
  keyTopics: string[];
  daisNote: string;
}

export const COMMITTEE_BRIEFS: Record<string, CommitteeBrief> = {
  unsc: {
    chair: 'Siddharth Rao · Chairperson',
    portfolioCount: 15,
    difficulty: 'Advanced Crisis Council',
    keyTopics: [
      'Protection of Submarine Data Cables & Chokepoints',
      'Hybrid Maritime Escalation Protocols',
      'UN Peacekeeping Rapid Deployment Mandates',
    ],
    daisNote:
      'Delegates should prepare concise P5 and elected-member policy matrices alongside immediate crisis-directive templates.',
  },
  unhrc: {
    chair: 'Naina Chopra · Vice-Chairperson',
    portfolioCount: 36,
    difficulty: 'Intermediate / General Assembly',
    keyTopics: [
      'Cross-Border Digital Surveillance Safeguards',
      'Humanitarian Corridors for Displaced Civilians',
      'Accountability Frameworks for AI Policing Tools',
    ],
    daisNote:
      'Focus on treaty-backed mechanisms, Special Rapporteur mandates, and verifiable compliance benchmarks.',
  },
  ecofin: {
    chair: 'Vivaan Gupta · Chairperson',
    portfolioCount: 34,
    difficulty: 'Intermediate / Policy & Finance',
    keyTopics: [
      'Sovereign Debt Restructuring for Emerging Markets',
      'Blended Climate Finance & Loss-and-Damage Funds',
      'Critical Mineral Supply Chain Resilience',
    ],
    daisNote:
      'Strong working papers will quantify multilateral lending instruments, IMF SDR allocations, and private-capital guarantees.',
  },
  disec: {
    chair: 'Aditi Menon · Chairperson',
    portfolioCount: 32,
    difficulty: 'Beginner to Intermediate',
    keyTopics: [
      'Binding Guardrails for Lethal Autonomous Weapons',
      'Prevention of an Arms Race in Outer Space (PAROS)',
      'Verification Regimes for Dual-Use Technologies',
    ],
    daisNote:
      'First-time delegates are encouraged to anchor speeches in existing UNODA conventions and regional confidence-building measures.',
  },
  aippm: {
    chair: 'Pranav Joshi · Moderator',
    portfolioCount: 28,
    difficulty: 'High-Intensity National Forum',
    keyTopics: [
      'Digital Public Infrastructure & Data Governance',
      'Centre–State Fiscal Federalism & GST Reforms',
      'Electoral Transparency & Constitutional Safeguards',
    ],
    daisNote:
      'Debate runs in formal parliamentary format with dynamic Press Questions and sharp Points of Information.',
  },
  ip: {
    chair: 'Zoya Khan · Editor-in-Chief',
    portfolioCount: 18,
    difficulty: 'Journalism & Photography',
    keyTopics: [
      'Daily Conference Dispatch & Editorial Columns',
      'Live Unscripted Press Conferences Across Councils',
      'Documentary Photojournalism & Fact-Checking',
    ],
    daisNote:
      'Reporters and photographers are assigned across UNSC, UNHRC, ECOFIN, DISEC, and AIPPM to publish live bulletins.',
  },
};

export const DEFAULT_COMMITTEES: Committee[] = [
  {
    id: 'unsc',
    name: 'UNSC',
    slug: 'unsc',
    description:
      'United Nations Security Council — Agenda: Addressing maritime security chokepoints and safeguarding critical undersea infrastructure under evolving hybrid threats.',
    image_url: unscImg,
    bg_guide_url: null,
    icon: '🛡️',
    sort_order: 1,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 'unhrc',
    name: 'UNHRC',
    slug: 'unhrc',
    description:
      'United Nations Human Rights Council — Agenda: Protecting displaced populations and regulating algorithmic surveillance in conflict and post-conflict zones.',
    image_url: unhrcImg,
    bg_guide_url: null,
    icon: '⚖️',
    sort_order: 2,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 'ecofin',
    name: 'ECOFIN',
    slug: 'ecofin',
    description:
      'Economic & Financial Committee — Agenda: Reforming sovereign debt architecture and accelerating climate-resilient capital flows for developing economies.',
    image_url: ecofinImg,
    bg_guide_url: null,
    icon: '🌐',
    sort_order: 3,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 'disec',
    name: 'DISEC',
    slug: 'disec',
    description:
      'Disarmament & International Security — Agenda: Establishing verifiable guardrails for lethal autonomous weapon systems and orbital security.',
    image_url: unscImg,
    bg_guide_url: null,
    icon: '🕊️',
    sort_order: 4,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 'aippm',
    name: 'AIPPM',
    slug: 'aippm',
    description:
      'All India Political Parties Meet — Agenda: Deliberating on digital public infrastructure, data sovereignty, and equitable regional fiscal federalism.',
    image_url: ecofinImg,
    bg_guide_url: null,
    icon: '🏛️',
    sort_order: 5,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 'ip',
    name: 'International Press',
    slug: 'ip',
    description:
      'International Press Corps — Reporting across all councils through daily conference dispatches, unscripted press conferences, and editorial photography.',
    image_url: unhrcImg,
    bg_guide_url: null,
    icon: '📰',
    sort_order: 6,
    created_at: '2026-04-01T00:00:00Z',
  },
];

export const DEFAULT_SESSIONS: Session[] = [
  {
    id: 1,
    committee_id: 'unsc',
    session_no: 1,
    status: 'completed',
    venue: 'Block A · Seminar Hall',
    session_time: 'Day 1 · 11:00 AM',
    outstanding_delegate: 'Delegate of France — Aarav Mehta',
    created_at: '2026-04-17T05:30:00Z',
  },
  {
    id: 2,
    committee_id: 'unsc',
    session_no: 2,
    status: 'live',
    venue: 'Block A · Seminar Hall',
    session_time: 'Day 1 · 02:15 PM',
    outstanding_delegate: null,
    created_at: '2026-04-17T08:45:00Z',
  },
  {
    id: 3,
    committee_id: 'unhrc',
    session_no: 1,
    status: 'completed',
    venue: 'Auditorium Annex 1',
    session_time: 'Day 1 · 11:00 AM',
    outstanding_delegate: 'Delegate of Norway — Ananya Iyer',
    created_at: '2026-04-17T05:30:00Z',
  },
  {
    id: 4,
    committee_id: 'unhrc',
    session_no: 2,
    status: 'live',
    venue: 'Auditorium Annex 1',
    session_time: 'Day 1 · 02:15 PM',
    outstanding_delegate: null,
    created_at: '2026-04-17T08:45:00Z',
  },
  {
    id: 5,
    committee_id: 'ecofin',
    session_no: 1,
    status: 'completed',
    venue: 'Boardroom 204',
    session_time: 'Day 1 · 11:00 AM',
    outstanding_delegate: 'Delegate of Singapore — Kabir Malhotra',
    created_at: '2026-04-17T05:30:00Z',
  },
  {
    id: 6,
    committee_id: 'ecofin',
    session_no: 2,
    status: 'upcoming',
    venue: 'Boardroom 204',
    session_time: 'Day 2 · 08:30 AM',
    outstanding_delegate: null,
    created_at: '2026-04-18T03:00:00Z',
  },
  {
    id: 7,
    committee_id: 'disec',
    session_no: 1,
    status: 'completed',
    venue: 'Block B · Lecture Hall 2',
    session_time: 'Day 1 · 11:00 AM',
    outstanding_delegate: 'Delegate of Switzerland — Diya Nair',
    created_at: '2026-04-17T05:30:00Z',
  },
  {
    id: 8,
    committee_id: 'disec',
    session_no: 2,
    status: 'upcoming',
    venue: 'Block B · Lecture Hall 2',
    session_time: 'Day 2 · 08:30 AM',
    outstanding_delegate: null,
    created_at: '2026-04-18T03:00:00Z',
  },
  {
    id: 9,
    committee_id: 'aippm',
    session_no: 1,
    status: 'live',
    venue: 'Heritage Conference Room',
    session_time: 'Day 1 · 02:15 PM',
    outstanding_delegate: null,
    created_at: '2026-04-17T08:45:00Z',
  },
  {
    id: 10,
    committee_id: 'aippm',
    session_no: 2,
    status: 'upcoming',
    venue: 'Heritage Conference Room',
    session_time: 'Day 2 · 08:30 AM',
    outstanding_delegate: null,
    created_at: '2026-04-18T03:00:00Z',
  },
  {
    id: 11,
    committee_id: 'ip',
    session_no: 1,
    status: 'live',
    venue: 'Media Lab · Block C',
    session_time: 'Day 1 · 11:00 AM',
    outstanding_delegate: 'Reuters Bureau — Rhea Kapoor',
    created_at: '2026-04-17T05:30:00Z',
  },
  {
    id: 12,
    committee_id: 'ip',
    session_no: 2,
    status: 'upcoming',
    venue: 'Media Lab · Block C',
    session_time: 'Day 2 · 08:30 AM',
    outstanding_delegate: null,
    created_at: '2026-04-18T03:00:00Z',
  },
];

export const DEFAULT_SCHEDULE: ScheduleItem[] = [
  {
    id: 101,
    day_label: 'Day 1',
    day_date: '2026-04-17',
    time_start: '08:00',
    time_end: '09:00',
    title: 'Delegate Check-in & Kit Distribution',
    subtitle: 'Registration desks open by committee allocation; placard and dossier pickup.',
    venue: 'Main Atrium, Shalom Hills',
    status: 'completed',
    sort_order: 1,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 102,
    day_label: 'Day 1',
    day_date: '2026-04-17',
    time_start: '09:15',
    time_end: '10:30',
    title: 'Opening Ceremony & Gavel Handover',
    subtitle: 'Keynote address, Secretariat welcome, and formal declaration of the 2026 session.',
    venue: 'Auditorium Hall',
    status: 'completed',
    sort_order: 2,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 103,
    day_label: 'Day 1',
    day_date: '2026-04-17',
    time_start: '11:00',
    time_end: '13:30',
    title: 'Committee Session I — Roll Call & Agenda Setting',
    subtitle: 'Opening General Speakers List, initial moderated caucuses, and bloc formation.',
    venue: 'Designated Council Rooms',
    status: 'completed',
    sort_order: 3,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 104,
    day_label: 'Day 1',
    day_date: '2026-04-17',
    time_start: '14:15',
    time_end: '16:45',
    title: 'Committee Session II — Working Paper Framing',
    subtitle: 'Substantive debate, press briefings, and unmoderated working-paper drafting.',
    venue: 'Designated Council Rooms',
    status: 'live',
    sort_order: 4,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 105,
    day_label: 'Day 2',
    day_date: '2026-04-18',
    time_start: '08:30',
    time_end: '11:00',
    title: 'Committee Session III — Crisis & Draft Resolution',
    subtitle: 'Live crisis directives, formal working paper introductions, and clause negotiation.',
    venue: 'Designated Council Rooms',
    status: 'upcoming',
    sort_order: 5,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 106,
    day_label: 'Day 2',
    day_date: '2026-04-18',
    time_start: '11:30',
    time_end: '14:30',
    title: 'Committee Session IV — Amendments & Voting Bloc',
    subtitle: 'Formal resolution Q&A, friendly/unfriendly amendments, and roll-call voting.',
    venue: 'Designated Council Rooms',
    status: 'upcoming',
    sort_order: 6,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 107,
    day_label: 'Day 2',
    day_date: '2026-04-18',
    time_start: '15:30',
    time_end: '17:00',
    title: 'Closing Ceremony & Awards Presentation',
    subtitle: 'Best Delegate, High Commendation, Special Mention, and Best School Delegation honors.',
    venue: 'Auditorium Hall',
    status: 'upcoming',
    sort_order: 7,
    created_at: '2026-04-01T00:00:00Z',
  },
];

export const DEFAULT_NOTICES: Notice[] = [
  {
    id: 1,
    title: 'Position Paper Submission Window & Verification',
    content:
      'All allotted delegates must submit their single-page **Position Paper** in PDF format at least **48 hours prior** to Committee Session I.\n\n### Mandatory Sections\n- Country or Portfolio historical stance on the agenda\n- Engagement with existing UN treaties and precedents\n- Two actionable operative proposals with clear funding or enforcement mechanisms\n\nPlease verify your submission status in the **Matrix Sheet** tab before Day 1 roll call.',
    priority: 'high',
    created_at: '2026-04-10T09:00:00Z',
  },
  {
    id: 2,
    title: 'Crisis Update Protocol for UNSC & AIPPM',
    content:
      'Delegates in **UNSC** and **AIPPM** are advised that live crisis directives will be introduced during **Session II** and **Session III**.\n\n- Directives must be signed by at least two sponsors and submitted on official crisis chits.\n- Unauthorized external internet messaging during active crisis pauses is strictly prohibited by the Executive Board.',
    priority: 'high',
    created_at: '2026-04-09T15:30:00Z',
  },
  {
    id: 3,
    title: 'Country Matrix & Background Guides Updated',
    content:
      'Review your committee allocation in the **Matrix Sheet** tab and review your council mandate before preparing your opening speech.\n\nExecutive Board chairs will hold a 15-minute Rules of Procedure refresher at the start of Session I for first-time delegates.',
    priority: 'medium',
    created_at: '2026-04-08T12:00:00Z',
  },
  {
    id: 4,
    title: 'Reporting Time & Formal Attire Advisory',
    content:
      'Delegates are requested to report to the **Shalom Hills International School Main Atrium** by **08:00 AM sharp** with valid school ID cards.\n\n**Western Business Formal** or **Traditional National Attire** is mandatory across all sessions and ceremonies.',
    priority: 'low',
    created_at: '2026-04-05T10:30:00Z',
  },
];

export const DEFAULT_MEMBERS: Member[] = [
  {
    id: 1,
    name: 'Aarav Sharma',
    role: 'Secretary-General',
    image_url: null,
    committee_id: null,
    category: 'Secretariat',
    sort_order: 1,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 2,
    name: 'Meher Verma',
    role: 'Director-General',
    image_url: null,
    committee_id: null,
    category: 'Secretariat',
    sort_order: 2,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 3,
    name: 'Ishaan Sethi',
    role: 'USG · Delegate Affairs',
    image_url: null,
    committee_id: null,
    category: 'Secretariat',
    sort_order: 3,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 4,
    name: 'Tara Deshmukh',
    role: 'USG · Executive Board',
    image_url: null,
    committee_id: null,
    category: 'Secretariat',
    sort_order: 4,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 5,
    name: 'Rohan Kulkarni',
    role: 'USG · International Press',
    image_url: null,
    committee_id: 'ip',
    category: 'Secretariat',
    sort_order: 5,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 6,
    name: 'Kavya Bansal',
    role: 'Chief of Staff',
    image_url: null,
    committee_id: null,
    category: 'Secretariat',
    sort_order: 6,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 7,
    name: 'Siddharth Rao',
    role: 'Chairperson · UNSC',
    image_url: null,
    committee_id: 'unsc',
    category: 'EB',
    sort_order: 7,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 8,
    name: 'Naina Chopra',
    role: 'Vice-Chair · UNHRC',
    image_url: null,
    committee_id: 'unhrc',
    category: 'EB',
    sort_order: 8,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 9,
    name: 'Vivaan Gupta',
    role: 'Chairperson · ECOFIN',
    image_url: null,
    committee_id: 'ecofin',
    category: 'EB',
    sort_order: 9,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 10,
    name: 'Aditi Menon',
    role: 'Chairperson · DISEC',
    image_url: null,
    committee_id: 'disec',
    category: 'EB',
    sort_order: 10,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 11,
    name: 'Pranav Joshi',
    role: 'Moderator · AIPPM',
    image_url: null,
    committee_id: 'aippm',
    category: 'EB',
    sort_order: 11,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 12,
    name: 'Zoya Khan',
    role: 'Editor-in-Chief · IP',
    image_url: null,
    committee_id: 'ip',
    category: 'EB',
    sort_order: 12,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 13,
    name: 'Devansh Arora',
    role: 'Head of Logistics',
    image_url: null,
    committee_id: null,
    category: 'OC',
    sort_order: 13,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 14,
    name: 'Sanya Bhatia',
    role: 'Hospitality & Delegate Desk',
    image_url: null,
    committee_id: null,
    category: 'OC',
    sort_order: 14,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 15,
    name: 'Kabir Khanna',
    role: 'Crisis & Tech Operations',
    image_url: null,
    committee_id: null,
    category: 'OC',
    sort_order: 15,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 16,
    name: 'Myra Saxena',
    role: 'Ceremonies & Design Lead',
    image_url: null,
    committee_id: null,
    category: 'OC',
    sort_order: 16,
    created_at: '2026-04-01T00:00:00Z',
  },
];

export const DEFAULT_RANKINGS: Ranking[] = [
  {
    id: 1,
    committee_id: 'unsc',
    name: 'Aarav Mehta · France',
    school: 'The Shri Ram School, Moulsari',
    award: 'Best Delegate',
    created_at: '2026-04-17T10:00:00Z',
  },
  {
    id: 2,
    committee_id: 'unsc',
    name: 'Samaira Gill · Japan',
    school: 'Delhi Public School, R.K. Puram',
    award: 'High Commendation',
    created_at: '2026-04-17T10:05:00Z',
  },
  {
    id: 3,
    committee_id: 'unhrc',
    name: 'Ananya Iyer · Norway',
    school: 'Shalom Hills International School',
    award: 'Best Delegate',
    created_at: '2026-04-17T10:10:00Z',
  },
  {
    id: 4,
    committee_id: 'ecofin',
    name: 'Kabir Malhotra · Singapore',
    school: 'Modern School, Barakhamba Road',
    award: 'Best Delegate',
    created_at: '2026-04-17T10:15:00Z',
  },
  {
    id: 5,
    committee_id: 'disec',
    name: 'Diya Nair · Switzerland',
    school: 'Pathways World School, Aravali',
    award: 'Best Delegate',
    created_at: '2026-04-17T10:20:00Z',
  },
  {
    id: 6,
    committee_id: 'aippm',
    name: 'Arjun Tiwari · Ministry of Electronics & IT',
    school: 'Amity International School, Sec-46',
    award: 'Best Parliamentarian',
    created_at: '2026-04-17T10:25:00Z',
  },
  {
    id: 7,
    committee_id: 'ip',
    name: 'Rhea Kapoor · Reuters Correspondent',
    school: 'Sanskriti School, Chanakyapuri',
    award: 'Best Journalist',
    created_at: '2026-04-17T10:30:00Z',
  },
];

export const DEFAULT_SPONSORS: Sponsor[] = [
  {
    id: 1,
    name: 'Global Policy Youth Forum',
    logo_url: null,
    tier: 'Academic Partner',
    website_url: null,
    sort_order: 1,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 2,
    name: 'Horizon Diplomacy Review',
    logo_url: null,
    tier: 'Knowledge Partner',
    website_url: null,
    sort_order: 2,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 3,
    name: 'Meridian Press House',
    logo_url: null,
    tier: 'Dossier & Print Partner',
    website_url: null,
    sort_order: 3,
    created_at: '2026-04-01T00:00:00Z',
  },
  {
    id: 4,
    name: 'CivicSphere Debate Collective',
    logo_url: null,
    tier: 'Outreach Partner',
    website_url: null,
    sort_order: 4,
    created_at: '2026-04-01T00:00:00Z',
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 1,
    title: 'General Assembly Plenary Chamber',
    type: 'image',
    url: heroAssemblyImg,
    thumbnail_url: heroAssemblyImg,
    year: 2026,
    created_at: '2026-04-17T09:00:00Z',
  },
  {
    id: 2,
    title: 'Security Council Crisis Briefing',
    type: 'image',
    url: unscImg,
    thumbnail_url: unscImg,
    year: 2026,
    created_at: '2026-04-17T11:30:00Z',
  },
  {
    id: 3,
    title: 'Human Rights Council Opening Debate',
    type: 'image',
    url: unhrcImg,
    thumbnail_url: unhrcImg,
    year: 2026,
    created_at: '2026-04-17T13:00:00Z',
  },
];

export const DEFAULT_SETTINGS: Record<string, string> = {
  festival_name: 'Harmonia MUN 2026',
  festival_subtitle: 'Diplomacy in Action · Shaping Tomorrow’s Consensus',
  festival_dates: 'April 17–18, 2026 · Shalom Hills International School',
  announcement_text:
    'DAY 1 SESSION II IN PROGRESS · CHECK MATRIX SHEET FOR ROOM & PORTFOLIO ALLOTMENTS · OPENING DISPATCH LIVE',
  footer_text:
    '© 2026 Harmonia MUN · Shalom Hills International School. All rights reserved.',
  school_logo_url: 'https://www.shalomhills.com/images/logo.png',
  spreadsheet_url: '',
};

export interface MatrixRow {
  id: number;
  committeeId: string;
  committeeName: string;
  portfolio: string;
  delegateName: string;
  school: string;
  allocationStatus: 'Confirmed' | 'Provisional';
  positionPaperStatus: 'Verified' | 'Submitted' | 'Pending';
  room: string;
}

export const DEFAULT_MATRIX_ROWS: MatrixRow[] = [
  {
    id: 1,
    committeeId: 'unsc',
    committeeName: 'UNSC',
    portfolio: 'French Republic',
    delegateName: 'Aarav Mehta',
    school: 'The Shri Ram School, Moulsari',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Verified',
    room: 'Block A · Seminar Hall',
  },
  {
    id: 2,
    committeeId: 'unsc',
    committeeName: 'UNSC',
    portfolio: 'State of Japan',
    delegateName: 'Samaira Gill',
    school: 'Delhi Public School, R.K. Puram',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Verified',
    room: 'Block A · Seminar Hall',
  },
  {
    id: 3,
    committeeId: 'unsc',
    committeeName: 'UNSC',
    portfolio: 'United Kingdom',
    delegateName: 'Vihaan Krishnan',
    school: 'Vasant Valley School',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Submitted',
    room: 'Block A · Seminar Hall',
  },
  {
    id: 4,
    committeeId: 'unsc',
    committeeName: 'UNSC',
    portfolio: 'United States of America',
    delegateName: 'Devika Sengupta',
    school: 'Sanskriti School, Chanakyapuri',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Verified',
    room: 'Block A · Seminar Hall',
  },
  {
    id: 5,
    committeeId: 'unhrc',
    committeeName: 'UNHRC',
    portfolio: 'Kingdom of Norway',
    delegateName: 'Ananya Iyer',
    school: 'Shalom Hills International School',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Verified',
    room: 'Auditorium Annex 1',
  },
  {
    id: 6,
    committeeId: 'unhrc',
    committeeName: 'UNHRC',
    portfolio: 'Federal Republic of Germany',
    delegateName: 'Reyansh Kapoor',
    school: 'Heritage Xperiential Learning School',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Verified',
    room: 'Auditorium Annex 1',
  },
  {
    id: 7,
    committeeId: 'unhrc',
    committeeName: 'UNHRC',
    portfolio: 'Republic of Colombia',
    delegateName: 'Ira Chatterjee',
    school: 'Shiv Nadar School, Gurugram',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Submitted',
    room: 'Auditorium Annex 1',
  },
  {
    id: 8,
    committeeId: 'ecofin',
    committeeName: 'ECOFIN',
    portfolio: 'Republic of Singapore',
    delegateName: 'Kabir Malhotra',
    school: 'Modern School, Barakhamba Road',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Verified',
    room: 'Boardroom 204',
  },
  {
    id: 9,
    committeeId: 'ecofin',
    committeeName: 'ECOFIN',
    portfolio: 'Republic of India',
    delegateName: 'Suhani Agarwal',
    school: 'Lotus Valley International School',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Verified',
    room: 'Boardroom 204',
  },
  {
    id: 10,
    committeeId: 'ecofin',
    committeeName: 'ECOFIN',
    portfolio: 'Federative Republic of Brazil',
    delegateName: 'Yashvardhan Singh',
    school: 'DPS International, Saket',
    allocationStatus: 'Provisional',
    positionPaperStatus: 'Pending',
    room: 'Boardroom 204',
  },
  {
    id: 11,
    committeeId: 'disec',
    committeeName: 'DISEC',
    portfolio: 'Swiss Confederation',
    delegateName: 'Diya Nair',
    school: 'Pathways World School, Aravali',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Verified',
    room: 'Block B · Lecture Hall 2',
  },
  {
    id: 12,
    committeeId: 'disec',
    committeeName: 'DISEC',
    portfolio: 'Republic of Korea',
    delegateName: 'Karanveer Bedi',
    school: 'Scottish High International School',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Submitted',
    room: 'Block B · Lecture Hall 2',
  },
  {
    id: 13,
    committeeId: 'aippm',
    committeeName: 'AIPPM',
    portfolio: 'Minister of Electronics & IT',
    delegateName: 'Arjun Tiwari',
    school: 'Amity International School, Sec-46',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Verified',
    room: 'Heritage Conference Room',
  },
  {
    id: 14,
    committeeId: 'aippm',
    committeeName: 'AIPPM',
    portfolio: 'Leader of Opposition, Lok Sabha',
    delegateName: 'Meera Rajagopal',
    school: 'Sardar Patel Vidyalaya',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Verified',
    room: 'Heritage Conference Room',
  },
  {
    id: 15,
    committeeId: 'aippm',
    committeeName: 'AIPPM',
    portfolio: 'Chief Minister of Tamil Nadu',
    delegateName: 'Siddhant Narayanan',
    school: 'The Mother’s International School',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Submitted',
    room: 'Heritage Conference Room',
  },
  {
    id: 16,
    committeeId: 'ip',
    committeeName: 'International Press',
    portfolio: 'Reuters Diplomatic Bureau',
    delegateName: 'Rhea Kapoor',
    school: 'Sanskriti School, Chanakyapuri',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Verified',
    room: 'Media Lab · Block C',
  },
  {
    id: 17,
    committeeId: 'ip',
    committeeName: 'International Press',
    portfolio: 'Associated Press Photojournalist',
    delegateName: 'Nikhil Bhardwaj',
    school: 'Shalom Hills International School',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Verified',
    room: 'Media Lab · Block C',
  },
  {
    id: 18,
    committeeId: 'ip',
    committeeName: 'International Press',
    portfolio: 'Al Jazeera Correspondent',
    delegateName: 'Zara Qureshi',
    school: 'Step by Step School, Noida',
    allocationStatus: 'Confirmed',
    positionPaperStatus: 'Submitted',
    room: 'Media Lab · Block C',
  },
];

export const CONFERENCE_PILLARS = [
  {
    num: '01',
    title: 'Parliamentary Rigor',
    body: 'Every council operates under structured UNA-USA and Indian parliamentary procedures, balancing formal speakers lists with fast-paced moderated caucuses.',
  },
  {
    num: '02',
    title: 'Real-Time Crisis & Press',
    body: 'Unexpected geopolitical updates and live International Press dispatches challenge delegates to adapt alliances and verify sources under pressure.',
  },
  {
    num: '03',
    title: 'Actionable Drafting',
    body: 'Our Executive Board evaluates operative precision, funding mechanisms, and diplomatic consensus over performative speeches.',
  },
  {
    num: '04',
    title: 'First-Timer Mentorship',
    body: 'Pre-conference orientation guides and constructive chair feedback ensure newcomers gain confidence from the very first roll call.',
  },
];

export const RULES_OF_PROCEDURE = [
  {
    code: '01',
    title: 'Roll Call & Quorum',
    rule: 'Present vs. Present & Voting',
    detail:
      'Delegates declaring "Present and Voting" waive their right to abstain on substantive draft resolution votes.',
  },
  {
    code: '02',
    title: 'General Speakers List',
    rule: 'Default 90 Seconds per Speaker',
    detail:
      'Governs overall council flow whenever no caucus is active. Remaining time may be yielded to the Chair, another delegate, or questions.',
  },
  {
    code: '03',
    title: 'Moderated Caucus',
    rule: 'Focused Sub-Topic Debate',
    detail:
      'Requires a clear total duration, individual speaker time, and specific topic motion passed by a simple majority.',
  },
  {
    code: '04',
    title: 'Unmoderated Caucus',
    rule: 'Bloc Formation & Drafting',
    detail:
      'Suspends formal seating so delegates may negotiate clauses, merge working papers, and gather signatories across the floor.',
  },
  {
    code: '05',
    title: 'Points on the Floor',
    rule: 'Privilege · Order · Inquiry',
    detail:
      'Use Point of Personal Privilege for audibility or comfort, Point of Order for procedural errors, and Point of Parliamentary Inquiry for rule clarification.',
  },
  {
    code: '06',
    title: 'Draft Resolutions',
    rule: 'Sponsors, Signatories & Amendments',
    detail:
      'Working papers require Executive Board approval and minimum sponsor/signatory thresholds before entering formal floor debate as Draft Resolutions.',
  },
];

export const DELEGATE_FAQS = [
  {
    q: 'What is the mandatory dress code for Harmonia MUN 2026?',
    a: 'Western Business Formal (suits, blazers, collared shirts, formal trousers/skirts, and formal footwear) or dignified National/Traditional Attire is required on both conference days. Casual denim, hoodies, and sneakers are not permitted inside committee halls.',
  },
  {
    q: 'When and how should Position Papers be submitted?',
    a: 'Position Papers are due 48 hours before Opening Ceremony. Please keep them to 1–2 pages in PDF format, citing credible UN resolutions, national policy positions, and proposed operative solutions.',
  },
  {
    q: 'Are laptops and tablets allowed during committee sessions?',
    a: 'Yes, electronic devices are permitted during unmoderated caucuses and resolution drafting phases, subject to Executive Board discretion. Internet use during active crisis updates or unauthorized external communication is prohibited.',
  },
  {
    q: 'How are Best Delegate and Delegation awards evaluated?',
    a: 'Chairs assess delegates holistically across research accuracy, foreign policy fidelity, diplomatic negotiation during caucuses, quality of working paper clauses, and consistent parliamentary conduct—not just speaking frequency.',
  },
  {
    q: 'Where do delegates report on Day 1?',
    a: 'All participants should arrive at the Main Atrium of Shalom Hills International School between 08:00 AM and 08:45 AM with their school ID and registration confirmation to collect placards and conference kits.',
  },
];

export const SECRETARIAT_DIRECTORY = [
  {
    role: 'Secretary-General',
    office: 'Office of the Secretariat',
    responsibility: 'Presides over conference vision, Executive Board standards, and inter-school diplomacy.',
  },
  {
    role: 'Director-General',
    office: 'Conference Operations',
    responsibility: 'Leads logistics, council schedules, campus hospitality, and crisis administration.',
  },
  {
    role: 'USG · Delegate Affairs',
    office: 'Allotments & Support',
    responsibility: 'Manages school delegations, country matrices, and position paper verification.',
  },
  {
    role: 'USG · Executive Board',
    office: 'Academic Oversight',
    responsibility: 'Coordinates background guides, rules of procedure training, and chair evaluations.',
  },
  {
    role: 'USG · International Press',
    office: 'Press & Media Corps',
    responsibility: 'Directs live floor reporting, delegate interviews, and conference photojournalism.',
  },
  {
    role: 'Chief of Staff',
    office: 'Organizing Committee',
    responsibility: 'Oversees volunteer floor stewards, registration desks, and ceremony execution.',
  },
];
