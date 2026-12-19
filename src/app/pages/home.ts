import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../site.config';
import { HeroScene } from '../shared/hero-scene';
import { Icon } from '../shared/icon';
import { Tilt } from '../shared/tilt';

@Component({
  selector: 'app-home',
  imports: [RouterLink, HeroScene, Icon, Tilt],
  template: `
    <!-- HERO with 3D scene -->
    <section class="hero">
      <app-hero-scene />
      <div class="hero-shade"></div>
      <div class="container hero-content">
        <span class="eyebrow reveal">{{ site.title }} · Residential & Commercial · Halifax</span>
        <h1 class="reveal d1">Karthikeyan<br><span class="gold">Baskaran</span></h1>
        <p class="lead reveal d2">{{ site.tagline }}</p>
        <div class="cta reveal d3">
          <a [href]="site.bookingUrl" target="_blank" rel="noopener" class="btn btn-gold"><app-icon name="calendar" /> Book free consultation</a>
          <a routerLink="/services" class="btn">Services · {{ site.priceFrom }}</a>        </div>
        <div class="links reveal d3">
          @for (l of site.links; track l.label) {
            <a [href]="l.url" target="_blank" rel="noopener" [attr.aria-label]="l.label" [title]="l.label"><app-icon [name]="l.icon" /></a>
          }
        </div>
      </div>
      <a href="#about" class="scroll-hint" aria-label="Scroll to about"><span></span></a>
    </section>

    <!-- ABOUT -->
    <section id="about" class="section container about">
      <div class="portrait" appTilt>
        <div class="frame">
          <img [src]="site.photo" [alt]="site.name + ' portrait'" loading="lazy">
          <span class="free-badge">First consultation <strong>FREE</strong></span>
        </div>
        <div class="tag"><app-icon name="pin" /> {{ site.location }}</div>
      </div>
      <div class="about-copy">
        <span class="eyebrow">About</span>
        <h2>Real estate advice that puts <span class="gold">you</span> first.</h2>
        @for (p of site.about; track $index) { <p class="muted">{{ p }}</p> }
        <div class="highlights">
          @for (h of site.highlights; track h.label) {
            <div><strong>{{ h.label }}</strong><span class="muted">{{ h.detail }}</span></div>
          }
        </div>
      </div>
    </section>

    <!-- PROFESSIONAL LINKS -->
    <section class="section container">
      <div class="section-head">
        <span class="eyebrow">Professional profiles</span>
        <h2>Find me <span class="gold">around the web</span></h2>
      </div>
      <div class="pro-grid">
        @for (l of site.links; track l.label) {
          <a class="card pro" [href]="l.url" target="_blank" rel="noopener" appTilt>
            <span class="pro-icon"><app-icon [name]="l.icon" /></span>
            <span class="pro-label">{{ l.label }}</span>
            <span class="pro-go"><app-icon name="arrow" /></span>
          </a>
        }
      </div>
    </section>

    <!-- SERVICES TEASER -->
    <section class="section container">
      <div class="section-head">
        <span class="eyebrow">How I can help</span>
        <h2>Buying, selling, or simply <span class="gold">deciding</span></h2>
      </div>
      <div class="svc-grid">
        @for (s of site.services; track s.id; let i = $index) {
          <a class="card svc" routerLink="/services" appTilt>
            <span class="num">0{{ i + 1 }}</span>
            <h3>{{ s.title }}</h3>
            <p class="muted">{{ s.tagline }}</p>
            <span class="more">From {{ s.price }} <app-icon name="arrow" /></span>
          </a>
        }
      </div>
    </section>

    <!-- CTA band -->
    <section class="section container">
      <div class="band card">
        <div>
          <h2>Ready to make your <span class="gold">next move?</span></h2>
          <p class="muted">Pick a time on my calendar for your free first consultation.</p>
        </div>
        <div class="band-cta">
          <a [href]="site.bookingUrl" target="_blank" rel="noopener" class="btn btn-gold"><app-icon name="calendar" /> Book a time</a>
          <a routerLink="/services" class="btn">See services</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero{position:relative;min-height:100svh;display:flex;align-items:center;overflow:hidden}
    .hero-shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,var(--bg) 8%,rgba(11,13,18,.75) 38%,transparent 70%),linear-gradient(0deg,var(--bg),transparent 30%)}
    .hero-content{position:relative;z-index:2;padding-top:5rem;pointer-events:none}
    .hero-content a{pointer-events:auto}
    .hero h1{margin:1.4rem 0 1.2rem}
    .lead{font-size:clamp(1.05rem,1.6vw,1.3rem);color:var(--muted);max-width:32rem;margin:0 0 2.4rem}
    .cta{display:flex;gap:1rem;flex-wrap:wrap}
    .links{display:flex;gap:.6rem;margin-top:2.6rem}
    .links a{display:grid;place-items:center;width:42px;height:42px;border:1px solid var(--line);color:var(--muted);transition:.25s}
    .links a:hover{color:var(--gold-2);border-color:var(--gold);transform:translateY(-2px)}
    .scroll-hint{position:absolute;left:50%;bottom:2rem;z-index:2;width:22px;height:36px;border:1px solid var(--line);border-radius:12px;transform:translateX(-50%)}
    .scroll-hint span{position:absolute;left:50%;top:7px;width:2px;height:7px;background:var(--gold);transform:translateX(-50%);animation:dot 1.8s infinite}
    @keyframes dot{0%{opacity:0;top:6px}40%{opacity:1}100%{opacity:0;top:20px}}
    @media (max-width:820px){.hero-shade{background:linear-gradient(0deg,var(--bg) 20%,rgba(11,13,18,.55) 60%,rgba(11,13,18,.3))}.hero-content{padding-top:40svh}}

    .about{display:grid;grid-template-columns:5fr 7fr;gap:5rem;align-items:center}
    .portrait{position:relative}
    .frame{aspect-ratio:4/5;border:1px solid var(--line);background:radial-gradient(80% 70% at 50% 30%,rgba(201,164,92,.18),transparent 70%),linear-gradient(160deg,#1a1e28,#0e1117);display:grid;place-items:center;position:relative;transform:translateZ(30px)}
    .frame::after{content:'';position:absolute;inset:14px;border:1px solid rgba(201,164,92,.35)}
    .frame{overflow:hidden}
    .frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:100% 30%;transform:scale(1.3);transform-origin:90% 30%}
    .free-badge{position:absolute;left:1.6rem;top:1.6rem;z-index:1;padding:.5rem .8rem;background:rgba(11,13,18,.8);border:1px solid var(--gold);font-size:.66rem;letter-spacing:.2em;text-transform:uppercase;color:var(--ink)}
    .free-badge strong{color:var(--gold-2);font-weight:600}
    .tag{position:absolute;right:-1.2rem;bottom:2rem;display:flex;gap:.5rem;align-items:center;padding:.8rem 1.1rem;background:var(--surface-2);border:1px solid var(--line);font-size:.82rem;transform:translateZ(60px)}
    .about-copy{display:grid;gap:1.2rem}
    .about-copy p{margin:0}
    .highlights{display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem;margin-top:1.2rem;padding-top:1.8rem;border-top:1px solid var(--line)}
    .highlights div{display:grid;gap:.3rem}
    .highlights strong{font-family:var(--serif);font-size:1.25rem;font-weight:600;color:var(--gold-2)}
    .highlights span{font-size:.86rem}
    @media (max-width:900px){.about{grid-template-columns:1fr;gap:3rem}.highlights{grid-template-columns:1fr}.tag{right:1rem}}

    .pro-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.2rem}
    .pro{display:flex;align-items:center;gap:1rem;text-decoration:none;color:var(--ink);padding:1.6rem}
    .pro-icon{display:grid;place-items:center;width:46px;height:46px;border:1px solid var(--line);color:var(--gold-2)}
    .pro-label{flex:1;font-family:var(--serif);font-size:1.35rem}
    .pro-go{color:var(--gold);transition:transform .25s}
    .pro:hover .pro-go{transform:translateX(4px)}

    .svc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.4rem}
    .svc{display:grid;gap:1rem;text-decoration:none;color:var(--ink);min-height:280px;align-content:start}
    .num{font-family:var(--serif);font-size:2.6rem;color:transparent;-webkit-text-stroke:1px var(--gold);line-height:1}
    .svc p{margin:0}
    .more{margin-top:auto;display:flex;gap:.5rem;align-items:center;color:var(--gold-2);font-size:.78rem;letter-spacing:.2em;text-transform:uppercase}

    .band{display:flex;align-items:center;justify-content:space-between;gap:2rem;padding:3.5rem;flex-wrap:wrap;border-color:var(--line)}
    .band p{margin:.6rem 0 0}
    .band-cta{display:flex;gap:1rem;flex-wrap:wrap}
  `,
})
export class Home {
  site = SITE;
}
