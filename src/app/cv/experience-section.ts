import { Component, input } from '@angular/core';
import { formatPeriod, type CvRole } from '../data/cv';

@Component({
  selector: 'app-experience-section',
  template: `
    <section id="experience" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Experience</h2>
      <ol class="roles">
        @for (role of roles(); track role.company + role.title) {
          <li class="role">
            <div class="role-heading">
              <h3>{{ role.title }}</h3>
              <p class="period">{{ formatPeriod(role.start, role.end) }}</p>
            </div>
            <p class="meta">{{ role.company }} · {{ role.location }}</p>
            <ul>
              @for (point of role.bullets; track point) {
                <li>{{ point }}</li>
              }
            </ul>
          </li>
        }
      </ol>
    </section>
  `,
})
export class ExperienceSection {
  readonly roles = input.required<CvRole[]>();
  protected readonly formatPeriod = formatPeriod;
}
