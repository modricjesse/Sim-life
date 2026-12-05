import {
  ARCHETYPES,
  ArchetypeId,
  CAMPUS_CLUBS,
  CAMPUS_LANDMARKS,
  CampusId,
  CourseItem,
  HOSTEL_NIGHT_SHENANIGANS,
  LUCKY_WHEEL_WEDGES,
  MiniGameId,
  ODIM_MARKET_GEAR,
  SWIPE_DILEMMA_DECK,
  StatDelta,
  WEATHERS,
  WeatherId,
  getCoursesForLevel,
} from './campusCatalog';

export type GameOutcome = 'active' | 'graduated' | 'expelled';

export interface WeeklyMission {
  id: string;
  title: string;
  target: number;
  progress: number;
  rewardNaira: number;
  rewardHype: number;
  claimed: boolean;
}

export interface ActivityEntry {
  id: string;
  weekLabel: string;
  title: string;
  detail: string;
}

export interface StudentState {
  name: string;
  campus: CampusId;
  department: string;
  hostel: string;
  archetype: ArchetypeId;
  level: number; // 100, 200, 300, 400
  semester: 1 | 2;
  week: number; // 1..8 per semester
  energy: number; // 0..100
  sanity: number; // 0..100
  hype: number; // 0..100
  academics: number; // 0..100
  cgpa: number; // 0.00..5.00
  naira: number;
  sugVotes: number;
  sugTitle: string;
  currentLandmarkId: string;
  weatherId: WeatherId;
  swipeDeckIndex: number;
  swipeStreak: number;
  luckyWheelLastWeekKey: string | null;
  ownedGearIds: string[];
  joinedClubIds: string[];
  courses: CourseItem[];
  missions: WeeklyMission[];
  bestArcadeScores: Record<MiniGameId, number>;
  totalEventsResolved: number;
  activityLog: ActivityEntry[];
  outcome: GameOutcome;
  outcomeReason: string | null;
}

export interface ActionResult {
  ok: boolean;
  nextState: StudentState;
  appliedDelta: StatDelta;
  headline: string;
  detail: string;
}

export const STORAGE_KEY = 'lion_den_sim_web_save_v1';
export const WEEKS_PER_SEMESTER = 8;

const WEATHER_ORDER: WeatherId[] = [
  'harmattan_haze',
  'nsukka_sunshine',
  'night_breeze',
  'tropical_downpour',
  'exam_tension',
];

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function roundCgpa(val: number): number {
  return Math.round(clamp(val, 0, 5.0) * 100) / 100;
}

export function createWeeklyMissions(weekNumber: number): WeeklyMission[] {
  return [
    {
      id: `m_swipe_${weekNumber}`,
      title: 'Resolve 3 Campus Pulse Dilemmas',
      target: 3,
      progress: 0,
      rewardNaira: 2500,
      rewardHype: 8,
      claimed: false,
    },
    {
      id: `m_arcade_${weekNumber}`,
      title: 'Complete 1 Campus Arcade Mini-Game',
      target: 1,
      progress: 0,
      rewardNaira: 3000,
      rewardHype: 10,
      claimed: false,
    },
    {
      id: `m_study_${weekNumber}`,
      title: 'Take 2 Campus Map or Study Actions',
      target: 2,
      progress: 0,
      rewardNaira: 2200,
      rewardHype: 6,
      claimed: false,
    },
  ];
}

export function createNewStudent(params: {
  name: string;
  campus: CampusId;
  department: string;
  hostel: string;
  archetype: ArchetypeId;
}): StudentState {
  const archetypeDef = ARCHETYPES.find((a) => a.id === params.archetype) ?? ARCHETYPES[0];
  const cleanName = params.name.trim() || 'Chidi Okafor';
  return {
    name: cleanName,
    campus: params.campus,
    department: params.department,
    hostel: params.hostel,
    archetype: archetypeDef.id,
    level: 100,
    semester: 1,
    week: 1,
    energy: archetypeDef.startingStats.energy,
    sanity: archetypeDef.startingStats.sanity,
    hype: archetypeDef.startingStats.hype,
    academics: archetypeDef.startingStats.academics,
    cgpa: archetypeDef.startingStats.cgpa,
    naira: archetypeDef.startingStats.naira,
    sugVotes: archetypeDef.id === 'sug_politician' ? 45 : 10,
    sugTitle: 'Freshman Lion',
    currentLandmarkId: 'freedom_square',
    weatherId: 'harmattan_haze',
    swipeDeckIndex: 0,
    swipeStreak: 0,
    luckyWheelLastWeekKey: null,
    ownedGearIds: [],
    joinedClubIds: [],
    courses: getCoursesForLevel(100, params.department),
    missions: createWeeklyMissions(1),
    bestArcadeScores: {
      cbt_blitz: 0,
      okpa_rush: 0,
      afrobeats_drop: 0,
      shuttle_dash: 0,
    },
    totalEventsResolved: 0,
    activityLog: [
      {
        id: 'init-1',
        weekLabel: '100L · S1 · W1',
        title: 'Matriculated into the Den',
        detail: `${cleanName} joined ${params.department} at ${params.hostel}.`,
      },
    ],
    outcome: 'active',
    outcomeReason: null,
  };
}

export function getWeekKey(state: StudentState): string {
  return `${state.level}-${state.semester}-${state.week}`;
}

export function formatWeekLabel(state: StudentState): string {
  return `${state.level}L · S${state.semester} · W${state.week}`;
}

export function getSugTitle(votes: number): string {
  if (votes >= 320) return 'SUG President-Elect';
  if (votes >= 190) return 'Senate Majority Leader';
  if (votes >= 100) return 'Faculty Comrade';
  if (votes >= 45) return 'Hall Mobilizer';
  return 'Freshman Lion';
}

export function getGearModifiers(ownedGearIds: string[]) {
  let studyBonusPct = 0;
  let energySavePct = 0;
  let hypeBonusPct = 0;
  let nairaBonusPct = 0;
  for (const id of ownedGearIds) {
    const item = ODIM_MARKET_GEAR.find((g) => g.id === id);
    if (!item) continue;
    studyBonusPct += item.studyBonusPct ?? 0;
    energySavePct += item.energySavePct ?? 0;
    hypeBonusPct += item.hypeBonusPct ?? 0;
    nairaBonusPct += item.nairaBonusPct ?? 0;
  }
  return { studyBonusPct, energySavePct, hypeBonusPct, nairaBonusPct };
}

function appendLog(state: StudentState, title: string, detail: string): ActivityEntry[] {
  const entry: ActivityEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    weekLabel: formatWeekLabel(state),
    title,
    detail,
  };
  return [entry, ...state.activityLog].slice(0, 14);
}

function incrementMission(
  missions: WeeklyMission[],
  prefix: 'm_swipe_' | 'm_arcade_' | 'm_study_',
  amount = 1,
): WeeklyMission[] {
  return missions.map((m) =>
    m.id.startsWith(prefix) ? { ...m, progress: Math.min(m.target, m.progress + amount) } : m,
  );
}

export function applyStatDelta(
  state: StudentState,
  rawDelta: StatDelta,
): { nextState: StudentState; appliedDelta: StatDelta } {
  const weather = WEATHERS[state.weatherId];
  const gear = getGearModifiers(state.ownedGearIds);

  const applied: StatDelta = {};

  if (typeof rawDelta.energy === 'number' && rawDelta.energy !== 0) {
    if (rawDelta.energy < 0) {
      const saveFactor = Math.max(0.55, 1 - gear.energySavePct / 100);
      applied.energy = Math.round(rawDelta.energy * weather.energyCostMultiplier * saveFactor);
    } else {
      applied.energy = Math.round(rawDelta.energy);
    }
  }

  if (typeof rawDelta.sanity === 'number' && rawDelta.sanity !== 0) {
    applied.sanity = Math.round(rawDelta.sanity);
  }

  if (typeof rawDelta.hype === 'number' && rawDelta.hype !== 0) {
    if (rawDelta.hype > 0) {
      const hypeMult = weather.hypeMultiplier * (1 + gear.hypeBonusPct / 100);
      applied.hype = Math.round(rawDelta.hype * hypeMult);
    } else {
      applied.hype = Math.round(rawDelta.hype);
    }
  }

  if (typeof rawDelta.academics === 'number' && rawDelta.academics !== 0) {
    if (rawDelta.academics > 0) {
      const studyMult = weather.studyMultiplier * (1 + gear.studyBonusPct / 100);
      applied.academics = Math.round(rawDelta.academics * studyMult);
    } else {
      applied.academics = Math.round(rawDelta.academics);
    }
  }

  if (typeof rawDelta.cgpa === 'number' && rawDelta.cgpa !== 0) {
    const cgpaMult = rawDelta.cgpa > 0 ? 1 + gear.studyBonusPct / 200 : 1;
    applied.cgpa = Math.round(rawDelta.cgpa * cgpaMult * 100) / 100;
  }

  if (typeof rawDelta.naira === 'number' && rawDelta.naira !== 0) {
    if (rawDelta.naira > 0) {
      applied.naira = Math.round(rawDelta.naira * (1 + gear.nairaBonusPct / 100));
    } else {
      applied.naira = Math.round(rawDelta.naira);
    }
  }

  if (typeof rawDelta.sugVotes === 'number' && rawDelta.sugVotes !== 0) {
    const voteMult = rawDelta.sugVotes > 0 ? 1 + gear.hypeBonusPct / 100 : 1;
    applied.sugVotes = Math.round(rawDelta.sugVotes * voteMult);
  }

  const nextEnergy = clamp(state.energy + (applied.energy ?? 0), 0, 100);
  const nextSanity = clamp(state.sanity + (applied.sanity ?? 0), 0, 100);
  const nextHype = clamp(state.hype + (applied.hype ?? 0), 0, 100);
  const nextAcademics = clamp(state.academics + (applied.academics ?? 0), 0, 100);
  const nextCgpa = roundCgpa(state.cgpa + (applied.cgpa ?? 0));
  const nextNaira = Math.max(0, state.naira + (applied.naira ?? 0));
  const nextVotes = Math.max(0, state.sugVotes + (applied.sugVotes ?? 0));

  let nextCourses = state.courses;
  if ((applied.academics ?? 0) > 0) {
    const bump = Math.max(1, Math.round((applied.academics ?? 0) * 0.45));
    nextCourses = state.courses.map((c) => ({
      ...c,
      mastery: clamp(c.mastery + bump, 0, 100),
    }));
  }

  let outcome = state.outcome;
  let outcomeReason = state.outcomeReason;
  if (outcome === 'active' && nextSanity <= 0 && nextEnergy <= 0) {
    outcome = 'expelled';
    outcomeReason = 'Severe semester burnout forced a medical withdrawal from the Den.';
  }

  const nextState: StudentState = {
    ...state,
    energy: nextEnergy,
    sanity: nextSanity,
    hype: nextHype,
    academics: nextAcademics,
    cgpa: nextCgpa,
    naira: nextNaira,
    sugVotes: nextVotes,
    sugTitle: getSugTitle(nextVotes),
    courses: nextCourses,
    outcome,
    outcomeReason,
  };

  return { nextState, appliedDelta: applied };
}

export function resolveSwipeChoice(
  state: StudentState,
  direction: 'left' | 'right',
): ActionResult {
  const card = SWIPE_DILEMMA_DECK[state.swipeDeckIndex % SWIPE_DILEMMA_DECK.length];
  const choice = direction === 'left' ? card.left : card.right;
  const nextStreak = state.swipeStreak + 1;

  // Every 3rd consecutive decision grants a small Lion Momentum bonus
  const bonusDelta: StatDelta = { ...choice.delta };
  if (nextStreak % 3 === 0) {
    bonusDelta.naira = (bonusDelta.naira ?? 0) + 750;
    bonusDelta.hype = (bonusDelta.hype ?? 0) + 3;
  }

  const { nextState, appliedDelta } = applyStatDelta(state, bonusDelta);
  const updated: StudentState = {
    ...nextState,
    swipeDeckIndex: (state.swipeDeckIndex + 1) % SWIPE_DILEMMA_DECK.length,
    swipeStreak: nextStreak,
    totalEventsResolved: state.totalEventsResolved + 1,
    missions: incrementMission(nextState.missions, 'm_swipe_', 1),
    activityLog: appendLog(nextState, `${card.source}: ${choice.label}`, choice.outcomeText),
  };

  return {
    ok: true,
    nextState: updated,
    appliedDelta,
    headline: nextStreak % 3 === 0 ? `${choice.stamp} · 3x Streak Bonus!` : choice.stamp,
    detail: choice.outcomeText,
  };
}

export function resolveMiniGameReward(
  state: StudentState,
  gameId: MiniGameId,
  score: number,
  maxCombo: number,
): ActionResult & { rankLabel: string } {
  const safeScore = Math.max(0, Math.round(score));
  const safeCombo = Math.max(0, Math.round(maxCombo));

  let rawDelta: StatDelta;
  let title: string;
  let rankLabel = 'Solid Lion';

  if (safeScore >= 800) rankLabel = 'Den Legend (S-Rank)';
  else if (safeScore >= 450) rankLabel = 'First-Class Star (A-Rank)';
  else if (safeScore >= 200) rankLabel = 'Sharp Scholar (B-Rank)';
  else rankLabel = 'Campus Rookie (C-Rank)';

  switch (gameId) {
    case 'cbt_blitz': {
      title = 'CBT Exam Blitz';
      const acadGain = clamp(Math.round(safeScore / 65) + 4, 4, 22);
      const cgpaGain = Math.min(0.24, Math.round((safeScore / 4500) * 100) / 100 + 0.03);
      rawDelta = {
        academics: acadGain,
        cgpa: cgpaGain,
        naira: Math.round(safeScore * 2.5) + 600,
        energy: -8,
        sanity: safeScore >= 300 ? 6 : -2,
      };
      break;
    }
    case 'okpa_rush': {
      title = 'Okpa & Shawarma Rush';
      rawDelta = {
        naira: Math.round(safeScore * 7.5) + 1200,
        energy: 12,
        hype: clamp(Math.round(safeCombo * 1.5) + 3, 3, 16),
        sanity: 6,
      };
      break;
    }
    case 'afrobeats_drop': {
      title = 'Afrobeats Rhythm Drop';
      rawDelta = {
        hype: clamp(Math.round(safeScore / 55) + 6, 6, 24),
        sanity: clamp(Math.round(safeScore / 70) + 6, 6, 20),
        sugVotes: clamp(Math.round(safeScore / 45) + 4, 4, 28),
        energy: -6,
      };
      break;
    }
    case 'shuttle_dash': {
      title = 'Campus Shuttle Dash';
      rawDelta = {
        naira: Math.round(safeScore * 5) + 1000,
        hype: clamp(Math.round(safeScore / 80) + 4, 4, 18),
        academics: clamp(Math.round(safeScore / 140) + 2, 2, 10),
        energy: -9,
      };
      break;
    }
  }

  const { nextState, appliedDelta } = applyStatDelta(state, rawDelta);
  const prevBest = state.bestArcadeScores[gameId] ?? 0;
  const updated: StudentState = {
    ...nextState,
    bestArcadeScores: {
      ...nextState.bestArcadeScores,
      [gameId]: Math.max(prevBest, safeScore),
    },
    totalEventsResolved: state.totalEventsResolved + 1,
    missions: incrementMission(nextState.missions, 'm_arcade_', 1),
    activityLog: appendLog(
      nextState,
      `${title} · ${rankLabel}`,
      `Scored ${safeScore} pts (Max Combo ${safeCombo}x).`,
    ),
  };

  return {
    ok: true,
    nextState: updated,
    appliedDelta,
    headline: `${title} Complete · ${rankLabel}`,
    detail: `Score ${safeScore} · Max Combo ${safeCombo}x`,
    rankLabel,
  };
}

export function canSpinLuckyWheel(state: StudentState): boolean {
  return state.luckyWheelLastWeekKey !== getWeekKey(state);
}

export function resolveLuckyWheelSpin(state: StudentState, wedgeIndex: number): ActionResult {
  if (!canSpinLuckyWheel(state)) {
    return {
      ok: false,
      nextState: state,
      appliedDelta: {},
      headline: 'Weekly Spin Already Used',
      detail: 'Advance to next week to unlock another free Odim Lucky Spin.',
    };
  }
  const safeIdx = ((wedgeIndex % LUCKY_WHEEL_WEDGES.length) + LUCKY_WHEEL_WEDGES.length) % LUCKY_WHEEL_WEDGES.length;
  const wedge = LUCKY_WHEEL_WEDGES[safeIdx];
  const { nextState, appliedDelta } = applyStatDelta(state, wedge.delta);
  const updated: StudentState = {
    ...nextState,
    luckyWheelLastWeekKey: getWeekKey(state),
    totalEventsResolved: state.totalEventsResolved + 1,
    activityLog: appendLog(nextState, `Odim Wheel: ${wedge.label}`, wedge.outcomeText),
  };
  return {
    ok: true,
    nextState: updated,
    appliedDelta,
    headline: wedge.label,
    detail: wedge.outcomeText,
  };
}

export function travelToLandmark(
  state: StudentState,
  landmarkId: string,
  mode: 'trek' | 'shuttle',
): ActionResult {
  const landmark = CAMPUS_LANDMARKS.find((l) => l.id === landmarkId);
  if (!landmark) {
    return { ok: false, nextState: state, appliedDelta: {}, headline: 'Unknown Stop', detail: 'Landmark not found.' };
  }
  if (state.currentLandmarkId === landmark.id) {
    return { ok: true, nextState: state, appliedDelta: {}, headline: `At ${landmark.name}`, detail: 'You are already here.' };
  }

  if (mode === 'shuttle' && state.naira < landmark.shuttleNairaCost) {
    return {
      ok: false,
      nextState: state,
      appliedDelta: {},
      headline: 'Not Enough Naira for Shuttle',
      detail: `Need ₦${landmark.shuttleNairaCost.toLocaleString()} for shuttle fare. Try trekking instead!`,
    };
  }
  if (mode === 'trek' && state.energy < landmark.trekEnergyCost) {
    return {
      ok: false,
      nextState: state,
      appliedDelta: {},
      headline: 'Too Exhausted to Trek',
      detail: 'Take a hostel nap or grab Hot Okpa before trekking across campus.',
    };
  }

  const costDelta: StatDelta =
    mode === 'shuttle'
      ? { naira: -landmark.shuttleNairaCost, energy: -2 }
      : { energy: -landmark.trekEnergyCost, sanity: 2 };

  const { nextState, appliedDelta } = applyStatDelta(state, costDelta);
  const updated: StudentState = {
    ...nextState,
    currentLandmarkId: landmark.id,
    activityLog: appendLog(
      nextState,
      `Arrived at ${landmark.name}`,
      mode === 'shuttle' ? 'Took the Campus Shuttle straight to the stop.' : 'Trekked across campus soaking in Nsukka vibes.',
    ),
  };

  return {
    ok: true,
    nextState: updated,
    appliedDelta,
    headline: `Arrived at ${landmark.name}`,
    detail: mode === 'shuttle' ? 'Quick campus shuttle drop-off.' : 'Energizing Nsukka campus trek.',
  };
}

export function performLandmarkAction(state: StudentState, actionId: string): ActionResult {
  const landmark = CAMPUS_LANDMARKS.find((l) => l.id === state.currentLandmarkId);
  const action = landmark?.actions.find((a) => a.id === actionId);
  if (!landmark || !action) {
    return { ok: false, nextState: state, appliedDelta: {}, headline: 'Action Unavailable', detail: 'Move to this landmark first.' };
  }
  if (state.naira < action.nairaCost) {
    return {
      ok: false,
      nextState: state,
      appliedDelta: {},
      headline: 'Insufficient Naira',
      detail: `You need ₦${action.nairaCost.toLocaleString()} for ${action.label}.`,
    };
  }
  if (state.energy < action.energyCost) {
    return {
      ok: false,
      nextState: state,
      appliedDelta: {},
      headline: 'Low Energy',
      detail: `Need ${action.energyCost} Energy. Rest at Zik's Flats or eat at SUB first.`,
    };
  }

  const combinedDelta: StatDelta = {
    ...action.delta,
    energy: (action.delta.energy ?? 0) - action.energyCost,
    naira: (action.delta.naira ?? 0) - action.nairaCost,
  };
  const { nextState, appliedDelta } = applyStatDelta(state, combinedDelta);
  const updated: StudentState = {
    ...nextState,
    totalEventsResolved: state.totalEventsResolved + 1,
    missions: incrementMission(nextState.missions, 'm_study_', 1),
    activityLog: appendLog(nextState, `${landmark.name}: ${action.label}`, action.outcomeText),
  };

  return {
    ok: true,
    nextState: updated,
    appliedDelta,
    headline: action.label,
    detail: action.outcomeText,
  };
}

export function triggerHostelNightShenanigan(state: StudentState, seedIndex?: number): ActionResult {
  const idx =
    typeof seedIndex === 'number'
      ? Math.abs(seedIndex) % HOSTEL_NIGHT_SHENANIGANS.length
      : (state.totalEventsResolved + state.week) % HOSTEL_NIGHT_SHENANIGANS.length;
  const event = HOSTEL_NIGHT_SHENANIGANS[idx];
  const { nextState, appliedDelta } = applyStatDelta(state, event.delta);
  const updated: StudentState = {
    ...nextState,
    totalEventsResolved: state.totalEventsResolved + 1,
    activityLog: appendLog(nextState, `Hostel Night: ${event.title}`, event.story),
  };
  return {
    ok: true,
    nextState: updated,
    appliedDelta,
    headline: event.title,
    detail: event.story,
  };
}

export function studyCourse(state: StudentState, courseCode: string, intensity: 'lecture' | 'night_jack'): ActionResult {
  const course = state.courses.find((c) => c.code === courseCode);
  if (!course) {
    return { ok: false, nextState: state, appliedDelta: {}, headline: 'Course Not Found', detail: 'Select a registered course.' };
  }
  const energyCost = intensity === 'night_jack' ? 18 : 10;
  if (state.energy < energyCost) {
    return {
      ok: false,
      nextState: state,
      appliedDelta: {},
      headline: 'Too Tired to Study',
      detail: `Need ${energyCost} Energy to focus on ${course.code}.`,
    };
  }

  const masteryGain = intensity === 'night_jack' ? 18 : 10;
  const rawDelta: StatDelta =
    intensity === 'night_jack'
      ? { energy: -energyCost, academics: 14, cgpa: 0.1, sanity: -5 }
      : { energy: -energyCost, academics: 8, cgpa: 0.05, sanity: 1 };

  const { nextState, appliedDelta } = applyStatDelta(state, rawDelta);
  const updatedCourses = nextState.courses.map((c) =>
    c.code === courseCode ? { ...c, mastery: clamp(c.mastery + masteryGain, 0, 100) } : c,
  );

  const updated: StudentState = {
    ...nextState,
    courses: updatedCourses,
    missions: incrementMission(nextState.missions, 'm_study_', 1),
    activityLog: appendLog(
      nextState,
      `${intensity === 'night_jack' ? 'Overnight Jacking' : 'Lecture Focus'}: ${course.code}`,
      `Raised ${course.code} mastery to ${clamp(course.mastery + masteryGain, 0, 100)}%.`,
    ),
  };

  return {
    ok: true,
    nextState: updated,
    appliedDelta,
    headline: `${course.code} Mastery Boosted`,
    detail: `${course.title} is now at ${clamp(course.mastery + masteryGain, 0, 100)}% readiness.`,
  };
}

export function buyGearItem(state: StudentState, gearId: string): ActionResult {
  const item = ODIM_MARKET_GEAR.find((g) => g.id === gearId);
  if (!item) {
    return { ok: false, nextState: state, appliedDelta: {}, headline: 'Item Not Found', detail: 'Unknown market item.' };
  }
  if (state.ownedGearIds.includes(item.id)) {
    return { ok: false, nextState: state, appliedDelta: {}, headline: 'Already Owned', detail: `${item.name} is already equipped.` };
  }
  if (state.naira < item.priceNaira) {
    return {
      ok: false,
      nextState: state,
      appliedDelta: {},
      headline: 'Need More Naira',
      detail: `${item.name} costs ₦${item.priceNaira.toLocaleString()}. Hustle in Arcade or Odim Gate!`,
    };
  }

  const { nextState, appliedDelta } = applyStatDelta(state, { naira: -item.priceNaira, hype: 6, sanity: 5 });
  const updated: StudentState = {
    ...nextState,
    ownedGearIds: [...nextState.ownedGearIds, item.id],
    activityLog: appendLog(nextState, `Equipped ${item.name}`, item.perkSummary),
  };

  return {
    ok: true,
    nextState: updated,
    appliedDelta,
    headline: `Equipped ${item.name}`,
    detail: item.perkSummary,
  };
}

export function joinClub(state: StudentState, clubId: string): ActionResult {
  const club = CAMPUS_CLUBS.find((c) => c.id === clubId);
  if (!club) {
    return { ok: false, nextState: state, appliedDelta: {}, headline: 'Club Not Found', detail: 'Unknown campus club.' };
  }
  if (state.joinedClubIds.includes(club.id)) {
    return { ok: false, nextState: state, appliedDelta: {}, headline: 'Already a Member', detail: `You are already active in ${club.name}.` };
  }
  if (state.naira < club.duesNaira) {
    return {
      ok: false,
      nextState: state,
      appliedDelta: {},
      headline: 'Insufficient Dues',
      detail: `${club.name} registration is ₦${club.duesNaira.toLocaleString()}.`,
    };
  }

  const { nextState, appliedDelta } = applyStatDelta(state, {
    naira: -club.duesNaira,
    hype: 10,
    sanity: 6,
    sugVotes: 12,
  });
  const updated: StudentState = {
    ...nextState,
    joinedClubIds: [...nextState.joinedClubIds, club.id],
    activityLog: appendLog(nextState, `Joined ${club.name}`, club.perkText),
  };

  return {
    ok: true,
    nextState: updated,
    appliedDelta,
    headline: `Welcome to ${club.name}`,
    detail: club.perkText,
  };
}

export function runSugCampaign(state: StudentState, mode: 'poster_run' | 'manifesto_night'): ActionResult {
  const costNaira = mode === 'poster_run' ? 2200 : 1200;
  const costEnergy = mode === 'poster_run' ? 12 : 16;

  if (state.naira < costNaira) {
    return { ok: false, nextState: state, appliedDelta: {}, headline: 'Campaign Funds Low', detail: `Need ₦${costNaira.toLocaleString()} for campaign materials.` };
  }
  if (state.energy < costEnergy) {
    return { ok: false, nextState: state, appliedDelta: {}, headline: 'Rest Before Campaigning', detail: `Need ${costEnergy} Energy to mobilize voters.` };
  }

  const rawDelta: StatDelta =
    mode === 'poster_run'
      ? { naira: -costNaira, energy: -costEnergy, sugVotes: 38, hype: 14 }
      : { naira: -costNaira, energy: -costEnergy, sugVotes: 52, hype: 18, sanity: -4 };

  const { nextState, appliedDelta } = applyStatDelta(state, rawDelta);
  const label = mode === 'poster_run' ? 'Hostel Poster Blitz' : 'Freedom Square Manifesto Night';
  const updated: StudentState = {
    ...nextState,
    activityLog: appendLog(nextState, `SUG Campaign: ${label}`, `Total support now ${nextState.sugVotes} votes (${nextState.sugTitle}).`),
  };

  return {
    ok: true,
    nextState: updated,
    appliedDelta,
    headline: label,
    detail: `Support surged to ${nextState.sugVotes} votes (${nextState.sugTitle})!`,
  };
}

export function claimMissionReward(state: StudentState, missionId: string): ActionResult {
  const mission = state.missions.find((m) => m.id === missionId);
  if (!mission || mission.claimed || mission.progress < mission.target) {
    return { ok: false, nextState: state, appliedDelta: {}, headline: 'Mission Not Ready', detail: 'Complete the mission objective first.' };
  }

  const { nextState, appliedDelta } = applyStatDelta(state, {
    naira: mission.rewardNaira,
    hype: mission.rewardHype,
    sanity: 6,
  });
  const updated: StudentState = {
    ...nextState,
    missions: nextState.missions.map((m) => (m.id === missionId ? { ...m, claimed: true } : m)),
    activityLog: appendLog(nextState, `Mission Cleared: ${mission.title}`, `Claimed ₦${mission.rewardNaira.toLocaleString()} and +${mission.rewardHype} Hype.`),
  };

  return {
    ok: true,
    nextState: updated,
    appliedDelta,
    headline: 'Mission Reward Claimed',
    detail: mission.title,
  };
}

export function advanceAcademicWeek(state: StudentState): ActionResult {
  if (state.outcome !== 'active') {
    return { ok: false, nextState: state, appliedDelta: {}, headline: 'Career Concluded', detail: 'Start a fresh semester to play again.' };
  }

  if (state.week >= WEEKS_PER_SEMESTER) {
    return sitSemesterExams(state);
  }

  const nextWeek = state.week + 1;
  const nextWeatherId =
    nextWeek >= WEEKS_PER_SEMESTER - 1
      ? 'exam_tension'
      : WEATHER_ORDER[(nextWeek + state.semester + state.level / 100) % WEATHER_ORDER.length];

  // Weekly stipend + club passive bonuses + rest recovery
  const weeklyDelta: StatDelta = {
    naira: 3500,
    energy: 28,
    sanity: 12,
  };

  for (const clubId of state.joinedClubIds) {
    const club = CAMPUS_CLUBS.find((c) => c.id === clubId);
    if (!club) continue;
    weeklyDelta.naira = (weeklyDelta.naira ?? 0) + (club.weeklyDelta.naira ?? 0);
    weeklyDelta.hype = (weeklyDelta.hype ?? 0) + (club.weeklyDelta.hype ?? 0);
    weeklyDelta.sanity = (weeklyDelta.sanity ?? 0) + (club.weeklyDelta.sanity ?? 0);
    weeklyDelta.academics = (weeklyDelta.academics ?? 0) + (club.weeklyDelta.academics ?? 0);
    weeklyDelta.sugVotes = (weeklyDelta.sugVotes ?? 0) + (club.weeklyDelta.sugVotes ?? 0);
  }

  const { nextState, appliedDelta } = applyStatDelta(state, weeklyDelta);
  const updated: StudentState = {
    ...nextState,
    week: nextWeek,
    weatherId: nextWeatherId,
    missions: createWeeklyMissions(nextWeek + state.semester * 10 + state.level),
    activityLog: appendLog(
      nextState,
      `Week ${nextWeek} Begins · ${WEATHERS[nextWeatherId].name}`,
      'Weekly upkeep stipend and club perks credited. Fresh missions & Odim Wheel unlocked!',
    ),
  };

  return {
    ok: true,
    nextState: updated,
    appliedDelta,
    headline: `Welcome to Week ${nextWeek}`,
    detail: `${WEATHERS[nextWeatherId].name} · Weekly stipend + fresh Odim Spin unlocked.`,
  };
}

export function sitSemesterExams(state: StudentState): ActionResult {
  const totalUnits = state.courses.reduce((acc, c) => acc + c.units, 0) || 1;
  let weightedPoints = 0;
  let carryovers = 0;

  for (const c of state.courses) {
    const effectiveScore = clamp(Math.round(c.mastery * 0.7 + state.academics * 0.3), 25, 98);
    let gradePoint = 0;
    if (effectiveScore >= 70) gradePoint = 5;
    else if (effectiveScore >= 60) gradePoint = 4;
    else if (effectiveScore >= 50) gradePoint = 3;
    else if (effectiveScore >= 45) gradePoint = 2;
    else {
      gradePoint = 1;
      carryovers += 1;
    }
    weightedPoints += gradePoint * c.units;
  }

  const semesterGpa = roundCgpa(weightedPoints / totalUnits);
  const blendedCgpa = roundCgpa(state.cgpa * 0.55 + semesterGpa * 0.45);

  if (blendedCgpa < 1.5) {
    const failedState: StudentState = {
      ...state,
      cgpa: blendedCgpa,
      outcome: 'expelled',
      outcomeReason: `CGPA dropped to ${blendedCgpa.toFixed(2)} after ${carryovers} carryovers. Academic Senate advised withdrawal.`,
      activityLog: appendLog(state, 'Academic Probation Failure', `Final CGPA ${blendedCgpa.toFixed(2)}.`),
    };
    return {
      ok: true,
      nextState: failedState,
      appliedDelta: { cgpa: roundCgpa(blendedCgpa - state.cgpa) },
      headline: 'Semester Results Released',
      detail: failedState.outcomeReason ?? 'Academic withdrawal.',
    };
  }

  // Graduate after 400L Semester 2!
  if (state.level >= 400 && state.semester === 2) {
    const honours =
      blendedCgpa >= 4.5
        ? 'First Class Honours'
        : blendedCgpa >= 3.5
          ? 'Second Class Upper (2:1)'
          : blendedCgpa >= 2.4
            ? 'Second Class Lower (2:2)'
            : 'Third Class Honours';

    const gradState: StudentState = {
      ...state,
      cgpa: blendedCgpa,
      outcome: 'graduated',
      outcomeReason: `Graduated from ${state.department} with ${honours} (${blendedCgpa.toFixed(2)} CGPA) and ${state.sugTitle} legacy!`,
      activityLog: appendLog(state, 'CONVOCATION VICTORY', `Graduated with ${honours}!`),
    };
    return {
      ok: true,
      nextState: gradState,
      appliedDelta: { cgpa: roundCgpa(blendedCgpa - state.cgpa), hype: 20 },
      headline: `Convocation · ${honours}!`,
      detail: gradState.outcomeReason ?? 'You conquered the Den of Lions!',
    };
  }

  // Promote to next semester / level
  const nextSemester: 1 | 2 = state.semester === 1 ? 2 : 1;
  const nextLevel = state.semester === 2 ? state.level + 100 : state.level;
  const nextCourses = getCoursesForLevel(nextLevel, state.department);

  const promotedState: StudentState = {
    ...state,
    level: nextLevel,
    semester: nextSemester,
    week: 1,
    cgpa: blendedCgpa,
    energy: 90,
    sanity: clamp(state.sanity + 18, 40, 100),
    naira: state.naira + 6000,
    weatherId: 'nsukka_sunshine',
    courses: nextCourses,
    missions: createWeeklyMissions(nextLevel + nextSemester),
    activityLog: appendLog(
      state,
      `Promoted to ${nextLevel}L Semester ${nextSemester}`,
      `Semester GPA: ${semesterGpa.toFixed(2)} · Cumulative CGPA: ${blendedCgpa.toFixed(2)}${carryovers > 0 ? ` (${carryovers} carryover warning)` : ' (Clean sweep!)'}`,
    ),
  };

  return {
    ok: true,
    nextState: promotedState,
    appliedDelta: {
      cgpa: Math.round((blendedCgpa - state.cgpa) * 100) / 100,
      naira: 6000,
      energy: 90 - state.energy,
    },
    headline: `Promoted to ${nextLevel}L Semester ${nextSemester}!`,
    detail: `Semester GPA ${semesterGpa.toFixed(2)} · New CGPA ${blendedCgpa.toFixed(2)}.`,
  };
}

export function loadSavedStudent(): StudentState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StudentState>;
    if (!parsed || typeof parsed.name !== 'string' || typeof parsed.cgpa !== 'number') {
      return null;
    }
    return parsed as StudentState;
  } catch {
    return null;
  }
}

export function saveStudent(state: StudentState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private contexts
  }
}

export function clearSavedStudent(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
