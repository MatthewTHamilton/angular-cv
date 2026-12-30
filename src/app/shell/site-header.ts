import { Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { cvPageIdFromPath, cvPages, cvPageRouteFromId } from '../cv/sections';
import { Theme } from '../theme';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  template: `
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" routerLink="/" [attr.aria-label]="'Back to overview, ' + name()">
          {{ name() }}
        </a>

        <nav class="section-nav" aria-label="CV sections">
          <label class="section-nav-label" for="cv-section-menu">Jump to</label>
          <select
            id="cv-section-menu"
            class="section-select"
            [value]="selectValue()"
            (change)="onSectionChange($event)"
          >
            @for (page of pages; track page.id) {
              <option [value]="page.id">{{ page.label }}</option>
            }
          </select>
        </nav>

        <button
          type="button"
          class="theme-toggle no-print"
          (click)="theme.toggle()"
          [attr.aria-pressed]="theme.choice() === 'dark'"
          [attr.aria-label]="
            theme.choice() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
          "
        >
          {{ theme.choice() === 'dark' ? 'Light mode' : 'Dark mode' }}
        </button>
      </div>
    </header>
  `,
})
export class SiteHeader {
  readonly name = input.required<string>();

  private readonly router = inject(Router);
  protected readonly theme = inject(Theme);
  protected readonly pages = cvPages;

  private readonly urlPath = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => this.router.url.split(/[?#]/)[0]),
      startWith(this.router.url.split(/[?#]/)[0]),
    ),
    { initialValue: this.router.url.split(/[?#]/)[0] },
  );

  protected readonly selectValue = computed(() => {
    const segment = this.urlPath().replace(/^\//, '');
    return cvPageIdFromPath(segment || undefined);
  });

  protected onSectionChange(event: Event): void {
    const id = (event.target as HTMLSelectElement).value;
    void this.router.navigateByUrl(cvPageRouteFromId(id as (typeof cvPages)[number]['id']));
  }
}