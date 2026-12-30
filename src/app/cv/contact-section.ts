import { Component, input } from '@angular/core';
import type { Cv, CvLink } from '../data/cv';

@Component({
  selector: 'app-contact-section',
  template: `
    <section id="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">Contact</h2>
      <p class="lede">The fastest way to reach me is email. I read every note.</p>
      <ul class="link-row">
        @for (link of cv().links; track link.href) {
          <li>
            <a
              [href]="link.href"
              [attr.rel]="isExternal(link) ? 'noopener noreferrer' : null"
              [attr.target]="isExternal(link) ? '_blank' : null"
            >
              {{ link.label }}
            </a>
          </li>
        }
      </ul>
      <button type="button" class="text-button no-print" (click)="printCv()">
        Print or save PDF
      </button>
    </section>
  `,
})
export class ContactSection {
  readonly cv = input.required<Cv>();

  protected isExternal(link: CvLink): boolean {
    return !link.href.startsWith('mailto:');
  }

  protected printCv(): void {
    window.print();
  }
}