import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { ARCHITECTURE_CUBES, PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-hero',
  template: `
    <section class="hero">
      <div>
        <div class="status-pill">
          <span class="dot" aria-hidden="true"></span>
          <span>9+ Years · Lead Frontend Engineer &amp; Architect</span>
        </div>

        <h1 class="hero-title">
          <span class="line"><span class="line-inner">Amit</span></span>
          <span class="line"><span class="line-inner">Balaji<em>.</em></span></span>
        </h1>

        <div class="role-rotator" aria-live="polite">
          <span>{{ currentRole() }}</span><span class="cursor-blink" aria-hidden="true"></span>
        </div>

        <p class="hero-desc">
          Designing, modernizing, and scaling enterprise web applications across Telecom, Banking, Insurance, and
          Digital platforms for global clients including <strong>Verizon</strong>, <strong>Meta</strong>,
          <strong>The AA</strong>, and <strong>Morgan Stanley</strong> — pairing Angular &amp; React architecture with
          RAG, local LLMs via Ollama, and Core Web Vitals optimization.
        </p>

        <div class="hero-actions">
          <a href="#projects" class="btn-primary">Explore Key Projects ↓</a>
          <a [href]="profile.linkedin" target="_blank" rel="noopener" class="btn-ghost">LinkedIn ↗</a>
          <a [href]="profile.github" target="_blank" rel="noopener" class="btn-ghost">GitHub ↗</a>
        </div>
      </div>

      <div class="stage-wrap" [class.is-ready]="stageReady()" aria-hidden="true">
        <div class="orbit-ring"></div>
        <div class="orbit-ring-2"></div>
        <div class="cluster" [style.transform]="clusterTransform()">
          @for (cube of cubes; track cube.title) {
            <div
              class="cube"
              [class.hot]="cube.variant === 'hot'"
              [class.ai]="cube.variant === 'ai'"
              [attr.style]="cube.style"
            >
              <div class="cube-float">
                <div class="face f-front">
                  <span>{{ cube.label }}</span>
                  <strong>{{ cube.title }}</strong>
                </div>
                <div class="face f-back"></div>
                <div class="face f-right"></div>
                <div class="face f-left"></div>
                <div class="face f-top"></div>
                <div class="face f-bottom"></div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero {
      min-height: 100vh;
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      align-items: center;
      gap: 48px;
      padding-top: 120px;
      padding-bottom: 64px;
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      padding: 6px 14px;
      border-radius: 999px;
      border: 1px solid rgba(52, 211, 153, 0.3);
      background: rgba(52, 211, 153, 0.08);
      font-size: 13px;
      color: #a7f3d0;
      margin-bottom: 24px;

      .dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--emerald);
        box-shadow: 0 0 10px var(--emerald);
        animation: pulse-dot 2s infinite;
      }
    }

    .hero-title {
      font-family: var(--serif);
      font-weight: 300;
      font-size: clamp(52px, 7.2vw, 102px);
      line-height: 0.94;
      letter-spacing: -0.035em;
      margin-bottom: 22px;

      .line {
        display: block;
        overflow: hidden;

        &:nth-child(2) .line-inner {
          animation-delay: 0.12s;
        }
      }

      .line-inner {
        display: inline-block;
        transform: translateY(110%);
        opacity: 0;
        animation: rise-in 0.9s var(--ease-out-expo) forwards;
      }

      em {
        font-style: italic;
        color: var(--beacon);
      }
    }

    @keyframes rise-in {
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    .role-rotator {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: var(--mono);
      font-size: 15px;
      color: var(--beacon);
      margin-bottom: 18px;
      min-height: 24px;
    }

    .cursor-blink {
      display: inline-block;
      width: 2px;
      height: 16px;
      background: var(--beacon);
      animation: blink 0.9s step-end infinite;
    }

    @keyframes blink {
      50% {
        opacity: 0;
      }
    }

    .hero-desc {
      font-size: 18px;
      color: #cdd5d0;
      max-width: 54ch;
      margin-bottom: 32px;
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      align-items: center;
    }

    .stage-wrap {
      position: relative;
      height: 460px;
      perspective: 1100px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .orbit-ring {
      position: absolute;
      width: 340px;
      height: 340px;
      border-radius: 50%;
      border: 1px dashed rgba(255, 179, 71, 0.24);
      transform: rotateX(72deg);
      animation: orbit-spin 22s linear infinite;
      pointer-events: none;
    }

    .orbit-ring-2 {
      position: absolute;
      width: 240px;
      height: 240px;
      border-radius: 50%;
      border: 1px solid rgba(52, 211, 153, 0.18);
      transform: rotateX(72deg) rotateY(15deg);
      animation: orbit-spin 16s linear infinite reverse;
      pointer-events: none;
    }

    @keyframes orbit-spin {
      to {
        transform: rotateX(72deg) rotateZ(360deg);
      }
    }

    .cluster {
      position: relative;
      width: 100%;
      height: 100%;
      transform-style: preserve-3d;
      transition: transform 0.2s ease-out;
    }

    .cube {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 0;
      height: 0;
      transform-style: preserve-3d;
      opacity: 0;
      transform: translate3d(var(--fx), var(--fy), var(--fz)) scale(0.1);
      transition: transform 1.2s var(--ease-out-expo), opacity 0.9s ease;
    }

    .stage-wrap.is-ready .cube {
      opacity: 1;
      transform: translate3d(var(--x), var(--y), var(--z)) scale(1);
    }

    .cube-float {
      transform-style: preserve-3d;
      animation: float-cube var(--dur, 6s) ease-in-out infinite alternate;
      animation-delay: var(--delay, 0s);
    }

    @keyframes float-cube {
      from {
        transform: translateY(-6px);
      }
      to {
        transform: translateY(8px);
      }
    }

    .face {
      position: absolute;
      width: 96px;
      height: 96px;
      left: -48px;
      top: -48px;
      border: 1px solid rgba(237, 233, 223, 0.2);
      background: rgba(18, 32, 28, 0.94);
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 10px;
      font-family: var(--mono);
      font-size: 10.5px;
      color: var(--muted);
      transition: border-color 0.3s, background 0.3s, box-shadow 0.3s;

      strong {
        color: var(--chalk);
        font-weight: 600;
        font-size: 11.5px;
      }

      &.f-front {
        transform: translateZ(48px);
      }
      &.f-back {
        transform: rotateY(180deg) translateZ(48px);
      }
      &.f-right {
        transform: rotateY(90deg) translateZ(48px);
      }
      &.f-left {
        transform: rotateY(-90deg) translateZ(48px);
      }
      &.f-top {
        transform: rotateX(90deg) translateZ(48px);
      }
      &.f-bottom {
        transform: rotateX(-90deg) translateZ(48px);
      }
    }

    .cube.hot .face {
      background: rgba(255, 179, 71, 0.92);
      border-color: rgba(255, 225, 170, 0.8);
      color: #141c19;
      box-shadow: 0 0 32px rgba(255, 179, 71, 0.35);

      strong {
        color: #08100e;
      }
    }

    .cube.ai .face {
      background: rgba(16, 48, 39, 0.92);
      border-color: rgba(52, 211, 153, 0.45);
      box-shadow: 0 0 24px rgba(52, 211, 153, 0.18);
    }

    .cube:hover .face {
      border-color: var(--beacon);
    }

    @media (max-width: 960px) {
      .hero {
        grid-template-columns: 1fr;
        padding-top: 110px;
      }
      .stage-wrap {
        height: 360px;
        order: -1;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .hero-title .line-inner,
      .cube {
        opacity: 1 !important;
        transform: none !important;
      }
    }
  `,
})
export class HeroComponent implements OnInit, OnDestroy {
  readonly profile = PROFILE;
  readonly cubes = ARCHITECTURE_CUBES;
  readonly stageReady = signal(false);
  readonly currentRole = signal(PROFILE.roles[0]);
  readonly clusterTransform = signal('rotateX(-16deg) rotateY(-26deg)');

  private rafId = 0;
  private timerId?: ReturnType<typeof setTimeout>;
  private targetX = -16;
  private targetY = -26;
  private currentX = -16;
  private currentY = -26;

  private readonly onPointerMove = (e: PointerEvent) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    this.targetY = -26 + nx * 24;
    this.targetX = -16 - ny * 16;
  };

  ngOnInit(): void {
    requestAnimationFrame(() => {
      setTimeout(() => this.stageReady.set(true), 120);
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    const animateCluster = () => {
      this.currentX += (this.targetX - this.currentX) * 0.08;
      this.currentY += (this.targetY - this.currentY) * 0.08;
      this.clusterTransform.set(`rotateX(${this.currentX}deg) rotateY(${this.currentY}deg)`);
      this.rafId = requestAnimationFrame(animateCluster);
    };
    this.rafId = requestAnimationFrame(animateCluster);

    let roleIdx = 0;
    let charIdx = PROFILE.roles[0].length;
    let deleting = true;

    const tick = () => {
      const word = PROFILE.roles[roleIdx];
      if (deleting) {
        charIdx--;
        this.currentRole.set(word.slice(0, charIdx));
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % PROFILE.roles.length;
          this.timerId = setTimeout(tick, 320);
          return;
        }
        this.timerId = setTimeout(tick, 32);
      } else {
        charIdx++;
        this.currentRole.set(word.slice(0, charIdx));
        if (charIdx === word.length) {
          deleting = true;
          this.timerId = setTimeout(tick, 2200);
          return;
        }
        this.timerId = setTimeout(tick, 55);
      }
    };
    this.timerId = setTimeout(tick, 2000);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.rafId);
    if (this.timerId) clearTimeout(this.timerId);
    window.removeEventListener('pointermove', this.onPointerMove);
  }
}
