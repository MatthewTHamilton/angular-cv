import { formatPeriod } from './cv';

describe('formatPeriod', () => {
  it('marks an open role as present', () => {
    expect(formatPeriod('2023', null)).toBe('2023 – Present');
  });

  it('joins a closed range', () => {
    expect(formatPeriod('2021', '2023')).toBe('2021 – 2023');
  });
});
