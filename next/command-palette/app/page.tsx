/*! Command Palette · Next.js page · Motionmart · Seek pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put CommandPalette.tsx and command-palette.ts in components/seek/.
// CommandPalette starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import CommandPalette from '@/components/seek/CommandPalette';

export default function Page() {
  return (
    <main>
      <CommandPalette />
    </main>
  );
}
