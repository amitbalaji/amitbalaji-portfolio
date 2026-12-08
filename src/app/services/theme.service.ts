import { Injectable, effect, signal } from '@angular/core';

export type PortfolioTheme = 'cinematic' | 'midnight' | 'editorial';

const STORAGE_KEY = 'ab-portfolio-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<PortfolioTheme>(this.loadInitialTheme());

  constructor() {
    effect(() => {
      const current = this.theme();
      document.documentElement.setAttribute('data-theme', current);
      try {
        localStorage.setItem(STORAGE_KEY, current);
      } catch {
        // Ignore storage errors in restricted contexts
      }
    });
  }

  setTheme(next: PortfolioTheme): void {
    this.theme.set(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggle(): void {
    const order: PortfolioTheme[] = ['cinematic', 'midnight', 'editorial'];
    const next = order[(order.indexOf(this.theme()) + 1) % order.length];
    this.setTheme(next);
  }

  private loadInitialTheme(): PortfolioTheme {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'cinematic' || saved === 'editorial' || saved === 'midnight') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'cinematic';
  }
}
