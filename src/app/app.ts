import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SITE } from './site.config';
import { Icon } from './shared/icon';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Icon],
  template: `
    <header class="nav" [class.scrolled]="scrolled()">
      <div class="container nav-inner">
        <a routerLink="/" class="brand" (click)="menuOpen.set(false)">
          <span class="mono">{{ site.initials }}</span>
          <span class="brand-text">
            <strong>{{ site.name }}</strong>
            <small>{{ site.title }}</small>
          </span>
        </a>
        <button class="burger" (click)="menuOpen.set(!menuOpen())" [attr.aria-expanded]="menuOpen()" aria-label="Toggle menu">
          <span></span><span></span>
        </button>
        <nav [class.open]="menuOpen()" (click)="menuOpen.set(false)">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">About</a>
          <a routerLink="/services" routerLinkActive="active">Services</a>
          <a routerLink="/contact" routerLinkActive="active">Contact</a>
          <a [href]="site.bookingUrl" target="_blank" rel="noopener" class="btn btn-gold btn-sm">Book now</a>
        </nav>
      </div>
    </header>

    <main><router-outlet /></main>

    <footer class="footer">
      <div class="container footer-grid">
        <div>
          <div class="brand"><span class="mono">{{ site.initials }}</span>
            <span class="brand-text"><strong>{{ site.name }}</strong><small>{{ site.title }}</small></span>
          </div>
          <p class="muted">{{ site.tagline }}</p>
        </div>
        <div>
          <h4>Explore</h4>
          <a routerLink="/">About</a>
          <a routerLink="/services">Services & booking</a>
          <a routerLink="/contact">Contact</a>
          <a [href]="site.bookingUrl" target="_blank" rel="noopener"><app-icon name="calendar" /> Book an appointment</a>
        </div>
        <div>
          <h4>Connect</h4>
          @for (l of site.links; track l.label) {
            <a [href]="l.url" target="_blank" rel="noopener"><app-icon [name]="l.icon" /> {{ l.label }}</a>
          }
        </div>
      </div>
      <div class="container legal">
        <p>© {{ year }} {{ site.name }}. All rights reserved.</p>
        <p>{{ site.legal }}</p>
      </div>
    </footer>
  `,
  styles: `
    .nav{position:fixed;inset:0 0 auto;z-index:50;transition:background .3s,border-color .3s;border-bottom:1px solid transparent}
    .nav.scrolled{background:rgba(11,13,18,.82);backdrop-filter:blur(14px);border-color:var(--line)}
    .nav-inner{display:flex;align-items:center;justify-content:space-between;height:76px}
    .brand{display:flex;align-items:center;gap:.8rem;text-decoration:none;color:var(--ink)}
    .mono{display:grid;place-items:center;width:42px;height:42px;border:1px solid var(--gold);font-family:var(--serif);font-size:1.15rem;color:var(--gold-2);letter-spacing:.05em}
    .brand-text{display:flex;flex-direction:column;line-height:1.1}
    .brand-text strong{font-family:var(--serif);font-weight:600;font-size:1.15rem;letter-spacing:.02em}
    .brand-text small{font-size:.66rem;letter-spacing:.28em;text-transform:uppercase;color:var(--gold)}
    nav{display:flex;align-items:center;gap:2rem}
    nav a:not(.btn){color:var(--muted);text-decoration:none;font-size:.82rem;letter-spacing:.18em;text-transform:uppercase;position:relative;padding:.3rem 0}
    nav a:not(.btn)::after{content:'';position:absolute;left:0;bottom:0;height:1px;width:0;background:var(--gold);transition:width .3s}
    nav a:not(.btn):hover,nav a.active{color:var(--ink)}
    nav a:not(.btn):hover::after,nav a.active::after{width:100%}
    .burger{display:none;background:none;border:0;width:36px;height:36px;cursor:pointer;flex-direction:column;justify-content:center;gap:7px}
    .burger span{display:block;height:1px;background:var(--ink);width:100%}
    @media (max-width:820px){
      .burger{display:flex}
      nav{position:fixed;inset:76px 0 auto;flex-direction:column;gap:1.4rem;padding:2rem;background:rgba(11,13,18,.97);border-bottom:1px solid var(--line);transform:translateY(-130%);transition:transform .35s}
      nav.open{transform:none}
    }
    .footer{border-top:1px solid var(--line);padding:4rem 0 2rem;margin-top:6rem;background:linear-gradient(180deg,transparent,rgba(201,164,92,.04))}
    .footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr;gap:3rem}
    .footer h4{font-size:.72rem;letter-spacing:.28em;text-transform:uppercase;color:var(--gold);margin:0 0 1rem;font-weight:500}
    .footer-grid > div > a{display:flex;align-items:center;gap:.5rem;color:var(--muted);text-decoration:none;margin:.55rem 0;font-size:.92rem}
    .footer-grid > div > a:hover{color:var(--gold-2)}
    .footer .muted{max-width:34ch;margin-top:1.2rem}
    .legal{margin-top:3rem;padding-top:1.5rem;border-top:1px solid rgba(255,255,255,.06);font-size:.74rem;color:#6f6c66;display:grid;gap:.4rem}
    .legal p{margin:0}
    @media (max-width:820px){.footer-grid{grid-template-columns:1fr}}
  `,
})
export class App {
  site = SITE;
  year = new Date().getFullYear();
  scrolled = signal(false);
  menuOpen = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 20);
  }
}
