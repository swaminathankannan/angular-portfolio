import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Injectable({ providedIn: 'root' })
export class GsapAnimationsService {
  private readonly platformId = inject(PLATFORM_ID);
  private registered = false;

  private ensure(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }
    if (!this.registered) {
      gsap.registerPlugin(ScrollTrigger);
      this.registered = true;
    }
    return true;
  }

  heroIntro(root: HTMLElement): void {
    if (!this.ensure()) {
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const q = gsap.utils.selector(root);
    if (reduce) {
      gsap.set([q('.hero-reveal'), q('.hero-orb'), q('.hero-panel')], { opacity: 1, clearProps: 'transform' });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from(q('.hero-orb'), { opacity: 0, scale: 0.7, duration: 1.1 }, 0)
      .from(q('.hero-reveal'), { y: 36, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.15)
      .from(q('.hero-panel'), { y: 48, opacity: 0, rotateX: 8, duration: 1 }, 0.25);
  }

  revealOnScroll(selector = '[data-animate]'): void {
    if (!this.ensure()) {
      return;
    }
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
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    ScrollTrigger.getAll().forEach((t) => t.kill());
  }
}
