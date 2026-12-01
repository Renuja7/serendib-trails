import type { Metadata } from 'next';
import { DashboardClient } from '@/components/dashboard/DashboardClient';
import { destinations } from '@/lib/data/destinations';

export const metadata: Metadata = { title: 'My trips', robots: { index: false } };

// Static (GitHub Pages) build: no accounts, so trips and favourites come from this browser.
export default function DashboardPage() {
  return <DashboardClient configured={false} user={null} accountTrips={[]} accountFavorites={[]} destinations={destinations} />;
}
