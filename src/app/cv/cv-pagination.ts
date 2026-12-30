import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import {
  cvPageById,
  cvPageIdFromPath,
  cvPageIndex,
  cvPageRouteFromId,
  cvPages,
  type CvPageId,
} from './sections';

@Component({
  selector: 'app-cv-pagination',
  imports: [RouterLink],
  template: `
    <nav class="cv-pagination no-print" aria-label="CV pages">
      @if (hasPrevious()) {
        <a class="text-button" [routerLink]="previousRoute()">Previous</a>
      } @else {
        <span class="pagination-spacer" aria-hidden="true"></span>
      }

      <p class="pagination-status">
        Page {{ currentIndex() + 1 }} of {{ totalPages() }}
        <span class="pagination-label" aria-hidden="true">· {{ currentLabel() }}</span>
      </p>

      @if (hasNext()) {
        <a class="text-button" [routerLink]="nextRoute()">Next</a>
      } @else {
        <span class="pagination-spacer" aria-hidden="true"></span>
      }
    </nav>
  `,
})
export class CvPagination {
  private readonly router = inject(Router);

  private readonly pathSegment = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => this.router.url.split(/[?#]/)[0]),
      startWith(this.router.url.split(/[?#]/)[0]),
    ),
    { initialValue: this.router.url.split(/[?#]/)[0] },
  );

  protected readonly totalPages = () => cvPages.length;

  private readonly activeId = computed((): CvPageId => {
    const segment = this.pathSegment().replace(/^\//, '');
    return cvPageIdFromPath(segment || undefined);
  });

  protected readonly currentIndex = computed(() => cvPageIndex(this.activeId()));
  protected readonly currentLabel = computed(() => cvPageById(this.activeId()).label);

  protected readonly hasPrevious = computed(() => this.currentIndex() > 0);
  protected readonly hasNext = computed(() => this.currentIndex() < cvPages.length - 1);

  protected previousRoute(): string {
    const id = cvPages[this.currentIndex() - 1]?.id ?? 'overview';
    return cvPageRouteFromId(id);
  }

  protected nextRoute(): string {
    const id = cvPages[this.currentIndex() + 1]?.id ?? 'contact';
    return cvPageRouteFromId(id);
  }
}