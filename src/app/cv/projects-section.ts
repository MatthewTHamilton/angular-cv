import { Component, input } from '@angular/core';
import type { CvProject } from '../data/cv';

@Component({
  selector: 'app-projects-section',
  template: `
    <section id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Projects</h2>
      <ul class="project-grid">
        @for (project of projects(); track project.name) {
          <li class="project-card">
            <h3>{{ project.name }}</h3>
            <p>{{ project.summary }}</p>
            <ul class="chips">
              @for (tool of project.stack; track tool) {
                <li>{{ tool }}</li>
              }
            </ul>
            @if (project.href) {
              <a [href]="project.href" target="_blank" rel="noopener noreferrer">View on GitHub</a>
            }
          </li>
        }
      </ul>
    </section>
  `,
})
export class ProjectsSection {
  readonly projects = input.required<CvProject[]>();
}
