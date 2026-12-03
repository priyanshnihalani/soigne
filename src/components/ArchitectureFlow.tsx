import { useEffect, useState } from 'react';
import {
  Container,
  Cpu,
  GitPullRequest,
  ShieldCheck,
  Sparkles,
  Webhook,
} from 'lucide-react';

interface Stage {
  id: string;
  step: string;
  short: string;
  title: string;
  color: string;
  tint: string;
  icon: typeof Webhook;
  x: number;
  y: number;
  description: string;
  telemetry: Array<{ label: string; value: string }>;
  note?: string;
}

const CX = 230;
const CY = 230;
const R = 162;

const pos = (deg: number) => {
  const rad = (deg * Math.PI) / 180;
  return {
    x: Number((CX + R * Math.cos(rad)).toFixed(1)),
    y: Number((CY + R * Math.sin(rad)).toFixed(1)),
  };
};

const STAGES: Stage[] = [
  {
    id: 'webhook',
    step: '01',
    short: 'Webhook',
    title: 'CI Build Fails',
    color: '#e11d48',
    tint: 'rgba(225, 29, 72, 0.1)',
    icon: Webhook,
    ...pos(-90),
    description:
      'GitHub Organization webhook delivers a failed workflow_run payload. Signature is verified via HMAC-SHA256 before entering the mesh.',
    telemetry: [
      { label: 'Event', value: 'workflow_run.completed (failure)' },
      { label: 'Auth', value: 'X-Hub-Signature-256 verified' },
      { label: 'Ingress', value: 'POST /api/webhooks/github' },
    ],
  },
  {
    id: 'guardrails',
    step: '02',
    short: 'Guardrails',
    title: 'Loop & Stale Gate',
    color: '#2563eb',
    tint: 'rgba(37, 99, 235, 0.1)',
    icon: ShieldCheck,
    ...pos(-18),
    description:
      'Deterministic gatekeeper rejects runs on soigne/fix-* branches, bot authors, or outdated commits so repairs never loop infinitely.',
    telemetry: [
      { label: 'Branch Guard', value: '!= soigne/fix-*' },
      { label: 'Freshness', value: 'commit_sha === branch HEAD' },
      { label: 'Queue', value: 'Postgres SKIP LOCKED' },
    ],
  },
  {
    id: 'gemini',
    step: '03',
    short: 'Gemini BYOK',
    title: 'Surgical Patch',
    color: '#7c3aed',
    tint: 'rgba(124, 58, 237, 0.1)',
    icon: Sparkles,
    ...pos(54),
    description:
      'Decrypts your org Gemini key in memory (AES-256-GCM), scrapes failing logs, and synthesizes a minimal diff with 429/503 model failover.',
    telemetry: [
      { label: 'Key Vault', value: 'AES-256-GCM decrypted in-memory' },
      { label: 'Failover', value: 'pro → flash via /v1beta/models' },
      { label: 'Output', value: 'Minimal unified patch' },
    ],
  },
  {
    id: 'sandbox',
    step: '04',
    short: 'Sandbox',
    title: 'Docker Verify',
    color: '#d97706',
    tint: 'rgba(217, 119, 6, 0.11)',
    icon: Container,
    ...pos(126),
    description:
      'Applies the patch inside an ephemeral 512 MB --network none container. If compiler or test stderr fails, feeds errors back to Gemini up to 3x.',
    telemetry: [
      { label: 'Container', value: '--network none --memory 512m' },
      { label: 'Retry Loop', value: 'Up to 3x compiler feedback' },
      { label: 'Cleanup', value: 'Unconditional finally teardown' },
    ],
    note: 'Closed-loop feedback: stderr routes directly back to Stage 03 (max 3x).',
  },
  {
    id: 'pr',
    step: '05',
    short: 'Draft PR',
    title: 'Verified Fix',
    color: '#059669',
    tint: 'rgba(5, 150, 105, 0.1)',
    icon: GitPullRequest,
    ...pos(198),
    description:
      'Once sandbox verification passes, Soigné pushes a clean fix branch and opens a Draft Pull Request—never touching protected branches directly.',
    telemetry: [
      { label: 'Branch', value: 'soigne/fix-<run_id>' },
      { label: 'PR State', value: 'Draft (ready for human review)' },
      { label: 'Audit', value: 'Full SSE logs saved in Postgres' },
    ],
  },
];

export function ArchitectureFlow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STAGES.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [paused]);

  const active = STAGES[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <div
      className="mesh-shell reveal"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Left: True Circular Ring + Mesh Network */}
      <div className="mesh-canvas">
        <svg
          viewBox="0 0 460 460"
          className="mesh-svg"
          aria-hidden="true"
        >
          <defs>
            <path
              id="true-circle-orbit"
              d={`M ${CX},${CY - R} A ${R},${R} 0 1,1 ${CX - 0.1},${CY - R} Z`}
            />
          </defs>

          {/* Outer subtle radar ring */}
          <circle
            cx={CX}
            cy={CY}
            r={204}
            fill="none"
            stroke="rgba(15, 23, 42, 0.045)"
            strokeWidth="1"
            strokeDasharray="3 6"
          />

          {/* Main Orbital Ring */}
          <circle
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            stroke="rgba(15, 23, 42, 0.1)"
            strokeWidth="1.5"
          />
          <circle
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            stroke={active.color}
            strokeOpacity="0.45"
            strokeWidth="2"
            className="pulse-path"
          />

          {/* Inner concentric ring */}
          <circle
            cx={CX}
            cy={CY}
            r={86}
            fill="none"
            stroke="rgba(15, 23, 42, 0.06)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Cross-mesh chords between non-adjacent nodes */}
          {STAGES.map((s, i) => {
            const target = STAGES[(i + 2) % STAGES.length];
            const isConnected = i === activeIndex || (i + 2) % STAGES.length === activeIndex;
            return (
              <line
                key={`chord-${s.id}`}
                x1={s.x}
                y1={s.y}
                x2={target.x}
                y2={target.y}
                stroke={isConnected ? active.color : 'rgba(15, 23, 42, 0.06)'}
                strokeOpacity={isConnected ? 0.28 : 1}
                strokeWidth="1"
                strokeDasharray="3 4"
              />
            );
          })}

          {/* Radial mesh spokes to Central Engine */}
          {STAGES.map((s, i) => {
            const isCurrent = i === activeIndex;
            return (
              <line
                key={`spoke-${s.id}`}
                x1={CX}
                y1={CY}
                x2={s.x}
                y2={s.y}
                stroke={isCurrent ? s.color : 'rgba(15, 23, 42, 0.11)'}
                strokeOpacity={isCurrent ? 0.75 : 0.7}
                strokeWidth={isCurrent ? 2 : 1.1}
                className={isCurrent ? 'pulse-path' : undefined}
              />
            );
          })}

          {/* Traveling signal dot on the circular orbit */}
          <circle r="4.5" fill={active.color}>
            <animateMotion dur="10s" repeatCount="indefinite">
              <mpath href="#true-circle-orbit" />
            </animateMotion>
          </circle>
        </svg>

        {/* Central Hub */}
        <div className="mesh-hub">
          <div className="mesh-hub-ring" style={{ borderColor: `${active.color}40` }} />
          <Cpu size={20} style={{ color: active.color }} />
          <span className="mesh-hub-title">Soigné Core</span>
          <span className="mesh-hub-sub">Postgres + SSE</span>
        </div>

        {/* 5 Orbital Node Buttons */}
        {STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={stage.id}
              type="button"
              className={`mesh-node ${isCurrent ? 'active' : ''}`}
              style={{
                left: `${(stage.x / 460) * 100}%`,
                top: `${(stage.y / 460) * 100}%`,
                ['--node-color' as string]: stage.color,
                ['--node-tint' as string]: stage.tint,
              }}
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
              aria-pressed={isCurrent}
            >
              <span className="mesh-node-box">
                <Icon size={18} />
                <span className="mesh-node-num">{stage.step}</span>
              </span>
              <span className="mesh-node-label">{stage.short}</span>
            </button>
          );
        })}
      </div>

      {/* Right: Crisp Stage Inspector Panel */}
      <div className="mesh-detail">
        <div className="mesh-detail-top">
          <span
            className="mesh-stage-pill"
            style={{ color: active.color, background: active.tint }}
          >
            <ActiveIcon size={13} />
            Stage {active.step} • {active.short}
          </span>
          <div className="mesh-dots">
            {STAGES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Select ${s.short}`}
                className={`mesh-dot-btn ${idx === activeIndex ? 'active' : ''}`}
                style={idx === activeIndex ? { background: s.color } : undefined}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>

        <h3 className="mesh-detail-title">{active.title}</h3>
        <p className="mesh-detail-desc">{active.description}</p>

        <div className="mesh-telemetry">
          {active.telemetry.map((row) => (
            <div key={row.label} className="mesh-telemetry-row">
              <span className="mesh-telemetry-key">{row.label}</span>
              <code className="mesh-telemetry-val">{row.value}</code>
            </div>
          ))}
        </div>

        {active.note ? (
          <div className="mesh-retry-note">{active.note}</div>
        ) : (
          <div className="mesh-cycle-hint">
            Hover or click any node in the ring to inspect its role in the closed loop.
          </div>
        )}
      </div>
    </div>
  );
}
