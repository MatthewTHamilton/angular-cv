import { Component, input } from '@angular/core';
import type { Cv } from '../data/cv';

@Component({
  selector: 'app-hero',
  template: `
    <header class="hero">
      <div>
        <p class="eyebrow hero-stagger" style="--stagger: 0">{{ cv().role }}</p>
        <h1 class="hero-stagger" style="--stagger: 1">{{ cv().name }}</h1>
        <p class="meta hero-stagger" style="--stagger: 2">{{ cv().location }}</p>
      </div>
      <div>
        <p class="lede hero-stagger" style="--stagger: 3">{{ cv().summary }}</p>
        <ul class="link-row hero-stagger" style="--stagger: 4">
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
