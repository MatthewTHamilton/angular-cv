/** One screen per route — order defines prev/next pagination. */
export const cvPages = [
  { id: 'overview', path: '', label: 'Overview' },
  { id: 'experience', path: 'experience', label: 'Experience' },
  { id: 'projects', path: 'projects', label: 'Projects' },
  { id: 'skills', path: 'skills', label: 'Skills' },
  { id: 'education', path: 'education', label: 'Education' },
  { id: 'contact', path: 'contact', label: 'Contact' },
] as const;

export type CvPageId = (typeof cvPages)[number]['id'];

/** Section routes only (excludes overview). Used when registering routes. */
export const sections = cvPages.filter((page) => page.path !== '');

export function cvPageIdFromPath(pathSegment: string | undefined): CvPageId {
  if (!pathSegment) {
    return 'overview';
  }
  const match = cvPages.find((page) => page.path === pathSegment);
  return match?.id ?? 'overview';
}

export function cvPageIndex(id: CvPageId): number {
  const index = cvPages.findIndex((page) => page.id === id);
  return index < 0 ? 0 : index;
}

export function cvPageById(id: CvPageId): (typeof cvPages)[number] {
  return cvPages[cvPageIndex(id)] ?? cvPages[0];
}

export function cvPageRoute(page: (typeof cvPages)[number]): string {
  return page.path === '' ? '/' : `/${page.path}`;
}

export function cvPageRouteFromId(id: CvPageId): string {
  return cvPageRoute(cvPageById(id));
}