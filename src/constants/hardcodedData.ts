import { Committee, Notice, ScheduleItem } from '../types';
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
    status: 'upcoming',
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
    status: 'upcoming',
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
    status: 'upcoming',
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
    status: 'upcoming',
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
    title: 'Position Paper Submission Window Open',
    content:
      'All allotted delegates must submit their single-page Position Paper in PDF format at least 48 hours prior to Committee Session I. Submissions should include country/portfolio stance, historical context, and concrete operative proposals.',
    priority: 'high',
    created_at: '2026-04-10T09:00:00Z',
  },
  {
    id: 2,
    title: 'Country Matrix & Background Guides Updated',
    content:
      'Review your committee allocation in the Matrix Sheet tab and download the latest Background Guide before preparing your opening speech. Executive Board members will conduct brief Q&A checks during Session I.',
    priority: 'medium',
    created_at: '2026-04-08T12:00:00Z',
  },
  {
    id: 3,
    title: 'Reporting Time & Formal Attire Advisory',
    content:
      'Delegates are requested to report to the Shalom Hills International School Main Atrium by 08:00 AM sharp with valid school ID cards. Western Business Formal or Traditional National Attire is mandatory across all sessions.',
    priority: 'low',
    created_at: '2026-04-05T10:30:00Z',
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
