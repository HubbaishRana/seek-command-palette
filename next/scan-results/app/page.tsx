/*! Scan Results · Next.js page · Motionmart · Seek pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put ScanResults.tsx and scan-results.ts in components/seek/.
// ScanResults starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import ScanResults from '@/components/seek/ScanResults';

export default function Page() {
  return (
    <main>
      <ScanResults />
    </main>
  );
}
