/*! Recent Searches · Next.js page · Motionmart · Seek pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put RecentSearches.tsx and recent-searches.ts in components/seek/.
// RecentSearches starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import RecentSearches from '@/components/seek/RecentSearches';

export default function Page() {
  return (
    <main>
      <RecentSearches />
    </main>
  );
}
