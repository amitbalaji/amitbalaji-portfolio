import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

@Component({
  selector: 'app-constellation-bg',
  template: `
    <div class="ambient-glow" aria-hidden="true"></div>
    <canvas #canvas class="constellation" aria-hidden="true"></canvas>
  `,
  styles: `
    .ambient-glow {
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      background:
        radial-gradient(circle at 15% 15%, rgba(255, 179, 71, 0.08), transparent 42%),
        radial-gradient(circle at 85% 25%, rgba(52, 211, 153, 0.06), transparent 40%),
        radial-gradient(circle at 50% 85%, rgba(255, 179, 71, 0.05), transparent 48%);
    }

    .constellation {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
      pointer-events: none;
      opacity: 0.5;
      contain: strict;
      transform: translateZ(0);
    }
  `,
})
export class ConstellationBgComponent implements OnInit, OnDestroy {
  @ViewChild('canvas', { static: true }) private canvasRef!: ElementRef<HTMLCanvasElement>;

  private rafId = 0;
  private particles: Particle[] = [];
  private mouse = { x: -9999, y: -9999 };
  private width = 0;
  private height = 0;

  private readonly handleResize = () => {
    const canvas = this.canvasRef.nativeElement;
    this.width = canvas.width = window.innerWidth;
    this.height = canvas.height = window.innerHeight;
    const count = Math.min(34, Math.floor((this.width * this.height) / 38000));
    this.particles = Array.from({ length: count }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.8,
    }));
  };

  private readonly handlePointerMove = (e: PointerEvent) => {
    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;
  };

  ngOnInit(): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = this.canvasRef.nativeElement.getContext('2d');
    if (!ctx) return;

    this.handleResize();
    window.addEventListener('resize', this.handleResize, { passive: true });
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });

    const maxDistSq = 130 * 130;
    const mouseDistSq = 160 * 160;
    let lastTime = 0;

    const draw = (now: number) => {
      this.rafId = requestAnimationFrame(draw);
      if (now - lastTime < 32) return; // ~30fps keeps canvas silky without taxing scroll
      lastTime = now;

      ctx.clearRect(0, 0, this.width, this.height);
      ctx.fillStyle = 'rgba(255, 179, 71, 0.55)';

      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > this.width) p.vx *= -1;
        if (p.y < 0 || p.y > this.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < this.particles.length; j++) {
          const q = this.particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const alpha = (1 - distSq / maxDistSq) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(237, 233, 223, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const mdx = p.x - this.mouse.x;
        const mdy = p.y - this.mouse.y;
        const mdistSq = mdx * mdx + mdy * mdy;
        if (mdistSq < mouseDistSq) {
          const alpha = (1 - mdistSq / mouseDistSq) * 0.28;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(this.mouse.x, this.mouse.y);
          ctx.strokeStyle = `rgba(255, 179, 71, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    };
    this.rafId = requestAnimationFrame(draw);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('pointermove', this.handlePointerMove);
  }
}
