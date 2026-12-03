import { useEffect, useRef } from 'react';

interface PulseBeam {
  axis: 'x' | 'y';
  lineIndex: number;
  pos: number;
  speed: number;
  len: number;
}

export function HeroBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let t = 0;
    const grid = 64;

    const beams: PulseBeam[] = Array.from({ length: 10 }, (_, i) => ({
      axis: i % 2 === 0 ? 'x' : 'y',
      lineIndex: 2 + i * 2,
      pos: Math.random(),
      speed: 0.0018 + (i % 3) * 0.0007,
      len: 120 + (i % 3) * 40,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      const rect = parent?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : 720;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawSilkWave = (
      baseY: number,
      amp: number,
      freq: number,
      phase: number,
      alpha: number
    ) => {
      ctx.beginPath();
      for (let x = 0; x <= width + 20; x += 20) {
        const y =
          baseY +
          Math.sin(x * freq + phase) * amp +
          Math.cos(x * freq * 0.5 - phase * 0.7) * (amp * 0.45);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(15, 23, 42, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, baseY - amp, 0, height);
      grad.addColorStop(0, `rgba(15, 23, 42, ${(alpha * 0.45).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fill();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural grid
      ctx.strokeStyle = 'rgba(9, 13, 22, 0.032)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += grid) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y <= height; y += grid) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Traveling monochrome light beams along grid lines
      for (const b of beams) {
        if (!prefersReduced) {
          b.pos += b.speed;
          if (b.pos > 1.2) b.pos = -0.2;
        }
        if (b.axis === 'x') {
          const y = (b.lineIndex * grid) % Math.max(height, grid);
          const xStart = b.pos * width - b.len;
          const xEnd = b.pos * width;
          const grad = ctx.createLinearGradient(xStart, y, xEnd, y);
          grad.addColorStop(0, 'rgba(9, 13, 22, 0)');
          grad.addColorStop(0.5, 'rgba(71, 85, 105, 0.14)');
          grad.addColorStop(1, 'rgba(9, 13, 22, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(xStart, y);
          ctx.lineTo(xEnd, y);
          ctx.stroke();
        } else {
          const x = (b.lineIndex * grid) % Math.max(width, grid);
          const yStart = b.pos * height - b.len;
          const yEnd = b.pos * height;
          const grad = ctx.createLinearGradient(x, yStart, x, yEnd);
          grad.addColorStop(0, 'rgba(9, 13, 22, 0)');
          grad.addColorStop(0.5, 'rgba(71, 85, 105, 0.12)');
          grad.addColorStop(1, 'rgba(9, 13, 22, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(x, yStart);
          ctx.lineTo(x, yEnd);
          ctx.stroke();
        }
      }

      // Silky monochrome wave contours across the hero
      drawSilkWave(height * 0.36, 26, 0.0028, t * 0.65, 0.045);
      drawSilkWave(height * 0.56, 32, 0.0034, -t * 0.5 + 1.8, 0.055);
      drawSilkWave(height * 0.74, 24, 0.0025, t * 0.42 + 3.2, 0.04);

      if (!prefersReduced) {
        t += 0.012;
        rafId = window.requestAnimationFrame(render);
      }
    };

    resize();
    render();

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="hero-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-backdrop-fade" />
    </div>
  );
}
