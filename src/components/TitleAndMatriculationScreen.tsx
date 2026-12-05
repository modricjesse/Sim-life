import React, { useEffect, useState } from 'react';
import {
  ARCHETYPES,
  ArchetypeId,
  CAMPUSES,
  CampusId,
  DEPARTMENTS,
  HOSTELS,
} from '../game/campusCatalog';
import { StudentState } from '../game/lionDenEngine';
import titleBgImg from '../assets/images/unn_campus_title_bg_1796484866140.jpg';

interface TitleAndMatriculationScreenProps {
  savedStudent: StudentState | null;
  onContinueSaved: () => void;
  onStartNew: (config: {
    name: string;
    campus: CampusId;
    department: string;
    hostel: string;
    archetype: ArchetypeId;
  }) => void;
}

export const TitleAndMatriculationScreen: React.FC<TitleAndMatriculationScreenProps> = ({
  savedStudent,
  onContinueSaved,
  onStartNew,
}) => {
  const [showCustomize, setShowCustomize] = useState(false);
  const [name, setName] = useState('Amaka Okafor');
  const [campus, setCampus] = useState<CampusId>('nsukka');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [hostel, setHostel] = useState(HOSTELS[0]);
  const [archetype, setArchetype] = useState<ArchetypeId>('efiko');
  const [nameError, setNameError] = useState('');

  const selectedArchetype = ARCHETYPES.find((a) => a.id === archetype) ?? ARCHETYPES[0];

  const handlePrimaryStart = () => {
    if (savedStudent && savedStudent.outcome === 'active' && !showCustomize) {
      onContinueSaved();
      return;
    }
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError('Enter your Lion name before matriculation.');
      setShowCustomize(true);
      return;
    }
    setNameError('');
    onStartNew({
      name: trimmed,
      campus,
      department,
      hostel,
      archetype,
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showCustomize) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handlePrimaryStart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#071811] text-[#F7F3E9] flex flex-col justify-between">
      {/* Illustrated Key-Art Backdrop */}
      <div className="absolute inset-0">
        <img
          src={titleBgImg}
          alt="University of Nigeria Nsukka archway at golden sunset"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-right"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(7,24,17,0.96) 0%, rgba(7,24,17,0.88) 38%, rgba(7,24,17,0.34) 72%, rgba(7,24,17,0.22) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,24,17,0.35) 0%, rgba(7,24,17,0) 40%, rgba(7,24,17,0.88) 100%)',
          }}
        />
      </div>

      {/* Main Asymmetric Stage */}
      <div className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-6 sm:px-10 py-10 lg:py-14 flex items-center">
        <div className="w-full max-w-xl space-y-8">
          {/* Custom Inline SVG Lion Crest Title Lockup */}
          <div className="space-y-4">
            <svg
              viewBox="0 0 360 96"
              className="w-72 sm:w-88 h-auto"
              role="img"
              aria-label="Lion Den Sim Royal Crest Emblem"
            >
              <g>
                {/* Shield */}
                <path
                  d="M14 14 L58 14 L58 50 C58 68 36 82 36 82 C36 82 14 68 14 50 Z"
                  fill="#0D2B1F"
                  stroke="#E5B94C"
                  strokeWidth="2.5"
                />
                <path
                  d="M21 21 L51 21 L51 48 C51 61 36 72 36 72 C36 72 21 61 21 48 Z"
                  fill="none"
                  stroke="#E5B94C"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                {/* Stylized Crowned Lion Silhouette */}
                <path
                  d="M27 33 L31 27 L36 31 L41 27 L45 33 L43 38 L29 38 Z"
                  fill="#E5B94C"
                />
                <circle cx="36" cy="48" r="9.5" fill="#E5B94C" fillOpacity="0.18" stroke="#E5B94C" strokeWidth="1.8" />
                <path
                  d="M32 47 L34.5 47 M37.5 47 L40 47 M34 52 Q36 54.5 38 52"
                  stroke="#F7F3E9"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Title Lockup */}
                <text
                  x="76"
                  y="44"
                  fill="#F7F3E9"
                  fontFamily="Fraunces, Georgia, serif"
                  fontWeight="700"
                  fontSize="36"
                  letterSpacing="-0.5"
                >
                  Lion Den Sim
                </text>
                <line x1="76" y1="54" x2="296" y2="54" stroke="#E5B94C" strokeOpacity="0.55" strokeWidth="1.5" />
                <text
                  x="76"
                  y="73"
                  fill="#D6C69C"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="600"
                  fontSize="12.5"
                  letterSpacing="2.2"
                >
                  NSUKKA CAMPUS LIFE &amp; ARCADE
                </text>
              </g>
            </svg>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F7F3E9] leading-[1.08]">
              Rule the Den from 100L to Convocation.
            </h1>

            <p className="text-base sm:text-lg text-[#C7D6CD] leading-relaxed max-w-lg">
              Balance CGPA, Okpa rush hustles, Afrobeats nights, Freedom Square rallies, and live arcade challenges across University of Nigeria campus life.
            </p>
          </div>

          {/* Primary Actions (<= 3 menu actions total) */}
          {!showCustomize ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  data-start="true"
                  onClick={handlePrimaryStart}
                  className="px-7 py-3.5 rounded-lg bg-[#E5B94C] text-[#071811] font-semibold text-base hover:bg-[#F0CA67] active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B94C]"
                >
                  {savedStudent && savedStudent.outcome === 'active'
                    ? `Continue as ${savedStudent.name}`
                    : 'Start Semester'}
                </button>

                <button
                  type="button"
                  onClick={() => setShowCustomize(true)}
                  className="px-6 py-3.5 rounded-lg bg-[#102C20] border border-[#E5B94C]/30 text-[#F7F3E9] font-medium text-base hover:bg-[#173D2D] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B94C]"
                >
                  {savedStudent ? 'New Matriculation' : 'Customize Lion'}
                </button>
              </div>

              {savedStudent && savedStudent.outcome === 'active' && (
                <p className="text-sm text-[#A4B8AC] tabular-nums">
                  Saved career · {savedStudent.level}L Semester {savedStudent.semester} · Week {savedStudent.week} · CGPA {savedStudent.cgpa.toFixed(2)} · ₦{savedStudent.naira.toLocaleString()}
                </p>
              )}
            </div>
          ) : (
            <section
              aria-label="Matriculation setup"
              className="rounded-xl bg-[#0B2219]/95 border border-[#E5B94C]/25 p-5 sm:p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-[#F7F3E9]">Matriculation Profile</h2>
                <button
                  type="button"
                  onClick={() => setShowCustomize(false)}
                  className="text-sm text-[#A4B8AC] hover:text-[#F7F3E9] px-2 py-1 cursor-pointer"
                >
                  Back
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lion-name-input" className="block text-xs font-medium text-[#A4B8AC] mb-1.5">
                    Student Name
                  </label>
                  <input
                    id="lion-name-input"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (nameError) setNameError('');
                    }}
                    placeholder="e.g. Chidi Okafor"
                    className="w-full rounded-lg bg-[#071811] border border-[#E5B94C]/25 px-3.5 py-2.5 text-sm text-[#F7F3E9] focus:outline-none focus:border-[#E5B94C]"
                  />
                  {nameError && <p className="text-xs text-[#F87171] mt-1">{nameError}</p>}
                </div>

                <div>
                  <label htmlFor="campus-select" className="block text-xs font-medium text-[#A4B8AC] mb-1.5">
                    Campus
                  </label>
                  <select
                    id="campus-select"
                    value={campus}
                    onChange={(e) => setCampus(e.target.value as CampusId)}
                    className="w-full rounded-lg bg-[#071811] border border-[#E5B94C]/25 px-3.5 py-2.5 text-sm text-[#F7F3E9] focus:outline-none focus:border-[#E5B94C]"
                  >
                    {CAMPUSES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="dept-select" className="block text-xs font-medium text-[#A4B8AC] mb-1.5">
                    Department
                  </label>
                  <select
                    id="dept-select"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full rounded-lg bg-[#071811] border border-[#E5B94C]/25 px-3.5 py-2.5 text-sm text-[#F7F3E9] focus:outline-none focus:border-[#E5B94C]"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="hostel-select" className="block text-xs font-medium text-[#A4B8AC] mb-1.5">
                    Hostel / Lodge
                  </label>
                  <select
                    id="hostel-select"
                    value={hostel}
                    onChange={(e) => setHostel(e.target.value)}
                    className="w-full rounded-lg bg-[#071811] border border-[#E5B94C]/25 px-3.5 py-2.5 text-sm text-[#F7F3E9] focus:outline-none focus:border-[#E5B94C]"
                  >
                    {HOSTELS.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#A4B8AC] mb-2">Campus Archetype</span>
                <div className="grid grid-cols-2 gap-2.5">
                  {ARCHETYPES.map((a) => {
                    const active = a.id === archetype;
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => setArchetype(a.id)}
                        className={`text-left rounded-lg p-3 border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#173D2D] border-[#E5B94C] text-[#F7F3E9]'
                            : 'bg-[#071811] border-[#E5B94C]/15 text-[#B4C6BC] hover:border-[#E5B94C]/40'
                        }`}
                      >
                        <div className="text-sm font-semibold">{a.name}</div>
                        <div className="text-xs text-[#9BB0A3] mt-0.5 tabular-nums">
                          CGPA {a.startingStats.cgpa.toFixed(2)} · ₦{a.startingStats.naira.toLocaleString()}
                        </div>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#A4B8AC] mt-2">{selectedArchetype.summary}</p>
              </div>

              <div className="pt-1 flex items-center justify-end gap-3">
                <button
                  type="button"
                  data-start="true"
                  onClick={handlePrimaryStart}
                  className="px-6 py-3 rounded-lg bg-[#E5B94C] text-[#071811] font-semibold text-sm hover:bg-[#F0CA67] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Matriculate &amp; Enter Den
                </button>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Single Flat Borderless Control Hint in Bottom Safe Margin */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 pb-6">
        <p className="text-xs text-[#A4B8AC] tracking-wide">
          Enter Start · A / D or Arrows Move · 1–4 Rhythm &amp; CBT · P Pause · M Audio
        </p>
      </div>
    </main>
  );
};
