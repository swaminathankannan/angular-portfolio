import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class RevealService {
  private readonly platformId = inject(PLATFORM_ID);
  private observer: IntersectionObserver | null = null;

  observe(selector = '[data-animate]'): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (!nodes.length) {
      return;
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      nodes.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    this.observer?.disconnect();
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );

    nodes.forEach((el) => this.observer?.observe(el));
  }

  disconnect(): void {
    this.observer?.disconnect();
    this.observer = null;
  }
}
