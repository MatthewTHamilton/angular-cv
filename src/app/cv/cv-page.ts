import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { cv } from '../data/cv';
import { ContactSection } from './contact-section';
import { CvPagination } from './cv-pagination';
import { EducationSection } from './education-section';
import { ExperienceSection } from './experience-section';
import { Hero } from './hero';
import { ProjectsSection } from './projects-section';
import { cvPageIdFromPath, type CvPageId } from './sections';
import { SkillsSection } from './skills-section';

@Component({
  selector: 'app-cv-page',
  imports: [
    Hero,
    ExperienceSection,
    ProjectsSection,
    SkillsSection,
    EducationSection,
    ContactSection,
    CvPagination,
  ],
  template: `
    <div class="screen-only">
      @switch (activePage()) {
        @case ('overview') {
          <app-hero [cv]="cv" />
        }
        @case ('experience') {
          <app-experience-section [roles]="cv.experience" />
        }
        @case ('projects') {
          <app-projects-section [projects]="cv.projects" />
        }
        @case ('skills') {
          <app-skills-section [groups]="cv.skills" />
        }
        @case ('education') {
          <app-education-section [entries]="cv.education" />
        }
        @case ('contact') {
          <app-contact-section [cv]="cv" />
        }
      }
      <app-cv-pagination />
    </div>

    <div class="print-only" aria-hidden="true">
      <app-hero [cv]="cv" />
      <app-experience-section [roles]="cv.experience" />
      <app-projects-section [projects]="cv.projects" />
      <app-skills-section [groups]="cv.skills" />
      <app-education-section [entries]="cv.education" />
      <app-contact-section [cv]="cv" />
    </div>
  `,
})
export class CvPage {
  protected readonly cv = cv;

  private readonly route = inject(ActivatedRoute);

  private readonly pathSegment = toSignal(
    this.route.url.pipe(map((segments) => segments[0]?.path)),
    { initialValue: this.route.snapshot.url[0]?.path },
  );

  protected readonly activePage = computed((): CvPageId =>
    cvPageIdFromPath(this.pathSegment()),
  );

  constructor() {
    effect(() => {
      this.activePage();
      const reduceMotion =
        globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }
}