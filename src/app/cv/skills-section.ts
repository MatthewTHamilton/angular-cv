import { Component, input } from '@angular/core';
import type { CvSkillGroup } from '../data/cv';

@Component({
  selector: 'app-skills-section',
  template: `
    <section id="skills" aria-labelledby="skills-heading">
      <h2 id="skills-heading">Skills</h2>
      <ul class="skill-grid">
        @for (group of groups(); track group.label) {
          <li>
            <h3>{{ group.label }}</h3>
            <ul class="chips">
              @for (item of group.items; track item) {
                <li>{{ item }}</li>
              }
            </ul>
          </li>
        }
      </ul>
    </section>
  `,
})
export class SkillsSection {
  readonly groups = input.required<CvSkillGroup[]>();
}
