import { features } from 'web-features';

export type BaselineLevel = 'limited' | 'newly' | 'widely';

export interface BaselineInfo {
  name: string;
  level: BaselineLevel;
  label: string;
  since?: string;
  /** ISO date the feature reached its current level, the same date `since` shows. */
  date?: string;
  browsers: { name: string; version?: string }[];
}

const BROWSERS = [
  ['chrome', 'Chrome'],
  ['edge', 'Edge'],
  ['firefox', 'Firefox'],
  ['safari', 'Safari'],
] as const;

const formatter = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });

export function getBaseline(id: string): BaselineInfo {
  const feature = features[id];
  if (!feature || feature.kind !== 'feature') {
    throw new Error(`Unknown web-features ID "${id}". Check the ID at https://web-platform-dx.github.io/web-features-explorer/`);
  }

  const { baseline, baseline_low_date, baseline_high_date, support } = feature.status;
  const level: BaselineLevel = baseline === 'high' ? 'widely' : baseline === 'low' ? 'newly' : 'limited';
  const date = level === 'widely' ? baseline_high_date : baseline_low_date;

  return {
    name: feature.name,
    level,
    label: { limited: 'Limited availability', newly: 'Baseline: newly available', widely: 'Baseline: widely available' }[level],
    since: date ? formatter.format(new Date(date.replace(/^≤/, ''))) : undefined,
    date: date?.replace(/^≤/, ''),
    browsers: BROWSERS.map(([key, name]) => ({ name, version: support[key] })),
  };
}
