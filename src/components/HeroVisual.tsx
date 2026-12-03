import { useEffect, useState } from 'react';
import { CheckCircle2, Container, GitPullRequest, ShieldAlert, Sparkles } from 'lucide-react';

export function HeroVisual() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % 3);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="hero-visual" aria-hidden="true">
      {/* Ambient halo behind cards */}
      <div className="hv-halo" />

      {/* SVG vertical flow connectors */}
      <svg className="hv-connectors" viewBox="0 0 420 420" fill="none">
        <path
          d="M 210 92 L 210 164"
          stroke={step === 0 ? '#e11d48' : 'rgba(15,23,42,0.14)'}
          strokeWidth="1.75"
          className="pulse-path"
        />
        <path
          d="M 210 256 L 210 328"
          stroke={step === 1 ? '#2563eb' : step === 2 ? '#059669' : 'rgba(15,23,42,0.14)'}
          strokeWidth="1.75"
          className="pulse-path"
        />
      </svg>

      {/* Card 1: Trigger */}
      <div className={`hv-card hv-card-1 ${step === 0 ? 'is-active' : ''}`}>
        <div className="hv-card-icon rose">
          <ShieldAlert size={17} />
        </div>
        <div className="hv-card-body">
          <div className="hv-card-top">
            <span className="hv-title">CI Workflow Failed</span>
            <span className="hv-pill rose">workflow_run</span>
          </div>
          <div className="hv-sub">feature/auth • TypeError in token.ts</div>
        </div>
      </div>

      {/* Card 2: Sandbox + AI */}
      <div className={`hv-card hv-card-2 ${step === 1 ? 'is-active' : ''}`}>
        <div className="hv-card-icon blue">
          <Container size={17} />
        </div>
        <div className="hv-card-body">
          <div className="hv-card-top">
            <span className="hv-title">Isolated Sandbox Repair</span>
            <span className="hv-pill blue">
              <Sparkles size={10} /> Gemini BYOK
            </span>
          </div>
          <div className="hv-sub">--network none • 512MB container • retry 1/3</div>
          <div className="hv-progress">
            <div className={`hv-progress-bar ${step === 1 ? 'running' : step === 2 ? 'done' : ''}`} />
          </div>
        </div>
      </div>

      {/* Card 3: Verified Draft PR */}
      <div className={`hv-card hv-card-3 ${step === 2 ? 'is-active' : ''}`}>
        <div className="hv-card-icon emerald">
          <GitPullRequest size={17} />
        </div>
        <div className="hv-card-body">
          <div className="hv-card-top">
            <span className="hv-title">Draft PR #148 Opened</span>
            <span className="hv-pill emerald">
              <CheckCircle2 size={10} /> Verified
            </span>
          </div>
          <div className="hv-sub">soigne/fix-148 • +2 -1 lines • main untouched</div>
        </div>
      </div>
    </div>
  );
}
