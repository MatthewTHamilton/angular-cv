import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { CvPage } from './cv/cv-page';
import { cv } from './data/cv';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should show the profile name in the header', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.brand')?.textContent).toContain(cv.name);
  });

  it('should render the CV heading for the home route', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', CvPage);
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain(cv.name);
  });
});
