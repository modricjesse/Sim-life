import { useCallback, useEffect, useRef, useState } from 'react';
import { ArchetypeId, CampusId, MiniGameId } from './game/campusCatalog';
import {
  ActionResult,
  StudentState,
  advanceAcademicWeek,
  buyGearItem,
  canSpinLuckyWheel,
  claimMissionReward,
  clearSavedStudent,
  createNewStudent,
  joinClub,
  loadSavedStudent,
  performLandmarkAction,
  resolveLuckyWheelSpin,
  resolveMiniGameReward,
  resolveSwipeChoice,
  runSugCampaign,
  saveStudent,
  sitSemesterExams,
  studyCourse,
  travelToLandmark,
  triggerHostelNightShenanigan,
} from './game/lionDenEngine';
import { audioEngine } from './game/afrobeatsAudio';
import { TitleAndMatriculationScreen } from './components/TitleAndMatriculationScreen';
import {
  OdimLuckyWheelModal,
  OutcomeModal,
  PauseModal,
  StatCelebrationToast,
  ToastCelebration,
  TopHudBar,
} from './components/CampusHudAndModals';
import { DenHubView } from './components/DenHubView';
import { CampusArcadeStage } from './components/CampusArcadeStage';
import {
  AcademicsView,
  CampusMapView,
  MarketRadioView,
  SocialSugView,
} from './components/CampusWorldTabs';

type GamePhase = 'title' | 'playing' | 'paused' | 'gameover';
type CampusTab = 'den' | 'map' | 'academics' | 'social' | 'market';

const CAMPUS_TABS: { id: CampusTab; label: string }[] = [
  { id: 'den', label: 'Den Hub' },
  { id: 'map', label: 'Campus Map' },
  { id: 'academics', label: 'Academics' },
  { id: 'social', label: 'Social & SUG' },
  { id: 'market', label: 'Odim & Radio' },
];

function createDefaultDemoStudent(): StudentState {
  return createNewStudent({
    name: 'Amaka Okafor',
    campus: 'nsukka',
    department: 'Computer Science',
    hostel: 'Mary Slessor Hall',
    archetype: 'efiko',
  });
}

export function App() {
  const autostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const [savedStudent, setSavedStudent] = useState<StudentState | null>(() => loadSavedStudent());
  const [student, setStudent] = useState<StudentState>(() => {
    const existing = loadSavedStudent();
    if (existing) return existing;
    return createDefaultDemoStudent();
  });
  const [phase, setPhase] = useState<GamePhase>(() => (autostart ? 'playing' : 'title'));
  const [activeTab, setActiveTab] = useState<CampusTab>('den');
  const [activeMiniGame, setActiveMiniGame] = useState<MiniGameId | null>(null);
  const [showLuckyWheel, setShowLuckyWheel] = useState(false);
  const [muted, setMuted] = useState(false);
  const [radioPlaying, setRadioPlaying] = useState(false);
  const [radioTrackIndex, setRadioTrackIndex] = useState(0);
  const [celebration, setCelebration] = useState<ToastCelebration | null>(null);
  const toastCounterRef = useRef(0);

  // Sync game state machine to document.body.dataset.state
  useEffect(() => {
    document.body.dataset.state = phase;
  }, [phase]);

  // Persist active student career automatically
  useEffect(() => {
    if (phase === 'playing' || phase === 'paused' || phase === 'gameover') {
      saveStudent(student);
      setSavedStudent(student);
    }
  }, [student, phase]);

  // Check victory / defeat transition
  useEffect(() => {
    if (phase === 'playing' && student.outcome !== 'active') {
      setActiveMiniGame(null);
      setShowLuckyWheel(false);
      setPhase('gameover');
    }
  }, [phase, student.outcome]);

  const showResultToast = useCallback((res: ActionResult) => {
    toastCounterRef.current += 1;
    setCelebration({
      id: toastCounterRef.current,
      headline: res.headline,
      detail: res.detail,
      delta: res.appliedDelta,
      isError: !res.ok,
    });
  }, []);

  const commitAction = useCallback(
    (res: ActionResult) => {
      if (res.ok) {
        setStudent(res.nextState);
        audioEngine.playSfx('good');
      } else {
        audioEngine.playSfx('miss');
      }
      showResultToast(res);
    },
    [showResultToast],
  );

  const handleToggleMute = useCallback(() => {
    const nextMuted = audioEngine.toggleMute();
    setMuted(nextMuted);
    if (nextMuted) setRadioPlaying(false);
  }, []);

  // Global keyboard shortcuts: P / Escape for Pause, M for Mute
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      if (e.key === 'm' || e.key === 'M') {
        handleToggleMute();
      } else if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
        if (phase === 'playing') {
          if (showLuckyWheel) {
            setShowLuckyWheel(false);
          } else {
            audioEngine.stopRadio();
            setRadioPlaying(false);
            setPhase('paused');
          }
        } else if (phase === 'paused') {
          setPhase('playing');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, showLuckyWheel, handleToggleMute]);

  const handleStartNew = (config: {
    name: string;
    campus: CampusId;
    department: string;
    hostel: string;
    archetype: ArchetypeId;
  }) => {
    const fresh = createNewStudent(config);
    setStudent(fresh);
    saveStudent(fresh);
    setSavedStudent(fresh);
    setActiveTab('den');
    setActiveMiniGame(null);
    setShowLuckyWheel(false);
    setPhase('playing');
    audioEngine.playSfx('win');
  };

  const handleContinueSaved = () => {
    if (savedStudent) {
      setStudent(savedStudent);
    }
    setPhase('playing');
    audioEngine.playSfx('good');
  };

  const handleRestartCareer = () => {
    clearSavedStudent();
    const fresh = createNewStudent({
      name: student.name,
      campus: student.campus,
      department: student.department,
      hostel: student.hostel,
      archetype: student.archetype,
    });
    setStudent(fresh);
    setActiveTab('den');
    setActiveMiniGame(null);
    setShowLuckyWheel(false);
    setPhase('playing');
    audioEngine.playSfx('win');
  };

  const handleReturnTitle = () => {
    audioEngine.stopRadio();
    setRadioPlaying(false);
    setActiveMiniGame(null);
    setShowLuckyWheel(false);
    setPhase('title');
  };

  const handleCompleteArcade = (gameId: MiniGameId, score: number, maxCombo: number) => {
    const res = resolveMiniGameReward(student, gameId, score, maxCombo);
    setActiveMiniGame(null);
    commitAction(res);
  };

  const handleToggleRadio = () => {
    if (radioPlaying) {
      audioEngine.stopRadio();
      setRadioPlaying(false);
    } else {
      audioEngine.startRadio(radioTrackIndex);
      setMuted(false);
      setRadioPlaying(true);
    }
  };

  const handleSelectTrack = (idx: number) => {
    setRadioTrackIndex(idx);
    audioEngine.selectTrack(idx);
    if (!radioPlaying) {
      audioEngine.startRadio(idx);
      setMuted(false);
      setRadioPlaying(true);
    }
  };

  if (phase === 'title') {
    return (
      <TitleAndMatriculationScreen
        savedStudent={savedStudent}
        onContinueSaved={handleContinueSaved}
        onStartNew={handleStartNew}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#071811] text-[#F7F3E9] flex flex-col">
      {/* Compact World-Matched Top HUD Bar */}
      <TopHudBar
        student={student}
        muted={muted}
        onToggleMute={handleToggleMute}
        onPause={() => {
          audioEngine.stopRadio();
          setRadioPlaying(false);
          setPhase('paused');
        }}
      />

      {/* Unified Campus Mode Switcher Dock */}
      <div className="bg-[#091E15] border-b border-[#E5B94C]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-1.5 overflow-x-auto">
          <div role="tablist" aria-label="Campus Sections" className="flex items-center gap-1.5">
            {CAMPUS_TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(tab.id);
                    audioEngine.playSfx('tap');
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#E5B94C] text-[#071811] font-semibold'
                      : 'text-[#B4C6BC] hover:bg-[#102C20] hover:text-[#F7F3E9]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Playfield Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'den' && (
          <DenHubView
            student={student}
            onSwipeDecision={(dir) => commitAction(resolveSwipeChoice(student, dir))}
            onLaunchArcade={(id) => {
              audioEngine.playSfx('tap');
              setActiveMiniGame(id);
            }}
            onOpenLuckyWheel={() => {
              audioEngine.playSfx('tap');
              setShowLuckyWheel(true);
            }}
            onAdvanceWeek={() => commitAction(advanceAcademicWeek(student))}
            onClaimMission={(id) => commitAction(claimMissionReward(student, id))}
            onTriggerShenanigan={() => commitAction(triggerHostelNightShenanigan(student))}
          />
        )}

        {activeTab === 'map' && (
          <CampusMapView
            student={student}
            onTravel={(id, mode) => commitAction(travelToLandmark(student, id, mode))}
            onLandmarkAction={(actionId) => commitAction(performLandmarkAction(student, actionId))}
            onTriggerShenanigan={() => commitAction(triggerHostelNightShenanigan(student))}
          />
        )}

        {activeTab === 'academics' && (
          <AcademicsView
            student={student}
            onStudyCourse={(code, intensity) => commitAction(studyCourse(student, code, intensity))}
            onSitExams={() => commitAction(sitSemesterExams(student))}
          />
        )}

        {activeTab === 'social' && (
          <SocialSugView
            student={student}
            onJoinClub={(clubId) => commitAction(joinClub(student, clubId))}
            onCampaign={(mode) => commitAction(runSugCampaign(student, mode))}
          />
        )}

        {activeTab === 'market' && (
          <MarketRadioView
            student={student}
            radioPlaying={radioPlaying}
            radioTrackIndex={radioTrackIndex}
            onBuyGear={(gearId) => commitAction(buyGearItem(student, gearId))}
            onToggleRadio={handleToggleRadio}
            onSelectTrack={handleSelectTrack}
          />
        )}
      </main>

      {/* Playable Full-Screen Mini-Game Arcade Overlay */}
      {activeMiniGame && (
        <CampusArcadeStage
          gameId={activeMiniGame}
          bestScore={student.bestArcadeScores[activeMiniGame] ?? 0}
          paused={phase === 'paused'}
          onComplete={handleCompleteArcade}
          onClose={() => setActiveMiniGame(null)}
        />
      )}

      {/* Odim Lucky Hustle Spin Wheel Modal */}
      {showLuckyWheel && (
        <OdimLuckyWheelModal
          canSpin={canSpinLuckyWheel(student)}
          onSpinComplete={(wedgeIdx) => {
            const res = resolveLuckyWheelSpin(student, wedgeIdx);
            if (res.ok) {
              setStudent(res.nextState);
            }
            showResultToast(res);
          }}
          onClose={() => setShowLuckyWheel(false)}
        />
      )}

      {/* Pause Modal */}
      {phase === 'paused' && (
        <PauseModal
          student={student}
          onResume={() => setPhase('playing')}
          onRestart={handleRestartCareer}
          onReturnTitle={handleReturnTitle}
        />
      )}

      {/* Convocation Victory / Defeat Modal */}
      {phase === 'gameover' && (
        <OutcomeModal
          student={student}
          onPlayAgain={handleRestartCareer}
          onReturnTitle={handleReturnTitle}
        />
      )}

      {/* Floating Stat Delta Celebration Banner */}
      <StatCelebrationToast celebration={celebration} />
    </div>
  );
}

export default App;
