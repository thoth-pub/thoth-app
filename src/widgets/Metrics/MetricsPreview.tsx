import { Typography } from '@mui/material';

import { NAMESPACES } from '@/src/shared/i18n/model/i18n.types';
import { TranslatedContent } from '@/src/shared/ui';

// Static, invented sample values. They are identical for every publisher and are
// never read from the API, so this preview cannot reveal or imply real figures.
const SAMPLE_TILES = [
  { label: 'previewDownloads', value: '12,480' },
  { label: 'previewCountries', value: '86' },
  { label: 'previewPlatforms', value: '7' },
] as const;
const SAMPLE_BARS = [
  { month: 'jan', height: 40 },
  { month: 'feb', height: 55 },
  { month: 'mar', height: 35 },
  { month: 'apr', height: 70 },
  { month: 'may', height: 60 },
  { month: 'jun', height: 85 },
  { month: 'jul', height: 65 },
  { month: 'aug', height: 90 },
  { month: 'sep', height: 75 },
  { month: 'oct', height: 95 },
  { month: 'nov', height: 80 },
  { month: 'dec', height: 100 },
] as const;

// Greyed, blurred stand-in for a dashboard. Decorative only: hidden from assistive
// technology and not interactive.
const MetricsPreview = () => (
  <div
    aria-hidden="true"
    data-testid="metrics-preview"
    className="pointer-events-none flex flex-col gap-4 p-4 opacity-55 blur-[1.5px] grayscale select-none"
  >
    <div className="grid grid-cols-3 gap-3">
      {SAMPLE_TILES.map(({ label, value }) => (
        <div key={label} className="rounded-md border border-gray-300 p-3">
          <Typography variant="body2" component="div">
            <TranslatedContent content={label} namespace={NAMESPACES.enum.metrics} />
          </Typography>
          <Typography variant="h2" component="div">
            {value}
          </Typography>
        </div>
      ))}
    </div>
    <div className="flex h-28 items-end gap-1.5 border-b border-gray-300">
      {SAMPLE_BARS.map(({ month, height }) => (
        <div key={month} className="flex-1 rounded-t-sm bg-gray-400" style={{ height: `${height}%` }} />
      ))}
    </div>
    <div className="h-16 rounded-md bg-gray-300" />
  </div>
);

export default MetricsPreview;
