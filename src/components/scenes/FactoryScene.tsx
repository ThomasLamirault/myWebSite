'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import type { FactoryStageId, SoFaChapterContent } from '@/content';

export type FactoryBuildState = 'idle' | 'running' | 'deployed';

export interface FactorySceneProps {
  content: SoFaChapterContent;
  stageDurationMs?: number;
}

const DEFAULT_STAGE_DURATION_MS = 450;

const BUILD_STATE_UI: Record<
  FactoryBuildState,
  {
    triggerClassName: string;
    dotClassName: string;
    statusBoxClassName: string;
    statusLabelClassName: string;
  }
> = {
  idle: {
    triggerClassName:
      'border border-cyan-300 bg-cyan-400 text-slate-950 shadow-md shadow-cyan-500/30 hover:bg-cyan-300',
    dotClassName: 'bg-slate-950',
    statusBoxClassName: 'border-slate-800 bg-black/60 text-cyan-200',
    statusLabelClassName: 'text-cyan-300',
  },
  running: {
    triggerClassName: 'cursor-wait border border-amber-400/50 bg-amber-400/20 text-amber-200',
    dotClassName: 'sofa-pulse bg-amber-300',
    statusBoxClassName: 'border-slate-800 bg-black/60 text-cyan-200',
    statusLabelClassName: 'font-bold text-amber-300',
  },
  deployed: {
    triggerClassName:
      'border border-emerald-400 bg-emerald-400 text-slate-950 hover:bg-emerald-300',
    dotClassName: 'bg-slate-950',
    statusBoxClassName: 'border-emerald-400/50 bg-emerald-950/50 text-emerald-200',
    statusLabelClassName: 'font-bold text-emerald-300',
  },
};

interface RobotStationFrameProps {
  stageId: FactoryStageId;
  x: number;
  y: number;
  title: string;
  accentColor: string;
  active: boolean;
  done: boolean;
  onSelect: (stageId: FactoryStageId) => void;
  children: ReactNode;
}

function RobotStationFrame({
  stageId,
  x,
  y,
  title,
  accentColor,
  active,
  done,
  onSelect,
  children,
}: RobotStationFrameProps) {
  const strokeColor = active ? accentColor : done ? '#34d399' : '#334155';

  return (
    <g
      transform={`translate(${x}, ${y})`}
      className="cursor-pointer"
      onClick={() => onSelect(stageId)}
      data-testid={`robot-${stageId}`}
      data-active={active}
    >
      <rect
        x="0"
        y="0"
        width="155"
        height="112"
        rx="14"
        fill="#0f172a"
        stroke={strokeColor}
        strokeWidth={active ? 2.5 : 1.5}
      />
      <text x="14" y="22" fill={accentColor} fontSize="11" fontFamily="monospace" fontWeight="700">
        {title}
      </text>
      {children}
    </g>
  );
}

export function FactoryScene({
  content,
  stageDurationMs = DEFAULT_STAGE_DURATION_MS,
}: FactorySceneProps) {
  const [selectedStageId, setSelectedStageId] = useState<FactoryStageId>('spec');
  const [buildState, setBuildState] = useState<FactoryBuildState>('idle');
  const [completedStages, setCompletedStages] = useState<FactoryStageId[]>([]);
  const [terminalLines, setTerminalLines] = useState<string[]>([content.idleTerminalLine]);
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  const clearScheduledTimers = () => {
    for (const timer of timersRef.current) {
      clearTimeout(timer);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearScheduledTimers();
    };
  }, []);

  const handleSelectStage = (stageId: FactoryStageId) => {
    clearScheduledTimers();
    setBuildState('idle');
    setCompletedStages([]);
    setSelectedStageId(stageId);
    const stage = content.stages.find((item) => item.id === stageId);
    if (stage) {
      setTerminalLines([`sofa@workshop:~$ ${stage.terminalCommand}`, stage.terminalOutput]);
    }
  };

  const handleTriggerBuild = () => {
    clearScheduledTimers();
    const stages = content.stages;
    if (stages.length === 0) return;

    const firstStage = stages[0];
    setBuildState('running');
    setCompletedStages([]);
    setSelectedStageId(firstStage.id);
    setTerminalLines([`sofa@workshop:~$ ${firstStage.terminalCommand}`, firstStage.terminalOutput]);

    stages.slice(1).forEach((stage, index) => {
      const delay = stageDurationMs * (index + 1);
      const timer = setTimeout(() => {
        setCompletedStages((prev) => [...prev, stages[index].id]);
        setSelectedStageId(stage.id);
        setTerminalLines((prev) => [
          ...prev.slice(-3),
          `sofa@workshop:~$ ${stage.terminalCommand}`,
          stage.terminalOutput,
        ]);
      }, delay);
      timersRef.current.push(timer);
    });

    const finishTimer = setTimeout(() => {
      setCompletedStages(stages.map((stage) => stage.id));
      setBuildState('deployed');
      setTerminalLines((prev) => [...prev.slice(-3), content.deployedStatusLine]);
    }, stageDurationMs * stages.length);
    timersRef.current.push(finishTimer);
  };

  const activeStage =
    content.stages.find((stage) => stage.id === selectedStageId) ?? content.stages[0];

  const isStageActive = (id: FactoryStageId) => selectedStageId === id;
  const isStageDone = (id: FactoryStageId) => completedStages.includes(id);

  const stageTitleById = (id: FactoryStageId, numberPrefix: string) => {
    const label = content.stages.find((stage) => stage.id === id)?.label ?? id;
    return `${numberPrefix} · ${label.toUpperCase()}`;
  };

  const ui = BUILD_STATE_UI[buildState];
  const statusBadgeText =
    buildState === 'deployed'
      ? content.deployedStatusLine
      : buildState === 'running'
        ? content.statusBuildingLabel
        : content.statusReadyLabel;

  return (
    <div className="rounded-2xl border border-cyan-400/20 bg-slate-950/85 p-4 shadow-2xl shadow-cyan-950/40 backdrop-blur sm:p-6">
      {/* Top interactive control bar */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label={content.stagesAriaLabel}
        >
          {content.stages.map((stage, index) => {
            const active = isStageActive(stage.id);
            const done = isStageDone(stage.id);

            return (
              <button
                key={stage.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectStage(stage.id)}
                className={[
                  'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:text-sm',
                  active
                    ? 'border-cyan-300 bg-cyan-400/20 text-cyan-200 shadow-sm shadow-cyan-500/25'
                    : done
                      ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:border-emerald-300'
                      : 'border-slate-700 bg-slate-900/90 text-slate-300 hover:border-cyan-400/50 hover:text-white',
                ].join(' ')}
              >
                <span className="text-[10px] opacity-70" aria-hidden="true">
                  0{index + 1}
                </span>
                <span>{stage.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleTriggerBuild}
          disabled={buildState === 'running'}
          className={[
            'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-bold tracking-wider uppercase transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:text-sm',
            ui.triggerClassName,
          ].join(' ')}
        >
          <span
            aria-hidden="true"
            className={['inline-block h-2 w-2 rounded-full', ui.dotClassName].join(' ')}
          />
          {buildState === 'running' ? content.buildingLabel : content.triggerBuildLabel}
        </button>
      </div>

      {/* Code-authored animated SVG Factory Scene */}
      <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-[#070d1a]">
        <svg
          role="img"
          aria-label={content.sceneAriaLabel}
          viewBox="0 0 960 440"
          className="block h-auto w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="sofa-blueprint-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#1e3a5f"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="sofa-warm-spotlight" cx="50%" cy="54%" r="36%">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#070d1a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="sofa-couch-fabric" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
            <linearGradient id="sofa-conveyor-glow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#34d399" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Workshop background & blueprint grid */}
          <rect width="960" height="440" fill="#070d1a" />
          <rect width="960" height="440" fill="url(#sofa-blueprint-grid)" />
          <rect width="960" height="440" fill="url(#sofa-warm-spotlight)" />

          {/* Workshop ceiling lamp casting warm glow on the sofa */}
          <line x1="480" y1="0" x2="480" y2="48" stroke="#64748b" strokeWidth="3" />
          <path d="M446 66 L514 66 L496 48 L464 48 Z" fill="#334155" stroke="#94a3b8" />
          <ellipse cx="480" cy="68" rx="22" ry="5" fill="#fde68a" />
          <polygon points="452,69 508,69 610,330 350,330" fill="#fbbf24" fillOpacity="0.06" />

          {/* Conveyor track looping around the sofa */}
          <path
            d="M 165 140 L 165 315 Q 165 355 205 355 L 755 355 Q 795 355 795 315 L 795 140"
            fill="none"
            stroke="#1e293b"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 165 140 L 165 315 Q 165 355 205 355 L 755 355 Q 795 355 795 315 L 795 140"
            fill="none"
            stroke="url(#sofa-conveyor-glow)"
            strokeWidth="3"
            strokeDasharray="10 10"
            className="sofa-conveyor-dash"
          />

          {/* Stage connector lines to center HUD */}
          <path
            d="M 225 130 L 340 130 L 370 165"
            fill="none"
            stroke={isStageActive('spec') ? '#22d3ee' : '#334155'}
            strokeWidth={isStageActive('spec') ? 2.5 : 1.5}
          />
          <path
            d="M 225 305 L 320 305"
            fill="none"
            stroke={isStageActive('code') ? '#fbbf24' : '#334155'}
            strokeWidth={isStageActive('code') ? 2.5 : 1.5}
          />
          <path
            d="M 735 130 L 620 130 L 590 165"
            fill="none"
            stroke={isStageActive('test') ? '#34d399' : '#334155'}
            strokeWidth={isStageActive('test') ? 2.5 : 1.5}
          />
          <path
            d="M 735 305 L 640 305"
            fill="none"
            stroke={isStageActive('deploy') || buildState === 'deployed' ? '#34d399' : '#334155'}
            strokeWidth={isStageActive('deploy') || buildState === 'deployed' ? 2.5 : 1.5}
          />

          {/* ============ CENTERPIECE: COZY SOFA + THOMAS AVATAR ============ */}
          <g data-testid="sofa-centerpiece">
            {/* Warm rug under sofa */}
            <ellipse cx="480" cy="316" rx="158" ry="20" fill="#1e293b" stroke="#475569" />

            {/* Sofa legs */}
            <rect x="362" y="295" width="12" height="18" rx="3" fill="#451a03" />
            <rect x="586" y="295" width="12" height="18" rx="3" fill="#451a03" />

            {/* Sofa backrest */}
            <rect
              x="355"
              y="188"
              width="250"
              height="82"
              rx="22"
              fill="url(#sofa-couch-fabric)"
              stroke="#d97706"
              strokeWidth="2"
            />
            <line x1="440" y1="196" x2="440" y2="262" stroke="#78350f" strokeWidth="2" />
            <line x1="520" y1="196" x2="520" y2="262" stroke="#78350f" strokeWidth="2" />

            {/* Accent throw pillow */}
            <rect
              x="382"
              y="218"
              width="38"
              height="36"
              rx="8"
              transform="rotate(-10 401 236)"
              fill="#0ea5e9"
              stroke="#7dd3fc"
              strokeWidth="1.5"
            />

            {/* Thomas Avatar: Brunette hair, glasses, relaxed hoodie, holding warm coffee mug */}
            <g data-testid="thomas-avatar">
              <path
                d="M446 218 Q480 206 514 218 L522 266 L438 266 Z"
                fill="#1e293b"
                stroke="#38bdf8"
                strokeWidth="1.5"
              />
              <path
                d="M444 260 L516 260 L530 282 L496 286 L478 272 L456 286 L432 280 Z"
                fill="#334155"
              />
              <rect x="473" y="198" width="14" height="14" rx="5" fill="#f3c6a5" />
              <circle cx="480" cy="180" r="24" fill="#f3c6a5" />

              {/* Brunette hair */}
              <path
                d="M456 177 C455 154, 470 147, 483 149 C497 148, 506 158, 505 177 C501 167, 494 162, 482 162 C470 162, 462 167, 456 177 Z"
                fill="#4a2c1d"
              />
              <path
                d="M462 156 Q478 143 498 156"
                fill="none"
                stroke="#6b3f28"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Glasses */}
              <g stroke="#0f172a" strokeWidth="2.2" fill="#e0f2fe" fillOpacity="0.45">
                <rect x="462" y="174" width="15" height="10" rx="3" />
                <rect x="483" y="174" width="15" height="10" rx="3" />
                <line x1="477" y1="179" x2="483" y2="179" />
              </g>
              <circle cx="469.5" cy="179" r="1.6" fill="#0f172a" />
              <circle cx="490.5" cy="179" r="1.6" fill="#0f172a" />
              <path
                d="M473 191 Q480 196 487 191"
                fill="none"
                stroke="#7c2d12"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Arms */}
              <path
                d="M446 226 Q430 236 426 248"
                fill="none"
                stroke="#1e293b"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M512 226 Q528 234 532 240"
                fill="none"
                stroke="#1e293b"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <circle cx="534" cy="240" r="5" fill="#f3c6a5" />

              {/* Warm coffee mug */}
              <g data-testid="coffee-mug" transform="translate(534, 226)">
                <rect x="0" y="4" width="18" height="20" rx="4" fill="#fef3c7" stroke="#f59e0b" />
                <path
                  d="M18 9 C24 9, 24 19, 18 19"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                />
                <path
                  d="M5 0 Q2 -6 6 -12"
                  fill="none"
                  stroke="#fde68a"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="sofa-steam"
                />
                <path
                  d="M12 -1 Q15 -7 11 -13"
                  fill="none"
                  stroke="#fde68a"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="sofa-steam sofa-steam-delayed"
                />
              </g>
            </g>

            {/* Sofa seat cushion & armrests */}
            <rect
              x="358"
              y="256"
              width="244"
              height="42"
              rx="14"
              fill="#92400e"
              stroke="#d97706"
              strokeWidth="2"
            />
            <rect
              x="340"
              y="224"
              width="30"
              height="74"
              rx="12"
              fill="#78350f"
              stroke="#d97706"
              strokeWidth="2"
            />
            <rect
              x="590"
              y="224"
              width="30"
              height="74"
              rx="12"
              fill="#78350f"
              stroke="#d97706"
              strokeWidth="2"
            />

            {/* Floating HUD badge above sofa */}
            <rect
              x="418"
              y="102"
              width="124"
              height="24"
              rx="12"
              fill="#0f172a"
              stroke="#fbbf24"
              strokeOpacity="0.65"
            />
            <text
              x="480"
              y="118"
              textAnchor="middle"
              fill="#fde68a"
              fontSize="10.5"
              fontFamily="monospace"
              fontWeight="700"
            >
              {content.humanInControlLabel}
            </text>
          </g>

          {/* ============ ROBOT 1: SPEC ============ */}
          <RobotStationFrame
            stageId="spec"
            x={70}
            y={68}
            title={stageTitleById('spec', '01')}
            accentColor="#22d3ee"
            active={isStageActive('spec')}
            done={isStageDone('spec')}
            onSelect={handleSelectStage}
          >
            <rect x="92" y="34" width="46" height="58" rx="4" fill="#082f49" stroke="#38bdf8" />
            <line x1="100" y1="48" x2="130" y2="48" stroke="#7dd3fc" strokeWidth="2" />
            <line x1="100" y1="58" x2="124" y2="58" stroke="#7dd3fc" strokeWidth="2" />
            <line x1="100" y1="68" x2="128" y2="68" stroke="#7dd3fc" strokeWidth="2" />
            <line
              x1="94"
              y1="52"
              x2="136"
              y2="52"
              stroke="#22d3ee"
              strokeWidth="2.5"
              className="sofa-scan-beam"
            />
            <g className="sofa-bot-bob">
              <rect x="22" y="42" width="42" height="34" rx="8" fill="#1e293b" stroke="#22d3ee" />
              <circle cx="36" cy="59" r="5" fill="#22d3ee" />
              <circle cx="52" cy="59" r="5" fill="#22d3ee" />
              <line x1="43" y1="32" x2="43" y2="42" stroke="#22d3ee" strokeWidth="2" />
              <circle cx="43" cy="30" r="3" fill="#67e8f9" />
              <rect x="30" y="78" width="26" height="16" rx="4" fill="#334155" />
            </g>
          </RobotStationFrame>

          {/* ============ ROBOT 2: CODE ============ */}
          <RobotStationFrame
            stageId="code"
            x={70}
            y={244}
            title={stageTitleById('code', '02')}
            accentColor="#fbbf24"
            active={isStageActive('code')}
            done={isStageDone('code')}
            onSelect={handleSelectStage}
          >
            <g className="sofa-bot-bob-delayed">
              <rect x="20" y="42" width="42" height="34" rx="8" fill="#1e293b" stroke="#fbbf24" />
              <rect x="29" y="53" width="24" height="10" rx="3" fill="#fbbf24" />
              <path
                d="M62 60 L88 52 L98 66"
                fill="none"
                stroke="#94a3b8"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g className="sofa-spark" stroke="#fde047" strokeWidth="2" strokeLinecap="round">
                <line x1="100" y1="68" x2="108" y2="60" />
                <line x1="100" y1="68" x2="111" y2="70" />
                <line x1="100" y1="68" x2="96" y2="57" />
              </g>
            </g>
            <rect x="94" y="72" width="44" height="14" rx="3" fill="#1e3a8a" stroke="#60a5fa" />
            <rect x="102" y="54" width="36" height="14" rx="3" fill="#78350f" stroke="#fbbf24" />
            <text x="106" y="82" fill="#bfdbfe" fontSize="9" fontFamily="monospace">
              {'<TS/>'}
            </text>
          </RobotStationFrame>

          {/* ============ ROBOT 3: TEST ============ */}
          <RobotStationFrame
            stageId="test"
            x={735}
            y={68}
            title={stageTitleById('test', '03')}
            accentColor="#34d399"
            active={isStageActive('test')}
            done={isStageDone('test')}
            onSelect={handleSelectStage}
          >
            <rect x="16" y="36" width="56" height="58" rx="6" fill="#064e3b" stroke="#34d399" />
            <path
              d="M25 53 L30 58 L39 48"
              fill="none"
              stroke="#6ee7b7"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="sofa-pulse"
            />
            <line x1="44" y1="53" x2="64" y2="53" stroke="#a7f3d0" strokeWidth="2" />
            <path
              d="M25 71 L30 76 L39 66"
              fill="none"
              stroke="#6ee7b7"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="44" y1="71" x2="62" y2="71" stroke="#a7f3d0" strokeWidth="2" />
            <g className="sofa-bot-bob">
              <rect x="92" y="42" width="42" height="34" rx="8" fill="#1e293b" stroke="#34d399" />
              <circle cx="106" cy="59" r="4.5" fill="#34d399" />
              <circle cx="120" cy="59" r="4.5" fill="#34d399" />
              <rect x="100" y="78" width="26" height="16" rx="4" fill="#334155" />
            </g>
          </RobotStationFrame>

          {/* ============ ROBOT 4: DEPLOY ============ */}
          <RobotStationFrame
            stageId="deploy"
            x={735}
            y={244}
            title={stageTitleById('deploy', '04')}
            accentColor={buildState === 'deployed' ? '#34d399' : '#38bdf8'}
            active={isStageActive('deploy') || buildState === 'deployed'}
            done={isStageDone('deploy')}
            onSelect={handleSelectStage}
          >
            <g className="sofa-rocket-float">
              <path
                d="M44 36 C54 48, 54 66, 54 74 L34 74 C34 66, 34 48, 44 36 Z"
                fill="#e2e8f0"
                stroke="#38bdf8"
                strokeWidth="1.5"
              />
              <circle cx="44" cy="56" r="4" fill="#0ea5e9" />
              <path d="M34 66 L26 76 L34 74 Z" fill="#f97316" />
              <path d="M54 66 L62 76 L54 74 Z" fill="#f97316" />
              <polygon
                points="39,75 49,75 44,92"
                fill={buildState === 'deployed' ? '#34d399' : '#fbbf24'}
                className="sofa-pulse"
              />
            </g>
            <g className="sofa-bot-bob-delayed">
              <rect x="92" y="46" width="42" height="32" rx="8" fill="#1e293b" stroke="#38bdf8" />
              <rect x="102" y="57" width="22" height="8" rx="3" fill="#38bdf8" />
              <rect x="100" y="80" width="26" height="14" rx="4" fill="#334155" />
            </g>
          </RobotStationFrame>

          {/* Floor status telemetry strip */}
          <text
            x="480"
            y="412"
            textAnchor="middle"
            fill={buildState === 'deployed' ? '#34d399' : '#94a3b8'}
            fontSize="12"
            fontFamily="monospace"
            fontWeight="600"
          >
            {buildState === 'deployed'
              ? `${content.telemetryGreenPrefix} · ${content.deployedStatusLine.toUpperCase()}`
              : `${content.telemetryActivePrefix} · ${activeStage.robotName.toUpperCase()}`}
          </text>
        </svg>
      </div>

      {/* Stage caption + workshop terminal readout */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="mb-1 flex items-center gap-2 font-mono text-xs tracking-wider text-cyan-300 uppercase">
            <span>{activeStage.label}</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-400">{activeStage.robotName}</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-200">{activeStage.caption}</p>
        </div>

        <div
          role="status"
          aria-live="polite"
          data-build-state={buildState}
          className={[
            'rounded-xl border p-4 font-mono text-xs leading-relaxed transition-colors',
            ui.statusBoxClassName,
          ].join(' ')}
        >
          <div className="mb-2 flex items-center justify-between text-[11px] tracking-wider uppercase">
            <span className="text-slate-400">{content.terminalHeading}</span>
            <span className={ui.statusLabelClassName}>{statusBadgeText}</span>
          </div>
          <div className="space-y-1 overflow-x-auto">
            {terminalLines.map((line, index) => (
              <div key={`${index}-${line}`} className="truncate">
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
