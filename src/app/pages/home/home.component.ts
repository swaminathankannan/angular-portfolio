import { AfterViewInit, Component, ElementRef, OnDestroy, inject, viewChild } from '@angular/core';
import { siteConfig } from '../../core/config/site.config';
import { getAiProjects, getEnterpriseProjects } from '../../core/data/projects.data';
import { skillGroups } from '../../core/data/skills.data';
import {
  educationEntries,
  engineeringApproach,
  experienceEntries,
  professionalSummary,
} from '../../core/data/experience.data';
import { NavItem } from '../../core/models/content.models';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { GsapAnimationsService } from '../../core/services/gsap-animations.service';
import { SiteHeaderComponent } from '../../layout/site-header/site-header.component';
import { SiteFooterComponent } from '../../layout/site-footer/site-footer.component';
import { SectionHeadingComponent } from '../../shared/section-heading/section-heading.component';
import { ProjectCardComponent } from '../../shared/project-card/project-card.component';

@Component({
  selector: 'app-home',
  imports: [
    SiteHeaderComponent,
    SiteFooterComponent,
    SectionHeadingComponent,
    ProjectCardComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('pageRoot');

  protected readonly site = siteConfig;
  protected readonly enterpriseProjects = getEnterpriseProjects();
  protected readonly aiProjects = getAiProjects();
  protected readonly skillGroups = skillGroups;
  protected readonly experience = experienceEntries;
  protected readonly education = educationEntries;
  protected readonly summary = professionalSummary;
  protected readonly approach = engineeringApproach;

  protected readonly navItems: NavItem[] = [
    { label: 'About', fragment: 'about' },
    { label: 'Skills', fragment: 'skills' },
    { label: 'Experience', fragment: 'experience' },
    { label: 'Projects', fragment: 'projects' },
    { label: 'AI', fragment: 'ai-projects' },
    { label: 'Contact', fragment: 'contact' },
  ];

  private readonly scrollSpy = inject(ScrollSpyService);
  private readonly gsapAnim = inject(GsapAnimationsService);

  ngAfterViewInit(): void {
    const fragments = this.navItems.map((n) => n.fragment).concat(['hero']);
    this.scrollSpy.observe(fragments);
    const root = this.host().nativeElement;
    // Defer GSAP until the browser is idle so it stays off the critical path / TBT window.
    const startAnimations = () => {
      void this.gsapAnim.heroIntro(root);
      void this.gsapAnim.revealOnScroll('[data-animate]');
    };
    const ric = (
      window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      }
    ).requestIdleCallback;
    if (typeof ric === 'function') {
      ric(startAnimations, { timeout: 1500 });
    } else {
      window.setTimeout(startAnimations, 200);
    }
  }

  ngOnDestroy(): void {
    this.gsapAnim.kill();
  }

  protected scrollTo(fragment: string): void {
    this.scrollSpy.scrollTo(fragment);
  }
}
