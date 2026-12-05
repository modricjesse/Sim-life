import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CBT_QUESTIONS,
  FOOD_MENU_ITEMS,
  MiniGameId,
} from '../game/campusCatalog';
import { audioEngine } from '../game/afrobeatsAudio';

interface CampusArcadeStageProps {
  gameId: MiniGameId;
  bestScore: number;
  paused: boolean;
  onComplete: (gameId: MiniGameId, score: number, maxCombo: number) => void;
  onClose: () => void;
}

export const CampusArcadeStage: React.FC<CampusArcadeStageProps> = ({
  gameId,
  bestScore,
  paused,
  onComplete,
  onClose,
}) => {
  const [summary, setSummary] = useState<{ score: number; maxCombo: number; reason: string } | null>(null);
  const [runKey, setRunKey] = useState(0);

  const handleFinish = useCallback((score: number, maxCombo: number, reason: string) => {
    audioEngine.playSfx('win');
    setSummary({ score: Math.round(score), maxCombo: Math.round(maxCombo), reason });
  }, []);

  const titleMap: Record<MiniGameId, string> = {
    cbt_blitz: 'CBT Exam Blitz',
    okpa_rush: 'Okpa & Shawarma Rush',
    afrobeats_drop: 'Afrobeats Rhythm Drop',
    shuttle_dash: 'Campus Shuttle Dash',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={titleMap[gameId]}
      className="fixed inset-0 z-40 bg-[#05120C] flex flex-col"
    >
      {/* Compact Top Arcade Bar */}
      <div className="border-b border-[#E5B94C]/25 bg-[#071811] px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-[#F7F3E9]">{titleMap[gameId]}</h2>
          <p className="text-xs text-[#9BB0A3] tabular-nums">
            Personal Best: {Math.max(bestScore, summary?.score ?? 0)}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg bg-[#102C20] border border-[#E5B94C]/25 text-sm text-[#F7F3E9] hover:bg-[#173D2D] transition-colors cursor-pointer whitespace-nowrap"
        >
          Exit Arcade
        </button>
      </div>

      {/* Playable Stage or Victory Summary */}
      <div className="flex-1 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
        {summary ? (
          <div className="w-full max-w-md rounded-2xl bg-[#0B2219] border border-[#E5B94C]/40 p-6 sm:p-7 space-y-5 shadow-2xl text-center">
            <div className="space-y-1">
              <div className="text-xs font-mono tracking-wider text-[#E5B94C]">ROUND COMPLETE</div>
              <h3 className="text-3xl font-bold text-[#F7F3E9]">{titleMap[gameId]}</h3>
              <p className="text-sm text-[#B4C6BC]">{summary.reason}</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg bg-[#071811] p-3">
                <div className="text-[11px] text-[#9BB0A3]">SCORE</div>
                <div className="text-2xl font-mono font-bold text-[#E5B94C] tabular-nums">
                  {summary.score}
                </div>
              </div>
              <div className="rounded-lg bg-[#071811] p-3">
                <div className="text-[11px] text-[#9BB0A3]">MAX COMBO</div>
                <div className="text-2xl font-mono font-bold text-[#34D399] tabular-nums">
                  {summary.maxCombo}x
                </div>
              </div>
              <div className="rounded-lg bg-[#071811] p-3">
                <div className="text-[11px] text-[#9BB0A3]">BEST</div>
                <div className="text-2xl font-mono font-bold text-[#F7F3E9] tabular-nums">
                  {Math.max(bestScore, summary.score)}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => onComplete(gameId, summary.score, summary.maxCombo)}
                className="flex-1 py-3 rounded-lg bg-[#E5B94C] text-[#071811] font-semibold text-sm hover:bg-[#F0CA67] transition-colors cursor-pointer"
              >
                Claim Campus Rewards
              </button>
              <button
                type="button"
                onClick={() => {
                  setSummary(null);
                  setRunKey((k) => k + 1);
                }}
                className="flex-1 py-3 rounded-lg bg-[#133325] text-[#F7F3E9] font-medium text-sm hover:bg-[#1C4735] transition-colors cursor-pointer"
              >
                Play Again
              </button>
            </div>
          </div>
        ) : gameId === 'cbt_blitz' ? (
          <CbtExamBlitzGame key={runKey} paused={paused} onFinish={handleFinish} />
        ) : gameId === 'okpa_rush' ? (
          <OkpaShawarmaRushGame key={runKey} paused={paused} onFinish={handleFinish} />
        ) : gameId === 'afrobeats_drop' ? (
          <AfrobeatsRhythmDropGame key={runKey} paused={paused} onFinish={handleFinish} />
        ) : (
          <CampusShuttleDashGame key={runKey} paused={paused} onFinish={handleFinish} />
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * MINI-GAME 1: CBT EXAM BLITZ
 * ==========================================================================*/
const CbtExamBlitzGame: React.FC<{
  paused: boolean;
  onFinish: (score: number, maxCombo: number, reason: string) => void;
}> = ({ paused, onFinish }) => {
  const [timeLeft, setTimeLeft] = useState(25);
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lifelineUsed, setLifelineUsed] = useState(false);
  const [hiddenIndices, setHiddenIndices] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<{ text: string; good: boolean } | null>(null);
  const finishedRef = useRef(false);
  const scoreRef = useRef(0);
  const maxComboRef = useRef(0);

  const currentQuestion = CBT_QUESTIONS[qIndex % CBT_QUESTIONS.length];

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (!finishedRef.current) {
            finishedRef.current = true;
            onFinish(scoreRef.current, maxComboRef.current, 'CBT timer expired! Results compiled by Maranatha server.');
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused, onFinish]);

  const handleAnswer = useCallback(
    (optionIdx: number) => {
      if (finishedRef.current || paused || hiddenIndices.includes(optionIdx)) return;
      const correct = optionIdx === currentQuestion.correctIndex;
      if (correct) {
        const nextCombo = combo + 1;
        const points = 100 + Math.min(nextCombo, 6) * 25;
        const nextScore = score + points;
        scoreRef.current = nextScore;
        maxComboRef.current = Math.max(maxComboRef.current, nextCombo);
        setScore(nextScore);
        setCombo(nextCombo);
        setFeedback({ text: `Correct! +${points} pts (${nextCombo}x streak)`, good: true });
        audioEngine.playSfx('perfect');
      } else {
        setCombo(0);
        setFeedback({
          text: `Missed — Answer: ${currentQuestion.options[currentQuestion.correctIndex]}`,
          good: false,
        });
        audioEngine.playSfx('miss');
      }
      setHiddenIndices([]);
      setQIndex((prev) => prev + 1);
    },
    [combo, currentQuestion, hiddenIndices, paused, score],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (paused) return;
      if (e.key >= '1' && e.key <= '4') {
        handleAnswer(Number(e.key) - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleAnswer, paused]);

  const useFiftyFifty = () => {
    if (lifelineUsed) return;
    const wrong = [0, 1, 2, 3].filter((i) => i !== currentQuestion.correctIndex);
    setHiddenIndices(wrong.slice(0, 2));
    setLifelineUsed(true);
    audioEngine.playSfx('tap');
  };

  return (
    <div className="w-full max-w-2xl rounded-2xl bg-[#0B2219] border border-[#E5B94C]/30 p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5B94C]/15 pb-4">
        <div className="flex items-baseline gap-6">
          <div>
            <div className="text-[10px] text-[#9BB0A3] tracking-wider">TIME</div>
            <div className={`text-3xl font-bold hud-numeral ${timeLeft <= 6 ? 'text-[#E05A3F]' : 'text-[#F7F3E9]'}`}>
              {timeLeft}s
            </div>
          </div>
          <div>
            <div className="text-[10px] text-[#9BB0A3] tracking-wider">SCORE</div>
            <div className="text-3xl font-bold text-[#E5B94C] hud-numeral">{score}</div>
          </div>
          <div>
            <div className="text-[10px] text-[#9BB0A3] tracking-wider">STREAK</div>
            <div className="text-3xl font-bold text-[#34D399] hud-numeral">{combo}x</div>
          </div>
        </div>

        <button
          type="button"
          disabled={lifelineUsed}
          onClick={useFiftyFifty}
          className="px-4 py-2 rounded-lg bg-[#133325] border border-[#E5B94C]/30 text-xs font-semibold text-[#E5B94C] hover:bg-[#1B4633] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          {lifelineUsed ? '50/50 Used' : 'Use 50/50 Lifeline'}
        </button>
      </div>

      <div className="space-y-2">
        <div className="text-xs font-mono text-[#E5B94C]">
          {currentQuestion.courseCode} · Question {qIndex + 1}
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-[#F7F3E9] leading-snug">
          {currentQuestion.prompt}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {currentQuestion.options.map((opt, idx) => {
          const isHidden = hiddenIndices.includes(idx);
          return (
            <button
              key={idx}
              type="button"
              disabled={isHidden}
              onClick={() => handleAnswer(idx)}
              className={`text-left rounded-xl p-4 border transition-colors cursor-pointer ${
                isHidden
                  ? 'opacity-20 bg-[#071811] border-transparent cursor-not-allowed'
                  : 'bg-[#071811] border-[#E5B94C]/25 hover:border-[#E5B94C] hover:bg-[#102C20]'
              }`}
            >
              <span className="font-mono text-xs text-[#E5B94C] mr-2">[{idx + 1}]</span>
              <span className="text-sm font-medium text-[#F7F3E9]">{opt}</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-xs min-h-[20px]">
        {feedback ? (
          <span className={feedback.good ? 'text-[#34D399] font-medium' : 'text-[#F87171] font-medium'}>
            {feedback.text}
          </span>
        ) : (
          <span className="text-[#9BB0A3]">Press keys 1–4 or tap an option to answer rapidly.</span>
        )}
        <button
          type="button"
          onClick={() => {
            if (!finishedRef.current) {
              finishedRef.current = true;
              onFinish(scoreRef.current, maxComboRef.current, 'Submitted CBT script early!');
            }
          }}
          className="text-[#9BB0A3] hover:text-[#F7F3E9] underline cursor-pointer"
        >
          Finish Early
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
 * MINI-GAME 2: OKPA & SHAWARMA RUSH
 * ==========================================================================*/
interface CustomerOrder {
  uid: number;
  customerName: string;
  itemId: string;
  patience: number; // 0..100
}

const CUSTOMER_NAMES = ['Chika (100L)', 'Emeka (SUG)', 'Ngozi (Law)', 'Tunde (Med)', 'Uche (Eng)', 'Ada (CS)'];

const OkpaShawarmaRushGame: React.FC<{
  paused: boolean;
  onFinish: (score: number, maxCombo: number, reason: string) => void;
}> = ({ paused, onFinish }) => {
  const uidRef = useRef(1);
  const makeOrder = (): CustomerOrder => {
    const item = FOOD_MENU_ITEMS[Math.floor(Math.random() * FOOD_MENU_ITEMS.length)];
    const customerName = CUSTOMER_NAMES[Math.floor(Math.random() * CUSTOMER_NAMES.length)];
    uidRef.current += 1;
    return { uid: uidRef.current, customerName, itemId: item.id, patience: 100 };
  };

  const [timeLeft, setTimeLeft] = useState(28);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [served, setServed] = useState(0);
  const [orders, setOrders] = useState<CustomerOrder[]>(() => [makeOrder(), makeOrder(), makeOrder()]);
  const [statusMsg, setStatusMsg] = useState('Tap the matching food button to serve the front order!');

  const scoreRef = useRef(0);
  const maxComboRef = useRef(0);
  const finishedRef = useRef(false);

  useEffect(() => {
    if (paused) return;
    const tick = window.setInterval(() => {
      setOrders((prev) =>
        prev.map((o) => {
          const nextP = o.patience - 3.2;
          if (nextP <= 0) {
            setCombo(0);
            setStatusMsg(`${o.customerName} left the SUB queue!`);
            audioEngine.playSfx('miss');
            return makeOrder();
          }
          return { ...o, patience: nextP };
        }),
      );
    }, 250);

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (!finishedRef.current) {
            finishedRef.current = true;
            onFinish(scoreRef.current, maxComboRef.current, 'Lunch rush wrapped up at SUB Pavilion!');
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      window.clearInterval(tick);
      window.clearInterval(timer);
    };
  }, [paused, onFinish]);

  const handleServeItem = (itemId: string) => {
    if (paused || finishedRef.current) return;
    const matchIndex = orders.findIndex((o) => o.itemId === itemId);
    if (matchIndex >= 0) {
      const matched = orders[matchIndex];
      const nextCombo = combo + 1;
      const pts = 70 + Math.round(matched.patience * 0.5) + Math.min(nextCombo, 8) * 15;
      scoreRef.current += pts;
      maxComboRef.current = Math.max(maxComboRef.current, nextCombo);
      setScore(scoreRef.current);
      setCombo(nextCombo);
      setServed((s) => s + 1);
      setStatusMsg(`Served ${matched.customerName}! +${pts} pts (${nextCombo}x)`);
      audioEngine.playSfx('coin');
      setOrders((prev) => prev.map((o, idx) => (idx === matchIndex ? makeOrder() : o)));
    } else {
      setCombo(0);
      setStatusMsg('Nobody ordered that right now! Check the queue.');
      audioEngine.playSfx('miss');
    }
  };

  return (
    <div className="w-full max-w-2xl rounded-2xl bg-[#0B2219] border border-[#E5B94C]/30 p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5B94C]/15 pb-4">
        <div className="flex items-baseline gap-6">
          <div>
            <div className="text-[10px] text-[#9BB0A3] tracking-wider">RUSH TIME</div>
            <div className={`text-3xl font-bold hud-numeral ${timeLeft <= 6 ? 'text-[#E05A3F]' : 'text-[#F7F3E9]'}`}>
              {timeLeft}s
            </div>
          </div>
          <div>
            <div className="text-[10px] text-[#9BB0A3] tracking-wider">SCORE</div>
            <div className="text-3xl font-bold text-[#E5B94C] hud-numeral">{score}</div>
          </div>
          <div>
            <div className="text-[10px] text-[#9BB0A3] tracking-wider">SERVED</div>
            <div className="text-3xl font-bold text-[#34D399] hud-numeral">{served}</div>
          </div>
        </div>
        <div className="text-xs font-mono text-[#E5B94C] tabular-nums">Combo {combo}x</div>
      </div>

      {/* Live Customer Orders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {orders.map((order) => {
          const food = FOOD_MENU_ITEMS.find((f) => f.id === order.itemId) ?? FOOD_MENU_ITEMS[0];
          return (
            <div
              key={order.uid}
              className="rounded-xl bg-[#071811] border border-[#E5B94C]/25 p-4 space-y-2.5"
            >
              <div className="text-xs text-[#9BB0A3]">{order.customerName}</div>
              <div className="text-lg font-bold text-[#F7F3E9]">{food.name}</div>
              <div className="text-xs font-mono text-[#E5B94C] tabular-nums">
                ₦{food.price.toLocaleString()}
              </div>
              <div className="h-2 rounded-full bg-[#133325] overflow-hidden">
                <div
                  className="h-full origin-left transition-transform duration-150"
                  style={{
                    backgroundColor: order.patience < 30 ? '#E05A3F' : food.prepColor,
                    transform: `scaleX(${Math.max(0.02, order.patience / 100)})`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Kitchen Serve Controls */}
      <div className="space-y-2">
        <div className="text-xs text-[#A4B8AC]">Tap to dish out immediately:</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {FOOD_MENU_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleServeItem(item.id)}
              className="py-3.5 px-3 rounded-xl bg-[#133325] border border-[#E5B94C]/30 hover:bg-[#E5B94C] hover:text-[#071811] text-[#F7F3E9] font-semibold text-sm transition-colors cursor-pointer"
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="text-xs text-[#C7D6CD] text-center">{statusMsg}</div>
    </div>
  );
};

/* ============================================================================
 * MINI-GAME 3: AFROBEATS RHYTHM DROP (60FPS CANVAS + WEB AUDIO)
 * ==========================================================================*/
interface RhythmNote {
  lane: number;
  y: number;
  hit: boolean;
}

interface PooledParticle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

const LANE_KEYS = ['D / 1', 'F / 2', 'J / 3', 'K / 4'];
const LANE_COLORS = ['#E5B94C', '#34D399', '#38BDF8', '#E05A3F'];

const AfrobeatsRhythmDropGame: React.FC<{
  paused: boolean;
  onFinish: (score: number, maxCombo: number, reason: string) => void;
}> = ({ paused, onFinish }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const [hud, setHud] = useState({ score: 0, combo: 0, timeLeft: 26, judgment: 'HIT THE BEAT' });

  const stateRef = useRef({
    notes: [] as RhythmNote[],
    particles: Array.from({ length: 48 }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      color: '#E5B94C',
    })) as PooledParticle[],
    pCursor: 0,
    laneFlash: [0, 0, 0, 0],
    spawnTimer: 0.4,
    timeLeft: 26,
    score: 0,
    combo: 0,
    maxCombo: 0,
    judgment: 'HIT THE BEAT',
    finished: false,
    beatIndex: 0,
  });

  const emitParticles = (x: number, y: number, color: string, count: number) => {
    const st = stateRef.current;
    for (let i = 0; i < count; i++) {
      const p = st.particles[st.pCursor];
      st.pCursor = (st.pCursor + 1) % st.particles.length;
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const speed = 75 + Math.random() * 140;
      p.active = true;
      p.x = x;
      p.y = y;
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed - 40;
      p.life = 0.42;
      p.color = color;
    }
  };

  const triggerLane = useCallback((lane: number) => {
    if (pausedRef.current || stateRef.current.finished) return;
    const st = stateRef.current;
    st.laneFlash[lane] = 0.16;

    const hitY = 345;
    let bestIdx = -1;
    let bestDist = 999;

    for (let i = 0; i < st.notes.length; i++) {
      const n = st.notes[i];
      if (!n.hit && n.lane === lane) {
        const dist = Math.abs(n.y - hitY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
    }

    const laneX = 65 + lane * 110;
    if (bestIdx >= 0 && bestDist <= 58) {
      st.notes[bestIdx].hit = true;
      const isPerfect = bestDist <= 26;
      st.combo += 1;
      st.maxCombo = Math.max(st.maxCombo, st.combo);
      const pts = (isPerfect ? 100 : 60) + Math.min(st.combo, 10) * 10;
      st.score += pts;
      st.judgment = isPerfect ? `PERFECT! +${pts}` : `GOOD +${pts}`;
      audioEngine.playLaneNote(lane);
      emitParticles(laneX, hitY, LANE_COLORS[lane], isPerfect ? 14 : 8);
    } else {
      st.combo = 0;
      st.judgment = 'MISS';
      audioEngine.playSfx('miss');
    }
    setHud({
      score: st.score,
      combo: st.combo,
      timeLeft: Math.ceil(st.timeLeft),
      judgment: st.judgment,
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const k = e.key.toLowerCase();
      if (k === 'd' || k === '1') triggerLane(0);
      else if (k === 'f' || k === '2') triggerLane(1);
      else if (k === 'j' || k === '3') triggerLane(2);
      else if (k === 'k' || k === '4') triggerLane(3);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerLane]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();
    let lastSec = 26;

    const loop = (now: number) => {
      const rawDt = (now - lastTs) / 1000;
      lastTs = now;
      const dt = Math.min(rawDt, 0.05);
      const st = stateRef.current;

      if (!pausedRef.current && !st.finished) {
        st.timeLeft = Math.max(0, st.timeLeft - dt);
        if (Math.ceil(st.timeLeft) !== lastSec) {
          lastSec = Math.ceil(st.timeLeft);
          setHud({
            score: st.score,
            combo: st.combo,
            timeLeft: lastSec,
            judgment: st.judgment,
          });
        }

        if (st.timeLeft <= 0) {
          st.finished = true;
          onFinish(st.score, st.maxCombo, 'Crowd went wild at Freedom Square Afrobeats Night!');
        }

        // Spawn notes on steady Afrobeats groove
        st.spawnTimer -= dt;
        if (st.spawnTimer <= 0 && st.timeLeft > 1.4) {
          const pattern = [0, 2, 1, 3, 2, 0, 3, 1];
          const lane = pattern[st.beatIndex % pattern.length];
          st.beatIndex += 1;
          st.notes.push({ lane, y: -24, hit: false });
          st.spawnTimer = Math.max(0.36, 0.54 - (26 - st.timeLeft) * 0.005);
        }

        const speed = 250 + (26 - st.timeLeft) * 4;
        for (const n of st.notes) {
          if (!n.hit) {
            n.y += speed * dt;
            if (n.y > 410) {
              n.hit = true;
              st.combo = 0;
            }
          }
        }
        st.notes = st.notes.filter((n) => !n.hit && n.y <= 420);

        for (let i = 0; i < 4; i++) {
          st.laneFlash[i] = Math.max(0, st.laneFlash[i] - dt);
        }

        for (const p of st.particles) {
          if (!p.active) continue;
          p.life -= dt;
          if (p.life <= 0) {
            p.active = false;
            continue;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 320 * dt;
        }
      }

      // Render Canvas
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#071811';
      ctx.fillRect(0, 0, w, h);

      // Lanes
      for (let i = 0; i < 4; i++) {
        const lx = 10 + i * 110;
        ctx.fillStyle = st.laneFlash[i] > 0 ? 'rgba(229, 185, 76, 0.16)' : '#0B2219';
        ctx.fillRect(lx, 0, 102, h);
        ctx.strokeStyle = 'rgba(229, 185, 76, 0.15)';
        ctx.strokeRect(lx, 0, 102, h);

        // Hit receptor ring
        ctx.beginPath();
        ctx.arc(lx + 51, 345, 24, 0, Math.PI * 2);
        ctx.strokeStyle = LANE_COLORS[i];
        ctx.lineWidth = st.laneFlash[i] > 0 ? 4.5 : 2.5;
        ctx.stroke();
      }

      // Hit line
      ctx.strokeStyle = 'rgba(247, 243, 233, 0.32)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(10, 345);
      ctx.lineTo(w - 10, 345);
      ctx.stroke();

      // Falling Afrobeats discs
      for (const n of st.notes) {
        const cx = 61 + n.lane * 110;
        ctx.beginPath();
        ctx.arc(cx, n.y, 20, 0, Math.PI * 2);
        ctx.fillStyle = LANE_COLORS[n.lane];
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, n.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#071811';
        ctx.fill();
      }

      // Pooled particles
      for (const p of st.particles) {
        if (!p.active) continue;
        ctx.globalAlpha = Math.max(0, p.life / 0.42);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [onFinish]);

  return (
    <div className="w-full max-w-lg rounded-2xl bg-[#0B2219] border border-[#E5B94C]/30 p-5 space-y-4">
      <div className="flex items-baseline justify-between">
        <div>
          <div className="text-[10px] text-[#9BB0A3]">SCORE</div>
          <div className="text-2xl font-bold text-[#E5B94C] hud-numeral">{hud.score}</div>
        </div>
        <div className="text-center">
          <div className="text-xs font-mono font-bold text-[#34D399]">{hud.judgment}</div>
          <div className="text-xs font-mono text-[#9BB0A3] tabular-nums">Combo {hud.combo}x</div>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-[#9BB0A3]">TIME</div>
          <div className="text-2xl font-bold text-[#F7F3E9] hud-numeral">{hud.timeLeft}s</div>
        </div>
      </div>

      <div className="flex justify-center">
        <canvas
          ref={canvasRef}
          width={452}
          height={400}
          data-testid="afrobeats-canvas"
          className="w-full max-w-[452px] rounded-xl border border-[#E5B94C]/25"
        />
      </div>

      <div className="grid grid-cols-4 gap-2">
        {LANE_KEYS.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => triggerLane(idx)}
            className="py-3 rounded-lg bg-[#133325] border border-[#E5B94C]/30 text-xs font-mono font-bold text-[#F7F3E9] active:scale-95 hover:bg-[#1C4735] transition-transform cursor-pointer"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
 * MINI-GAME 4: CAMPUS SHUTTLE DASH (60FPS 3-LANE CANVAS RUNNER)
 * ==========================================================================*/
type RoadEntityKind = 'shuttle' | 'keke_swerve' | 'porter' | 'okpa_pickup' | 'note_pickup';

interface RoadEntity {
  kind: RoadEntityKind;
  lane: number;
  x: number;
  y: number;
  speed: number;
  swerved?: boolean;
  hit?: boolean;
}

const LANE_X = [90, 210, 330];

const CampusShuttleDashGame: React.FC<{
  paused: boolean;
  onFinish: (score: number, maxCombo: number, reason: string) => void;
}> = ({ paused, onFinish }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const [hud, setHud] = useState({ score: 0, hearts: 3, timeLeft: 26, streak: 0 });

  const stateRef = useRef({
    lane: 1,
    playerX: LANE_X[1],
    hearts: 3,
    invuln: 0,
    hitstop: 0,
    shake: 0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    timeLeft: 26,
    elapsed: 0,
    roadOffset: 0,
    spawnTimer: 1.35, // Safe opening so game survives first seconds without input
    entities: [] as RoadEntity[],
    particles: Array.from({ length: 40 }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      color: '#E5B94C',
    })) as PooledParticle[],
    pCursor: 0,
    finished: false,
  });

  const emitBurst = (x: number, y: number, color: string, count: number) => {
    const st = stateRef.current;
    for (let i = 0; i < count; i++) {
      const p = st.particles[st.pCursor];
      st.pCursor = (st.pCursor + 1) % st.particles.length;
      const angle = (Math.PI * 2 * i) / count;
      const spd = 70 + Math.random() * 120;
      p.active = true;
      p.x = x;
      p.y = y;
      p.vx = Math.cos(angle) * spd;
      p.vy = Math.sin(angle) * spd;
      p.life = 0.38;
      p.color = color;
    }
  };

  const moveLane = useCallback((dir: -1 | 1) => {
    if (pausedRef.current || stateRef.current.finished) return;
    const st = stateRef.current;
    const next = Math.max(0, Math.min(2, st.lane + dir));
    if (next !== st.lane) {
      st.lane = next;
      audioEngine.playSfx('tap');
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        moveLane(-1);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        moveLane(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [moveLane]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();
    let hudTimer = 0;

    const loop = (now: number) => {
      const rawDt = (now - lastTs) / 1000;
      lastTs = now;
      const dt = Math.min(rawDt, 0.05);
      const st = stateRef.current;

      if (!pausedRef.current && !st.finished) {
        st.shake = Math.max(0, st.shake - dt * 2.8);
        if (st.hitstop > 0) {
          st.hitstop = Math.max(0, st.hitstop - dt);
        } else {
          st.elapsed += dt;
          st.timeLeft = Math.max(0, st.timeLeft - dt);
          st.invuln = Math.max(0, st.invuln - dt);
          st.roadOffset = (st.roadOffset + (230 + st.elapsed * 5) * dt) % 48;
          st.score += dt * 14;

          // Smooth lane slide
          const targetX = LANE_X[st.lane];
          st.playerX += (targetX - st.playerX) * Math.min(1, dt * 16);

          // Spawn hazards & pickups with progressive ramp
          st.spawnTimer -= dt;
          if (st.spawnTimer <= 0 && st.timeLeft > 1.2) {
            // Keep first 3.5s friendly: spawn in side lanes first so idle center lane survives opening
            const lane =
              st.elapsed < 3.5
                ? Math.random() < 0.5
                  ? 0
                  : 2
                : Math.floor(Math.random() * 3);
            const roll = Math.random();
            let kind: RoadEntityKind = 'shuttle';
            if (roll < 0.34) kind = 'okpa_pickup';
            else if (roll < 0.5) kind = 'note_pickup';
            else if (roll < 0.72) kind = 'shuttle';
            else if (roll < 0.88) kind = 'keke_swerve';
            else kind = 'porter';

            const baseSpeed = 205 + st.elapsed * 6.5;
            st.entities.push({
              kind,
              lane,
              x: LANE_X[lane],
              y: -38,
              speed: kind === 'shuttle' ? baseSpeed * 1.15 : kind === 'porter' ? baseSpeed * 0.88 : baseSpeed,
            });
            st.spawnTimer = Math.max(0.42, 0.92 - st.elapsed * 0.018);
          }

          const playerY = 336;
          for (const ent of st.entities) {
            ent.y += ent.speed * dt;
            // Distinct behavior: Keke swerves one lane mid-road with visible telegraph
            if (ent.kind === 'keke_swerve' && !ent.swerved && ent.y > 145) {
              ent.swerved = true;
              ent.lane = ent.lane === 1 ? (Math.random() < 0.5 ? 0 : 2) : 1;
            }
            ent.x += (LANE_X[ent.lane] - ent.x) * Math.min(1, dt * 8);

            if (!ent.hit && Math.abs(ent.x - st.playerX) < 34 && Math.abs(ent.y - playerY) < 34) {
              ent.hit = true;
              if (ent.kind === 'okpa_pickup' || ent.kind === 'note_pickup') {
                st.streak += 1;
                st.maxStreak = Math.max(st.maxStreak, st.streak);
                const bonus = ent.kind === 'note_pickup' ? 95 : 65;
                st.score += bonus + st.streak * 10;
                emitBurst(ent.x, ent.y, '#E5B94C', 10);
                audioEngine.playSfx('coin');
              } else if (st.invuln <= 0) {
                st.hearts -= 1;
                st.streak = 0;
                st.invuln = 1.1;
                st.hitstop = 0.06;
                st.shake = 0.75;
                emitBurst(st.playerX, playerY, '#E05A3F', 16);
                audioEngine.playSfx('hit');
                if (st.hearts <= 0) {
                  st.finished = true;
                  onFinish(st.score, st.maxStreak, 'Clipped by campus rush-hour traffic near Odim Gate!');
                }
              }
            }
          }
          st.entities = st.entities.filter((e) => !e.hit && e.y < 440);

          if (st.timeLeft <= 0 && !st.finished) {
            st.finished = true;
            onFinish(st.score + 120, st.maxStreak, 'Made it to 8 AM lecture at Ekpo Ref right on time!');
          }
        }

        for (const p of st.particles) {
          if (!p.active) continue;
          p.life -= dt;
          if (p.life <= 0) {
            p.active = false;
            continue;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        }

        hudTimer += dt;
        if (hudTimer >= 0.12) {
          hudTimer = 0;
          setHud({
            score: Math.round(st.score),
            hearts: st.hearts,
            timeLeft: Math.ceil(st.timeLeft),
            streak: st.streak,
          });
        }
      }

      // Draw Nsukka Road Canvas
      const w = canvas.width;
      const h = canvas.height;
      ctx.save();
      if (st.shake > 0) {
        const mag = st.shake * st.shake * 10;
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
      }

      // Laterite shoulders + asphalt road
      ctx.fillStyle = '#3B2318';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#14231C';
      ctx.fillRect(30, 0, w - 60, h);

      // Dashed lane dividers
      ctx.strokeStyle = 'rgba(229, 185, 76, 0.35)';
      ctx.lineWidth = 3;
      ctx.setLineDash([22, 26]);
      ctx.lineDashOffset = -st.roadOffset;
      ctx.beginPath();
      ctx.moveTo(150, 0);
      ctx.lineTo(150, h);
      ctx.moveTo(270, 0);
      ctx.lineTo(270, h);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Entities
      for (const ent of st.entities) {
        if (ent.kind === 'okpa_pickup' || ent.kind === 'note_pickup') {
          ctx.beginPath();
          ctx.arc(ent.x, ent.y, 15, 0, Math.PI * 2);
          ctx.fillStyle = ent.kind === 'note_pickup' ? '#34D399' : '#E5B94C';
          ctx.fill();
          ctx.fillStyle = '#071811';
          ctx.font = '700 11px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(ent.kind === 'note_pickup' ? 'A+' : 'OKP', ent.x, ent.y + 4);
        } else if (ent.kind === 'shuttle') {
          ctx.fillStyle = '#E05A3F';
          ctx.fillRect(ent.x - 24, ent.y - 30, 48, 60);
          ctx.fillStyle = '#F7F3E9';
          ctx.fillRect(ent.x - 18, ent.y - 22, 36, 14);
          ctx.fillStyle = '#071811';
          ctx.font = '700 9px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('BUS', ent.x, ent.y + 14);
        } else if (ent.kind === 'keke_swerve') {
          // Telegraph yellow highlight before swerve
          ctx.fillStyle = '#F59E0B';
          ctx.fillRect(ent.x - 20, ent.y - 22, 40, 44);
          ctx.fillStyle = '#071811';
          ctx.font = '700 9px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('KEKE', ent.x, ent.y + 4);
        } else {
          ctx.fillStyle = '#9333EA';
          ctx.beginPath();
          ctx.arc(ent.x, ent.y, 19, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#F7F3E9';
          ctx.font = '700 9px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('STOP', ent.x, ent.y + 3);
        }
      }

      // Draw Player Lion Runner
      const blink = st.invuln > 0 && Math.floor(st.invuln * 16) % 2 === 0;
      if (!blink) {
        ctx.fillStyle = '#E5B94C';
        ctx.beginPath();
        ctx.arc(st.playerX, 336, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F7F3E9';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = '#071811';
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('YOU', st.playerX, 340);
      }

      // Particles
      for (const p of st.particles) {
        if (!p.active) continue;
        ctx.globalAlpha = Math.max(0, p.life / 0.38);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [onFinish]);

  return (
    <div className="w-full max-w-md rounded-2xl bg-[#0B2219] border border-[#E5B94C]/30 p-5 space-y-4">
      <div className="flex items-baseline justify-between">
        <div>
          <div className="text-[10px] text-[#9BB0A3]">SCORE</div>
          <div className="text-2xl font-bold text-[#E5B94C] hud-numeral">{hud.score}</div>
        </div>
        <div className="text-center">
          <div className="text-[10px] text-[#9BB0A3]">STAMINA PIPS</div>
          <div className="flex items-center justify-center gap-1.5 mt-1" aria-label={`Stamina ${hud.hearts} of 3`}>
            {[0, 1, 2].map((idx) => (
              <span
                key={idx}
                className={`w-4 h-4 rounded-sm border ${
                  idx < hud.hearts
                    ? 'bg-[#34D399] border-[#F7F3E9]'
                    : 'bg-[#071811] border-[#34D399]/35'
                }`}
              />
            ))}
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-[#9BB0A3]">ETA</div>
          <div className="text-2xl font-bold text-[#F7F3E9] hud-numeral">{hud.timeLeft}s</div>
        </div>
      </div>

      <div className="flex justify-center">
        <canvas
          ref={canvasRef}
          width={420}
          height={400}
          data-testid="shuttle-dash-canvas"
          className="w-full max-w-[420px] rounded-xl border border-[#E5B94C]/25"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => moveLane(-1)}
          className="py-3 rounded-lg bg-[#133325] border border-[#E5B94C]/30 text-sm font-semibold text-[#F7F3E9] hover:bg-[#1C4735] cursor-pointer"
        >
          Move Left (A / ←)
        </button>
        <button
          type="button"
          onClick={() => moveLane(1)}
          className="py-3 rounded-lg bg-[#133325] border border-[#E5B94C]/30 text-sm font-semibold text-[#F7F3E9] hover:bg-[#1C4735] cursor-pointer"
        >
          Move Right (D / →)
        </button>
      </div>
    </div>
  );
};
