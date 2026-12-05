import React, { useState } from 'react';
import {
  CAMPUS_CLUBS,
  CAMPUS_LANDMARKS,
  ODIM_MARKET_GEAR,
  RADIO_TRACKS,
} from '../game/campusCatalog';
import { StudentState, WEEKS_PER_SEMESTER } from '../game/lionDenEngine';
import odimSceneImg from '../assets/images/odim_market_scene_1796484870747.jpg';

/* ============================================================================
 * 1. INTERACTIVE UNN NSUKKA CAMPUS MAP VIEW
 * ==========================================================================*/
interface CampusMapViewProps {
  student: StudentState;
  onTravel: (landmarkId: string, mode: 'trek' | 'shuttle') => void;
  onLandmarkAction: (actionId: string) => void;
  onTriggerShenanigan: () => void;
}

export const CampusMapView: React.FC<CampusMapViewProps> = ({
  student,
  onTravel,
  onLandmarkAction,
  onTriggerShenanigan,
}) => {
  const [selectedId, setSelectedId] = useState(student.currentLandmarkId);
  const selectedLandmark =
    CAMPUS_LANDMARKS.find((l) => l.id === selectedId) ?? CAMPUS_LANDMARKS[0];
  const isHere = selectedLandmark.id === student.currentLandmarkId;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Vector Campus Map Canvas */}
      <section
        aria-label="Interactive UNN Campus Map"
        className="lg:col-span-7 rounded-2xl bg-[#0C261B] border border-[#E5B94C]/25 p-5 space-y-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-[#F7F3E9]">UNN Nsukka Interactive Map</h2>
            <p className="text-xs text-[#9BB0A3]">
              Select any landmark to Trek or board a Campus Shuttle
            </p>
          </div>
          <span className="text-xs font-mono text-[#E5B94C]">
            Current: {CAMPUS_LANDMARKS.find((l) => l.id === student.currentLandmarkId)?.name}
          </span>
        </div>

        <div className="relative w-full aspect-[16/10] rounded-xl bg-[#071811] border border-[#E5B94C]/20 overflow-hidden">
          {/* Illustrated Vector Roads & Nsukka Topography */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            {/* Subtle Nsukka hill contour rings */}
            <ellipse cx="78" cy="22" rx="26" ry="18" fill="none" stroke="#194230" strokeWidth="0.6" />
            <ellipse cx="18" cy="78" rx="24" ry="16" fill="none" stroke="#194230" strokeWidth="0.6" />
            {/* Main campus road links */}
            <path
              d="M 20 30 L 48 44 L 64 28 M 48 44 L 34 56 L 42 78 M 48 44 L 76 52 L 64 28"
              fill="none"
              stroke="#E5B94C"
              strokeOpacity="0.35"
              strokeWidth="1.2"
              strokeDasharray="2.5 2"
            />
          </svg>

          {/* Interactive Landmark Nodes */}
          {CAMPUS_LANDMARKS.map((lm) => {
            const active = lm.id === selectedLandmark.id;
            const here = lm.id === student.currentLandmarkId;
            return (
              <button
                key={lm.id}
                type="button"
                onClick={() => setSelectedId(lm.id)}
                style={{ left: `${lm.x}%`, top: `${lm.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-transform cursor-pointer whitespace-nowrap border ${
                  here
                    ? 'bg-[#E5B94C] text-[#071811] border-[#F7F3E9] scale-105 z-20'
                    : active
                      ? 'bg-[#173D2D] text-[#F7F3E9] border-[#E5B94C] z-10'
                      : 'bg-[#0B2219]/95 text-[#C7D6CD] border-[#E5B94C]/30 hover:border-[#E5B94C]'
                }`}
              >
                {here ? `★ ${lm.name}` : lm.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Landmark Detail & Action Panel */}
      <section className="lg:col-span-5 rounded-2xl bg-[#0C261B] border border-[#E5B94C]/25 p-5 sm:p-6 space-y-5">
        <div className="space-y-1.5">
          <div className="text-xs text-[#E5B94C] font-medium">
            {selectedLandmark.zone} · {isHere ? 'You Are Here' : 'Campus Stop'}
          </div>
          <h3 className="text-2xl font-bold text-[#F7F3E9]">{selectedLandmark.name}</h3>
          <p className="text-sm text-[#B4C6BC] leading-relaxed">{selectedLandmark.description}</p>
        </div>

        {!isHere ? (
          <div className="space-y-2.5 pt-1">
            <div className="text-xs text-[#9BB0A3]">Travel to {selectedLandmark.name}:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onTravel(selectedLandmark.id, 'trek')}
                className="py-3 px-4 rounded-lg bg-[#133325] border border-[#E5B94C]/30 text-sm font-semibold text-[#F7F3E9] hover:bg-[#1B4633] transition-colors cursor-pointer"
              >
                Trek (-{selectedLandmark.trekEnergyCost} Energy)
              </button>
              <button
                type="button"
                onClick={() => onTravel(selectedLandmark.id, 'shuttle')}
                className="py-3 px-4 rounded-lg bg-[#E5B94C] text-[#071811] text-sm font-semibold hover:bg-[#F0CA67] transition-colors cursor-pointer"
              >
                Shuttle (₦{selectedLandmark.shuttleNairaCost})
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-xs text-[#9BB0A3]">Available Actions Here:</div>
            {selectedLandmark.actions.map((act) => (
              <div
                key={act.id}
                className="rounded-xl bg-[#071811] border border-[#E5B94C]/20 p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#F7F3E9]">{act.label}</div>
                  <div className="text-xs text-[#9BB0A3] mt-0.5">
                    {act.detail}
                    {act.energyCost > 0 ? ` · -${act.energyCost} Energy` : ''}
                    {act.nairaCost > 0 ? ` · ₦${act.nairaCost.toLocaleString()}` : ''}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onLandmarkAction(act.id)}
                  className="px-4 py-2 rounded-lg bg-[#E5B94C] text-[#071811] text-xs font-semibold hover:bg-[#F0CA67] transition-colors cursor-pointer shrink-0"
                >
                  Do Now
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="pt-3 border-t border-[#E5B94C]/15 flex items-center justify-between gap-3">
          <div className="text-xs text-[#9BB0A3]">Feeling spontaneous tonight?</div>
          <button
            type="button"
            onClick={onTriggerShenanigan}
            className="px-4 py-2 rounded-lg bg-[#133325] border border-[#E5B94C]/25 text-xs font-semibold text-[#E5B94C] hover:bg-[#1B4633] cursor-pointer whitespace-nowrap"
          >
            Hostel Night Shenanigans
          </button>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
 * 2. ACADEMICS & EXAMS VIEW
 * ==========================================================================*/
interface AcademicsViewProps {
  student: StudentState;
  onStudyCourse: (courseCode: string, intensity: 'lecture' | 'night_jack') => void;
  onSitExams: () => void;
}

export const AcademicsView: React.FC<AcademicsViewProps> = ({
  student,
  onStudyCourse,
  onSitExams,
}) => {
  const avgMastery = Math.round(
    student.courses.reduce((sum, c) => sum + c.mastery, 0) / Math.max(1, student.courses.length),
  );
  const standing =
    student.cgpa >= 4.5
      ? 'First Class Honours'
      : student.cgpa >= 3.5
        ? 'Second Class Upper (2:1)'
        : student.cgpa >= 2.4
          ? 'Second Class Lower (2:2)'
          : 'Academic Probation Watch';

  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-[#0C261B] border border-[#E5B94C]/25 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs text-[#E5B94C] font-medium">
            {student.department} · {student.level}L Semester {student.semester} · Week {student.week}/{WEEKS_PER_SEMESTER}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F7F3E9]">Academic Portal</h2>
          <p className="text-sm text-[#B4C6BC] tabular-nums">
            CGPA {student.cgpa.toFixed(2)} / 5.00 · {standing} · Average Mastery {avgMastery}%
          </p>
        </div>

        <button
          type="button"
          onClick={onSitExams}
          className="px-5 py-3 rounded-lg bg-[#E5B94C] text-[#071811] text-sm font-semibold hover:bg-[#F0CA67] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          Sit Semester Exams Now
        </button>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {student.courses.map((course) => {
          const gradeEstimate =
            course.mastery >= 70 ? 'A (5.0)' : course.mastery >= 60 ? 'B (4.0)' : course.mastery >= 50 ? 'C (3.0)' : 'Risk';
          return (
            <div
              key={course.code}
              className="rounded-xl bg-[#0C261B] border border-[#E5B94C]/20 p-5 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-mono text-[#E5B94C]">
                    {course.code} · {course.units} Units
                  </div>
                  <h3 className="text-lg font-bold text-[#F7F3E9] mt-0.5">{course.title}</h3>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <div className="text-base font-bold text-[#F7F3E9]">{course.mastery}%</div>
                  <div className="text-xs text-[#34D399]">{gradeEstimate}</div>
                </div>
              </div>

              <div className="h-2 rounded-full bg-[#133325] overflow-hidden">
                <div
                  className="h-full bg-[#34D399] origin-left transition-transform duration-300"
                  style={{ transform: `scaleX(${Math.max(0.02, course.mastery / 100)})` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onStudyCourse(course.code, 'lecture')}
                  className="py-2.5 px-3 rounded-lg bg-[#133325] border border-[#E5B94C]/25 text-xs font-semibold text-[#F7F3E9] hover:bg-[#1B4633] transition-colors cursor-pointer"
                >
                  Attend Lecture (-10 E)
                </button>
                <button
                  type="button"
                  onClick={() => onStudyCourse(course.code, 'night_jack')}
                  className="py-2.5 px-3 rounded-lg bg-[#173D2D] border border-[#34D399]/35 text-xs font-semibold text-[#34D399] hover:bg-[#21543E] transition-colors cursor-pointer"
                >
                  Overnight Jack (-18 E)
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. SOCIAL LIFE, CLUBS & SUG POLITICS VIEW
 * ==========================================================================*/
interface SocialSugViewProps {
  student: StudentState;
  onJoinClub: (clubId: string) => void;
  onCampaign: (mode: 'poster_run' | 'manifesto_night') => void;
}

export const SocialSugView: React.FC<SocialSugViewProps> = ({
  student,
  onJoinClub,
  onCampaign,
}) => {
  const voteProgress = Math.min(100, Math.round((student.sugVotes / 320) * 100));

  return (
    <div className="space-y-6">
      {/* SUG Election HQ */}
      <section className="rounded-2xl bg-[#0C261B] border border-[#E5B94C]/25 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs text-[#E5B94C] font-medium">
              Aluta Continua · Student Union Government
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F7F3E9]">{student.sugTitle}</h2>
            <p className="text-sm text-[#B4C6BC] tabular-nums">
              {student.sugVotes} / 320 votes needed to claim SUG President-Elect status
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onCampaign('poster_run')}
              className="px-4 py-2.5 rounded-lg bg-[#133325] border border-[#E5B94C]/30 text-sm font-semibold text-[#F7F3E9] hover:bg-[#1B4633] cursor-pointer whitespace-nowrap"
            >
              Hostel Poster Blitz (₦2,200)
            </button>
            <button
              type="button"
              onClick={() => onCampaign('manifesto_night')}
              className="px-4 py-2.5 rounded-lg bg-[#E5B94C] text-[#071811] text-sm font-semibold hover:bg-[#F0CA67] cursor-pointer whitespace-nowrap"
            >
              Freedom Square Manifesto (₦1,200)
            </button>
          </div>
        </div>

        <div className="h-2.5 rounded-full bg-[#071811] overflow-hidden border border-[#E5B94C]/20">
          <div
            className="h-full bg-[#E5B94C] origin-left transition-transform duration-300"
            style={{ transform: `scaleX(${Math.max(0.03, voteProgress / 100)})` }}
          />
        </div>
      </section>

      {/* Campus Clubs & Cliques */}
      <section className="space-y-3">
        <h3 className="text-xl font-bold text-[#F7F3E9]">Campus Cliques &amp; Societies</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CAMPUS_CLUBS.map((club) => {
            const joined = student.joinedClubIds.includes(club.id);
            return (
              <div
                key={club.id}
                className="rounded-xl bg-[#0C261B] border border-[#E5B94C]/20 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="text-xs text-[#9BB0A3]">{club.focus}</div>
                  <h4 className="text-lg font-bold text-[#F7F3E9]">{club.name}</h4>
                  <p className="text-xs text-[#34D399]">{club.perkText}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E5B94C]/10">
                  <span className="text-xs font-mono text-[#E5B94C] tabular-nums">
                    Dues: ₦{club.duesNaira.toLocaleString()}
                  </span>
                  {joined ? (
                    <span className="text-xs font-semibold text-[#34D399]">Active Member</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onJoinClub(club.id)}
                      className="px-4 py-2 rounded-lg bg-[#E5B94C] text-[#071811] text-xs font-semibold hover:bg-[#F0CA67] cursor-pointer"
                    >
                      Join Society
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
 * 4. ODIM MARKET GEAR & LION FM 91.1 JUKEBOX VIEW
 * ==========================================================================*/
interface MarketRadioViewProps {
  student: StudentState;
  radioPlaying: boolean;
  radioTrackIndex: number;
  onBuyGear: (gearId: string) => void;
  onToggleRadio: () => void;
  onSelectTrack: (idx: number) => void;
}

export const MarketRadioView: React.FC<MarketRadioViewProps> = ({
  student,
  radioPlaying,
  radioTrackIndex,
  onBuyGear,
  onToggleRadio,
  onSelectTrack,
}) => {
  const activeTrack = RADIO_TRACKS[radioTrackIndex] ?? RADIO_TRACKS[0];

  return (
    <div className="space-y-6">
      {/* Odim Dusk Banner (left-framed on street food stall & warm lanterns) */}
      <section className="relative rounded-2xl overflow-hidden border border-[#E5B94C]/25 bg-[#0C261B]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[180px] overflow-hidden">
            <img
              src={odimSceneImg}
              alt="Odim dusk street market lantern food stall"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(12,38,27,0.12) 0%, rgba(12,38,27,0.92) 100%)',
              }}
            />
          </div>

          <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-[#E5B94C]">LION FM 91.1 · LIVE SYNTH DECK</div>
              <h2 className="text-2xl font-bold text-[#F7F3E9] mt-1">{activeTrack.title}</h2>
              <p className="text-xs text-[#9BB0A3] mt-0.5">
                {activeTrack.artist} · {activeTrack.vibe} · {activeTrack.bpm} BPM
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleRadio}
                className="px-5 py-2.5 rounded-lg bg-[#E5B94C] text-[#071811] text-sm font-semibold hover:bg-[#F0CA67] cursor-pointer whitespace-nowrap"
              >
                {radioPlaying ? 'Pause Lion FM' : 'Play Afrobeats Deck'}
              </button>

              {RADIO_TRACKS.map((track, idx) => (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelectTrack(idx)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    idx === radioTrackIndex
                      ? 'bg-[#173D2D] border-[#E5B94C] text-[#F7F3E9]'
                      : 'bg-[#071811] border-[#E5B94C]/20 text-[#9BB0A3] hover:text-[#F7F3E9]'
                  }`}
                >
                  {idx + 1}. {track.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Odim Market Permanent Gear Shop */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <h3 className="text-xl font-bold text-[#F7F3E9]">Odim Market Gear Upgrades</h3>
          <span className="text-xs font-mono text-[#E5B94C] tabular-nums">
            Wallet: ₦{Math.round(student.naira).toLocaleString()}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ODIM_MARKET_GEAR.map((item) => {
            const owned = student.ownedGearIds.includes(item.id);
            const canAfford = student.naira >= item.priceNaira;
            return (
              <div
                key={item.id}
                className="rounded-xl bg-[#0C261B] border border-[#E5B94C]/20 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="text-xs text-[#9BB0A3]">{item.category}</div>
                  <h4 className="text-lg font-bold text-[#F7F3E9]">{item.name}</h4>
                  <p className="text-xs text-[#C7D6CD] leading-relaxed">{item.perkSummary}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E5B94C]/10">
                  <span className="text-sm font-mono font-bold text-[#E5B94C] tabular-nums">
                    ₦{item.priceNaira.toLocaleString()}
                  </span>
                  {owned ? (
                    <span className="text-xs font-semibold text-[#34D399]">Equipped</span>
                  ) : (
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onBuyGear(item.id)}
                      className="px-4 py-2 rounded-lg bg-[#E5B94C] text-[#071811] text-xs font-semibold hover:bg-[#F0CA67] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      Buy &amp; Equip
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
