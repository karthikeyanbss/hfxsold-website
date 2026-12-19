import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { SITE } from '../site.config';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, Icon],
  template: `
    <section class="page-hero container">
      <span class="eyebrow reveal">Contact</span>
      <h1 class="reveal d1">Let's <span class="gold">talk</span></h1>
      <p class="reveal d2">Thinking of buying or selling in Halifax? {{ site.freeConsult }} Send a note and I'll get back to you within one business day.</p>
    </section>

    <section class="container grid">
      <aside class="info">
        <a class="btn btn-gold book" [href]="site.bookingUrl" target="_blank" rel="noopener"><app-icon name="calendar" /> Book an appointment</a>
        <div class="row"><app-icon name="mail" /><div><small>Email</small><a [href]="'mailto:' + site.contact.email">{{ site.contact.email }}</a></div></div>
        <div class="row"><app-icon name="phone" /><div><small>Mobile</small><a [href]="site.contact.phoneHref">{{ site.contact.phone }}</a></div></div>
        <div class="row"><app-icon name="pin" /><div><small>Service area</small><span>{{ site.location }}</span></div></div>
        <div class="row"><app-icon name="clock" /><div><small>Hours</small><span>{{ site.contact.hours }}</span></div></div>
        <div class="socials">
          @for (l of site.links; track l.label) {
            <a [href]="l.url" target="_blank" rel="noopener" [title]="l.label" [attr.aria-label]="l.label"><app-icon [name]="l.icon" /></a>
          }
        </div>
      </aside>

      <div class="card form-card">
        @if (status() === 'sent') {
          <div class="done">
            <span class="tick"><app-icon name="check" /></span>
            <h3>Thank you!</h3>
            <p class="muted">Your message is on its way. I'll be in touch shortly.</p>
            <button class="btn" type="button" (click)="reset()">Send another</button>
          </div>
        } @else {
          <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
            <div class="two">
              <label>Full name *<input formControlName="name" autocomplete="name"></label>
              <label>Email *<input formControlName="email" type="email" autocomplete="email"></label>
            </div>
            <div class="two">
              <label>Phone<input formControlName="phone" type="tel" autocomplete="tel"></label>
              <label>I'm interested in
                <select formControlName="interest">
                  <option>Free first consultation</option>
                  <option>Buying a home</option>
                  <option>Selling a home</option>
                  <option>Buying / selling advice</option>
                  @for (s of site.services; track s.id) { <option>{{ s.title }}</option> }
                  <option>Something else</option>
                </select>
              </label>
            </div>
            <label>Message *<textarea formControlName="message" rows="6" placeholder="Tell me a little about what you're looking for…"></textarea></label>
            <!-- honeypot for bots -->
            <input class="hp" formControlName="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">

            @if (showErrors() && form.invalid) {
              <p class="err">Please fill in your name, a valid email and a message.</p>
            }
            @if (status() === 'error') {
              <p class="err">Something went wrong sending your message. Please email me directly at {{ site.contact.email }}.</p>
            }
            <button class="btn btn-gold" type="submit" [disabled]="status() === 'sending'">
              {{ status() === 'sending' ? 'Sending…' : 'Send message' }} <app-icon name="arrow" />
            </button>
          </form>
        }
      </div>
    </section>
  `,
  styles: `
    .grid{display:grid;grid-template-columns:4fr 7fr;gap:3rem;margin-top:2rem;align-items:start}
    @media (max-width:900px){.grid{grid-template-columns:1fr}}
    .info{display:grid;gap:1.6rem}
    .book{justify-self:start}
    .row{display:flex;gap:1rem;align-items:flex-start}
    .row > app-icon{display:grid;place-items:center;width:44px;height:44px;border:1px solid var(--line);color:var(--gold-2);flex:none}
    .row small{display:block;font-size:.68rem;letter-spacing:.24em;text-transform:uppercase;color:var(--gold)}
    .row a,.row span{color:var(--ink);text-decoration:none}
    .socials{display:flex;gap:.6rem;padding-top:1rem;border-top:1px solid var(--line)}
    .socials a{display:grid;place-items:center;width:40px;height:40px;border:1px solid var(--line);color:var(--muted)}
    .socials a:hover{color:var(--gold-2);border-color:var(--gold)}
    .form-card{padding:2.6rem}
    form{display:grid;gap:1.3rem}
    .two{display:grid;grid-template-columns:1fr 1fr;gap:1.3rem}
    @media (max-width:600px){.two{grid-template-columns:1fr}}
    textarea{resize:vertical}
    .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
    .err{color:#e8a39a;margin:0;font-size:.9rem}
    button[type=submit]{justify-self:start}
    .done{display:grid;gap:1rem;justify-items:start;padding:2rem 0}
    .done p{margin:0}
    .tick{display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,var(--gold-2),var(--gold));color:#15120c}
  `,
})
export class Contact implements OnInit {
  site = SITE;
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);

  status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');
  showErrors = signal(false);

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    interest: ['Free first consultation'],
    message: ['', [Validators.required, Validators.maxLength(4000)]],
    _gotcha: [''],
  });

  ngOnInit() {
    const service = this.route.snapshot.queryParamMap.get('service');
    if (service) {
      this.form.patchValue({ interest: service, message: `Hi Karthikeyan, I'd like to book: ${service}.\n\n` });
    }
  }

  async submit() {
    this.showErrors.set(true);
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    if (v._gotcha) return; // bot

    const endpoint = this.site.contact.formEndpoint;
    if (!endpoint) {
      // No form backend configured: open the visitor's email app instead.
      const body = `Name: ${v.name}\nEmail: ${v.email}\nPhone: ${v.phone}\nInterest: ${v.interest}\n\n${v.message}`;
      window.location.href = `mailto:${this.site.contact.email}?subject=${encodeURIComponent('Website enquiry: ' + v.interest)}&body=${encodeURIComponent(body)}`;
      this.status.set('sent');
      return;
    }

    this.status.set('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: v.name, email: v.email, phone: v.phone, interest: v.interest, message: v.message, _subject: `Website enquiry: ${v.interest}` }),
      });
      this.status.set(res.ok ? 'sent' : 'error');
    } catch {
      this.status.set('error');
    }
  }

  reset() {
    this.form.reset();
    this.showErrors.set(false);
    this.status.set('idle');
  }
}
