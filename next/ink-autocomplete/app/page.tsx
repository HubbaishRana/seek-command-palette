/*! Ink Autocomplete · Next.js page · Motionmart · Seek pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put InkAutocomplete.tsx and ink-autocomplete.ts in components/seek/.
// InkAutocomplete starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import InkAutocomplete from '@/components/seek/InkAutocomplete';

export default function Page() {
  return (
    <main>
      <InkAutocomplete />
    </main>
  );
}
