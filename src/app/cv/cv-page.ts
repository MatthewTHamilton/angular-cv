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
          <div class="page-panel">
            <app-hero [cv]="cv" />
          </div>
        }
        @case ('experience') {
          <div class="page-panel">
            <app-experience-section [roles]="cv.experience" />
          </div>
        }
        @case ('projects') {
          <div class="page-panel">
            <app-projects-section [projects]="cv.projects" />
          </div>
        }
        @case ('skills') {
          <div class="page-panel">
            <app-skills-section [groups]="cv.skills" />
          </div>
        }
        @case ('education') {
          <div class="page-panel">
            <app-education-section [entries]="cv.education" />
          </div>
        }
        @case ('contact') {
          <div class="page-panel">
            <app-contact-section [cv]="cv" />
          </div>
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