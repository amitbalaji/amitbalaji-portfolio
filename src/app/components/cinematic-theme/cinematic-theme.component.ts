import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  QueryList,
  ViewChild,
  ViewChildren,
  computed,
  inject,
  signal,
} from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import * as THREE from 'three';
import {
  ABOUT_FACTS,
  ACHIEVEMENTS,
  CERT_REGISTER,
  CINEMATIC_PROFILE,
  CORE_PROJECTS,
  JOURNEY_MILESTONES,
  SKILL_BALLS,
  WHY_COUNTERS,
  WORK_SCREENS,
  WorkScreen,
} from '../../data/cinematic.data';
import { ThemeService } from '../../services/theme.service';
import { drawWorkScreen } from './work-screen-renderer';

gsap.registerPlugin(ScrollTrigger);

interface PhysicsBall {
  name: string;
  tone: 'black' | 'blue' | 'white';
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

@Component({
  selector: 'app-cinematic-theme',
  templateUrl: './cinematic-theme.component.html',
  styleUrl: './cinematic-theme.component.scss',
})
export class CinematicThemeComponent implements AfterViewInit, OnDestroy {
  readonly themeService = inject(ThemeService);

  readonly profile = CINEMATIC_PROFILE;
  readonly whyCounters = WHY_COUNTERS;
  readonly aboutFacts = ABOUT_FACTS;
  readonly workScreens = WORK_SCREENS;
  readonly coreProjects = CORE_PROJECTS;
  readonly journeyMilestones = JOURNEY_MILESTONES;
  readonly achievements = ACHIEVEMENTS;
  readonly certRegister = CERT_REGISTER;

  readonly activeWorkIndex = signal(0);
  readonly activeWork = computed(() => this.workScreens[this.activeWorkIndex()] ?? this.workScreens[0]);

  readonly activeProjectIndex = signal(0);
  readonly activeBeatIndex = signal(0);
  readonly activeProject = computed(
    () => this.coreProjects[this.activeProjectIndex()] ?? this.coreProjects[0],
  );
  readonly activeBeat = computed(
    () => this.activeProject().beats[this.activeBeatIndex()] ?? this.activeProject().beats[0],
  );

  readonly activeMilestoneIndex = signal(0);
  readonly journeyProgress = signal(0.16);
  readonly activeMilestone = computed(
    () => this.journeyMilestones[this.activeMilestoneIndex()] ?? this.journeyMilestones[0],
  );

  readonly activeAchievementIndex = signal(0);
  readonly activeAchievement = computed(
    () => this.achievements[this.activeAchievementIndex()] ?? this.achievements[0],
  );
  readonly activeRegisterCount = signal(1);

  readonly lightboxScreen = signal<WorkScreen | null>(null);
  readonly toastMsg = signal<string | null>(null);
  readonly localTime = signal(this.formatTime());

  @ViewChild('heroSection') private heroSection?: ElementRef<HTMLElement>;
  @ViewChild('heroRingHost') private heroRingHost?: ElementRef<HTMLElement>;
  @ViewChild('doorSection') private doorSection?: ElementRef<HTMLElement>;
  @ViewChild('archShell') private archShell?: ElementRef<HTMLElement>;
  @ViewChild('aboutInside') private aboutInside?: ElementRef<HTMLElement>;
  @ViewChild('doorLeaves') private doorLeaves?: ElementRef<HTMLElement>;
  @ViewChild('doorFrontCopy') private doorFrontCopy?: ElementRef<HTMLElement>;
  @ViewChild('doorHint') private doorHint?: ElementRef<HTMLElement>;
  @ViewChild('workSection') private workSection?: ElementRef<HTMLElement>;
  @ViewChild('reelTrack') private reelTrack?: ElementRef<HTMLElement>;
  @ViewChildren('reelCanvas') private reelCanvases?: QueryList<ElementRef<HTMLCanvasElement>>;
  @ViewChild('projectsSection') private projectsSection?: ElementRef<HTMLElement>;
  @ViewChild('skillsSection') private skillsSection?: ElementRef<HTMLElement>;
  @ViewChild('physicsArena') private physicsArena?: ElementRef<HTMLElement>;
  @ViewChild('physicsCanvas') private physicsCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('journeySection') private journeySection?: ElementRef<HTMLElement>;
  @ViewChild('recSection') private recSection?: ElementRef<HTMLElement>;

  private lenis?: Lenis;
  private gsapCtx?: gsap.Context;
  private tickerCb?: (time: number) => void;
  private clockTimer?: ReturnType<typeof setInterval>;
  private toastTimer?: ReturnType<typeof setTimeout>;

  private heroRaf = 0;
  private heroVisible = true;
  private threeRenderer?: THREE.WebGLRenderer;
  private physicsRaf = 0;
  private physicsVisible = false;
  private observers: IntersectionObserver[] = [];

  ngAfterViewInit(): void {
    this.clockTimer = setInterval(() => this.localTime.set(this.formatTime()), 1000);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.renderReelCanvases(0);

    if (reduced) {
      if (this.aboutInside?.nativeElement) this.aboutInside.nativeElement.style.opacity = '1';
      if (this.doorLeaves?.nativeElement) this.doorLeaves.nativeElement.style.display = 'none';
      this.activeRegisterCount.set(this.certRegister.length);
      return;
    }

    this.initLenisAndGsap();
    this.initThreeHeroRing();
    this.initPhysicsSkills();
  }

  private initLenisAndGsap(): void {
    this.lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    this.lenis.on('scroll', ScrollTrigger.update);

    this.tickerCb = (time: number) => {
      this.lenis?.raf(time * 1000);
    };
    gsap.ticker.add(this.tickerCb);
    gsap.ticker.lagSmoothing(0);

    this.gsapCtx = gsap.context(() => {
      // 2. WHY ME, THE DOOR
      if (
        this.doorSection?.nativeElement &&
        this.archShell?.nativeElement &&
        this.doorLeaves?.nativeElement &&
        this.aboutInside?.nativeElement
      ) {
        const leftLeaf = this.doorLeaves.nativeElement.querySelector('.cin-leaf-left');
        const rightLeaf = this.doorLeaves.nativeElement.querySelector('.cin-leaf-right');

        const doorTl = gsap.timeline({
          scrollTrigger: {
            trigger: this.doorSection.nativeElement,
            start: 'top top',
            end: '+=3200',
            pin: true,
            scrub: 0.8,
          },
        });

        doorTl
          .to(this.doorHint?.nativeElement ?? {}, { opacity: 0, duration: 0.2 })
          .to(this.doorFrontCopy?.nativeElement ?? {}, { opacity: 0, duration: 0.25 }, '<')
          .to(leftLeaf, { rotateY: -108, duration: 0.9, ease: 'power2.inOut' })
          .to(rightLeaf, { rotateY: 108, duration: 0.9, ease: 'power2.inOut' }, '<')
          .to(
            this.archShell.nativeElement,
            {
              width: '100vw',
              height: '100vh',
              borderRadius: '0px',
              duration: 1,
              ease: 'power2.inOut',
            },
            '-=0.3',
          )
          .to(this.aboutInside.nativeElement, { opacity: 1, duration: 0.5 }, '-=0.4')
          .to({}, { duration: 0.6 })
          .to(this.aboutInside.nativeElement, { opacity: 0, duration: 0.4 })
          .to(this.archShell.nativeElement, {
            width: '440px',
            height: '70vh',
            borderRadius: '240px 240px 0 0',
            duration: 0.7,
          })
          .to([leftLeaf, rightLeaf], { rotateY: 0, duration: 0.6 }, '<');
      }

      // 3. WORK, THE STUDIO
      if (this.workSection?.nativeElement && this.reelTrack?.nativeElement) {
        const track = this.reelTrack.nativeElement;
        const maxShift = (this.workScreens.length - 1) * 524;

        gsap.to(track, {
          x: -maxShift,
          ease: 'none',
          scrollTrigger: {
            trigger: this.workSection.nativeElement,
            start: 'top top',
            end: '+=2800',
            pin: true,
            scrub: 0.7,
            onUpdate: (self) => {
              const idx = Math.min(
                this.workScreens.length - 1,
                Math.round(self.progress * (this.workScreens.length - 1)),
              );
              this.activeWorkIndex.set(idx);
              this.renderReelCanvases(self.progress * 10);
            },
          },
        });
      }

      // 4. CORE PROJECTS (3 projects x 3 beats)
      if (this.projectsSection?.nativeElement) {
        ScrollTrigger.create({
          trigger: this.projectsSection.nativeElement,
          start: 'top top',
          end: '+=3000',
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            const totalBeats = this.coreProjects.length * 3;
            const step = Math.min(totalBeats - 1, Math.floor(self.progress * totalBeats));
            this.activeProjectIndex.set(Math.floor(step / 3));
            this.activeBeatIndex.set(step % 3);
          },
        });
      }

      // 5. SKILLS PIN
      if (this.skillsSection?.nativeElement) {
        ScrollTrigger.create({
          trigger: this.skillsSection.nativeElement,
          start: 'top top',
          end: '+=900',
          pin: true,
        });
      }

      // 6. JOURNEY DIAL
      if (this.journeySection?.nativeElement) {
        ScrollTrigger.create({
          trigger: this.journeySection.nativeElement,
          start: 'top top',
          end: '+=1800',
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            this.journeyProgress.set(Math.max(0.08, self.progress));
            const idx = Math.min(
              this.journeyMilestones.length - 1,
              Math.floor(self.progress * this.journeyMilestones.length),
            );
            this.activeMilestoneIndex.set(idx);
          },
        });
      }

      // 7. RECOGNITION
      if (this.recSection?.nativeElement) {
        ScrollTrigger.create({
          trigger: this.recSection.nativeElement,
          start: 'top top',
          end: '+=1800',
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            const idx = Math.min(
              this.achievements.length - 1,
              Math.floor(self.progress * this.achievements.length),
            );
            this.activeAchievementIndex.set(idx);
            const regCount = Math.max(1, Math.min(this.certRegister.length, Math.ceil(self.progress * this.certRegister.length)));
            this.activeRegisterCount.set(regCount);
          },
        });
      }
    });
  }

  private initThreeHeroRing(): void {
    const host = this.heroRingHost?.nativeElement;
    const hero = this.heroSection?.nativeElement;
    if (!host || !hero) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, host.clientWidth / Math.max(1, host.clientHeight), 0.1, 100);
    camera.position.set(0, 0.2, 0.1);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(renderer.domElement);
    this.threeRenderer = renderer;

    const group = new THREE.Group();
    scene.add(group);

    const textures: { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; tex: THREE.CanvasTexture; screen: WorkScreen }[] = [];
    const radius = 5.4;

    this.workScreens.forEach((screen, i) => {
      const c = document.createElement('canvas');
      c.width = 420;
      c.height = 250;
      const ctx = c.getContext('2d');
      if (ctx) drawWorkScreen(ctx, c.width, c.height, screen, i);

      const tex = new THREE.CanvasTexture(c);
      if (ctx) textures.push({ canvas: c, ctx, tex, screen });

      const geo = new THREE.PlaneGeometry(2.4, 1.42, 10, 1);
      const pos = geo.attributes['position'];
      for (let k = 0; k < pos.count; k++) {
        const x = pos.getX(k);
        pos.setZ(k, -0.18 * (x * x));
      }
      geo.computeVertexNormals();

      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(geo, mat);
      const angle = (i / this.workScreens.length) * Math.PI * 2;
      mesh.position.set(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
      mesh.lookAt(0, 0, 0);
      group.add(mesh);
    });

    const obs = new IntersectionObserver(
      (entries) => {
        this.heroVisible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.05 },
    );
    obs.observe(hero);
    this.observers.push(obs);

    let t = 0;
    const renderLoop = () => {
      this.heroRaf = requestAnimationFrame(renderLoop);
      if (!this.heroVisible) return;
      t += 0.016;
      group.rotation.y += 0.0022;
      if (Math.floor(t * 60) % 3 === 0) {
        textures.forEach((item) => {
          drawWorkScreen(item.ctx, item.canvas.width, item.canvas.height, item.screen, t);
          item.tex.needsUpdate = true;
        });
      }
      renderer.render(scene, camera);
    };
    this.heroRaf = requestAnimationFrame(renderLoop);
  }

  private renderReelCanvases(time: number): void {
    this.reelCanvases?.forEach((ref, idx) => {
      const c = ref.nativeElement;
      const ctx = c.getContext('2d');
      const screen = this.workScreens[idx];
      if (ctx && screen) {
        drawWorkScreen(ctx, c.width, c.height, screen, time + idx);
      }
    });
  }

  private initPhysicsSkills(): void {
    const arena = this.physicsArena?.nativeElement;
    const canvas = this.physicsCanvas?.nativeElement;
    if (!arena || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let balls: PhysicsBall[] = [];
    let dropped = false;

    const resetSize = () => {
      w = canvas.width = arena.clientWidth;
      h = canvas.height = Math.max(320, arena.clientHeight);
    };
    resetSize();

    const spawnBalls = () => {
      const baseR = Math.max(30, Math.min(46, Math.sqrt((w * h * 0.45) / (SKILL_BALLS.length * Math.PI))));
      balls = SKILL_BALLS.map((s, idx) => ({
        name: s.name,
        tone: s.tone,
        x: (w * 0.12) + ((idx * 73) % (w * 0.76)),
        y: -40 - Math.floor(idx / 6) * (baseR * 2.2),
        vx: (Math.random() - 0.5) * 2.5,
        vy: Math.random() * 2,
        r: baseR + (s.name.length > 9 ? 5 : 0),
      }));
    };

    const mouse = { x: -9999, y: -9999 };
    let dragged: PhysicsBall | null = null;
    let prevDrag = { x: 0, y: 0 };

    const getPos = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    canvas.addEventListener('pointerdown', (e) => {
      const p = getPos(e);
      for (let i = balls.length - 1; i >= 0; i--) {
        const b = balls[i];
        if (Math.hypot(p.x - b.x, p.y - b.y) <= b.r) {
          dragged = b;
          prevDrag = p;
          canvas.setPointerCapture(e.pointerId);
          break;
        }
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      const p = getPos(e);
      mouse.x = p.x;
      mouse.y = p.y;
      if (dragged) {
        dragged.vx = (p.x - prevDrag.x) * 0.85;
        dragged.vy = (p.y - prevDrag.y) * 0.85;
        dragged.x = p.x;
        dragged.y = p.y;
        prevDrag = p;
      }
    });

    const release = () => {
      dragged = null;
    };
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);

    const obs = new IntersectionObserver(
      (entries) => {
        this.physicsVisible = entries[0]?.isIntersecting ?? false;
        if (this.physicsVisible && !dropped) {
          dropped = true;
          resetSize();
          spawnBalls();
        }
      },
      { threshold: 0.1 },
    );
    obs.observe(arena);
    this.observers.push(obs);

    const step = () => {
      this.physicsRaf = requestAnimationFrame(step);
      if (!this.physicsVisible || balls.length === 0) return;

      // Physics step (gravity + 6 collision iterations)
      for (const b of balls) {
        if (b === dragged) continue;
        b.vy += 0.42;
        b.vx *= 0.992;
        b.vy *= 0.992;
        b.x += b.vx;
        b.y += b.vy;

        // Cursor repulsion
        const dxm = b.x - mouse.x;
        const dym = b.y - mouse.y;
        const dm = Math.hypot(dxm, dym);
        if (dm > 1 && dm < b.r + 54) {
          const push = (b.r + 54 - dm) * 0.08;
          b.vx += (dxm / dm) * push;
          b.vy += (dym / dm) * push;
        }

        // Walls & floor
        if (b.x - b.r < 0) {
          b.x = b.r;
          b.vx *= -0.6;
        } else if (b.x + b.r > w) {
          b.x = w - b.r;
          b.vx *= -0.6;
        }
        if (b.y + b.r > h) {
          b.y = h - b.r;
          b.vy *= -0.45;
        }
      }

      for (let iter = 0; iter < 6; iter++) {
        for (let i = 0; i < balls.length; i++) {
          for (let j = i + 1; j < balls.length; j++) {
            const a = balls[i];
            const b = balls[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 0.01;
            const minDist = a.r + b.r + 2;
            if (dist < minDist) {
              const overlap = (minDist - dist) * 0.5;
              const nx = dx / dist;
              const ny = dy / dist;
              if (a !== dragged) {
                a.x -= nx * overlap;
                a.y -= ny * overlap;
              }
              if (b !== dragged) {
                b.x += nx * overlap;
                b.y += ny * overlap;
              }
            }
          }
        }
      }

      ctx.clearRect(0, 0, w, h);
      for (const b of balls) {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        if (b.tone === 'black') {
          ctx.fillStyle = '#0a0b0f';
          ctx.fill();
        } else if (b.tone === 'blue') {
          ctx.fillStyle = '#84afe5';
          ctx.fill();
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.fill();
          ctx.strokeStyle = 'rgba(10, 11, 15, 0.25)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Glossy top highlight
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.25, b.y - b.r * 0.28, b.r * 0.32, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        ctx.fill();

        ctx.fillStyle = b.tone === 'black' ? '#f4f4f2' : '#0a0b0f';
        ctx.font = '500 11px "Inter Tight Variable", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.name, b.x, b.y, b.r * 1.75);
      }
    };
    this.physicsRaf = requestAnimationFrame(step);
  }

  selectProject(idx: number): void {
    this.activeProjectIndex.set(idx);
    this.activeBeatIndex.set(0);
  }

  openLightbox(screen: WorkScreen): void {
    this.lightboxScreen.set(screen);
  }

  scrollTo(event: Event, selector: string): void {
    event.preventDefault();
    if (this.lenis) {
      this.lenis.scrollTo(selector);
    } else {
      document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.toastMsg.set(`Copied: ${this.profile.email}`);
    } catch {
      this.toastMsg.set(this.profile.email);
    }
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMsg.set(null), 2400);
  }

  private formatTime(): string {
    return new Date().toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.heroRaf);
    cancelAnimationFrame(this.physicsRaf);
    if (this.clockTimer) clearInterval(this.clockTimer);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.observers.forEach((o) => o.disconnect());
    if (this.tickerCb) gsap.ticker.remove(this.tickerCb);
    this.gsapCtx?.revert();
    this.lenis?.destroy();
    this.threeRenderer?.dispose();
  }
}
