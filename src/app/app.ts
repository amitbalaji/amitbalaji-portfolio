import { Component, ElementRef, OnDestroy, OnInit, ViewChild, inject, signal } from '@angular/core';
import { CinematicThemeComponent } from './components/cinematic-theme/cinematic-theme.component';
import { ConstellationBgComponent } from './components/constellation-bg/constellation-bg.component';
import { EditorialThemeComponent } from './components/editorial-theme/editorial-theme.component';
import { HeroComponent } from './components/hero/hero.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProjectsComponent } from './components/projects/projects.component';
import {
  CERTIFICATIONS,
  CLIENT_MARQUEE,
  EXPERIENCES,
  IMPACT_METRICS,
  PROFILE,
  SKILL_CATEGORIES,
} from './data/portfolio.data';
import { RevealDirective } from './directives/reveal.directive';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  imports: [
    CinematicThemeComponent,
    ConstellationBgComponent,
    NavbarComponent,
    HeroComponent,
    ProjectsComponent,
    EditorialThemeComponent,
    RevealDirective,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit, OnDestroy {
  @ViewChild('timelineRef') private timelineRef?: ElementRef<HTMLElement>;

  readonly themeService = inject(ThemeService);
  readonly profile = PROFILE;
  readonly clients = CLIENT_MARQUEE;
  readonly metrics = IMPACT_METRICS;
  readonly experiences = EXPERIENCES;
  readonly skillCategories = SKILL_CATEGORIES;
  readonly certifications = CERTIFICATIONS;

  readonly timelineProgress = signal(0);
  readonly toastMessage = signal<string | null>(null);

  private toastTimer?: ReturnType<typeof setTimeout>;
  private rafPending = false;

  private readonly onScroll = () => {
    if (this.rafPending) return;
    this.rafPending = true;
    requestAnimationFrame(() => {
      this.rafPending = false;
      const timeline = this.timelineRef?.nativeElement;
      if (!timeline) return;
      const rect = timeline.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.65;
      const pct = Math.max(0, Math.min(1, (viewMid - rect.top) / rect.height));
      this.timelineProgress.set(pct);
    });
  };

  ngOnInit(): void {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    if (this.toastTimer) clearTimeout(this.toastTimer);
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.showToast(`Email copied: ${this.profile.email}`);
    } catch {
      this.showToast(`Email: ${this.profile.email}`);
    }
  }

  private showToast(msg: string): void {
    this.toastMessage.set(msg);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMessage.set(null), 2600);
  }
}
