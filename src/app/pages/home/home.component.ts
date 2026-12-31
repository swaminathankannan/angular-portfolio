import { AfterViewInit, Component, OnDestroy, inject } from '@angular/core';
import { siteConfig } from '../../core/config/site.config';
import { getFeaturedProjects } from '../../core/data/projects.data';
import { skillGroups } from '../../core/data/skills.data';
import {
  educationEntries,
  engineeringApproach,
  experienceEntries,
  professionalSummary,
} from '../../core/data/experience.data';
import { NavItem } from '../../core/models/content.models';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { RevealService } from '../../core/services/reveal.service';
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
  protected readonly site = siteConfig;
  protected readonly projects = getFeaturedProjects();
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
    { label: 'Contact', fragment: 'contact' },
  ];

  private readonly scrollSpy = inject(ScrollSpyService);
  private readonly reveal = inject(RevealService);

  ngAfterViewInit(): void {
    const fragments = this.navItems.map((n) => n.fragment).concat(['hero']);
    this.scrollSpy.observe(fragments);
    this.reveal.observe('[data-animate]');
  }

  ngOnDestroy(): void {
    this.reveal.disconnect();
  }

  protected scrollTo(fragment: string): void {
    this.scrollSpy.scrollTo(fragment);
  }
}
