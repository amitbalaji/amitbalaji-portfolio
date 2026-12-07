import { Component, computed, signal } from '@angular/core';
import { PROJECTS, ProjectCategory } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

type FilterType = 'all' | ProjectCategory;

@Component({
  selector: 'app-projects',
  imports: [RevealDirective],
  template: `
    <section id="projects" class="section-block" appReveal>
      <div class="section-label">Selected Work</div>
      <h2 class="section-title">Key Projects &amp; AI Systems</h2>
      <p class="section-sub">
        Enterprise migrations, schema-driven Next.js architectures, micro-frontend platforms, and local RAG pipelines.
      </p>

      <div class="filter-bar" role="tablist" aria-label="Filter projects">
        @for (tab of tabs; track tab.key) {
          <button
            type="button"
            class="filter-btn"
            [class.active]="activeFilter() === tab.key"
            role="tab"
            [attr.aria-selected]="activeFilter() === tab.key"
            (click)="activeFilter.set(tab.key)"
          >
            {{ tab.label }}
          </button>
        }
      </div>

      <div class="projects-grid">
        @for (project of filteredProjects(); track project.id) {
          <article
            class="project-card"
            [class.featured]="project.featured"
            (pointermove)="onCardMove($event)"
            (pointerleave)="onCardLeave($event)"
          >
            <div>
              <span class="project-tag">{{ project.tag }}</span>
              <h3 class="project-title">{{ project.title }}</h3>
              <p class="project-desc">{{ project.description }}</p>
              <div class="tech-pills">
                @for (t of project.tech; track t) {
                  <span class="tech-pill">{{ t }}</span>
                }
              </div>
            </div>

            @if (project.benchmark; as bench) {
              <div class="benchmark-box" appReveal>
                <div class="bench-row">
                  <div class="bench-head">
                    <span>{{ bench.beforeLabel }}</span>
                    <span>{{ bench.beforeValue }}</span>
                  </div>
                  <div class="bench-bar-bg"><div class="bench-bar before"></div></div>
                </div>
                <div class="bench-row">
                  <div class="bench-head">
                    <span class="bench-accent">{{ bench.afterLabel }}</span>
                    <span class="bench-good">{{ bench.afterValue }}</span>
                  </div>
                  <div class="bench-bar-bg"><div class="bench-bar after"></div></div>
                </div>
              </div>
            }
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    .filter-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin: 34px 0 28px;
    }

    .filter-btn {
      padding: 8px 18px;
      border-radius: 999px;
      border: 1px solid var(--border);
      font-size: 14px;
      font-weight: 500;
      color: var(--muted);
      background: rgba(255, 255, 255, 0.02);
      transition: all 0.25s var(--ease-out-expo);

      &:hover {
        color: var(--chalk);
        border-color: rgba(255, 255, 255, 0.25);
      }

      &.active {
        background: var(--beacon);
        color: #08100e;
        border-color: var(--beacon);
        font-weight: 600;
      }
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 22px;
    }

    .project-card {
      position: relative;
      padding: 30px;
      border-radius: 22px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.35s var(--ease-out-expo), border-color 0.3s;
      transform-style: preserve-3d;

      &::before {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(
          500px circle at var(--mx, 50%) var(--my, 50%),
          rgba(255, 179, 71, 0.1),
          transparent 45%
        );
        opacity: 0;
        transition: opacity 0.3s;
        pointer-events: none;
      }

      &:hover {
        border-color: var(--border-strong);

        &::before {
          opacity: 1;
        }
      }

      &.featured {
        grid-column: span 2;
        display: grid;
        grid-template-columns: 1.2fr 0.8fr;
        gap: 32px;
        align-items: center;
        background: linear-gradient(135deg, rgba(20, 38, 33, 0.88), rgba(11, 20, 17, 0.92));
        border-color: rgba(255, 179, 71, 0.26);
      }
    }

    .project-tag {
      display: inline-block;
      font-family: var(--mono);
      font-size: 11.5px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--beacon);
      margin-bottom: 10px;
    }

    .project-title {
      font-family: var(--serif);
      font-size: 28px;
      font-weight: 500;
      line-height: 1.15;
      margin-bottom: 12px;
    }

    .project-desc {
      color: #cbd3ce;
      font-size: 15px;
      margin-bottom: 18px;
    }

    .tech-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: auto;
    }

    .tech-pill {
      font-family: var(--mono);
      font-size: 12px;
      padding: 4px 10px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.08);
      color: #d6ded9;
    }

    .benchmark-box {
      padding: 24px;
      border-radius: 16px;
      background: rgba(8, 16, 14, 0.78);
      border: 1px solid var(--border);

      &.is-visible {
        .bench-bar.before {
          width: 100%;
        }
        .bench-bar.after {
          width: 87.8%;
        }
      }
    }

    .bench-row {
      margin-bottom: 16px;
      &:last-child {
        margin-bottom: 0;
      }
    }

    .bench-head {
      display: flex;
      justify-content: space-between;
      font-family: var(--mono);
      font-size: 12.5px;
      margin-bottom: 6px;
    }

    .bench-accent {
      color: var(--beacon);
    }

    .bench-good {
      color: var(--emerald);
    }

    .bench-bar-bg {
      height: 10px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      overflow: hidden;
    }

    .bench-bar {
      height: 100%;
      border-radius: 999px;
      width: 0;
      transition: width 1.2s var(--ease-out-expo);

      &.before {
        background: #64748b;
      }

      &.after {
        background: linear-gradient(90deg, var(--beacon), var(--emerald));
      }
    }

    @media (max-width: 960px) {
      .projects-grid {
        grid-template-columns: 1fr;
      }
      .project-card.featured {
        grid-column: span 1;
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ProjectsComponent {
  readonly activeFilter = signal<FilterType>('all');

  readonly tabs: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'All Projects' },
    { key: 'enterprise', label: 'Enterprise & Cloud' },
    { key: 'ai', label: 'AI & GenAI' },
    { key: 'architecture', label: 'Architecture' },
  ];

  readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(filter));
  });

  onCardMove(e: PointerEvent): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget as HTMLElement;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);
    const rx = (y / rect.height - 0.5) * -4;
    const ry = (x / rect.width - 0.5) * 4;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-2px)`;
  }

  onCardLeave(e: PointerEvent): void {
    (e.currentTarget as HTMLElement).style.transform = '';
  }
}
