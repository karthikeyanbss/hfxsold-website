import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../shared/icon';
import { SITE } from '../site.config';

/** Set this page as the "After payment → redirect" URL on each Stripe Payment Link: https://YOUR-SITE/thank-you */
@Component({
  selector: 'app-thank-you',
  imports: [RouterLink, Icon],
  template: `
    <section class="page-hero container ty">
      <span class="tick reveal"><app-icon name="check" /></span>
      <span class="eyebrow reveal d1">Payment received</span>
      <h1 class="reveal d1">Thank you — <span class="gold">you're booked.</span></h1>
      <p class="reveal d2">Stripe has emailed your receipt. Pick a time for your session on my calendar now — or I'll contact you within one business day to arrange one.</p>
      <div class="reveal d3 actions">
        <a [href]="site.bookingUrl" target="_blank" rel="noopener" class="btn btn-gold"><app-icon name="calendar" /> Pick a time</a>
        <a routerLink="/" class="btn">Back to home</a>
      </div>
    </section>
  `,
  styles: `
    .ty{display:grid;gap:1.4rem;justify-items:start;min-height:70vh;align-content:center}
    .ty h1,.ty p{margin:0}
    .tick{display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,var(--gold-2),var(--gold));color:#15120c}
    .actions{display:flex;gap:1rem;flex-wrap:wrap}
  `,
})
export class ThankYou {
  site = SITE;
}
