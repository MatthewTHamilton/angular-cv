import { DOCUMENT } from '@angular/common';
import { effect, inject, Service, signal } from '@angular/core';

export type ThemeChoice = 'light' | 'dark';

const storageKey = 'angular-cv-theme';

@Service()
export class Theme {
  private readonly document = inject(DOCUMENT);
  readonly choice = signal<ThemeChoice>(readInitialTheme());

  constructor() {
    effect(() => {
      const choice = this.choice();
      const root = this.document.documentElement;
      root.dataset['theme'] = choice;
      root.style.colorScheme = choice;
      this.document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', choice === 'dark' ? '#16141f' : '#f3effa');
      try {
        localStorage.setItem(storageKey, choice);
      } catch {
        // Storage can be blocked in private browsing.
      }
    });
  }

  toggle(): void {
    this.choice.update((choice) => (choice === 'dark' ? 'light' : 'dark'));
  }
}

function readInitialTheme(): ThemeChoice {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // Ignore storage failures and fall through to the system preference.
  }

  const prefersDark = globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  return prefersDark ? 'dark' : 'light';
}
