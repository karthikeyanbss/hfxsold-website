import { Directive, ElementRef, HostListener, inject, input } from '@angular/core';

/** Adds a subtle 3D tilt that follows the pointer. Usage: <div appTilt>…</div> */
@Directive({ selector: '[appTilt]' })
export class Tilt {
  maxDeg = input(8, { alias: 'appTilt', transform: (v: unknown) => (typeof v === 'number' ? v : 8) });
  private el = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
  private reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor() {
    this.el.style.transformStyle = 'preserve-3d';
    this.el.style.transition = 'transform .25s ease-out';
  }

  @HostListener('pointermove', ['$event'])
  move(e: PointerEvent) {
    if (this.reduce || e.pointerType === 'touch') return;
    const r = this.el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    const d = this.maxDeg();
    this.el.style.transform = `perspective(900px) rotateX(${(-y * d).toFixed(2)}deg) rotateY(${(x * d).toFixed(2)}deg) translateZ(0)`;
    this.el.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`);
    this.el.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`);
  }

  @HostListener('pointerleave')
  leave() {
    this.el.style.transform = '';
  }
}
