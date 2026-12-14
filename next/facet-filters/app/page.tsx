/*! Facet Filters · Next.js page · Motionmart · Seek pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FacetFilters.tsx and facet-filters.ts in components/seek/.
// FacetFilters starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FacetFilters from '@/components/seek/FacetFilters';

export default function Page() {
  return (
    <main>
      <FacetFilters />
    </main>
  );
}
