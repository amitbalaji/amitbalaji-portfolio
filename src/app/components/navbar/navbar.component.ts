import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  template: `
    <div class="scroll-progress" [style.transform]="'scaleX(' + scrollProgress() + ')'"></div>
    <header class="nav-wrap">
      <nav class="navbar" aria-label="Primary navigation">
        <a href="#top" class="brand">
          <span class="brand-dot" aria-hidden="true"></span>
          <span>Amit Balaji</span>
        </a>
        <div class="nav-links">
          @for (item of navItems; track item.id) {
            <a [href]="'#' + item.id" [class.active]="activeSection() === item.id">{{ item.label }}</a>
          }
        </div>
        <div class="nav-actions">
          <div class="theme-switch" role="group" aria-label="Theme switcher">
            <button
              type="button"
              class="theme-btn"
              [class.active]="themeService.theme() === 'cinematic'"
              (click)="themeService.setTheme('cinematic')"
            >
              Cinematic
            </button>
            <button
              type="button"
              class="theme-btn"
              [class.active]="themeService.theme() === 'midnight'"
              (click)="themeService.setTheme('midnight')"
            >
              Midnight
            </button>
            <button
              type="button"
              class="theme-btn"
              [class.active]="themeService.theme() === 'editorial'"
              (click)="themeService.setTheme('editorial')"
            >
              Editorial
            </button>
          </div>
          <a href="#contact" class="nav-cta">Let's Talk ↗</a>
        </div>
      </nav>
    </header>
  `,
  styles: `
    .scroll-progress {
      position: fixed;
      top: 0;
      left: 0;
      height: 3px;
      width: 100%;
      transform-origin: 0 50%;
      background: linear-gradient(90deg, var(--beacon), #ffd28a, var(--emerald));
      z-index: 100;
      box-shadow: 0 0 12px rgba(255, 179, 71, 0.6);
    }

    .nav-wrap {
      position: fixed;
      top: 16px;
      left: 50%;
      transform: translateX(-50%);
      width: min(1200px, calc(100% - 32px));
      z-index: 90;
    }

    .navbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 12px 22px;
      border-radius: 999px;
      background: rgba(11, 20, 17, 0.72);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--border);
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: var(--serif);
      font-size: 19px;
      font-weight: 600;
      letter-spacing: -0.02em;
    }

    .brand-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--beacon);
      box-shadow: 0 0 12px var(--beacon);
      animation: pulse-dot 2.4s ease-in-out infinite;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 6px;

      a {
        padding: 7px 14px;
        font-size: 14px;
        font-weight: 500;
        color: var(--muted);
        border-radius: 999px;
        transition: color 0.2s, background 0.2s;

        &:hover,
        &.active {
          color: var(--chalk);
          background: rgba(255, 255, 255, 0.06);
        }

        &.active {
          color: var(--beacon);
        }
      }
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .theme-switch {
      display: inline-flex;
      padding: 3px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid var(--border);
    }

    .theme-btn {
      padding: 5px 11px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      color: var(--muted);
      transition: background 0.2s, color 0.2s;

      &.active {
        background: var(--beacon);
        color: #08100e;
      }
    }

    .nav-cta {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      border-radius: 999px;
      background: var(--beacon);
      color: #09110e;
      font-size: 13.5px;
      font-weight: 600;
      transition: transform 0.25s var(--ease-out-expo), box-shadow 0.25s;

      &:hover {
        transform: translateY(-1px);
        box-shadow: 0 8px 24px rgba(255, 179, 71, 0.35);
      }
    }

    @media (max-width: 680px) {
      .nav-links {
        display: none;
      }
    }
  `,
})
export class NavbarComponent implements OnInit, OnDestroy {
  readonly themeService = inject(ThemeService);
  readonly scrollProgress = signal(0);
  readonly activeSection = signal('');

  readonly navItems = [
    { id: 'impact', label: 'Impact' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
  ];

  private rafPending = false;
  private sectionObserver?: IntersectionObserver;

  private readonly onScroll = () => {
    if (this.rafPending) return;
    this.rafPending = true;
    requestAnimationFrame(() => {
      this.rafPending = false;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      this.scrollProgress.set(docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0);
    });
  };

  ngOnInit(): void {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();

    if (typeof IntersectionObserver !== 'undefined') {
      this.sectionObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              this.activeSection.set(entry.target.id);
            }
          }
        },
        { rootMargin: '-35% 0px -55% 0px' },
      );
      for (const item of this.navItems) {
        const el = document.getElementById(item.id);
        if (el) this.sectionObserver.observe(el);
      }
    }
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    this.sectionObserver?.disconnect();
  }
}
