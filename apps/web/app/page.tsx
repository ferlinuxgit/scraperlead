import { HealthBadge } from '@scraperlead/ui';
import type { LeadStatus } from '@scraperlead/types';
import Link from 'next/link';

const bootstrapStatus: LeadStatus = 'NEW';

export default function HomePage() {
  return (
    <main style={{ padding: '2rem', display: 'grid', gap: '1rem' }}>
      <h1>Scraperlead Monorepo Bootstrap</h1>
      <p>
        Base de proyecto lista. Estado inicial del dominio de lead: <strong>{bootstrapStatus}</strong>
      </p>
      <HealthBadge label="web" healthy />
      <Link href="/leads">Ver ruta de dominio /leads</Link>
    </main>
  );
}
