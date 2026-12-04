import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';

import { ROUTES } from '@/src/shared/constants';
import { IS_METRICS_PAGE_ENABLED } from '@/src/shared/constants/featureSwitches';
import { authOptions } from '@/src/shared/lib/auth/auth';
import { Metrics } from '@/src/widgets';

export default async function MetricsPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect(ROUTES.LOGIN);

  // APP-METRICS-HOLD-01 (thoth-app#350): while the Metrics page is switched
  // off, its address leads to the dashboard. The "not found" page has no menu,
  // so it would be a dead end for a bookmark or a sign-in that returns here.
  if (!IS_METRICS_PAGE_ENABLED) redirect(ROUTES.DASHBOARD);

  return <Metrics />;
}
