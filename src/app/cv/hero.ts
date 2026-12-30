import { Component, input } from '@angular/core';
import type { Cv } from '../data/cv';

@Component({
  selector: 'app-hero',
  template: `
    <header class="hero">
      <div>
        <p class="eyebrow">{{ cv().role }}</p>
        <h1>{{ cv().name }}</h1>
        <p class="meta">{{ cv().location }}</p>
      </div>
      <div>
        <p class="lede">{{ cv().summary }}</p>
        <ul class="link-row">
          @for (link of cv().links; track link.href) {
            <li>
              <a [href]="link.href">{{ link.label }}</a>
            </li>
          }
        </ul>
      </div>
    </header>
  `,
})
export class Hero {
  readonly cv = input.required<Cv>();
}
