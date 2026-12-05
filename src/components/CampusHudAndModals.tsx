import React, { useEffect, useRef, useState } from 'react';
import { LUCKY_WHEEL_WEDGES, StatDelta, WEATHERS } from '../game/campusCatalog';
import { StudentState, WEEKS_PER_SEMESTER, formatWeekLabel } from '../game/lionDenEngine';
import { audioEngine } from '../game/afrobeatsAudio';

export interface ToastCelebration {
  id: number;
  headline: string;
  detail: string;
  delta: StatDelta;
  isError?: boolean;
}

interface TopHudBarProps {
  student: StudentState;
  muted: boolean;
  onToggleMute: () => void;
  onPause: () => void;
}

export const TopHudBar: React.FC<TopHudBarProps> = ({
  student,
  muted,
  onToggleMute,
  onPause,
}) => {
  const weather = WEATHERS[student.weatherId];
  const lowEnergy = student.energy <= 20;
  const lowSanity = student.sanity <= 20;

  return (
    <div className="sticky top-0 z-30 bg-[#071811] border-b border-[#E5B94C]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Student Identity & Semester Progress */}
        <div className="flex items-center gap-3 min-w-0">
          <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" aria-hidden="true">
            <path
              d="M4 3 L24 3 L24 16 C24 22 14 26 14 26 C14 26 4 22 4 16 Z"
              fill="#102C20"
              stroke="#E5B94C"
              strokeWidth="1.8"
            />
            <path d="M9 11 L11.5 8 L14 10.5 L16.5 8 L19 11 L18 14 L10 14 Z" fill="#E5B94C" />
            <circle cx="14" cy="18.5" r="2.2" fill="#F7F3E9" />
          </svg>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[#F7F3E9] truncate">
              {student.name}
            </div>
            <div className="text-xs text-[#9BB0A3] tabular-nums whitespace-nowrap">
              {formatWeekLabel(student)} / W{WEEKS_PER_SEMESTER} · {weather.name}
            </div>
          </div>
        </div>

        {/* Live Mechanics-Backed Vital Readouts */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <VitalBar
            label="ENERGY"
            value={student.energy}
            danger={lowEnergy}
            barColor={lowEnergy ? '#E05A3F' : '#34D399'}
          />
          <VitalBar
            label="SANITY"
            value={student.sanity}
            danger={lowSanity}
            barColor={lowSanity ? '#E05A3F' : '#38BDF8'}
          />
          <VitalBar label="HYPE" value={student.hype} danger={false} barColor="#E5B94C" />

          <div className="flex items-baseline gap-4 pl-2 border-l border-[#E5B94C]/20">
            <div>
              <div className="text-[10px] tracking-wider text-[#9BB0A3] font-medium">CGPA</div>
              <div className="text-base sm:text-lg font-bold text-[#F7F3E9] hud-numeral leading-tight">
                {student.cgpa.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-[10px] tracking-wider text-[#9BB0A3] font-medium">WALLET</div>
              <div className="text-base sm:text-lg font-bold text-[#E5B94C] hud-numeral leading-tight">
                ₦{Math.round(student.naira).toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Utility Icon Buttons (Mute [M], Pause [P]) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            tabIndex={-1}
            aria-label={muted ? 'Unmute Audio [M]' : 'Mute Audio [M]'}
            title={muted ? 'Unmute Audio [M]' : 'Mute Audio [M]'}
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleMute();
            }}
            className="w-9 h-9 rounded-lg bg-[#102C20] border border-[#E5B94C]/25 flex items-center justify-center text-[#F7F3E9] hover:bg-[#173D2D] transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              {muted ? (
                <path d="M22 9l-6 6M16 9l6 6" />
              ) : (
                <>
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </>
              )}
            </svg>
          </button>

          <button
            type="button"
            tabIndex={-1}
            aria-label="Pause Game [P]"
            title="Pause Game [P]"
            onClick={(e) => {
              e.currentTarget.blur();
              onPause();
            }}
            className="w-9 h-9 rounded-lg bg-[#102C20] border border-[#E5B94C]/25 flex items-center justify-center text-[#F7F3E9] hover:bg-[#173D2D] transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

const VitalBar: React.FC<{
  label: string;
  value: number;
  danger: boolean;
  barColor: string;
}> = ({ label, value, danger, barColor }) => {
  const rounded = Math.round(value);
  return (
    <div className="w-20 sm:w-24">
      <div className="flex items-baseline justify-between text-[10px] leading-none mb-1">
        <span className={danger ? 'text-[#F87171] font-semibold' : 'text-[#9BB0A3] font-medium'}>
          {label}
        </span>
        <span className="font-mono font-semibold text-[#F7F3E9] tabular-nums text-xs">
          {rounded}
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-[#133325] overflow-hidden">
        <div
          className="h-full rounded-full transition-transform duration-300 origin-left"
          style={{
            backgroundColor: barColor,
            transform: `scaleX(${Math.max(0.02, Math.min(1, rounded / 100))})`,
          }}
        />
      </div>
    </div>
  );
};

export function formatDeltaSegments(delta: StatDelta): { text: string; positive: boolean }[] {
  const parts: { text: string; positive: boolean }[] = [];
  if (delta.naira) {
    parts.push({
      text: `${delta.naira > 0 ? '+' : '-'}₦${Math.abs(delta.naira).toLocaleString()}`,
      positive: delta.naira > 0,
    });
  }
  if (delta.cgpa) {
    parts.push({
      text: `${delta.cgpa > 0 ? '+' : ''}${delta.cgpa.toFixed(2)} CGPA`,
      positive: delta.cgpa > 0,
    });
  }
  if (delta.academics) {
    parts.push({
      text: `${delta.academics > 0 ? '+' : ''}${delta.academics} Study`,
      positive: delta.academics > 0,
    });
  }
  if (delta.hype) {
    parts.push({
      text: `${delta.hype > 0 ? '+' : ''}${delta.hype} Hype`,
      positive: delta.hype > 0,
    });
  }
  if (delta.energy) {
    parts.push({
      text: `${delta.energy > 0 ? '+' : ''}${delta.energy} Energy`,
      positive: delta.energy > 0,
    });
  }
  if (delta.sanity) {
    parts.push({
      text: `${delta.sanity > 0 ? '+' : ''}${delta.sanity} Sanity`,
      positive: delta.sanity > 0,
    });
  }
  if (delta.sugVotes) {
    parts.push({
      text: `${delta.sugVotes > 0 ? '+' : ''}${delta.sugVotes} Votes`,
      positive: delta.sugVotes > 0,
    });
  }
  return parts;
}

export const StatCelebrationToast: React.FC<{ celebration: ToastCelebration | null }> = ({
  celebration,
}) => {
  if (!celebration) return null;
  const segments = formatDeltaSegments(celebration.delta);

  return (
    <div
      key={celebration.id}
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-40 max-w-sm pointer-events-none animate-float-delta"
    >
      <div
        className={`rounded-xl px-4 py-3 border shadow-2xl ${
          celebration.isError
            ? 'bg-[#2A1210] border-[#E05A3F]/60 text-[#FDE8E4]'
            : 'bg-[#0F2C1F] border-[#E5B94C]/50 text-[#F7F3E9]'
        }`}
      >
        <div className="text-sm font-semibold">{celebration.headline}</div>
        <div className="text-xs text-[#C2D2C8] mt-0.5 leading-snug">{celebration.detail}</div>
        {segments.length > 0 && (
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono font-semibold tabular-nums">
            {segments.map((seg, i) => (
              <span key={i} className={seg.positive ? 'text-[#E5B94C]' : 'text-[#F87171]'}>
                {seg.text}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

interface OdimLuckyWheelModalProps {
  canSpin: boolean;
  onSpinComplete: (wedgeIndex: number) => void;
  onClose: () => void;
}

export const OdimLuckyWheelModal: React.FC<OdimLuckyWheelModalProps> = ({
  canSpin,
  onSpinComplete,
  onClose,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [landedIndex, setLandedIndex] = useState<number | null>(null);
  const angleRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const drawWheel = (rot: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.44;
    const count = LUCKY_WHEEL_WEDGES.length;
    const slice = (Math.PI * 2) / count;

    ctx.clearRect(0, 0, size, size);

    // Outer brass rim
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 7, 0, Math.PI * 2);
    ctx.fillStyle = '#E5B94C';
    ctx.fill();

    for (let i = 0; i < count; i++) {
      const start = rot + i * slice;
      const end = start + slice;
      const wedge = LUCKY_WHEEL_WEDGES[i];

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, start, end);
      ctx.closePath();
      ctx.fillStyle = wedge.color;
      ctx.fill();
      ctx.strokeStyle = '#071811';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + slice / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#F7F3E9';
      ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(wedge.shortLabel, radius - 14, 4);
      ctx.restore();
    }

    // Center hub
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.fillStyle = '#071811';
    ctx.fill();
    ctx.strokeStyle = '#E5B94C';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#E5B94C';
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('ODIM', cx, cy + 4);

    // Top pointer triangle
    ctx.beginPath();
    ctx.moveTo(cx, cy - radius - 14);
    ctx.lineTo(cx - 11, cy - radius + 6);
    ctx.lineTo(cx + 11, cy - radius + 6);
    ctx.closePath();
    ctx.fillStyle = '#F7F3E9';
    ctx.fill();
    ctx.strokeStyle = '#071811';
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  useEffect(() => {
    drawWheel(angleRef.current);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleSpin = () => {
    if (!canSpin || spinning) return;
    setSpinning(true);
    setLandedIndex(null);

    const targetWedge = Math.floor(Math.random() * LUCKY_WHEEL_WEDGES.length);
    const slice = (Math.PI * 2) / LUCKY_WHEEL_WEDGES.length;
    // Pointer sits at -Math.PI / 2 (12 o'clock)
    const targetCenter = -Math.PI / 2 - (targetWedge + 0.5) * slice;
    const extraSpins = Math.PI * 2 * 5;
    const startAngle = angleRef.current;
    const finalAngle = targetCenter + extraSpins + Math.ceil((startAngle - targetCenter) / (Math.PI * 2)) * Math.PI * 2;
    const duration = 2600;
    const startTime = performance.now();
    let lastTickBucket = -1;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3.4);
      const cur = startAngle + (finalAngle - startAngle) * eased;
      angleRef.current = cur;
      drawWheel(cur);

      const bucket = Math.floor(cur / slice);
      if (bucket !== lastTickBucket) {
        lastTickBucket = bucket;
        audioEngine.playSfx('tick');
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setSpinning(false);
        setLandedIndex(targetWedge);
        audioEngine.playSfx('win');
        onSpinComplete(targetWedge);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const landedWedge = landedIndex !== null ? LUCKY_WHEEL_WEDGES[landedIndex] : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Odim Lucky Hustle Spin Wheel"
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#0B2219] border border-[#E5B94C]/35 p-6 space-y-5 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#F7F3E9]">Odim Lucky Hustle Wheel</h2>
            <p className="text-xs text-[#9BB0A3] mt-1">
              One free weekly spin · Jackpots, Hot Okpa, Viral Hype, or NEPA pranks.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Lucky Wheel"
            className="text-sm text-[#9BB0A3] hover:text-[#F7F3E9] px-2 py-1 cursor-pointer"
          >
            Close
          </button>
        </div>

        <div className="flex justify-center">
          <canvas
            ref={canvasRef}
            width={296}
            height={296}
            data-testid="lucky-wheel-canvas"
            className="max-w-full h-auto"
          />
        </div>

        {landedWedge ? (
          <div className="rounded-xl bg-[#113124] border border-[#E5B94C]/35 p-4 text-center space-y-1">
            <div className="text-base font-bold text-[#E5B94C]">{landedWedge.label}</div>
            <p className="text-xs text-[#D6E3DB]">{landedWedge.outcomeText}</p>
          </div>
        ) : null}

        <div className="flex items-center justify-end gap-3">
          {landedWedge ? (
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 rounded-lg bg-[#E5B94C] text-[#071811] font-semibold text-sm hover:bg-[#F0CA67] transition-colors cursor-pointer"
            >
              Back to Den
            </button>
          ) : (
            <button
              type="button"
              disabled={!canSpin || spinning}
              onClick={handleSpin}
              className="w-full py-3 rounded-lg bg-[#E5B94C] text-[#071811] font-semibold text-sm hover:bg-[#F0CA67] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {spinning ? 'Spinning the Wheel...' : canSpin ? 'Spin Odim Wheel' : 'Used This Week — Advance Week'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface PauseModalProps {
  student: StudentState;
  onResume: () => void;
  onRestart: () => void;
  onReturnTitle: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  student,
  onResume,
  onRestart,
  onReturnTitle,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Game Paused"
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
    >
      <div className="w-full max-w-sm rounded-2xl bg-[#0B2219] border border-[#E5B94C]/35 p-6 space-y-5 shadow-2xl">
        <div>
          <h2 className="text-2xl font-bold text-[#F7F3E9]">Semester Paused</h2>
          <p className="text-xs text-[#9BB0A3] mt-1">
            {student.name} · {formatWeekLabel(student)} · {student.department}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-lg bg-[#071811] p-3">
            <div className="text-[11px] text-[#9BB0A3]">CGPA</div>
            <div className="text-lg font-mono font-bold text-[#F7F3E9] tabular-nums">
              {student.cgpa.toFixed(2)}
            </div>
          </div>
          <div className="rounded-lg bg-[#071811] p-3">
            <div className="text-[11px] text-[#9BB0A3]">WALLET</div>
            <div className="text-lg font-mono font-bold text-[#E5B94C] tabular-nums">
              ₦{Math.round(student.naira / 1000)}k
            </div>
          </div>
          <div className="rounded-lg bg-[#071811] p-3">
            <div className="text-[11px] text-[#9BB0A3]">VOTES</div>
            <div className="text-lg font-mono font-bold text-[#34D399] tabular-nums">
              {student.sugVotes}
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={onResume}
            className="w-full py-3 rounded-lg bg-[#E5B94C] text-[#071811] font-semibold text-sm hover:bg-[#F0CA67] transition-colors cursor-pointer"
          >
            Resume Semester
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="w-full py-2.5 rounded-lg bg-[#133325] text-[#F7F3E9] font-medium text-sm hover:bg-[#1B4633] transition-colors cursor-pointer"
          >
            Restart 100L Career
          </button>
          <button
            type="button"
            onClick={onReturnTitle}
            className="w-full py-2.5 rounded-lg border border-[#E5B94C]/25 text-[#C2D2C8] font-medium text-sm hover:text-[#F7F3E9] transition-colors cursor-pointer"
          >
            Title Screen
          </button>
        </div>
      </div>
    </div>
  );
};

interface OutcomeModalProps {
  student: StudentState;
  onPlayAgain: () => void;
  onReturnTitle: () => void;
}

export const OutcomeModal: React.FC<OutcomeModalProps> = ({
  student,
  onPlayAgain,
  onReturnTitle,
}) => {
  const isVictory = student.outcome === 'graduated';
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isVictory ? 'Convocation Victory' : 'Career Ended'}
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#0B2219] border border-[#E5B94C]/45 p-7 space-y-5 shadow-2xl">
        <div className="space-y-2">
          <div className="text-xs font-mono tracking-wider text-[#E5B94C]">
            {isVictory ? 'CONVOCATION HONOURS' : 'SENATE NOTICE'}
          </div>
          <h2 className="text-3xl font-bold text-[#F7F3E9]">
            {isVictory ? 'Den Conquered!' : 'Semester Cut Short'}
          </h2>
          <p className="text-sm text-[#C7D6CD] leading-relaxed">
            {student.outcomeReason ?? 'Your chapter at the University of Nigeria has concluded.'}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg bg-[#071811] p-3">
            <div className="text-[11px] text-[#9BB0A3]">FINAL CGPA</div>
            <div className="text-xl font-mono font-bold text-[#F7F3E9] tabular-nums">
              {student.cgpa.toFixed(2)}
            </div>
          </div>
          <div className="rounded-lg bg-[#071811] p-3">
            <div className="text-[11px] text-[#9BB0A3]">EVENTS</div>
            <div className="text-xl font-mono font-bold text-[#E5B94C] tabular-nums">
              {student.totalEventsResolved}
            </div>
          </div>
          <div className="rounded-lg bg-[#071811] p-3">
            <div className="text-[11px] text-[#9BB0A3]">SUG VOTES</div>
            <div className="text-xl font-mono font-bold text-[#34D399] tabular-nums">
              {student.sugVotes}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="button"
            data-start="true"
            onClick={onPlayAgain}
            className="flex-1 py-3 rounded-lg bg-[#E5B94C] text-[#071811] font-semibold text-sm hover:bg-[#F0CA67] transition-colors cursor-pointer"
          >
            {isVictory ? 'Play Again' : 'Try Again'}
          </button>
          <button
            type="button"
            onClick={onReturnTitle}
            className="flex-1 py-3 rounded-lg bg-[#133325] text-[#F7F3E9] font-medium text-sm hover:bg-[#1C4735] transition-colors cursor-pointer"
          >
            Title Screen
          </button>
        </div>
      </div>
    </div>
  );
};
