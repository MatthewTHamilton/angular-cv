import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';
import { cv } from './data/cv';
import { SiteHeader } from './shell/site-header';

@Component({
  imports: [RouterOutlet, SiteHeader],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly cv = cv;

  constructor() {
    const title = `${cv.name} — ${cv.role}`;
    inject(Title).setTitle(title);
    const meta = inject(Meta);
    meta.updateTag({ name: 'description', content: cv.summary });
    meta.updateTag({ property: 'og:title', content: title });
    meta.updateTag({ property: 'og:description', content: cv.summary });
    meta.updateTag({ property: 'og:type', content: 'profile' });
  }
}
