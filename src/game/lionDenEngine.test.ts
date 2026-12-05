import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceAcademicWeek,
  applyStatDelta,
  buyGearItem,
  canSpinLuckyWheel,
  claimMissionReward,
  createNewStudent,
  joinClub,
  performLandmarkAction,
  resolveLuckyWheelSpin,
  resolveMiniGameReward,
  resolveSwipeChoice,
  runSugCampaign,
  sitSemesterExams,
  studyCourse,
  travelToLandmark,
  triggerHostelNightShenanigan,
} from './lionDenEngine';

function makeStudent() {
  return createNewStudent({
    name: 'Amaka Eze',
    campus: 'nsukka',
    department: 'Computer Science',
    hostel: 'Mary Slessor Hall',
    archetype: 'efiko',
  });
}

test('createNewStudent initializes valid UNN 100L state and courses', () => {
  const s = makeStudent();
  assert.equal(s.name, 'Amaka Eze');
  assert.equal(s.level, 100);
  assert.equal(s.semester, 1);
  assert.equal(s.week, 1);
  assert.equal(s.courses.length, 4);
  assert.equal(s.missions.length, 3);
  assert.equal(s.outcome, 'active');
});

test('applyStatDelta clamps bars to 0..100, CGPA to 0..5.0, and applies gear bonuses', () => {
  const s = { ...makeStudent(), ownedGearIds: ['study_lamp', 'powerbank_20k'] };
  const { nextState, appliedDelta } = applyStatDelta(s, {
    academics: 10,
    energy: -20,
    cgpa: 2.0,
    naira: -999999,
  });
  // Harmattan (1.15) * Study Lamp (1.20) => ~14 academics gain
  assert.ok((appliedDelta.academics ?? 0) >= 13);
  // Powerbank reduces energy drain
  assert.ok((appliedDelta.energy ?? 0) > -20);
  assert.equal(nextState.cgpa, 5.0);
  assert.equal(nextState.naira, 0);
});

test('resolveSwipeChoice advances card, increments streak, and grants 3x streak bonus', () => {
  let s = makeStudent();
  const r1 = resolveSwipeChoice(s, 'right');
  assert.equal(r1.nextState.swipeDeckIndex, 1);
  assert.equal(r1.nextState.swipeStreak, 1);
  const r2 = resolveSwipeChoice(r1.nextState, 'left');
  const r3 = resolveSwipeChoice(r2.nextState, 'right');
  assert.equal(r3.nextState.swipeStreak, 3);
  assert.match(r3.headline, /3x Streak Bonus/);
  // Mission progress for 3 swipes should be complete and claimable
  const swipeMission = r3.nextState.missions.find((m) => m.id.startsWith('m_swipe_'));
  assert.ok(swipeMission);
  assert.equal(swipeMission.progress, 3);
  const claim = claimMissionReward(r3.nextState, swipeMission.id);
  assert.equal(claim.ok, true);
  assert.ok((claim.appliedDelta.naira ?? 0) >= 2500);
});

test('resolveMiniGameReward updates best score and awards stats for all 4 arcade games', () => {
  let s = makeStudent();
  const cbt = resolveMiniGameReward(s, 'cbt_blitz', 520, 6);
  assert.equal(cbt.nextState.bestArcadeScores.cbt_blitz, 520);
  assert.ok((cbt.appliedDelta.academics ?? 0) > 0);

  const okpa = resolveMiniGameReward(cbt.nextState, 'okpa_rush', 480, 5);
  assert.ok((okpa.appliedDelta.naira ?? 0) > 3000);

  const afro = resolveMiniGameReward(okpa.nextState, 'afrobeats_drop', 850, 12);
  assert.equal(afro.rankLabel, 'Den Legend (S-Rank)');
  assert.ok((afro.appliedDelta.hype ?? 0) > 0);

  const shuttle = resolveMiniGameReward(afro.nextState, 'shuttle_dash', 600, 4);
  assert.equal(shuttle.nextState.bestArcadeScores.shuttle_dash, 600);
});

test('Odim Lucky Wheel allows one spin per week and unlocks on next week', () => {
  const s = makeStudent();
  assert.equal(canSpinLuckyWheel(s), true);
  const spin1 = resolveLuckyWheelSpin(s, 0);
  assert.equal(spin1.ok, true);
  assert.equal(canSpinLuckyWheel(spin1.nextState), false);
  const spin2 = resolveLuckyWheelSpin(spin1.nextState, 1);
  assert.equal(spin2.ok, false);

  const nextWk = advanceAcademicWeek(spin1.nextState);
  assert.equal(nextWk.nextState.week, 2);
  assert.equal(canSpinLuckyWheel(nextWk.nextState), true);
});

test('map travel, landmark actions, hostel shenanigans, gear, clubs, and SUG work end-to-end', () => {
  const s = makeStudent();
  const travel = travelToLandmark(s, 'zik_library', 'shuttle');
  assert.equal(travel.ok, true);
  assert.equal(travel.nextState.currentLandmarkId, 'zik_library');

  const act = performLandmarkAction(travel.nextState, 'lib_jack');
  assert.equal(act.ok, true);
  assert.ok((act.appliedDelta.academics ?? 0) > 0);

  const shen = triggerHostelNightShenanigan(act.nextState, 0);
  assert.equal(shen.ok, true);

  const gear = buyGearItem(shen.nextState, 'study_lamp');
  assert.equal(gear.ok, true);
  assert.ok(gear.nextState.ownedGearIds.includes('study_lamp'));

  const club = joinClub(gear.nextState, 'lion_fm_crew');
  assert.equal(club.ok, true);
  assert.ok(club.nextState.joinedClubIds.includes('lion_fm_crew'));

  const camp = runSugCampaign(club.nextState, 'poster_run');
  assert.equal(camp.ok, true);
  assert.ok(camp.nextState.sugVotes > club.nextState.sugVotes);
});

test('studyCourse and sitSemesterExams promote student and graduate at 400L S2', () => {
  const s = makeStudent();
  const studied = studyCourse(s, s.courses[0].code, 'night_jack');
  assert.equal(studied.ok, true);
  assert.ok(studied.nextState.courses[0].mastery > s.courses[0].mastery);

  const promoted = sitSemesterExams(studied.nextState);
  assert.equal(promoted.nextState.level, 100);
  assert.equal(promoted.nextState.semester, 2);

  const finalYear = {
    ...promoted.nextState,
    level: 400,
    semester: 2 as const,
    academics: 92,
    cgpa: 4.75,
    courses: promoted.nextState.courses.map((c) => ({ ...c, mastery: 92 })),
  };
  const graduated = sitSemesterExams(finalYear);
  assert.equal(graduated.nextState.outcome, 'graduated');
  assert.match(graduated.headline, /First Class Honours/);
});
