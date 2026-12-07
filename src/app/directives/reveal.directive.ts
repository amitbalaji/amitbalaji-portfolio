import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

@Directive({
  selector: '[appReveal]',
})
export class RevealDirective implements OnInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const node = this.el.nativeElement;
    node.classList.add('reveal');

    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          node.classList.add('is-visible');
          this.animateCounters(node);
          this.observer?.unobserve(node);
        }
      },
      { threshold: 0.14 },
    );

    this.observer.observe(node);
  }

  private animateCounters(root: HTMLElement): void {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const counters = root.querySelectorAll<HTMLElement>('[data-count]');
    counters.forEach((counter) => {
      if (counter.dataset['animated']) return;
      counter.dataset['animated'] = '1';

      const target = parseFloat(counter.dataset['count'] ?? '0');
      const decimals = parseInt(counter.dataset['decimals'] ?? '0', 10);
      const prefix = counter.dataset['prefix'] ?? '';
      const suffix = counter.dataset['suffix'] ?? '';

      if (reduced) {
        counter.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
        return;
      }

      const duration = 1400;
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = (target * eased).toFixed(decimals);
        counter.textContent = `${prefix}${value}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
