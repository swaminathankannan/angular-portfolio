import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

type GsapModule = typeof import('gsap');
type ScrollTriggerModule = typeof import('gsap/ScrollTrigger');

@Injectable({ providedIn: 'root' })
export class GsapAnimationsService {
  private readonly platformId = inject(PLATFORM_ID);
  private gsap: GsapModule['default'] | null = null;
  private scrollTrigger: ScrollTriggerModule['ScrollTrigger'] | null = null;
  private loadPromise: Promise<boolean> | null = null;

  private async load(): Promise<boolean> {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }
    if (this.gsap && this.scrollTrigger) {
      return true;
    }
    if (!this.loadPromise) {
      this.loadPromise = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
        ([gsapMod, stMod]) => {
          this.gsap = gsapMod.default;
          this.scrollTrigger = stMod.ScrollTrigger;
          this.gsap.registerPlugin(this.scrollTrigger);
          return true;
        },
      );
    }
    return this.loadPromise;
  }

  async heroIntro(root: HTMLElement): Promise<void> {
    if (!(await this.load()) || !this.gsap) {
      return;
    }
    const gsap = this.gsap;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const q = gsap.utils.selector(root);
    if (reduce) {
      gsap.set([q('.hero-reveal'), q('.hero-orb'), q('.hero-panel')], {
        opacity: 1,
        clearProps: 'transform',
      });
      return;
    }

    // Animate opacity/transform only so layout boxes stay stable (avoids CLS on the panel).
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from(q('.hero-orb'), { opacity: 0, scale: 0.7, duration: 1.1, force3D: true }, 0)
      .from(
        q('.hero-reveal'),
        { y: 36, opacity: 0, duration: 0.8, stagger: 0.08, force3D: true },
        0.15,
      )
      .from(q('.hero-panel'), { opacity: 0, duration: 0.9, force3D: true }, 0.25);
  }

  async revealOnScroll(selector = '[data-animate]'): Promise<void> {
    if (!(await this.load()) || !this.gsap) {
      return;
    }
    const gsap = this.gsap;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(selector, { opacity: 1, clearProps: 'transform' });
      return;
    }

    gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
        y: 40,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
      });
    });
  }

  kill(): void {
    if (!isPlatformBrowser(this.platformId) || !this.scrollTrigger) {
      return;
    }
    this.scrollTrigger.getAll().forEach((t) => t.kill());
  }
}
