import { Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import {
  CERTIFICATIONS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  ProjectCategory,
} from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';
import { ThemeService } from '../../services/theme.service';

type FilterType = 'all' | ProjectCategory;

interface TechIconSkill {
  name: string;
  svg: string;
}

interface SkillSection {
  heading: string;
  items: TechIconSkill[];
}

const TECH_ICONS: SkillSection[] = [
  {
    heading: 'USING NOW:',
    items: [
      {
        name: 'ANGULAR',
        svg: `<svg viewBox="0 0 64 64"><polygon points="32,4 6,13 10,47 32,60 54,47 58,13" fill="#DD0031"/><polygon points="32,4 32,60 54,47 58,13" fill="#C3002F"/><path d="M32 13L17 46h5.5l3-7.5h13l3 7.5H47L32 13zm4.2 21h-8.4L32 23.5 36.2 34z" fill="#fff"/></svg>`,
      },
      {
        name: 'REACT',
        svg: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="5.5" fill="#61DAFB"/><g fill="none" stroke="#61DAFB" stroke-width="2.6"><ellipse cx="32" cy="32" rx="26" ry="10"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(120 32 32)"/></g></svg>`,
      },
      {
        name: 'NEXT.JS',
        svg: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="#000"/><path d="M23 43V21l22 28h-4.5L26 29.5V43H23zm16-22h3v15l-3-3.8V21z" fill="#fff"/></svg>`,
      },
      {
        name: 'TYPESCRIPT',
        svg: `<svg viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="52" rx="6" fill="#3178C6"/><text x="34" y="48" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="26" fill="#fff">TS</text></svg>`,
      },
      {
        name: 'JAVASCRIPT',
        svg: `<svg viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="52" rx="4" fill="#F7DF1E"/><text x="36" y="48" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="26" fill="#000">JS</text></svg>`,
      },
      {
        name: 'HTML5',
        svg: `<svg viewBox="0 0 64 64"><polygon points="10,6 54,6 50,50 32,58 14,50" fill="#E34F26"/><polygon points="32,10 50,10 47,47 32,53" fill="#EF652A"/><path d="M20 18h24l-.8 6H26l.6 6h16l-1.5 14-9.1 3-9.1-3-.6-7h5.8l.3 3.2 3.6 1.2 3.6-1.2.5-5.2H21.2L20 18z" fill="#fff"/></svg>`,
      },
      {
        name: 'CSS3 / SCSS',
        svg: `<svg viewBox="0 0 64 64"><polygon points="10,6 54,6 50,50 32,58 14,50" fill="#1572B6"/><polygon points="32,10 50,10 47,47 32,53" fill="#33A9DC"/><path d="M20 18h24l-1 6H26l.5 5h16l-1.4 15-9.1 3-9.1-3-.6-7h5.8l.3 3.2 3.6 1.1 3.6-1.1.5-5.2H21l-.5-6h16.5l.4-4H20.6L20 18z" fill="#fff"/></svg>`,
      },
      {
        name: 'GIT',
        svg: `<svg viewBox="0 0 64 64"><rect x="14" y="14" width="36" height="36" rx="6" transform="rotate(45 32 32)" fill="#F05032"/><circle cx="32" cy="23" r="3.5" fill="#fff"/><circle cx="32" cy="41" r="3.5" fill="#fff"/><circle cx="41" cy="32" r="3.5" fill="#fff"/><path d="M32 23v18M32 23l9 9" stroke="#fff" stroke-width="3"/></svg>`,
      },
    ],
  },
  {
    heading: 'AI & BACKEND:',
    items: [
      {
        name: 'NODE.JS',
        svg: `<svg viewBox="0 0 64 64"><polygon points="32,4 56,18 56,46 32,60 8,46 8,18" fill="#539E43"/><text x="32" y="38" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="16" fill="#fff">NODE</text></svg>`,
      },
      {
        name: 'NESTJS',
        svg: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="25" fill="#E0234E"/><path d="M21 40c2-12 10-19 22-17-5 4-8 8-9 14 4-2 7-1 10 1-6 5-15 6-23 2z" fill="#fff"/></svg>`,
      },
      {
        name: 'RAG & OLLAMA',
        svg: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="25" fill="#111"/><circle cx="23" cy="28" r="3.5" fill="#fff"/><circle cx="41" cy="28" r="3.5" fill="#fff"/><path d="M22 40c3 4 17 4 20 0" fill="none" stroke="#FFB347" stroke-width="3" stroke-linecap="round"/><path d="M18 18c2-6 8-8 14-4 6-4 12-2 14 4" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>`,
      },
      {
        name: 'MCP SERVERS',
        svg: `<svg viewBox="0 0 64 64"><rect x="8" y="8" width="48" height="48" rx="12" fill="#18181B"/><circle cx="22" cy="24" r="4" fill="#FFB347"/><circle cx="42" cy="24" r="4" fill="#34D399"/><circle cx="32" cy="42" r="4" fill="#fff"/><path d="M22 24L42 24L32 42Z" fill="none" stroke="#fff" stroke-width="2"/></svg>`,
      },
    ],
  },
  {
    heading: 'OTHER SKILLS:',
    items: [
      {
        name: 'AWS ECS',
        svg: `<svg viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="52" rx="10" fill="#232F3E"/><text x="32" y="34" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="17" fill="#fff">AWS</text><path d="M16 42c10 7 22 7 32 0" fill="none" stroke="#FF9900" stroke-width="3.5" stroke-linecap="round"/></svg>`,
      },
      {
        name: 'DOCKER',
        svg: `<svg viewBox="0 0 64 64"><rect x="14" y="24" width="8" height="7" fill="#2496ED"/><rect x="24" y="24" width="8" height="7" fill="#2496ED"/><rect x="34" y="24" width="8" height="7" fill="#2496ED"/><rect x="24" y="15" width="8" height="7" fill="#2496ED"/><rect x="34" y="15" width="8" height="7" fill="#2496ED"/><path d="M8 34h46c-2 12-12 18-26 18-13 0-21-7-20-18z" fill="#066DA5"/></svg>`,
      },
      {
        name: 'TERRAFORM',
        svg: `<svg viewBox="0 0 64 64"><polygon points="10,12 24,20 24,36 10,28" fill="#5C4EE5"/><polygon points="26,21 40,29 40,45 26,37" fill="#7B42BC"/><polygon points="42,21 56,13 56,29 42,37" fill="#5C4EE5"/><polygon points="26,39 40,47 40,58 26,50" fill="#5C4EE5"/></svg>`,
      },
      {
        name: 'RXJS',
        svg: `<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#B7178C"/><path d="M20 40c4-14 14-20 26-16-6 3-10 8-12 16 4-2 8-2 11 0-6 4-15 5-25 0z" fill="#fff"/></svg>`,
      },
    ],
  },
];

@Component({
  selector: 'app-editorial-theme',
  imports: [RevealDirective],
  template: `
    <div class="editorial-root" id="ed-top">
      <!-- Hero-Integrated Transparent Navbar (Tomasz Gajda Figma Layout) -->
      <header class="ed-header">
        <div class="ed-nav-inner">
          <a href="#ed-top" class="ed-logo" aria-label="Amit Balaji Home">AB</a>

          <div class="ed-nav-right">
            <nav class="ed-nav-links" aria-label="Editorial navigation">
              <a href="#ed-about">About me</a>
              <a href="#ed-skills">Skills</a>
              <a href="#ed-portfolio">Portfolio</a>
              <a href="#ed-contact" class="ed-contact-pill">CONTACT ME</a>
            </nav>

            <div class="ed-theme-switch" role="group" aria-label="Theme switcher">
              <button
                type="button"
                class="ed-theme-btn"
                [class.active]="themeService.theme() === 'cinematic'"
                (click)="themeService.setTheme('cinematic')"
              >
                Cinematic
              </button>
              <button
                type="button"
                class="ed-theme-btn"
                [class.active]="themeService.theme() === 'midnight'"
                (click)="themeService.setTheme('midnight')"
              >
                Midnight
              </button>
              <button
                type="button"
                class="ed-theme-btn"
                [class.active]="themeService.theme() === 'editorial'"
                (click)="themeService.setTheme('editorial')"
              >
                Editorial
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- Split Diagonal Hero -->
      <section class="ed-hero">
        <div class="ed-hero-left">
          <div class="ed-hero-copy">
            <p class="ed-hi">Hi, I am</p>
            <h1 class="ed-name">Amit Balaji</h1>
            <p class="ed-role">Lead Frontend Engineer / Frontend Architect</p>

            <div class="ed-socials">
              <a [href]="'mailto:' + profile.email" class="ed-social-box" aria-label="Email" title="Email">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M12 12.713L.015 3h23.97L12 12.713zm0 2.574L0 5.562V21h24V5.562l-12 9.725z"/>
                </svg>
              </a>
              <a [href]="profile.github" target="_blank" rel="noopener" class="ed-social-box" aria-label="GitHub" title="GitHub">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M12 .3a12 12 0 00-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2 0-.4-.5-1.6.2-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 016 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0012 .3z"/>
                </svg>
              </a>
              <a [href]="profile.linkedin" target="_blank" rel="noopener" class="ed-social-box" aria-label="LinkedIn" title="LinkedIn">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div class="ed-hero-right">
          <div class="ed-portrait-frame">
            <img
              src="assets/amit-portrait.jpg"
              alt="Amit Balaji — Lead Frontend Engineer"
              class="ed-portrait"
            />
          </div>
        </div>
      </section>

      <!-- Dark Statement Band (ITberries style) -->
      <section class="ed-banner" appReveal>
        <div class="ed-banner-inner">
          <div class="ed-banner-text">
            <h2>ENGINEERING AT SCALE</h2>
            <p>
              9+ years designing, modernizing, and scaling enterprise web applications across Telecom, Banking,
              Insurance, and Digital platforms for global clients including <strong>Verizon</strong>,
              <strong>Meta</strong>, <strong>The AA</strong>, and <strong>Morgan Stanley</strong>.
            </p>
            <a href="#ed-about" class="ed-bar-btn ed-bar-btn-light">READ MORE</a>
          </div>
          <div class="ed-watermark" aria-hidden="true">IT</div>
        </div>
      </section>

      <!-- Light Radial Canvas: ABOUT ME + SKILLS + EXPERIENCE -->
      <div class="ed-light-canvas">
        <section id="ed-about" class="ed-section" appReveal>
          <div class="ed-framed-heading">ABOUT ME</div>
          <p class="ed-intro-copy">
            Lead Frontend Engineer specializing in Angular (v2–v22), React, Next.js, TypeScript, and Node.js — paired
            with hands-on leadership in modular architecture, Core Web Vitals optimization, and AI-enabled application
            delivery (RAG, local LLMs via Ollama, and MCP).
          </p>

          <a href="#ed-experience" class="ed-bar-btn">EXPLORE</a>

          <div class="ed-divider" aria-hidden="true">
            <span></span><i>///</i><span></span>
          </div>

          <!-- 2 columns top + 1 centered bottom (exact Figma Services grid) -->
          <div class="ed-services-top">
            <article class="ed-service">
              <h3>ARCHITECTURE</h3>
              <p>
                Micro-frontends with Module Federation, versioned component design systems, and multi-version Angular
                migrations (v7 → v21) across enterprise squads.
              </p>
            </article>
            <article class="ed-service">
              <h3>DEVELOPMENT</h3>
              <p>
                Document-grounded enterprise RAG chatbots, multimodal React assistants, and local LLM inference
                pipelines powered by Ollama, Node.js, and MCP.
              </p>
            </article>
          </div>
          <div class="ed-services-bottom">
            <article class="ed-service">
              <h3>PERFORMANCE &amp; CLOUD</h3>
              <p>
                ~30% runtime performance gains via lazy loading &amp; OnPush change detection, AWS ECS CI/CD pipelines,
                and automated SonarQube quality gates.
              </p>
            </article>
          </div>

          <div class="ed-divider" aria-hidden="true">
            <span></span><i>///</i><span></span>
          </div>
        </section>

        <!-- SKILLS (Exact Figma 4-column Tech Icon Grid, NO boxes) -->
        <section id="ed-skills" class="ed-section" appReveal>
          <div class="ed-framed-heading">SKILLS</div>

          <div class="ed-skills-groups">
            @for (group of techIconSections; track group.heading) {
              <div class="ed-skill-group">
                <h3 class="ed-skill-cat">{{ group.heading }}</h3>
                <div class="ed-icon-grid">
                  @for (item of group.items; track item.name) {
                    <div class="ed-icon-item">
                      <div class="ed-icon-svg" [innerHTML]="safeSvg(item.svg)"></div>
                      <span class="ed-icon-label">{{ item.name }}</span>
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        </section>

        <!-- EXPERIENCE -->
        <section id="ed-experience" class="ed-section" appReveal>
          <div class="ed-divider" aria-hidden="true">
            <span></span><i>///</i><span></span>
          </div>

          <div class="ed-framed-heading">EXPERIENCE</div>

          <div class="ed-exp-list">
            @for (exp of experiences; track exp.company + exp.period) {
              <article class="ed-exp-item" appReveal>
                <div class="ed-exp-top">
                  <div>
                    <h3>{{ exp.role }}</h3>
                    <span class="ed-exp-co">{{ exp.company }}</span>
                  </div>
                  <span class="ed-exp-date">{{ exp.period }}</span>
                </div>
                <ul>
                  @for (h of exp.highlights; track h.lead) {
                    <li><strong>{{ h.lead }}</strong> {{ h.detail }}</li>
                  }
                </ul>
              </article>
            }
          </div>

          <div class="ed-edu-row">
            <div class="ed-edu-col">
              <h4>EDUCATION</h4>
              <p><strong>B.Tech — Computer Science &amp; Engineering</strong></p>
              <p>Galgotias University (2012 – 2016)</p>
            </div>
            <div class="ed-edu-col">
              <h4>CERTIFICATIONS</h4>
              @for (c of certifications; track c) {
                <p>{{ c }}</p>
              }
            </div>
          </div>
        </section>
      </div>

      <!-- PORTFOLIO -->
      <section id="ed-portfolio" class="ed-portfolio-section" appReveal>
        <div class="ed-portfolio-banner">
          <div class="ed-framed-heading">PORTFOLIO</div>
        </div>

        <div class="ed-filter-bar" role="tablist" aria-label="Filter editorial projects">
          @for (tab of tabs; track tab.key) {
            <button
              type="button"
              class="ed-filter-tab"
              [class.active]="activeFilter() === tab.key"
              (click)="activeFilter.set(tab.key)"
            >
              {{ tab.label }}
            </button>
          }
        </div>

        <div class="ed-project-grid">
          @for (project of filteredProjects(); track project.id) {
            <article class="ed-project-card">
              <span class="ed-proj-tag">{{ project.tag }}</span>
              <h3>{{ project.title }}</h3>
              <p>{{ project.description }}</p>
              <div class="ed-proj-tech">
                @for (t of project.tech; track t) {
                  <span>{{ t }}</span>
                }
              </div>
            </article>
          }
        </div>

        <p class="ed-more-soon">And many more to come!</p>
      </section>

      <!-- CONTACT (Figma L-bracket underline inputs) -->
      <section id="ed-contact" class="ed-light-canvas ed-contact-section" appReveal>
        <div class="ed-section">
          <div class="ed-framed-heading">CONTACT</div>
          <p class="ed-intro-copy">
            Open to Lead Frontend Engineer and Frontend Architect opportunities. Based in {{ profile.location }} —
            reach out directly via email or the quick message form below.
          </p>

          <div class="ed-divider" aria-hidden="true">
            <span></span><i>///</i><span></span>
          </div>

          <form class="ed-contact-form" (submit)="onSubmit($event)">
            <input type="text" placeholder="ENTER YOUR NAME*" required class="ed-input" />
            <input type="email" placeholder="ENTER YOUR EMAIL*" required class="ed-input" />
            <input type="tel" placeholder="PHONE NUMBER" class="ed-input" />
            <textarea placeholder="YOUR MESSAGE*" rows="5" required class="ed-input ed-textarea"></textarea>

            <button type="submit" class="ed-bar-btn ed-submit-btn">
              {{ sent() ? 'OPENING MAIL...' : 'SUBMIT' }}
            </button>
          </form>

          <div class="ed-direct-links">
            <a [href]="'mailto:' + profile.email">{{ profile.email }}</a>
            <span>·</span>
            <a [href]="'tel:' + profile.phone">{{ profile.phone }}</a>
          </div>
        </div>
      </section>

      <!-- FOOTER -->
      <footer class="ed-footer">
        <a href="#ed-top" class="ed-back-top">^ BACK TO TOP</a>
        <div class="ed-footer-socials">
          <a [href]="profile.linkedin" target="_blank" rel="noopener">LinkedIn</a>
          <a [href]="profile.github" target="_blank" rel="noopener">GitHub</a>
          <a [href]="'mailto:' + profile.email">Email</a>
        </div>
        <p class="ed-copy">© 2026 {{ profile.name }} All Rights Reserved.</p>
      </footer>
    </div>
  `,
  styles: `
    .editorial-root {
      background: #d7d7d7;
      color: #000000;
      font-family: 'Open Sans', var(--sans);
      min-height: 100vh;
    }

    /* Transparent Navbar integrated with Hero */
    .ed-header {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      z-index: 95;
    }

    .ed-nav-inner {
      max-width: 1320px;
      margin: 0 auto;
      padding: 32px 48px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }

    .ed-logo {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 40px;
      border: 3px solid #000000;
      color: #000000;
      font-family: 'Montserrat', sans-serif;
      font-weight: 800;
      font-size: 18px;
      letter-spacing: -0.04em;
    }

    .ed-nav-right {
      display: flex;
      align-items: center;
      gap: 22px;
    }

    .ed-nav-links {
      display: flex;
      align-items: center;
      gap: 36px;
      color: #ffffff;
      font-family: 'Montserrat', sans-serif;
      font-size: 15px;
      font-weight: 700;

      a {
        transition: opacity 0.2s;
        &:hover {
          opacity: 0.72;
        }
      }
    }

    .ed-contact-pill {
      padding: 11px 22px;
      border-radius: 30px;
      background: #ffffff;
      color: #000000;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.04em;
    }

    .ed-theme-switch {
      display: inline-flex;
      padding: 3px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.16);
      border: 1px solid rgba(255, 255, 255, 0.28);
    }

    .ed-theme-btn {
      padding: 5px 12px;
      border-radius: 999px;
      font-family: 'Montserrat', sans-serif;
      font-size: 11.5px;
      font-weight: 700;
      color: #e5e5e5;
      transition: background 0.2s, color 0.2s;

      &.active {
        background: #ffffff;
        color: #000000;
      }
    }

    /* Split Diagonal Hero */
    .ed-hero {
      position: relative;
      min-height: 94vh;
      background: #d7d7d7;
      display: grid;
      grid-template-columns: 1fr 1.08fr;
      overflow: hidden;
    }

    .ed-hero-left {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 110px 44px 72px 48px;
      z-index: 2;
    }

    .ed-hero-copy {
      width: min(500px, 100%);
      animation: ed-fade-up 0.75s var(--ease-out-expo) both;
    }

    @keyframes ed-fade-up {
      from {
        opacity: 0;
        transform: translateY(22px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .ed-hi {
      font-family: 'Raleway', sans-serif;
      font-size: 32px;
      font-weight: 700;
      color: #000000;
      margin-bottom: 18px;
    }

    .ed-name {
      font-family: 'Raleway', sans-serif;
      font-size: clamp(46px, 5.1vw, 76px);
      font-weight: 700;
      line-height: 1.02;
      letter-spacing: -0.02em;
      color: #000000;
      margin-bottom: 10px;
    }

    .ed-role {
      font-family: 'Raleway', sans-serif;
      font-size: 21px;
      font-weight: 800;
      color: #909090;
      margin-bottom: 56px;
    }

    .ed-socials {
      display: flex;
      gap: 24px;
    }

    .ed-social-box {
      width: 60px;
      height: 54px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: #c4c4c4;
      color: #000000;
      box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
      transition: transform 0.2s, background 0.2s, color 0.2s;

      &:hover {
        background: #000000;
        color: #ffffff;
        transform: translateY(-3px);
      }
    }

    .ed-hero-right {
      position: relative;
      background: #000000;
      clip-path: polygon(16% 0, 100% 0, 100% 100%, 0% 100%);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      padding: 100px 40px 0 90px;
    }

    .ed-portrait-frame {
      width: min(520px, 92%);
      height: min(640px, 84vh);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      overflow: hidden;
      animation: ed-fade-up 0.9s var(--ease-out-expo) 0.1s both;
    }

    .ed-portrait {
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: bottom center;
      mix-blend-mode: lighten;
      display: block;
    }

    /* Dark Statement Banner (ITberries) */
    .ed-banner {
      background: #1d1d1d;
      color: #ffffff;
      padding: 56px 48px;
      position: relative;
      overflow: hidden;
    }

    .ed-banner-inner {
      max-width: 1180px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 32px;
    }

    .ed-banner-text {
      max-width: 72ch;

      h2 {
        font-family: 'Montserrat', sans-serif;
        font-size: 24px;
        font-weight: 700;
        letter-spacing: 0.18em;
        margin-bottom: 16px;
      }

      p {
        color: #d4d4d4;
        font-size: 14.5px;
        line-height: 1.75;
        margin-bottom: 22px;
      }
    }

    .ed-bar-btn {
      display: inline-block;
      padding: 6px 24px;
      border-left: 2px solid #000000;
      border-right: 2px solid #000000;
      font-family: 'Montserrat', sans-serif;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 0.14em;
      color: #000000;
      transition: opacity 0.2s, transform 0.2s;

      &:hover {
        opacity: 0.7;
        transform: translateY(-1px);
      }

      &.ed-bar-btn-light {
        border-color: #ffffff;
        color: #ffffff;
      }
    }

    .ed-watermark {
      font-family: 'Montserrat', sans-serif;
      font-size: 170px;
      font-weight: 800;
      line-height: 0.8;
      color: rgba(255, 255, 255, 0.05);
      transform: rotate(-18deg);
      user-select: none;
    }

    /* Light Radial Canvas */
    .ed-light-canvas {
      background: radial-gradient(50% 50% at 50% 45%, #ffffff 0%, #d7d7d7 100%);
      padding: 96px 28px;
    }

    .ed-section {
      max-width: 980px;
      margin: 0 auto;
      text-align: center;
    }

    .ed-framed-heading {
      display: inline-block;
      padding: 18px 48px;
      border: 8px solid #000000;
      font-family: 'Montserrat', sans-serif;
      font-size: 26px;
      font-weight: 700;
      letter-spacing: 0.35em;
      color: #000000;
      margin-bottom: 44px;
    }

    .ed-intro-copy {
      max-width: 68ch;
      margin: 0 auto 34px;
      color: #1f1f1f;
      font-size: 15px;
      line-height: 1.75;
    }

    .ed-divider {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      margin: 56px auto;

      span {
        width: 56px;
        height: 2px;
        background: #000000;
      }

      i {
        font-style: normal;
        font-weight: 800;
        letter-spacing: 2px;
      }
    }

    /* About Services (2 top, 1 centered bottom) */
    .ed-services-top {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 48px;
      text-align: left;
      margin-bottom: 40px;
    }

    .ed-services-bottom {
      max-width: 460px;
      margin: 0 auto;
      text-align: left;
    }

    .ed-service {
      h3 {
        font-family: 'Montserrat', sans-serif;
        font-size: 20px;
        font-weight: 700;
        letter-spacing: 0.18em;
        margin-bottom: 12px;
      }

      p {
        font-size: 14px;
        color: #2c2c2c;
        line-height: 1.7;
      }
    }

    /* Figma 4-Column Tech Icon Grid (Zero Boxes) */
    .ed-skills-groups {
      text-align: left;
      display: grid;
      gap: 56px;
      margin-top: 12px;
    }

    .ed-skill-cat {
      font-family: 'Montserrat', sans-serif;
      font-size: 24px;
      font-weight: 700;
      letter-spacing: 0.18em;
      margin-bottom: 34px;
      color: #000000;
    }

    .ed-icon-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 44px 24px;
      justify-items: center;
    }

    .ed-icon-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      text-align: center;
      transition: transform 0.25s var(--ease-out-expo);

      &:hover {
        transform: translateY(-6px);
      }
    }

    .ed-icon-svg {
      width: 78px;
      height: 78px;
      display: flex;
      align-items: center;
      justify-content: center;

      ::ng-deep svg {
        width: 100%;
        height: 100%;
        display: block;
      }
    }

    .ed-icon-label {
      font-family: 'Montserrat', sans-serif;
      font-size: 16px;
      font-weight: 400;
      letter-spacing: 0.14em;
      color: #000000;
    }

    /* Experience */
    .ed-exp-list {
      text-align: left;
      display: grid;
      gap: 32px;
      margin-bottom: 42px;
    }

    .ed-exp-item {
      padding-bottom: 28px;
      border-bottom: 1px solid rgba(0, 0, 0, 0.15);

      ul {
        list-style: none;
        display: grid;
        gap: 8px;
      }

      li {
        position: relative;
        padding-left: 18px;
        font-size: 14.5px;
        color: #222222;

        &::before {
          content: '—';
          position: absolute;
          left: 0;
          font-weight: 700;
        }
      }
    }

    .ed-exp-top {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 12px;

      h3 {
        font-family: 'Montserrat', sans-serif;
        font-size: 18px;
        font-weight: 700;
      }
    }

    .ed-exp-co {
      display: block;
      font-size: 14px;
      font-weight: 700;
      color: #555555;
      margin-top: 2px;
    }

    .ed-exp-date {
      font-family: var(--mono);
      font-size: 12.5px;
      font-weight: 600;
      color: #333333;
    }

    .ed-edu-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 32px;
      text-align: left;
    }

    .ed-edu-col {
      h4 {
        font-family: 'Montserrat', sans-serif;
        font-size: 14px;
        font-weight: 700;
        letter-spacing: 0.18em;
        margin-bottom: 10px;
      }

      p {
        font-size: 14.5px;
        color: #222222;
        margin-bottom: 4px;
      }
    }

    /* Portfolio */
    .ed-portfolio-section {
      background: #1a1a1a;
      color: #ffffff;
      text-align: center;
    }

    .ed-portfolio-banner {
      padding: 84px 28px;
      background: linear-gradient(180deg, rgba(215, 215, 215, 0.92), rgba(165, 165, 165, 0.88));
    }

    .ed-filter-bar {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 36px;
      border-bottom: 1px solid #aaaaaa;
      max-width: 580px;
      margin: 42px auto;
    }

    .ed-filter-tab {
      font-family: 'Montserrat', sans-serif;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.14em;
      color: #7c7c7c;
      padding: 12px 10px;
      border-bottom: 2px solid transparent;
      transition: color 0.2s, border-color 0.2s;

      &.active,
      &:hover {
        color: #ffffff;
      }

      &.active {
        border-bottom-color: #ffffff;
      }
    }

    .ed-project-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0;
      text-align: left;
    }

    .ed-project-card {
      background: #232323;
      border: 1px solid rgba(255, 255, 255, 0.06);
      min-height: 290px;
      padding: 34px;
      display: flex;
      flex-direction: column;
      transition: background 0.25s;

      &:hover {
        background: #2e2e2e;
      }

      h3 {
        font-family: 'Montserrat', sans-serif;
        font-size: 20px;
        font-weight: 700;
        margin-bottom: 12px;
      }

      p {
        font-size: 14px;
        color: #cccccc;
        margin-bottom: 18px;
      }
    }

    .ed-proj-tag {
      font-family: 'Montserrat', sans-serif;
      font-size: 10.5px;
      font-style: italic;
      letter-spacing: 0.1em;
      color: #bdbdbd;
      margin-bottom: 8px;
    }

    .ed-proj-tech {
      margin-top: auto;
      display: flex;
      flex-wrap: wrap;
      gap: 10px;

      span {
        font-family: var(--mono);
        font-size: 11px;
        color: #ffffff;
        opacity: 0.8;
      }
    }

    .ed-more-soon {
      padding: 28px;
      font-family: 'Montserrat', sans-serif;
      font-size: 16px;
      font-weight: 600;
      color: #fffbfb;
    }

    /* Contact Form (Figma L-bracket inputs) */
    .ed-contact-form {
      max-width: 600px;
      margin: 0 auto 34px;
      display: grid;
      gap: 28px;
    }

    .ed-input {
      width: 100%;
      background: transparent;
      border: none;
      border-left: 5px solid #000000;
      border-bottom: 5px solid #000000;
      padding: 12px 16px;
      font-family: 'Montserrat', sans-serif;
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.05em;
      color: #000000;
      outline: none;

      &::placeholder {
        color: #8b8b8b;
      }
    }

    .ed-textarea {
      resize: vertical;
    }

    .ed-submit-btn {
      justify-self: center;
      padding: 10px 44px;
      font-weight: 700;
    }

    .ed-direct-links {
      display: flex;
      justify-content: center;
      gap: 14px;
      font-family: 'Montserrat', sans-serif;
      font-size: 14px;
      font-weight: 700;
    }

    /* Footer */
    .ed-footer {
      background: #1a1a1a;
      color: #ffffff;
      padding: 48px 28px;
      text-align: center;
      display: grid;
      gap: 18px;
    }

    .ed-back-top {
      font-family: 'Montserrat', sans-serif;
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.18em;
    }

    .ed-footer-socials {
      display: flex;
      justify-content: center;
      gap: 26px;
      font-size: 14px;
      color: #cccccc;
    }

    .ed-copy {
      font-size: 14px;
      color: #9e9e9e;
    }

    @media (max-width: 960px) {
      .ed-header {
        background: rgba(0, 0, 0, 0.85);
      }
      .ed-logo {
        border-color: #ffffff;
        color: #ffffff;
      }
      .ed-hero {
        grid-template-columns: 1fr;
        min-height: auto;
      }
      .ed-hero-left {
        justify-content: flex-start;
        padding: 112px 24px 36px;
      }
      .ed-hero-right {
        clip-path: none;
        padding: 32px 24px 0;
      }
      .ed-services-top,
      .ed-edu-row,
      .ed-project-grid {
        grid-template-columns: 1fr;
      }
      .ed-icon-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .ed-watermark {
        display: none;
      }
    }

    @media (max-width: 760px) {
      .ed-nav-links {
        display: none;
      }
    }
  `,
})
export class EditorialThemeComponent {
  private readonly sanitizer = inject(DomSanitizer);
  readonly themeService = inject(ThemeService);
  readonly profile = PROFILE;
  readonly techIconSections = TECH_ICONS;
  readonly experiences = EXPERIENCES;
  readonly certifications = CERTIFICATIONS;

  readonly activeFilter = signal<FilterType>('all');
  readonly sent = signal(false);

  readonly tabs: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'ALL' },
    { key: 'enterprise', label: 'ENTERPRISE' },
    { key: 'ai', label: 'AI & GENAI' },
    { key: 'architecture', label: 'ARCHITECTURE' },
  ];

  readonly filteredProjects = computed(() => {
    const f = this.activeFilter();
    if (f === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(f));
  });

  safeSvg(svg: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(svg);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const inputs = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea');
    const name = inputs[0]?.value ?? '';
    const email = inputs[1]?.value ?? '';
    const phone = inputs[2]?.value ?? '';
    const message = inputs[3]?.value ?? '';
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`);
    this.sent.set(true);
    window.location.href = `mailto:${this.profile.email}?subject=${subject}&body=${body}`;
    setTimeout(() => this.sent.set(false), 2500);
  }
}
