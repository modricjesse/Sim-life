export type CampusId = 'nsukka' | 'unec';

export type ArchetypeId = 'efiko' | 'big_boy' | 'sug_politician' | 'hustler';

export type WeatherId =
  | 'harmattan_haze'
  | 'nsukka_sunshine'
  | 'tropical_downpour'
  | 'night_breeze'
  | 'exam_tension';

export type MiniGameId = 'cbt_blitz' | 'okpa_rush' | 'afrobeats_drop' | 'shuttle_dash';

export interface StatDelta {
  energy?: number;
  sanity?: number;
  hype?: number;
  academics?: number;
  cgpa?: number;
  naira?: number;
  sugVotes?: number;
}

export interface WeatherDefinition {
  id: WeatherId;
  name: string;
  tagline: string;
  studyMultiplier: number;
  hypeMultiplier: number;
  energyCostMultiplier: number;
  accentColor: string;
}

export interface SwipeChoice {
  label: string;
  stamp: string;
  delta: StatDelta;
  outcomeText: string;
}

export interface SwipeDilemmaCard {
  id: string;
  source: string;
  category: string;
  prompt: string;
  left: SwipeChoice;
  right: SwipeChoice;
}

export interface CbtQuestion {
  id: string;
  courseCode: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
}

export interface FoodOrderItem {
  id: string;
  name: string;
  price: number;
  prepColor: string;
  shortCode: string;
}

export interface LuckyWheelWedge {
  id: string;
  label: string;
  shortLabel: string;
  color: string;
  delta: StatDelta;
  outcomeText: string;
}

export interface LandmarkAction {
  id: string;
  label: string;
  detail: string;
  energyCost: number;
  nairaCost: number;
  delta: StatDelta;
  outcomeText: string;
}

export interface CampusLandmark {
  id: string;
  name: string;
  zone: string;
  description: string;
  x: number; // 0..100 percentage on vector map
  y: number; // 0..100 percentage on vector map
  trekEnergyCost: number;
  shuttleNairaCost: number;
  actions: LandmarkAction[];
}

export interface CourseItem {
  code: string;
  title: string;
  units: number;
  mastery: number; // 0..100
}

export interface ClubDefinition {
  id: string;
  name: string;
  focus: string;
  duesNaira: number;
  perkText: string;
  weeklyDelta: StatDelta;
}

export interface GearItem {
  id: string;
  name: string;
  category: string;
  priceNaira: number;
  perkSummary: string;
  studyBonusPct?: number;
  energySavePct?: number;
  hypeBonusPct?: number;
  nairaBonusPct?: number;
}

export interface HostelShenanigan {
  id: string;
  title: string;
  story: string;
  delta: StatDelta;
}

export interface RadioTrack {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  vibe: string;
  scaleNotes: number[];
  bassPattern: number[];
}

export const CAMPUSES: { id: CampusId; name: string; motto: string }[] = [
  { id: 'nsukka', name: 'UNN Nsukka Main', motto: 'Heart of the Den · Freedom Square to Odim' },
  { id: 'unec', name: 'UNEC Enugu Campus', motto: 'Coal City Prestige · Law, Medicine & Business' },
];

export const DEPARTMENTS: string[] = [
  'Computer Science',
  'Medicine & Surgery',
  'Law',
  'Electrical Engineering',
  'Mass Communication',
  'Economics',
  'Architecture',
];

export const HOSTELS: string[] = [
  'Alvan Ikoku Hall',
  'Zik’s Flats',
  'Mary Slessor Hall',
  'Bello Hall',
  'Nkrumah Hall',
  'Odim Off-Campus Lodge',
];

export const ARCHETYPES: {
  id: ArchetypeId;
  name: string;
  summary: string;
  startingStats: { energy: number; sanity: number; hype: number; academics: number; cgpa: number; naira: number };
}[] = [
  {
    id: 'efiko',
    name: 'First-Class Efiko',
    summary: 'Front row at Ekpo Ref, 4.70 GPA ambitions, lives on library night-class.',
    startingStats: { energy: 82, sanity: 76, hype: 38, academics: 72, cgpa: 4.25, naira: 16000 },
  },
  {
    id: 'big_boy',
    name: 'Campus Socialite',
    summary: 'Known from SUB to Lion FM 91.1. High drip, packed weekend calendar.',
    startingStats: { energy: 85, sanity: 82, hype: 68, academics: 48, cgpa: 3.35, naira: 26000 },
  },
  {
    id: 'sug_politician',
    name: 'SUG Comrade',
    summary: 'Aluta Continua energy, loud megaphone, already eyeing Parliament seats.',
    startingStats: { energy: 86, sanity: 74, hype: 62, academics: 54, cgpa: 3.55, naira: 20000 },
  },
  {
    id: 'hustler',
    name: 'Odim Side-Hustler',
    summary: 'Runs sneakers, tutorials, and okpa logistics between 8 AM lectures.',
    startingStats: { energy: 88, sanity: 78, hype: 52, academics: 56, cgpa: 3.65, naira: 30000 },
  },
];

export const WEATHERS: Record<WeatherId, WeatherDefinition> = {
  harmattan_haze: {
    id: 'harmattan_haze',
    name: 'Nsukka Harmattan',
    tagline: 'Crisp dry breeze across the hills · +15% Study Gain',
    studyMultiplier: 1.15,
    hypeMultiplier: 1.0,
    energyCostMultiplier: 0.95,
    accentColor: '#E5B94C',
  },
  nsukka_sunshine: {
    id: 'nsukka_sunshine',
    name: 'Golden Nsukka Sun',
    tagline: 'Bright skies at Freedom Square · +15% Hype Gain',
    studyMultiplier: 1.0,
    hypeMultiplier: 1.15,
    energyCostMultiplier: 1.05,
    accentColor: '#F59E0B',
  },
  tropical_downpour: {
    id: 'tropical_downpour',
    name: 'Heavy Campus Rain',
    tagline: 'Flooded gutters near Odim Gate · +20% Trek Energy Cost',
    studyMultiplier: 1.1,
    hypeMultiplier: 0.9,
    energyCostMultiplier: 1.2,
    accentColor: '#38BDF8',
  },
  night_breeze: {
    id: 'night_breeze',
    name: 'Cool Den Breeze',
    tagline: 'Perfect evening for SUB gist & Afrobeats · -10% Energy Drain',
    studyMultiplier: 1.05,
    hypeMultiplier: 1.1,
    energyCostMultiplier: 0.9,
    accentColor: '#34D399',
  },
  exam_tension: {
    id: 'exam_tension',
    name: 'Exam Season Haze',
    tagline: 'Maranatha CBT queues everywhere · +25% Study Gain',
    studyMultiplier: 1.25,
    hypeMultiplier: 0.85,
    energyCostMultiplier: 1.1,
    accentColor: '#F97316',
  },
};

export const BREAKING_GIST_HEADLINES: string[] = [
  'LION FM 91.1: Fresh batch of hot Okpa just landed at SUB Pavilion — queues stretching past the roundabout.',
  'SUG BULLETIN: Solar streetlights restored along Alvan to Freedom Square walkway.',
  'MARANATHA CBT: GS 101 surprise mock quiz opens Friday — Efiko squad already reserving front seats.',
  'ODIM MARKET ALERT: Rechargeable fan prices dipped 10% ahead of mid-semester heatwave.',
  'ZIK’S FLATS: Midnight Afrobeats freestyle session drew 180 students before Hall Porter intervention.',
  'CAMPUS SHUTTLE: Driver spotted taking the secret palm-tree shortcut to shave 4 minutes off 8 AM rush.',
];

export const SWIPE_DILEMMA_DECK: SwipeDilemmaCard[] = [
  {
    id: 'cbt_spot_swap',
    source: 'Maranatha CBT Queue',
    category: 'Academics',
    prompt: 'Your course rep texts that a spare seat just opened in the early GS 101 CBT batch, but you haven’t eaten breakfast.',
    left: {
      label: 'Grab Hot Okpa First',
      stamp: 'CHOW FIRST',
      delta: { energy: 14, sanity: 8, naira: -700, academics: -3 },
      outcomeText: 'Warm Okpa revived your soul, though you had to stand in the noon CBT queue.',
    },
    right: {
      label: 'Sprint to CBT Hall',
      stamp: 'JACK MODE',
      delta: { energy: -10, academics: 11, cgpa: 0.08, sanity: -2 },
      outcomeText: 'You beat the morning server lag and crushed the quiz before half the hall arrived!',
    },
  },
  {
    id: 'nepa_blackout_night',
    source: 'Hostel Corridor · 11:45 PM',
    category: 'Hostel Life',
    prompt: 'Light just tripped across the entire block during your peak reading hour. Roommates are launching a candlelight gist circle.',
    left: {
      label: 'Join Candlelight Gist',
      stamp: 'PURE VIBES',
      delta: { sanity: 14, hype: 10, energy: -4, academics: -2 },
      outcomeText: 'Legendary hostel storytelling broke out — your floor now rates you top comedian.',
    },
    right: {
      label: 'Trek to Library Annex',
      stamp: 'NO SLEEP',
      delta: { energy: -12, academics: 12, cgpa: 0.09, sanity: -4 },
      outcomeText: 'The generator-backed annex was packed, but you mastered two full past-question booklets.',
    },
  },
  {
    id: 'lion_fm_shoutout',
    source: 'Lion FM 91.1 Studio',
    category: 'Social',
    prompt: 'The campus DJ invites you on air for a 3-minute student hot-take segment right before your 2 PM tutorial.',
    left: {
      label: 'Stick to Tutorial',
      stamp: 'STAY FOCUSED',
      delta: { academics: 8, cgpa: 0.06, hype: -2, sanity: 4 },
      outcomeText: 'The lecturer dropped two exact exam hints during the tutorial. Worth every minute.',
    },
    right: {
      label: 'Take the Mic Live',
      stamp: 'GO VIRAL',
      delta: { hype: 16, sugVotes: 18, sanity: 8, academics: -4, energy: -6 },
      outcomeText: 'Your witty Nsukka banter trended across hostel WhatsApp groups all evening!',
    },
  },
  {
    id: 'odim_side_hustle',
    source: 'Odim Gate Tech Plug',
    category: 'Hustle',
    prompt: 'A final-year student offers ₦6,500 if you format their seminar slides and print spiral copies at SUB before 5 PM.',
    left: {
      label: 'Take the Gig',
      stamp: 'SECURE BAG',
      delta: { naira: 6500, energy: -11, sanity: -3, hype: 5 },
      outcomeText: 'Clean slides delivered ahead of schedule — crisp Naira alert hit your account!',
    },
    right: {
      label: 'Pass & Nap Instead',
      stamp: 'PROTECT PEACE',
      delta: { energy: 18, sanity: 12 },
      outcomeText: 'Two uninterrupted hours of cool afternoon sleep reset your entire brain.',
    },
  },
  {
    id: 'sug_manifesto_rally',
    source: 'Freedom Square Steps',
    category: 'SUG Politics',
    prompt: 'Comrades hand you a megaphone during a lively debate over campus shuttle fares and Wi-Fi coverage.',
    left: {
      label: 'Watch From Shade',
      stamp: 'LOW PROFILE',
      delta: { sanity: 7, energy: 5 },
      outcomeText: 'You observed every faction quietly while sipping chilled zobo under the trees.',
    },
    right: {
      label: 'Deliver Aluta Speech',
      stamp: 'ALUTA HERO',
      delta: { hype: 14, sugVotes: 26, energy: -9, sanity: 4 },
      outcomeText: 'The Freedom Square crowd roared! Three faculty reps asked for your contact.',
    },
  },
  {
    id: 'sub_shawarma_splurge',
    source: 'SUB Pavilion Dusk',
    category: 'Lifestyle',
    prompt: 'Your study crew wants to celebrate surviving a brutal continuous assessment with double-sausage shawarma.',
    left: {
      label: 'Host the Table',
      stamp: 'BIG SPENDER',
      delta: { naira: -3800, hype: 15, sanity: 14, energy: 10 },
      outcomeText: 'Everyone toasted your generosity — morale across the entire study circle soared!',
    },
    right: {
      label: 'Cook Indomie in Room',
      stamp: 'BUDGET KING',
      delta: { naira: -650, energy: 12, sanity: 5 },
      outcomeText: 'Sardine + boiled egg Indomie saved your wallet for exam printing week.',
    },
  },
  {
    id: 'ekpo_ref_lecture',
    source: 'Ekpo Ref Hall · 8:00 AM',
    category: 'Academics',
    prompt: 'Heavy morning drizzle hits right as the strictest professor locks the attendance sheet at 8:05 AM.',
    left: {
      label: 'Charter Quick Keke',
      stamp: 'FAST LANE',
      delta: { naira: -900, academics: 10, cgpa: 0.07, energy: -3 },
      outcomeText: 'You slid into row four dry and signed attendance with 40 seconds to spare.',
    },
    right: {
      label: 'Power-Trek in Rain',
      stamp: 'GRIT MODE',
      delta: { energy: -14, sanity: -6, academics: 7, hype: 6 },
      outcomeText: 'Soaked shoes, unshakable spirit — your classmates applauded the sheer dedication.',
    },
  },
  {
    id: 'night_class_tutor',
    source: 'Nnamdi Azikiwe Library',
    category: 'Academics',
    prompt: 'Six 100-level students ask you to break down calculus vectors before tomorrow’s pop test.',
    left: {
      label: 'Run Paid Crash Class',
      stamp: 'SCHOLAR BAG',
      delta: { naira: 4500, academics: 9, cgpa: 0.06, hype: 8, energy: -10 },
      outcomeText: 'Teaching sharpened your own mastery and funded a full week of campus meals!',
    },
    right: {
      label: 'Solo Deep Revision',
      stamp: 'SOLO FOCUS',
      delta: { academics: 11, cgpa: 0.08, energy: -6, sanity: 3 },
      outcomeText: 'Zero distractions — you solved every past question from 2018 to last semester.',
    },
  },
  {
    id: 'kegites_gyration',
    source: 'Shrine Pavilion · Friday Night',
    category: 'Social',
    prompt: 'Talking drums echo across Nsukka hills as the Friday night gyration sparks into full swing.',
    left: {
      label: 'Lead the Chorus',
      stamp: 'DEN LEGEND',
      delta: { hype: 18, sanity: 15, sugVotes: 14, energy: -12 },
      outcomeText: 'Pure palm-wine rhythms and non-stop laughter — everyone knows your nickname now.',
    },
    right: {
      label: 'Early Rest & Reset',
      stamp: 'FULL CHARGE',
      delta: { energy: 22, sanity: 10 },
      outcomeText: 'You woke up at 6 AM Saturday feeling unstoppable while the hostel slept till noon.',
    },
  },
  {
    id: 'printing_press_crisis',
    source: 'Faculty Walkway',
    category: 'Academics',
    prompt: 'Your lab report is due in 30 minutes and the main cybercafé printer just jammed on page four.',
    left: {
      label: 'Tip Express Operator',
      stamp: 'SWIFT FIX',
      delta: { naira: -1500, academics: 9, cgpa: 0.05, sanity: 4 },
      outcomeText: 'Express queue worked like magic — bound, stamped, and submitted on time!',
    },
    right: {
      label: 'Sprint to Odim Café',
      stamp: 'TRACK STAR',
      delta: { energy: -13, naira: -500, academics: 8, sanity: -5 },
      outcomeText: 'Sweating bullets, you beat the deadline by two minutes flat.',
    },
  },
  {
    id: 'tech_hackathon',
    source: 'Roar Nigeria Hub',
    category: 'Hustle',
    prompt: 'A campus startup team needs a sharp pitch deck and prototype demo before judges arrive at 4 PM.',
    left: {
      label: 'Join the Build Sprint',
      stamp: 'BUILDER',
      delta: { naira: 7500, academics: 8, hype: 11, energy: -13, sanity: -3 },
      outcomeText: 'Your squad placed 2nd and split the campus innovation prize!',
    },
    right: {
      label: 'Network & Observe',
      stamp: 'CONNECTOR',
      delta: { hype: 8, sanity: 6, energy: -3 },
      outcomeText: 'You traded contacts with three alumni founders over chilled malt drinks.',
    },
  },
  {
    id: 'hostel_water_fetch',
    source: 'Borehole Queue · 6:30 AM',
    category: 'Hostel Life',
    prompt: 'The hostel overhead tank is low and the morning bucket line is moving slowly.',
    left: {
      label: 'Pay Water Vendor',
      stamp: 'SOFT LIFE',
      delta: { naira: -1200, energy: 6, sanity: 9 },
      outcomeText: 'Fresh water delivered straight to your room door before your morning shower.',
    },
    right: {
      label: 'Hustle the Queue',
      stamp: 'LION HEART',
      delta: { energy: -9, hype: 7, sanity: 2 },
      outcomeText: 'You traded hilarious banter in line and walked back with two full buckets.',
    },
  },
];

export const CBT_QUESTIONS: CbtQuestion[] = [
  {
    id: 'q1',
    courseCode: 'UNN 101',
    prompt: 'What is the official motto of the University of Nigeria, Nsukka?',
    options: [
      'To Restore the Dignity of Man',
      'Knowledge for National Service',
      'Learning and Culture',
      'Character and Excellence',
    ],
    correctIndex: 0,
  },
  {
    id: 'q2',
    courseCode: 'GS 101',
    prompt: 'In which year was the University of Nigeria, Nsukka formally opened?',
    options: ['1955', '1960', '1963', '1970'],
    correctIndex: 1,
  },
  {
    id: 'q3',
    courseCode: 'GS 105',
    prompt: 'Who is celebrated as the principal founder of the University of Nigeria?',
    options: [
      'Dr. Nnamdi Azikiwe',
      'Sir Abubakar Tafawa Balewa',
      'Chief Obafemi Awolowo',
      'Prof. Chinua Achebe',
    ],
    correctIndex: 0,
  },
  {
    id: 'q4',
    courseCode: 'UNN 102',
    prompt: 'Which iconic central square in Nsukka hosts rallies, orientations, and campus gatherings?',
    options: ['Unity Court', 'Freedom Square', 'Heritage Plaza', 'Zik Terrace'],
    correctIndex: 1,
  },
  {
    id: 'q5',
    courseCode: 'COS 101',
    prompt: 'What is the time complexity of binary search on a sorted array of N student IDs?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
    correctIndex: 1,
  },
  {
    id: 'q6',
    courseCode: 'GS 101',
    prompt: 'Which sentence correctly uses subject-verb agreement?',
    options: [
      'Each of the lecturers have arrived.',
      'The committee of students are voting now.',
      'Neither the rep nor the students were late.',
      'Every hostel block need new bulbs.',
    ],
    correctIndex: 2,
  },
  {
    id: 'q7',
    courseCode: 'MTH 111',
    prompt: 'What is the derivative of f(x) = 3x² + 4x - 7 with respect to x?',
    options: ['6x + 4', '3x + 4', '6x - 7', 'x² + 4'],
    correctIndex: 0,
  },
  {
    id: 'q8',
    courseCode: 'UNN 104',
    prompt: 'What is the famous campus FM radio frequency broadcasting from Nsukka?',
    options: ['88.5 FM', '91.1 FM', '96.9 FM', '103.5 FM'],
    correctIndex: 1,
  },
  {
    id: 'q9',
    courseCode: 'ECO 101',
    prompt: 'When campus Okpa demand surges while supply stays fixed, equilibrium price tends to:',
    options: ['Fall sharply', 'Remain unchanged', 'Rise', 'Drop to zero'],
    correctIndex: 2,
  },
  {
    id: 'q10',
    courseCode: 'GS 103',
    prompt: 'In Nigerian university grading (5.00 scale), what grade point equals an "A" (70%+)?',
    options: ['4.0', '4.5', '5.0', '3.5'],
    correctIndex: 2,
  },
  {
    id: 'q11',
    courseCode: 'COS 104',
    prompt: 'Which protocol secures web requests between a student browser and the portal server?',
    options: ['FTP', 'HTTPS', 'SMTP', 'Telnet'],
    correctIndex: 1,
  },
  {
    id: 'q12',
    courseCode: 'GS 106',
    prompt: 'Nsukka is renowned across Enugu State for which beloved hot steamed Bambara nut delicacy?',
    options: ['Okpa', 'Kilishi', 'Tuwo Shinkafa', 'Amala'],
    correctIndex: 0,
  },
  {
    id: 'q13',
    courseCode: 'MTH 112',
    prompt: 'If a fair die is rolled once at the hostel table, what is the probability of rolling an even number?',
    options: ['1/6', '1/3', '1/2', '2/3'],
    correctIndex: 2,
  },
  {
    id: 'q14',
    courseCode: 'GS 102',
    prompt: 'Which Enugu campus hosts the UNN Faculties of Law, Business Administration, and Medicine?',
    options: ['UNEC', 'Ituku-Ozalla Main Gate', 'Aba Annex', 'Awka Extension'],
    correctIndex: 0,
  },
  {
    id: 'q15',
    courseCode: 'PHY 115',
    prompt: 'According to Ohm’s Law, voltage V across a hostel lamp resistor equals:',
    options: ['I / R', 'I × R', 'R / I', 'I² + R'],
    correctIndex: 1,
  },
];

export const FOOD_MENU_ITEMS: FoodOrderItem[] = [
  { id: 'okpa', name: 'Hot Okpa', price: 600, prepColor: '#E5B94C', shortCode: 'OKP' },
  { id: 'shawarma', name: 'Double Shawarma', price: 1800, prepColor: '#E05A3F', shortCode: 'SHW' },
  { id: 'zobo', name: 'Chilled Zobo', price: 500, prepColor: '#C026D3', shortCode: 'ZOB' },
  { id: 'meatpie', name: 'SUB Meat Pie', price: 900, prepColor: '#10B981', shortCode: 'PIE' },
];

export const LUCKY_WHEEL_WEDGES: LuckyWheelWedge[] = [
  {
    id: 'naira_jackpot',
    label: '₦8,000 Hustle Jackpot',
    shortLabel: '₦8K WIN',
    color: '#D4A024',
    delta: { naira: 8000, sanity: 8 },
    outcomeText: 'Odim market raffle came through! ₦8,000 landed straight in your wallet.',
  },
  {
    id: 'hot_okpa',
    label: 'Free Hot Okpa + Coke',
    shortLabel: 'FREE OKPA',
    color: '#15803D',
    delta: { energy: 24, sanity: 10 },
    outcomeText: 'Mama Nkechi blessed you with fresh steaming Okpa on the house!',
  },
  {
    id: 'lion_fm_fame',
    label: 'Lion FM Viral Shoutout',
    shortLabel: '+20 HYPE',
    color: '#B45309',
    delta: { hype: 20, sugVotes: 15 },
    outcomeText: 'Your name echoed across 91.1 FM during afternoon drive-time!',
  },
  {
    id: 'nepa_strike',
    label: 'Sudden NEPA Blackout',
    shortLabel: 'NO LIGHT',
    color: '#7F1D1D',
    delta: { energy: -8, sanity: -7 },
    outcomeText: 'Hostel power blinked out just as your phone hit 11% battery.',
  },
  {
    id: 'past_questions',
    label: 'Golden Past Questions',
    shortLabel: '+0.14 GPA',
    color: '#0F766E',
    delta: { academics: 14, cgpa: 0.14 },
    outcomeText: 'A senior scholar gifted you annotated exam solutions for every course!',
  },
  {
    id: 'sug_stipend',
    label: 'Campus Grant Alert',
    shortLabel: '₦4,500',
    color: '#166534',
    delta: { naira: 4500, hype: 6 },
    outcomeText: 'Faculty welfare stipend credited right before the weekend!',
  },
  {
    id: 'surprise_quiz',
    label: 'Surprise 8 AM Pop Quiz',
    shortLabel: 'POP QUIZ',
    color: '#9A3412',
    delta: { energy: -10, academics: 6 },
    outcomeText: 'Tough early quiz drained your sleep, though you still picked up useful practice.',
  },
  {
    id: 'hostel_feast',
    label: 'Roommate Jollof Feast',
    shortLabel: '+FULL VIBE',
    color: '#0E7490',
    delta: { energy: 16, sanity: 16, hype: 8 },
    outcomeText: 'Smoky party jollof from home turned the whole hostel corridor into a celebration!',
  },
];

export const CAMPUS_LANDMARKS: CampusLandmark[] = [
  {
    id: 'freedom_square',
    name: 'Freedom Square',
    zone: 'Central Heritage',
    description: 'The beating heart of UNN Nsukka — rallies, photo ops, and campus announcements.',
    x: 48,
    y: 44,
    trekEnergyCost: 6,
    shuttleNairaCost: 300,
    actions: [
      {
        id: 'fs_rally',
        label: 'Address Campus Crowd',
        detail: 'Boost Hype & SUG Votes',
        energyCost: 12,
        nairaCost: 0,
        delta: { hype: 14, sugVotes: 20, sanity: 5 },
        outcomeText: 'Your spirited speech at Freedom Square drew cheers from passersby.',
      },
      {
        id: 'fs_chill',
        label: 'Relax Under the Palms',
        detail: 'Restore Sanity & Energy',
        energyCost: 0,
        nairaCost: 400,
        delta: { energy: 14, sanity: 14 },
        outcomeText: 'Chilled drink and breezy shade reset your mental clarity.',
      },
    ],
  },
  {
    id: 'zik_library',
    name: 'Nnamdi Azikiwe Library',
    zone: 'Academic Core',
    description: 'Africa’s towering beacon of scholarship. Quiet upper floors for deep focus.',
    x: 64,
    y: 28,
    trekEnergyCost: 8,
    shuttleNairaCost: 350,
    actions: [
      {
        id: 'lib_jack',
        label: 'Deep Library Jacking',
        detail: 'Strong Academics & CGPA boost',
        energyCost: 16,
        nairaCost: 0,
        delta: { academics: 16, cgpa: 0.12, sanity: -4 },
        outcomeText: 'Three silent hours on the 3rd floor sharpened your exam readiness.',
      },
      {
        id: 'lib_group',
        label: 'Past-Question Study Group',
        detail: 'Balanced Academics & Hype',
        energyCost: 11,
        nairaCost: 0,
        delta: { academics: 11, cgpa: 0.08, hype: 6, sanity: 4 },
        outcomeText: 'Solving tough proofs with coursemates made the syllabus click.',
      },
    ],
  },
  {
    id: 'sub_pavilion',
    name: 'SUB Pavilion',
    zone: 'Student Union & Food',
    description: 'Okpa, double shawarma, tailoring, photocopy queues, and non-stop Lion banter.',
    x: 34,
    y: 56,
    trekEnergyCost: 7,
    shuttleNairaCost: 300,
    actions: [
      {
        id: 'sub_feast',
        label: 'Hot Okpa & Cold Zobo',
        detail: 'Big Energy & Sanity refill',
        energyCost: 0,
        nairaCost: 1200,
        delta: { energy: 26, sanity: 14 },
        outcomeText: 'Nothing beats piping hot Nsukka Okpa after morning lectures.',
      },
      {
        id: 'sub_hustle',
        label: 'Print & Graphics Hustle',
        detail: 'Earn ₦4,200 quick cash',
        energyCost: 15,
        nairaCost: 0,
        delta: { naira: 4200, hype: 5, sanity: -3 },
        outcomeText: 'Helped students format assignments and walked away with crisp Naira.',
      },
    ],
  },
  {
    id: 'maranatha_cbt',
    name: 'Maranatha CBT Hall',
    zone: 'Exam Zone',
    description: 'Timed computer-based testing hub where GS legends and memes are born.',
    x: 76,
    y: 52,
    trekEnergyCost: 10,
    shuttleNairaCost: 400,
    actions: [
      {
        id: 'cbt_mock',
        label: 'Timed Mock Drill',
        detail: 'High CGPA & Exam Prep',
        energyCost: 14,
        nairaCost: 300,
        delta: { academics: 15, cgpa: 0.11, sanity: -3 },
        outcomeText: 'Practicing under CBT timers boosted your speed and confidence.',
      },
    ],
  },
  {
    id: 'odim_gate',
    name: 'Odim Gate & Market',
    zone: 'Commerce & Off-Campus',
    description: 'Lively off-campus corridor packed with lodges, tech plugs, snacks, and fashion.',
    x: 20,
    y: 30,
    trekEnergyCost: 11,
    shuttleNairaCost: 400,
    actions: [
      {
        id: 'odim_flip',
        label: 'Sneaker & Gadget Flip',
        detail: 'Earn ₦5,500 + Hype',
        energyCost: 16,
        nairaCost: 0,
        delta: { naira: 5500, hype: 8, sanity: -2 },
        outcomeText: 'Connected a buyer with a clean laptop sleeve and pocketed solid profit.',
      },
      {
        id: 'odim_suya',
        label: 'Evening Suya Spot',
        detail: 'Restore Sanity & Hype',
        energyCost: 0,
        nairaCost: 1500,
        delta: { energy: 18, sanity: 16, hype: 7 },
        outcomeText: 'Spicy suya and cold drinks with friends lifted every ounce of stress.',
      },
    ],
  },
  {
    id: 'ziks_flats',
    name: 'Zik’s Flats & Hostels',
    zone: 'Residence Row',
    description: 'Legendary student halls buzzing with midnight cooking, power alerts, and music.',
    x: 42,
    y: 78,
    trekEnergyCost: 8,
    shuttleNairaCost: 300,
    actions: [
      {
        id: 'hostel_nap',
        label: 'Deep Hostel Power Nap',
        detail: 'Free Energy & Sanity recovery',
        energyCost: 0,
        nairaCost: 0,
        delta: { energy: 30, sanity: 15 },
        outcomeText: 'Cool breeze through the louvered windows gave you a full recharge.',
      },
      {
        id: 'hostel_tutorial',
        label: 'Corridor Night Tutorial',
        detail: 'Earn ₦3,200 + Academics',
        energyCost: 12,
        nairaCost: 0,
        delta: { naira: 3200, academics: 9, hype: 6 },
        outcomeText: 'Your hallway white-board session helped five neighbors ace their quiz.',
      },
    ],
  },
];

export const HOSTEL_NIGHT_SHENANIGANS: HostelShenanigan[] = [
  {
    id: 'shen_indomie',
    title: 'Midnight Pot of Legend',
    story: 'Someone smuggled plantain, eggs, and peppered noodles onto the balcony. The entire wing ate like royalty before lights out.',
    delta: { energy: 18, sanity: 16, hype: 9, naira: -500 },
  },
  {
    id: 'shen_nepa_cheer',
    title: 'UP NEPA Roar at 1:15 AM',
    story: 'Power blasted back across the block and 400 students screamed in unison, turning a sleepy corridor into a carnival.',
    delta: { energy: 10, sanity: 14, hype: 11 },
  },
  {
    id: 'shen_porter_raid',
    title: 'Hall Porter Stealth Inspection',
    story: 'Quick teamwork hid the forbidden electric coil in 8 seconds flat. Heart rate spiked, but your room earned hallway folklore status.',
    delta: { energy: -8, sanity: -4, hype: 14 },
  },
  {
    id: 'shen_afro_cypher',
    title: 'Balcony Afrobeats Freestyle',
    story: 'Buckets became talking drums and your verse about 8 AM GS lectures got recorded and shared all over campus.',
    delta: { energy: -10, sanity: 15, hype: 18, sugVotes: 12 },
  },
  {
    id: 'shen_exam_leak',
    title: '3 AM Past-Question Breakthrough',
    story: 'Your roommate decoded the trickiest calculus problem on the wardrobe door using a rechargeable lamp.',
    delta: { energy: -9, academics: 14, cgpa: 0.1 },
  },
];

export function getCoursesForLevel(level: number, department: string): CourseItem[] {
  const deptPrefix = department.slice(0, 3).toUpperCase();
  const baseCode = level;
  return [
    { code: `GS ${baseCode + 1}`, title: 'Use of English & Logic', units: 2, mastery: 56 },
    { code: `${deptPrefix} ${baseCode + 11}`, title: `${department} Foundations`, units: 3, mastery: 52 },
    { code: `${deptPrefix} ${baseCode + 21}`, title: `Applied ${department} Studio`, units: 3, mastery: 48 },
    { code: `MTH ${baseCode + 5}`, title: 'Quantitative Methods', units: 2, mastery: 50 },
  ];
}

export const CAMPUS_CLUBS: ClubDefinition[] = [
  {
    id: 'sug_parliament',
    name: 'SUG Parliamentary Caucus',
    focus: 'Politics & Student Welfare',
    duesNaira: 2500,
    perkText: '+14 SUG Votes & +8 Hype per rally week',
    weeklyDelta: { sugVotes: 14, hype: 8 },
  },
  {
    id: 'lion_fm_crew',
    name: 'Lion FM 91.1 Media Crew',
    focus: 'Broadcast, Music & Campus Gist',
    duesNaira: 2000,
    perkText: '+12 Hype & +6 Sanity from studio nights',
    weeklyDelta: { hype: 12, sanity: 6 },
  },
  {
    id: 'roar_tech_hub',
    name: 'Roar Nigeria Tech Builders',
    focus: 'Startups, Coding & Side-Hustle',
    duesNaira: 3000,
    perkText: '+₦2,500 & +8 Academics per week',
    weeklyDelta: { naira: 2500, academics: 8 },
  },
  {
    id: 'kegites_club',
    name: 'Kegites Cultural Fellowship',
    focus: 'Rhythm, Unity & Campus Folklore',
    duesNaira: 1800,
    perkText: '+12 Sanity & +10 Hype every gyration',
    weeklyDelta: { sanity: 12, hype: 10 },
  },
];

export const ODIM_MARKET_GEAR: GearItem[] = [
  {
    id: 'powerbank_20k',
    name: '20,000mAh Solar Powerbank',
    category: 'Survival Tech',
    priceNaira: 8500,
    perkSummary: 'Cuts action Energy drain by 15% even during blackouts.',
    energySavePct: 15,
  },
  {
    id: 'study_lamp',
    name: 'Rechargeable Efiko Study Lamp',
    category: 'Academics',
    priceNaira: 6500,
    perkSummary: 'Boosts all Academics & Study gains by +20%.',
    studyBonusPct: 20,
  },
  {
    id: 'varsity_drip',
    name: 'Emerald & Gold Lion Varsity Jacket',
    category: 'Campus Drip',
    priceNaira: 12000,
    perkSummary: 'Boosts Hype & SUG popularity gains by +25%.',
    hypeBonusPct: 25,
  },
  {
    id: 'campus_laptop',
    name: 'Refurbished Hustler Ultrabook',
    category: 'Hustle & Tech',
    priceNaira: 22000,
    perkSummary: 'Boosts all Naira side-hustle payouts by +25% & study by +15%.',
    nairaBonusPct: 25,
    studyBonusPct: 15,
  },
];

export const RADIO_TRACKS: RadioTrack[] = [
  {
    id: 'nsukka_bounce',
    title: 'Nsukka Sunset Bounce',
    artist: 'DJ Lion King · 91.1 FM',
    bpm: 112,
    vibe: 'Amapiano Log Drum',
    scaleNotes: [261.63, 293.66, 329.63, 392.0, 440.0],
    bassPattern: [65.41, 0, 73.42, 65.41, 0, 82.41, 73.42, 0],
  },
  {
    id: 'freedom_groove',
    title: 'Freedom Square Anthem',
    artist: 'Zik’s Flats Brass Collective',
    bpm: 118,
    vibe: 'Upbeat Afropop',
    scaleNotes: [293.66, 329.63, 369.99, 440.0, 493.88],
    bassPattern: [73.42, 0, 82.41, 0, 92.5, 73.42, 0, 82.41],
  },
  {
    id: 'odim_midnight',
    title: 'Odim Midnight Chill',
    artist: 'Alvan Night Lo-Fi',
    bpm: 98,
    vibe: 'Alte Afrobeats',
    scaleNotes: [220.0, 261.63, 293.66, 329.63, 392.0],
    bassPattern: [55.0, 0, 0, 65.41, 73.42, 0, 65.41, 0],
  },
  {
    id: 'aluta_percussion',
    title: 'Aluta Continua Riddim',
    artist: 'SUB Street Percussion',
    bpm: 124,
    vibe: 'High-Energy Gyration',
    scaleNotes: [329.63, 392.0, 440.0, 493.88, 587.33],
    bassPattern: [82.41, 82.41, 0, 98.0, 110.0, 0, 98.0, 82.41],
  },
];
