import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../site.config';
import { Icon } from '../shared/icon';
import { Tilt } from '../shared/tilt';

@Component({
  selector: 'app-services',
  imports: [RouterLink, Icon, Tilt],
  template: `
    <section class="page-hero container">
      <span class="eyebrow reveal">Services & booking</span>
      <h1 class="reveal d1">Book your <span class="gold">session</span></h1>
      <p class="reveal d2">Choose a service, pay securely through Stripe, and I'll reach out within one business day to schedule a time that suits you.</p>
    </section>

    <section class="container">
      <div class="free card">
        <div>
          <span class="eyebrow">Start here</span>
          <h3>Your first consultation is <span class="gold">free</span></h3>
          <p class="muted">A no-obligation conversation about your plans to buy or sell. After that, every session below is a flat {{ site.priceFrom }}.</p>
        </div>
        <a class="btn btn-gold" routerLink="/contact" [queryParams]="{ service: 'Free first consultation' }">Book free consultation <app-icon name="arrow" /></a>
      </div>
    </section>

    <section class="container plans">
      @for (s of site.services; track s.id) {
        <article class="card plan" [class.featured]="s.featured" appTilt>
          @if (s.featured) { <span class="ribbon">Most requested</span> }
          <h3>{{ s.title }}</h3>
          <p class="muted tagline">{{ s.tagline }}</p>
          <div class="price"><span>{{ s.price }}</span><small>{{ s.unit }}</small></div>
          <ul>
            @for (f of s.features; track f) { <li><app-icon name="check" /> {{ f }}</li> }
          </ul>
          @if (s.stripeLink) {
            <a class="btn" [class.btn-gold]="s.featured" [href]="s.stripeLink" rel="noopener">
              <app-icon name="lock" /> Book & pay securely
            </a>
          } @else {
            <a class="btn" [class.btn-gold]="s.featured" routerLink="/contact" [queryParams]="{ service: s.title }">
              Enquire to book
            </a>
          }
        </article>
      }
    </section>

    <section class="container trust">
      <div><app-icon name="lock" /><span><strong>Secure checkout</strong> Payments are processed by Stripe. Card details never touch this website.</span></div>
      <div><app-icon name="clock" /><span><strong>Fast follow-up</strong> After payment you'll get an email receipt and I'll contact you to schedule.</span></div>
      <div><app-icon name="mail" /><span><strong>Questions first?</strong> <a routerLink="/contact">Send me a message</a> — happy to help before you book.</span></div>
    </section>

    <section class="section container faq">
      <div class="section-head"><span class="eyebrow">FAQ</span><h2>Good to <span class="gold">know</span></h2></div>
      @for (q of faq; track q.q) {
        <details class="card">
          <summary>{{ q.q }}</summary>
          <p class="muted">{{ q.a }}</p>
        </details>
      }
    </section>
  `,
  styles: `
    .free{display:flex;align-items:center;justify-content:space-between;gap:2rem;flex-wrap:wrap;margin-top:1.5rem;border-color:var(--gold);padding:2.2rem 2.6rem}
    .free h3{margin:.6rem 0 .4rem;font-size:2rem}
    .free p{margin:0;max-width:40rem}
    .plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1.4rem;margin-top:2rem;align-items:stretch}
    .plan{display:flex;flex-direction:column;gap:1rem;padding:2.6rem 2.2rem}
    .plan.featured{border-color:var(--gold);background:linear-gradient(160deg,#211d15,var(--surface) 60%);box-shadow:0 30px 80px -40px rgba(201,164,92,.5)}
    .ribbon{position:absolute;top:1.2rem;right:1.2rem;font-size:.62rem;letter-spacing:.22em;text-transform:uppercase;color:#15120c;background:var(--gold-2);padding:.35rem .7rem}
    .tagline{margin:0;min-height:3.2em}
    .price{display:flex;align-items:baseline;gap:.7rem;padding:1rem 0;border-block:1px solid rgba(255,255,255,.07)}
    .price span{font-family:var(--serif);font-size:3.2rem;color:var(--gold-2);line-height:1}
    .price small{color:var(--muted);font-size:.8rem;letter-spacing:.1em;text-transform:uppercase}
    ul{list-style:none;padding:0;margin:0 0 1rem;display:grid;gap:.7rem;flex:1}
    li{display:flex;gap:.7rem;align-items:flex-start;font-size:.95rem}
    li app-icon{color:var(--gold);margin-top:.3rem}
    .trust{display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;margin-top:3rem;padding:2rem 0;border-block:1px solid var(--line)}
    .trust div{display:flex;gap:1rem;color:var(--muted);font-size:.9rem}
    .trust app-icon{color:var(--gold);margin-top:.25rem}
    .trust strong{display:block;color:var(--ink);font-weight:500}
    @media (max-width:820px){.trust{grid-template-columns:1fr}}
    .faq details{padding:1.4rem 1.8rem;margin-bottom:.8rem}
    .faq summary{cursor:pointer;font-family:var(--serif);font-size:1.3rem;list-style:none;display:flex;justify-content:space-between}
    .faq summary::after{content:'+';color:var(--gold);transition:transform .2s}
    .faq details[open] summary::after{transform:rotate(45deg)}
    .faq p{margin:.8rem 0 0}
  `,
})
export class Services {
  site = SITE;
  faq = [
    { q: 'How does booking work?', a: 'Pick a service and complete payment on Stripe’s secure checkout. You’ll receive an emailed receipt, and I’ll contact you within one business day to set a time.' },
    { q: 'Is the first consultation really free?', a: 'Yes. Your first conversation is free and without obligation — a chance to talk through your plans and see if we’re a good fit.' },
    { q: 'Do you handle commercial property too?', a: 'Yes — I work with both residential and commercial real estate across Halifax and Nova Scotia.' },
    { q: 'Need to reschedule?', a: 'No problem — call, email or use the contact page before your session and we’ll find a new time.' },
    { q: 'How do representation fees work?', a: 'We’ll go over how fees and the booking deposit work for your specific situation during your free first consultation, before you commit to anything.' },
  ];
}
