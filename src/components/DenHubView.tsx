import React, { useEffect, useRef, useState } from 'react';
import {
  BREAKING_GIST_HEADLINES,
  MiniGameId,
  ODIM_MARKET_GEAR,
  SWIPE_DILEMMA_DECK,
  WEATHERS,
} from '../game/campusCatalog';
import {
  StudentState,
  WEEKS_PER_SEMESTER,
  canSpinLuckyWheel,
} from '../game/lionDenEngine';
import avatarImg from '../assets/images/lion_student_avatar_1796484867168.jpg';

interface DenHubViewProps {
  student: StudentState;
  onSwipeDecision: (direction: 'left' | 'right') => void;
  onLaunchArcade: (gameId: MiniGameId) => void;
  onOpenLuckyWheel: () => void;
  onAdvanceWeek: () => void;
  onClaimMission: (missionId: string) => void;
  onTriggerShenanigan: () => void;
}

const ARCADE_GAMES: {
  id: MiniGameId;
  title: string;
  ctaLabel: string;
  rewardHint: string;
  description: string;
  accent: string;
}[] = [
  {
    id: 'cbt_blitz',
    title: 'CBT Exam Blitz',
    ctaLabel: 'Play CBT Blitz',
    rewardHint: 'CGPA · Academics',
    description: '25-second rapid-fire UNN & GS quiz with streak multipliers and 50/50 lifeline.',
    accent: '#34D399',
  },
  {
    id: 'okpa_rush',
    title: 'Okpa & Shawarma Rush',
    ctaLabel: 'Play Okpa Rush',
    rewardHint: 'Naira · Energy',
    description: 'Serve hungry SUB Pavilion students before their patience bars run dry.',
    accent: '#E5B94C',
  },
  {
    id: 'afrobeats_drop',
    title: 'Afrobeats Rhythm Drop',
    ctaLabel: 'Play Rhythm Drop',
    rewardHint: 'Hype · SUG Votes',
    description: 'Hit 4-lane synth percussion beats synced to Lion FM 91.1 campus grooves.',
    accent: '#38BDF8',
  },
  {
    id: 'shuttle_dash',
    title: 'Campus Shuttle Dash',
    ctaLabel: 'Play Shuttle Dash',
    rewardHint: 'Naira · Hype',
    description: 'Weave across 3 Nsukka road lanes dodging shuttles & porters while grabbing Okpa.',
    accent: '#E05A3F',
  },
];

export const DenHubView: React.FC<DenHubViewProps> = ({
  student,
  onSwipeDecision,
  onLaunchArcade,
  onOpenLuckyWheel,
  onAdvanceWeek,
  onClaimMission,
  onTriggerShenanigan,
}) => {
  const weather = WEATHERS[student.weatherId];
  const currentCard = SWIPE_DILEMMA_DECK[student.swipeDeckIndex % SWIPE_DILEMMA_DECK.length];
  const wheelReady = canSpinLuckyWheel(student);

  // Pointer drag state for Reigns-style swipe card
  const [dragX, setDragX] = useState(0);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);

  // Ambient weather particle canvas inside hero banner
  const weatherCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = weatherCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles = Array.from({ length: 24 }, (_, idx) => ({
      x: (idx * 47) % 640,
      y: (idx * 29) % 200,
      vx: student.weatherId === 'tropical_downpour' ? -1.4 : 0.35 + (idx % 3) * 0.18,
      vy: student.weatherId === 'tropical_downpour' ? 3.8 : 0.25 + (idx % 4) * 0.1,
      size: student.weatherId === 'tropical_downpour' ? 2 : 1.5 + (idx % 3),
    }));

    let rafId = 0;
    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;

        if (student.weatherId === 'tropical_downpour') {
          ctx.strokeStyle = 'rgba(147, 197, 253, 0.35)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 4, p.y + 11);
          ctx.stroke();
        } else {
          ctx.fillStyle =
            student.weatherId === 'night_breeze'
              ? 'rgba(52, 211, 153, 0.28)'
              : 'rgba(229, 185, 76, 0.28)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [student.weatherId]);

  const studentMood =
    student.energy <= 22
      ? 'Exhausted · Grab Hot Okpa or Nap'
      : student.sanity <= 25
        ? 'Stressed · Hit Afrobeats or Zobo'
        : student.cgpa >= 4.4
          ? 'First-Class Momentum'
          : student.hype >= 70
            ? 'Campus Celebrity Energy'
            : 'Thriving at the Den';

  const ownedGearNames = student.ownedGearIds
    .map((id) => ODIM_MARKET_GEAR.find((g) => g.id === id)?.name)
    .filter(Boolean);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    draggingRef.current = true;
    startXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = Math.max(-140, Math.min(140, e.clientX - startXRef.current));
    setDragX(dx);
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (dragX <= -65) {
      onSwipeDecision('left');
    } else if (dragX >= 65) {
      onSwipeDecision('right');
    }
    setDragX(0);
  };

  const isExamWeek = student.week >= WEEKS_PER_SEMESTER;

  return (
    <div className="space-y-6">
      {/* Breaking Lion Gist 91.1 Ticker */}
      <div className="rounded-xl bg-[#0D271C] border border-[#E5B94C]/20 overflow-hidden py-2 px-4 flex items-center gap-4">
        <span className="text-xs font-mono font-semibold text-[#E5B94C] whitespace-nowrap shrink-0">
          LION FM 91.1
        </span>
        <div className="overflow-hidden flex-1">
          <div className="flex gap-10 whitespace-nowrap animate-gist-marquee text-xs text-[#C7D6CD]">
            {[...BREAKING_GIST_HEADLINES, ...BREAKING_GIST_HEADLINES].map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Living Campus Hero Stage */}
      <section className="relative rounded-2xl bg-[#0C261B] border border-[#E5B94C]/25 overflow-hidden">
        <canvas
          ref={weatherCanvasRef}
          width={640}
          height={200}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        <div className="relative z-10 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden border border-[#E5B94C]/40 shrink-0 bg-[#071811]">
              <img
                src={avatarImg}
                alt={`${student.name} campus portrait`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-1.5 min-w-0">
              <div className="text-xs text-[#E5B94C] font-medium">
                {student.department} · {student.hostel} · {student.sugTitle}
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#F7F3E9] leading-tight">
                {student.name}
              </h1>
              <p className="text-xs sm:text-sm text-[#B4C6BC]">
                {studentMood} · {weather.tagline}
              </p>
              {ownedGearNames.length > 0 && (
                <p className="text-xs text-[#9BB0A3] truncate">
                  Equipped: {ownedGearNames.join(' · ')}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenLuckyWheel}
              className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                wheelReady
                  ? 'bg-[#173D2D] border border-[#E5B94C] text-[#E5B94C] hover:bg-[#1E4E3A]'
                  : 'bg-[#091E15] border border-[#E5B94C]/15 text-[#879C90] hover:text-[#B4C6BC]'
              }`}
            >
              {wheelReady ? 'Spin Odim Lucky Wheel' : 'Odim Wheel Used'}
            </button>

            <button
              type="button"
              onClick={onTriggerShenanigan}
              className="px-4 py-2.5 rounded-lg bg-[#102C20] border border-[#E5B94C]/25 text-[#F7F3E9] text-sm font-medium hover:bg-[#173D2D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Hostel Night Event
            </button>

            <button
              type="button"
              onClick={onAdvanceWeek}
              className="px-5 py-2.5 rounded-lg bg-[#E5B94C] text-[#071811] text-sm font-semibold hover:bg-[#F0CA67] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isExamWeek ? 'Sit Semester Exams' : `Advance to Week ${student.week + 1}`}
            </button>
          </div>
        </div>
      </section>

      {/* Primary Two-Column Gameplay Grid: Left (Pulse Decisions + Campus Arcade) | Right (Missions + Chronicle) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Reigns-Style Swipeable Campus Pulse Dilemma Deck */}
          <section
            aria-label="Campus Pulse Dilemma Deck"
            className="rounded-2xl bg-[#0C261B] border border-[#E5B94C]/25 p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#F7F3E9]">Campus Pulse Decisions</h2>
                <p className="text-xs text-[#9BB0A3] mt-0.5">
                  Drag card left/right or choose an action · Every 3rd decision grants a streak bonus
                </p>
              </div>
              <div className="text-right font-mono text-xs text-[#E5B94C] tabular-nums shrink-0">
                Streak {student.swipeStreak}x · Card {(student.swipeDeckIndex % SWIPE_DILEMMA_DECK.length) + 1}/{SWIPE_DILEMMA_DECK.length}
              </div>
            </div>

            {/* Interactive Draggable Card */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{
                transform: `translateX(${dragX}px) rotate(${dragX * 0.04}deg)`,
                transition: draggingRef.current ? 'none' : 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative select-none touch-pan-y rounded-xl bg-[#071811] border border-[#E5B94C]/30 p-5 space-y-4 cursor-grab active:cursor-grabbing"
            >
              {/* Directional Stamp Feedback while dragging */}
              {dragX < -30 && (
                <div className="absolute top-4 right-4 text-xs font-mono font-bold text-[#E05A3F] border border-[#E05A3F] px-2.5 py-1 rounded">
                  {currentCard.left.stamp}
                </div>
              )}
              {dragX > 30 && (
                <div className="absolute top-4 left-4 text-xs font-mono font-bold text-[#34D399] border border-[#34D399] px-2.5 py-1 rounded">
                  {currentCard.right.stamp}
                </div>
              )}

              <div className="text-xs text-[#A4B8AC]">
                {currentCard.category} · {currentCard.source}
              </div>

              <p className="text-base sm:text-lg font-medium text-[#F7F3E9] leading-relaxed">
                {currentCard.prompt}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onSwipeDecision('left')}
                  className="text-left rounded-lg bg-[#112E22] border border-[#E5B94C]/25 hover:border-[#E5B94C] px-4 py-3 transition-colors cursor-pointer"
                >
                  <div className="text-xs font-mono text-[#E5B94C]">LEFT · {currentCard.left.stamp}</div>
                  <div className="text-sm font-semibold text-[#F7F3E9] mt-0.5">
                    {currentCard.left.label}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSwipeDecision('right')}
                  className="text-left rounded-lg bg-[#112E22] border border-[#34D399]/30 hover:border-[#34D399] px-4 py-3 transition-colors cursor-pointer"
                >
                  <div className="text-xs font-mono text-[#34D399]">RIGHT · {currentCard.right.stamp}</div>
                  <div className="text-sm font-semibold text-[#F7F3E9] mt-0.5">
                    {currentCard.right.label}
                  </div>
                </button>
              </div>
            </div>
          </section>

          {/* Campus Arcade Strip — 4 Real Playable Mini-Games Above the Fold */}
          <section aria-label="Campus Arcade Mini-Games" className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold text-[#F7F3E9]">Campus Arcade</h2>
              <span className="text-xs text-[#9BB0A3]">
                4 Playable Challenges · Keyboard &amp; Touch
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ARCADE_GAMES.map((game) => {
                const best = student.bestArcadeScores[game.id] ?? 0;
                return (
                  <div
                    key={game.id}
                    className="rounded-xl bg-[#0C261B] border border-[#E5B94C]/20 p-4 flex flex-col justify-between gap-3.5 hover:border-[#E5B94C]/45 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span style={{ color: game.accent }} className="font-medium">
                          {game.rewardHint}
                        </span>
                        <span className="font-mono text-[#9BB0A3] tabular-nums">Best {best}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#F7F3E9]">{game.title}</h3>
                      <p className="text-xs text-[#A4B8AC] leading-relaxed">{game.description}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onLaunchArcade(game.id)}
                      className="w-full py-2 rounded-lg bg-[#133325] border border-[#E5B94C]/30 text-[#F7F3E9] text-sm font-semibold hover:bg-[#E5B94C] hover:text-[#071811] transition-colors cursor-pointer"
                    >
                      {game.ctaLabel}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Weekly Bucket-List Missions + Recent Campus Log */}
        <div className="lg:col-span-5 space-y-6">
          <section
            aria-label="Weekly Lion Missions"
            className="rounded-2xl bg-[#0C261B] border border-[#E5B94C]/20 p-5 space-y-4"
          >
            <div className="flex items-baseline justify-between">
              <h2 className="text-lg font-bold text-[#F7F3E9]">Weekly Bucket-List</h2>
              <span className="text-xs text-[#9BB0A3] tabular-nums">
                Week {student.week} Goals
              </span>
            </div>

            <div className="space-y-3">
              {student.missions.map((m) => {
                const done = m.progress >= m.target;
                const pct = Math.min(100, Math.round((m.progress / m.target) * 100));
                return (
                  <div
                    key={m.id}
                    className="rounded-lg bg-[#071811] border border-[#E5B94C]/15 p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-sm font-medium text-[#F7F3E9]">{m.title}</div>
                      <span className="text-xs font-mono text-[#9BB0A3] tabular-nums shrink-0">
                        {m.progress}/{m.target}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#133325] overflow-hidden">
                      <div
                        className="h-full bg-[#E5B94C] transition-transform duration-300 origin-left"
                        style={{ transform: `scaleX(${Math.max(0.02, pct / 100)})` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#9BB0A3] tabular-nums">
                        Reward: ₦{m.rewardNaira.toLocaleString()} · +{m.rewardHype} Hype
                      </span>
                      {m.claimed ? (
                        <span className="text-[#34D399] font-medium">Claimed</span>
                      ) : done ? (
                        <button
                          type="button"
                          onClick={() => onClaimMission(m.id)}
                          className="px-3 py-1 rounded bg-[#E5B94C] text-[#071811] font-semibold hover:bg-[#F0CA67] transition-colors cursor-pointer"
                        >
                          Claim
                        </button>
                      ) : (
                        <span className="text-[#789083]">In Progress</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section
            aria-label="Recent Campus Activity"
            className="rounded-2xl bg-[#0C261B] border border-[#E5B94C]/20 p-5 space-y-3"
          >
            <h2 className="text-lg font-bold text-[#F7F3E9]">Campus Chronicle</h2>
            <ul className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {student.activityLog.slice(0, 7).map((entry) => (
                <li
                  key={entry.id}
                  className="text-xs border-b border-[#E5B94C]/10 pb-2 last:border-none last:pb-0"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-[#F7F3E9]">{entry.title}</span>
                    <span className="font-mono text-[10px] text-[#789083] shrink-0 tabular-nums">
                      {entry.weekLabel}
                    </span>
                  </div>
                  <p className="text-[#9BB0A3] mt-0.5 leading-snug">{entry.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};
