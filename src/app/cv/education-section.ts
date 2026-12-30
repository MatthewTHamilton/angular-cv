import { Component, input } from '@angular/core';
import { formatPeriod, type CvEducation } from '../data/cv';

@Component({
  selector: 'app-education-section',
  template: `
    <section id="education" aria-labelledby="education-heading">
      <h2 id="education-heading">Education</h2>
      <ol class="roles">
        @for (entry of entries(); track entry.qualification + entry.school) {
          <li class="role">
            <div class="role-heading">
              <h3>{{ entry.qualification }}</h3>
              <p class="period">{{ formatPeriod(entry.start, entry.end) }}</p>
            </div>
            <p class="meta">{{ entry.school }}</p>
            @if (entry.detail) {
              <p>{{ entry.detail }}</p>
            }
          </li>
        }
      </ol>
    </section>
  `,
})
export class EducationSection {
  readonly entries = input.required<CvEducation[]>();
  protected readonly formatPeriod = formatPeriod;
}
